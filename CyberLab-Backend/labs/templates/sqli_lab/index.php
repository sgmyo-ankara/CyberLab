<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>SQLite SQL Injection Lab</title>
    <link rel="stylesheet" href="https://bootswatch.com/4/cyborg/bootstrap.min.css">
</head>
<body class="container mt-5">

<h1 class="text-center mb-4">🔍 SQLite SQL Injection Eğitim Laboratuvarı</h1>

<div class="card p-4">
    <form method="GET">
        <label>Kullanıcı ID:</label>
        <input type="text" name="id" class="form-control" placeholder="Örn: 1">
        <button class="btn btn-info mt-3" type="submit">Sorgula</button>
    </form>
</div>

<?php

// SQLite veritabanını aç
$db = new SQLite3('/app/database.db');

// SQL Injection ZAFİYETİ (bilerek)
if(isset($_GET['id'])) {
    $id = $_GET['id'];

    // BİLEREK GÜVENSİZ → doğrudan kullanıcı girdisi ekleniyor
    $query = "SELECT * FROM users WHERE id = $id";

    echo "<div class='alert alert-warning mt-4'>
            <b>Çalıştırılan Sorgu:</b> $query
          </div>";

    $results = $db->query($query);

    echo "<table class='table table-bordered table-dark mt-3'>
            <tr><th>ID</th><th>Username</th><th>Password</th></tr>";

    while ($row = $results->fetchArray(SQLITE3_ASSOC)) {
        echo "<tr>
                <td>{$row['id']}</td>
                <td>{$row['username']}</td>
                <td>{$row['password']}</td>
              </tr>";
    }

    echo "</table>";
}

?>

</body>
</html>
