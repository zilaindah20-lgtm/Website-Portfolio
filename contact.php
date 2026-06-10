<?php

$host = "localhost";
$user = "root";
$pass = "";
$db   = "portfolio";

// koneksi
$conn = new mysqli($host, $user, $pass, $db);

// cek koneksi
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// ambil data
$name = $_POST['name'];
$email = $_POST['email'];
$message = $_POST['message'];

// insert ke database
$sql = "INSERT INTO messages (name, email, message)
        VALUES ('$name', '$email', '$message')";

if ($conn->query($sql) === TRUE) {
    echo "<script>
            alert('Message sent successfully!');
            window.location.href = 'index.html#contact';
          </script>";
} else {
    echo "Error: " . $conn->error;
}

$conn->close();
?>