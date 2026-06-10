<?php

$conn = mysqli_connect(
"localhost",
"root",
"",
"portfolio"
);

if(!$conn){
die("koneksi gagal");
}