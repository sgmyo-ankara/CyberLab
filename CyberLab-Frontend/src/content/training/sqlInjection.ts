export const sqlInjection = {
  slug: 'sql-injection',
  title: 'SQL Injection – Veritabanıyla Fısıldaşmak',
  level: 'Beginner',
  readTime: '25 min',

  sections: [
    {
      type: 'text',
      content: `
Bir web sitesine veri girdiğinizde, bu bilgi arka planda veritabanına bir sorgu olarak iletilir.
Normal şartlarda uygulama, kullanıcıdan gelen veriyi yalnızca arama veya doğrulama amacıyla kullanır.

Ancak saldırgan, veri beklenen bir alana doğrudan SQL komutları yazarsa,
uygulamanın kontrolü veritabanının eline geçer.
      `
    },

    {
      type: 'text',
      content: `
SQL Injection (SQLi), kullanıcı girdilerinin filtrelenmeden
SQL sorgularına eklenmesi sonucu ortaya çıkan kritik bir güvenlik açığıdır.

Bu açık sayesinde saldırgan,
sorgunun mantığını tamamen değiştirebilir.
      `
    },

    {
      type: 'text',
      content: `
Normal bir giriş ekranında çalışan sorgu şu şekildedir:

SELECT * FROM users WHERE username = 'admin' AND password = 'password123';

Saldırgan şifre alanına şu ifadeyi girer:

' OR '1'='1

Bu durumda sorgu her zaman doğru döner ve kimlik doğrulama atlanır.
      `
    },

    {
      type: 'list',
      items: [
        'Classic SQLi: Hata mesajları üzerinden keşif yapılır',
        'Union Based SQLi: UNION SELECT ile tablo ve veri çekilir',
        'Error Based SQLi: Veritabanı hataları bilgi sızdırır',
        'Automated SQLi: SQLMap gibi araçlarla süreç otomatikleştirilir'
      ]
    },

    {
      type: 'code',
      language: 'bash',
      content: `sqlmap -u "http://testsite.com/products.php?id=10" --dbs`
    },

    {
      type: 'text',
      content: `
Bu komut, hedef URL üzerindeki parametrenin
SQL Injection zafiyeti içerip içermediğini test eder
ve başarılı olursa veritabanı isimlerini listeler.
      `
    },

    {
      type: 'text',
      content: `
Bir yazılımcı için en kritik konu,
veri ile komutu kesin çizgilerle ayırmaktır.
Aksi halde uygulama doğrudan saldırıya açık hale gelir.
      `
    },

    {
      type: 'code',
      language: 'php',
      content: `
$id = $_GET['id'];
$query = "SELECT username FROM users WHERE id = " . $id;
$result = mysqli_query($conn, $query);
      `
    },

    {
      type: 'code',
      language: 'php',
      content: `
$id = $_GET['id'];
$stmt = $conn->prepare("SELECT username FROM users WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();
      `
    },

    {
      type: 'list',
      items: [
        'Prepared Statements kullan',
        'Girdi doğrulaması yap',
        'Veritabanı yetkilerini minimumda tut',
        'WAF ile saldırı imzalarını engelle'
      ]
    },

    {
      type: 'warning',
      content: 'SQL Injection testleri yalnızca yetkili ve eğitim amaçlı sistemlerde yapılmalıdır.'
    },

    {
      type: 'lab',
      template: 'dvwa',
      text: 'SQL Injection konusunu DVWA lab ortamında pratik et'
    }
  ]
};
