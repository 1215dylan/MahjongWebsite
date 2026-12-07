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
// 整理要儲存的資料
$data = [
    "time" => date("c"),
    "name" => trim($_POST["name"]),
    "email" => trim($_POST["email"]),
    "experience" => $_POST["experience"],
    "favorite" => $_POST["favorite"],
    "feedback" => trim($_POST["feedback"])
];

// 存在網站資料夾的上一層，避免訪客直接透過網址下載
$file = dirname(__DIR__) . "/mahjong-feedback.jsonl";

// 每次送出新增一行，不覆蓋之前的資料
$json = json_encode(
    $data,
    JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE
);

if (
    $json === false ||
    file_put_contents(
        $file,
        $json . PHP_EOL,
        FILE_APPEND | LOCK_EX
    ) === false
) {
    http_response_code(500);
    exit("Unable to save feedback. Please try again.");
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Feedback Received</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body>
  <h1>Thank you for your feedback!</h1>
  <p>Your form was submitted successfully.</p>
  <a href="index.html">Back to Home</a>
</body>
</html>