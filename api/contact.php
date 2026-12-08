<?php
// Set response headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Derive server-private HMAC secret for self-hosted CAPTCHA tokens
$captchaSecret = getenv('CAPTCHA_SECRET') ?: hash(
    'sha256',
    __FILE__ . '|MicroReadyMix2026|' . (getenv('MAIL_PASSWORD') ?: 'MRM_ANTI_SPAM_KEY')
);

// Helper: Resolve real visitor IP behind Cloudflare / Apache reverse proxy
function getClientIp(): string {
    if (!empty($_SERVER['HTTP_CF_CONNECTING_IP'])) {
        return trim(explode(',', $_SERVER['HTTP_CF_CONNECTING_IP'])[0]);
    }
    if (!empty($_SERVER['HTTP_X_REAL_IP'])) {
        return trim($_SERVER['HTTP_X_REAL_IP']);
    }
    if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        return trim(explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'])[0]);
    }
    return $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
}

// -----------------------------------------------------------------------------
// Endpoint 1: GET /api/contact.php?action=challenge (Generate HMAC CAPTCHA)
// -----------------------------------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (isset($_GET['action']) && $_GET['action'] === 'challenge') {
        header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
        $a = random_int(2, 9);
        $b = random_int(1, 8);
        $answer = (string)($a + $b);
        $ts = (string)time();
        $nonce = bin2hex(random_bytes(8));
        $sig = hash_hmac('sha256', $ts . '|' . $nonce . '|' . $answer, $captchaSecret);

        http_response_code(200);
        echo json_encode([
            "status" => "ok",
            "question" => $a . " + " . $b . " = ?",
            "token" => $ts . "." . $nonce . "." . $sig
        ]);
        exit();
    }

    http_response_code(405);
    echo json_encode([
        "status" => "error",
        "message" => "Method not allowed. Only POST requests are allowed."
    ]);
    exit();
}

// Ensure it is a POST request
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        "status" => "error",
        "message" => "Method not allowed. Only POST requests are allowed."
    ]);
    exit();
}

// Support both Multipart/Form-Data and Raw JSON
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
if (strpos($contentType, 'application/json') !== false) {
    $inputRaw = file_get_contents("php://input");
    $data = json_decode($inputRaw, true);
} else {
    $data = $_POST;
}

if (!$data || !is_array($data)) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Empty or invalid request data."
    ]);
    exit();
}

// -----------------------------------------------------------------------------
// Anti-Spam Layer 1: Invisible Honeypot Trap (`website_url`)
// -----------------------------------------------------------------------------
if (!empty($data['website_url'])) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Automated spam submission blocked."
    ]);
    exit();
}

// Extract and sanitize inputs (strip CR/LF to prevent email header injection)
$name = isset($data['name']) ? str_replace(["\r", "\n"], ' ', strip_tags(trim($data['name']))) : '';
$email = isset($data['email']) ? str_replace(["\r", "\n"], '', filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL)) : '';
$phone = isset($data['phone']) ? str_replace(["\r", "\n"], ' ', strip_tags(trim($data['phone']))) : '';
$grade = isset($data['grade']) ? str_replace(["\r", "\n"], '', strip_tags(trim($data['grade']))) : '';
$quantity = isset($data['quantity']) ? floatval($data['quantity']) : 0;
$address = isset($data['address']) ? strip_tags(trim($data['address'])) : '';
$message = isset($data['message']) ? strip_tags(trim($data['message'])) : '';

// Validation (For the quick widget, we relax grade, quantity, and address requirements if not provided)
if (empty($name) || empty($phone)) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Please fill in all required fields (Name and Phone)."
    ]);
    exit();
}

if (!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Invalid email format."
    ]);
    exit();
}

// -----------------------------------------------------------------------------
// Anti-Spam Layer 2: Block Spam Bot Link Floods (3+ URLs in enquiry fields)
// -----------------------------------------------------------------------------
$combinedText = $name . ' ' . $address . ' ' . $message;
if (preg_match_all('/(https?:\/\/|www\.)/i', $combinedText) >= 3) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Links are not permitted in enquiry messages. Please remove URLs and try again."
    ]);
    exit();
}

// -----------------------------------------------------------------------------
// Anti-Spam Layer 3: CAPTCHA Verification (Cloudflare Turnstile OR HMAC Token)
// -----------------------------------------------------------------------------
$clientIp = getClientIp();
$turnstileSecret = trim(getenv('TURNSTILE_SECRET_KEY') ?: '');

if ($turnstileSecret !== '') {
    // Mode A: Cloudflare Turnstile Verification
    $cfToken = trim($data['cf_turnstile_response'] ?? $data['cf-turnstile-response'] ?? '');
    if ($cfToken === '') {
        http_response_code(400);
        echo json_encode([
            "status" => "error",
            "message" => "Please complete the human verification check."
        ]);
        exit();
    }

    $verifyPayload = http_build_query([
        'secret' => $turnstileSecret,
        'response' => $cfToken,
        'remoteip' => $clientIp
    ]);
    $ctx = stream_context_create([
        'http' => [
            'method' => 'POST',
            'header' => "Content-Type: application/x-www-form-urlencoded\r\nContent-Length: " . strlen($verifyPayload) . "\r\n",
            'content' => $verifyPayload,
            'timeout' => 8
        ]
    ]);
    $verifyRaw = @file_get_contents('https://challenges.cloudflare.com/turnstile/v0/siteverify', false, $ctx);
    $verifyJson = $verifyRaw ? json_decode($verifyRaw, true) : null;

    if (!$verifyJson || empty($verifyJson['success'])) {
        http_response_code(400);
        echo json_encode([
            "status" => "error",
            "message" => "Human verification failed or expired. Please try again."
        ]);
        exit();
    }
} else {
    // Mode B: Self-Hosted Cryptographic HMAC Math CAPTCHA (Zero External Keys Required)
    $captchaToken = trim($data['captcha_token'] ?? '');
    $captchaAnswer = trim($data['captcha_answer'] ?? '');

    if ($captchaToken === '' || $captchaAnswer === '') {
        http_response_code(400);
        echo json_encode([
            "status" => "error",
            "message" => "Please solve the security math check before submitting."
        ]);
        exit();
    }

    $parts = explode('.', $captchaToken);
    if (count($parts) !== 3) {
        http_response_code(400);
        echo json_encode([
            "status" => "error",
            "message" => "Invalid security token. Please refresh the security check."
        ]);
        exit();
    }

    [$tsStr, $nonce, $sig] = $parts;
    $ts = intval($tsStr);
    $age = time() - $ts;

    // Minimum 1s human fill time; maximum 30 minutes (1800s) token lifetime
    if ($age < 1 || $age > 1800) {
        http_response_code(400);
        echo json_encode([
            "status" => "error",
            "message" => "Security check expired. Please solve the new math question and submit again."
        ]);
        exit();
    }

    $expectedSig = hash_hmac('sha256', $tsStr . '|' . $nonce . '|' . $captchaAnswer, $captchaSecret);
    if (!hash_equals($expectedSig, $sig)) {
        http_response_code(400);
        echo json_encode([
            "status" => "error",
            "message" => "Incorrect security check answer. Please try again."
        ]);
        exit();
    }

    // Single-use token replay protection
    $usedFile = sys_get_temp_dir() . '/mrm_captcha_used.json';
    $usedMap = [];
    if (file_exists($usedFile)) {
        $decoded = json_decode(@file_get_contents($usedFile), true);
        if (is_array($decoded)) {
            $now = time();
            foreach ($decoded as $k => $exp) {
                if ($exp > $now) {
                    $usedMap[$k] = $exp;
                }
            }
        }
    }
    if (isset($usedMap[$nonce])) {
        http_response_code(400);
        echo json_encode([
            "status" => "error",
            "message" => "This security check was already used. Please solve the new question."
        ]);
        exit();
    }
    $usedMap[$nonce] = time() + 1800;
    @file_put_contents($usedFile, json_encode($usedMap), LOCK_EX);
}

// -----------------------------------------------------------------------------
// Anti-Spam Layer 4: Per-IP Rate Limiter (Max 5 Enquiries per 10 Minutes)
// -----------------------------------------------------------------------------
$rateFile = sys_get_temp_dir() . '/mrm_rate_' . substr(hash('sha256', $clientIp), 0, 16) . '.json';
$windowSeconds = 600;
$maxRequests = 5;
$now = time();
$timestamps = [];

if (file_exists($rateFile)) {
    $rawRate = json_decode(@file_get_contents($rateFile), true);
    if (is_array($rawRate)) {
        foreach ($rawRate as $t) {
            if (($now - intval($t)) < $windowSeconds) {
                $timestamps[] = intval($t);
            }
        }
    }
}

if (count($timestamps) >= $maxRequests) {
    http_response_code(429);
    echo json_encode([
        "status" => "error",
        "message" => "Too many enquiries sent recently. Please wait a few minutes or call +91 75502 53167."
    ]);
    exit();
}

$timestamps[] = $now;
@file_put_contents($rateFile, json_encode($timestamps), LOCK_EX);

// Recipient & Sender email addresses (configurable via Docker .env with cPanel fallback)
$to = getenv('MAIL_TO_ADDRESS') ?: "info@microreadymixconcrete.com, microconcrete21@gmail.com";
$fromAddress = getenv('MAIL_FROM_ADDRESS') ?: (getenv('MAIL_USERNAME') ?: "noreply@microreadymixconcrete.com");
$fromName = getenv('MAIL_FROM_NAME') ?: "Micro Ready-Mix Website";

// Email Subject
$subject = "New Concrete Enquiry from " . $name;
if (!empty($grade)) {
    $subject .= " - Grade " . $grade;
}

// Construct HTML Email Body
$emailContent = "
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333333; }
        .container { padding: 20px; border: 1px solid #dddddd; border-radius: 5px; max-width: 600px; }
        .header { background-color: #F78C2A; color: #ffffff; padding: 15px; font-size: 18px; font-weight: bold; border-radius: 5px 5px 0 0; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; }
        th, td { padding: 10px; border-bottom: 1px solid #dddddd; text-align: left; }
        th { background-color: #f2f2f2; width: 35%; }
        .footer { margin-top: 20px; font-size: 12px; color: #777777; border-top: 1px solid #dddddd; padding-top: 10px; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>Micro Ready-Mix Concrete - Enquiry Form Submission</div>
        <table>
            <tr>
                <th>Customer Name</th>
                <td>" . htmlspecialchars($name) . "</td>
            </tr>
            <tr>
                <th>Phone Number</th>
                <td>" . htmlspecialchars($phone) . "</td>
            </tr>
            <tr>
                <th>Email Address</th>
                <td>" . htmlspecialchars($email ? $email : 'Not provided') . "</td>
            </tr>
            <tr>
                <th>Required Grade</th>
                <td>" . htmlspecialchars($grade ? $grade : 'Not specified') . "</td>
            </tr>
            <tr>
                <th>Required Quantity</th>
                <td>" . ($quantity > 0 ? htmlspecialchars($quantity) . " Cubic Meters (Cu.m)" : 'Not specified') . "</td>
            </tr>
            <tr>
                <th>Delivery Address</th>
                <td>" . (!empty($address) ? nl2br(htmlspecialchars($address)) : 'Not specified') . "</td>
            </tr>
            <tr>
                <th>Enquiry Details</th>
                <td>" . (!empty($message) ? nl2br(htmlspecialchars($message)) : 'None') . "</td>
            </tr>
        </table>
        <div class='footer'>
            This email was automatically generated from the contact form on microreadymixconcrete.com.
        </div>
    </div>
</body>
</html>
";

// File Attachment handling
$fileAttached = false;
$boundary = md5(time());

// Setup main mail headers
$headers = "MIME-Version: 1.0" . "\r\n";
if (isset($_FILES['attachment']) && $_FILES['attachment']['error'] == UPLOAD_ERR_OK) {
    $headers .= "Content-Type: multipart/mixed; boundary=\"" . $boundary . "\"" . "\r\n";
    $headers .= "From: " . $fromName . " <" . $fromAddress . ">" . "\r\n";
    if (!empty($email)) {
        $headers .= "Reply-To: " . $email . "\r\n";
    }
    
    // Message part
    $body = "--" . $boundary . "\r\n";
    $body .= "Content-Type: text/html; charset=UTF-8" . "\r\n";
    $body .= "Content-Transfer-Encoding: 7bit" . "\r\n\r\n";
    $body .= $emailContent . "\r\n\r\n";

    // Attachment part
    $fileTmpPath = $_FILES['attachment']['tmp_name'];
    $fileName = $_FILES['attachment']['name'];
    $fileSize = $_FILES['attachment']['size'];
    $fileType = $_FILES['attachment']['type'];

    // 1. Check File Size (Max 10MB to prevent memory exhaustion and DoS)
    $maxFileSize = 10 * 1024 * 1024;
    if ($fileSize > $maxFileSize) {
        http_response_code(400);
        echo json_encode([
            "status" => "error",
            "message" => "File size exceeds the 10MB limit."
        ]);
        exit();
    }

    // 2. Validate File Extension (Whitelist only)
    $allowedExtensions = ['pdf', 'dwg', 'jpg', 'jpeg', 'png', 'doc', 'docx', 'xls', 'xlsx'];
    $fileExtension = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
    if (!in_array($fileExtension, $allowedExtensions)) {
        http_response_code(400);
        echo json_encode([
            "status" => "error",
            "message" => "Invalid file format. Allowed formats: PDF, DWG, DOC, DOCX, XLS, XLSX, JPG, JPEG, PNG."
        ]);
        exit();
    }

    // 3. Block Dangerous Execution Formats (Even if masqueraded)
    $blockedExtensions = ['php', 'html', 'htm', 'js', 'sh', 'exe', 'bat', 'cmd', 'jar', 'htaccess'];
    if (in_array($fileExtension, $blockedExtensions)) {
        http_response_code(400);
        echo json_encode([
            "status" => "error",
            "message" => "Script execution files are blocked."
        ]);
        exit();
    }

    $handle = fopen($fileTmpPath, "r");
    $content = fread($handle, $fileSize);
    fclose($handle);
    $encodedContent = chunk_split(base64_encode($content));

    $body .= "--" . $boundary . "\r\n";
    $body .= "Content-Type: " . $fileType . "; name=\"" . $fileName . "\"" . "\r\n";
    $body .= "Content-Disposition: attachment; filename=\"" . $fileName . "\"" . "\r\n";
    $body .= "Content-Transfer-Encoding: base64" . "\r\n\r\n";
    $body .= $encodedContent . "\r\n\r\n";
    $body .= "--" . $boundary . "--";
    
    $messageBody = $body;
} else {
    $headers .= "Content-Type: text/html; charset=UTF-8" . "\r\n";
    $headers .= "From: " . $fromName . " <" . $fromAddress . ">" . "\r\n";
    if (!empty($email)) {
        $headers .= "Reply-To: " . $email . "\r\n";
    }
    $messageBody = $emailContent;
}

// Attempt to send email
if (mail($to, $subject, $messageBody, $headers)) {
    http_response_code(200);
    echo json_encode([
        "status" => "success",
        "message" => "Thank you! Your enquiry has been received. Our team will contact you shortly."
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "An error occurred while sending your enquiry. Please contact us directly at +91 75502 53167."
    ]);
}
?>
