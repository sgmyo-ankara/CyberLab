<?php
$db = new PDO('sqlite:/app/database.db');

$message = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $user = $_POST["username"];
    $pass = $_POST["password"];

    // BİLEREK ZAFİYET: Parametre bağlama yok → SQL Injection mümkün
    $sql = "SELECT * FROM users WHERE username = '$user' AND password = '$pass'";

    $result = $db->query($sql)->fetch(PDO::FETCH_ASSOC);

    if ($result) {
        // Başarılı giriş → flag döndür
        $flag = $db->query("SELECT value FROM flags LIMIT 1")->fetchColumn();
        $message = "<div class='alert alert-success'>Login başarılı!<br><b>FLAG:</b> $flag</div>";
    } else {
        $message = "<div class='alert alert-danger'>Giriş başarısız!</div>";
    }
}
?>

<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>SQL Injection Login Lab</title>
    <link rel="stylesheet" href="https://bootswatch.com/4/cyborg/bootstrap.min.css">
</head>
<body class="p-5">

<div class="container">
    <h2 class="text-info">🔐 SQL Injection Login Challenge</h2>
    <p class="text-muted">SQL Injection kullanarak giriş yapmayı deneyin.</p>

    <form method="POST" class="mt-4">
        <div class="form-group">
            <label>Kullanıcı Adı</label>
            <input type="text" name="username" class="form-control" placeholder="admin">
        </div>

        <div class="form-group">
            <label>Şifre</label>
            <input type="password" name="password" class="form-control" placeholder="********">
        </div>

        <button class="btn btn-primary mt-3">Giriş Yap</button>
    </form>

    <div class="mt-4">
        <?= $message ?>
    </div>
</div>

</body>
</html>
