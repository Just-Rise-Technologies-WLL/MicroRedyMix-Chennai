<?php
// Set response headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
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
if (strpos($_SERVER['CONTENT_TYPE'], 'application/json') !== false) {
    $inputRaw = file_get_contents("php://input");
    $data = json_decode($inputRaw, true);
} else {
    $data = $_POST;
}

if (!$data) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Empty or invalid request data."
    ]);
    exit();
}

// Extract and sanitize inputs
$name = isset($data['name']) ? strip_tags(trim($data['name'])) : '';
$email = isset($data['email']) ? filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL) : '';
$phone = isset($data['phone']) ? strip_tags(trim($data['phone'])) : '';
$grade = isset($data['grade']) ? strip_tags(trim($data['grade'])) : '';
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
