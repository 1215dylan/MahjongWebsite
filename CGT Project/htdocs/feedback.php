<?php
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    exit("Please submit the feedback form.");
}

$fields = ["name", "email", "experience", "favorite", "feedback"];

foreach ($fields as $field) {
    if (!isset($_POST[$field]) ||
        !is_string($_POST[$field]) ||
        trim($_POST[$field]) === "") {
        http_response_code(400);
        exit("Please complete all fields.");
    }
}

if (!filter_var($_POST["email"], FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    exit("Please enter a valid email address.");
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Feedback Received</title>
</head>
<body>
  <h1>Thank you for your feedback!</h1>
  <p>Your form was submitted successfully.</p>
  <a href="index.html">Back to Home</a>
</body>
</html>