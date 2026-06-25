# API Logics: Contact Inquiry Email Handler

This document outlines the API specifications for the contact form backend.

---

## Endpoint: Contact Submission

* **URL Path:** `/api/contact.php`
* **Method:** `POST`
* **Content-Type:** `multipart/form-data` (Supports file uploads) or `application/json`

### Request Payload

* **POST Parameters**:
  * `name`: string (Required)
  * `phone`: string (Required)
  * `email`: string (Optional)
  * `grade`: string (Optional)
  * `quantity`: float (Optional)
  * `address`: string (Optional)
  * `message`: string (Optional)
  * `attachment`: file binary (Optional, e.g., PDF or DWG drawing)

### Server Side Validations & Security Rules

1. **Request Verification**: Checks method is strictly `POST`.
2. **Input Sanitization**: Strip tags and filter inputs to prevent HTML/Script Injection (XSS).
3. **Required Parameters**: Validates that name and phone fields are present.
4. **File Size Check**: Restricts attachments to a maximum of `10MB` to prevent memory exhaustion / DoS.
5. **Extension Whitelist**: Limits uploads to safe document and image formats: `.pdf`, `.dwg`, `.jpg`, `.jpeg`, `.png`, `.doc`, `.docx`, `.xls`, `.xlsx`.
6. **Malicious Script Blocking**: Directly rejects and exits if executable scripts (e.g. `.php`, `.js`, `.exe`, `.htaccess`) are masqueraded.
7. **Ephemeral File Storage**: Uploaded files are processed inside PHP's temporary system folder, read as memory buffers for base64 compilation, and instantly discarded. Files are **never** saved inside a public web-accessible directory.

### Mail Trigger Logic

The script uses PHP's native `mail()` function (or configured SMTP) to dispatch an HTML email.

* **Recipient:** `info@microreadymixconcrete.com`
* **Subject:** `New Ready-Mix Concrete Enquiry - M25 (15.5 Cu.m)`
* **Body:** Clean HTML table formatting representing the request fields.

### JSON Response Codes

#### Success Response (200 OK)
```json
{
  "status": "success",
  "message": "Thank you! Your enquiry has been received. Our team will contact you shortly."
}
```

#### Client Error Response (400 Bad Request)
```json
{
  "status": "error",
  "message": "Missing required fields or invalid input data."
}
```

#### Server Error Response (500 Internal Server Error)
```json
{
  "status": "error",
  "message": "Failed to send enquiry due to a server error. Please try calling us directly."
}
```
