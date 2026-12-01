<?php
$email = trim($_POST['email' ?? ""]);
$jelszo = trim($_POST['jelszo'] ?? "");

$host = "localhost";
$user = "root";
$password = "root";
$dbname = "minigames";

$conn = new mysqli($host, $user, $password, $dbname);

if ($conn->connect_error) {
    die("Kapcsolódási hiba: " . $conn->connect_error);
}

$sql = "INSERT INTO profil (email, password) VALUES ('$email', '$jelszo')";

if ($conn->query($sql) === TRUE) {
    echo "Sikeres regisztráció! <a href='main.php'>Vissza</a>";
} else {
    echo "Hiba: " . $sql . "<br>" . $conn->error;
}

$conn->close();
?>