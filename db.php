<?php
$host = "sql310.byethost10.com";
$user = "b10_42425386";
$password = "230707";
$database = "b10_42425386_ramya_clinic";

$conn = mysqli_connect($host, $user, $password, $database);

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
?>