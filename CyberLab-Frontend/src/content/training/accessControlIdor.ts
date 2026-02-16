export const accessControlIdor = {
  slug: 'access-control-idor',
  title: 'Erişim Kontrolü & IDOR – Yetkilerin Sınırında',
  level: 'Intermediate',
  readTime: '30 min',

  sections: [
    {
      type: 'text',
      content: `
Bir otelde kaldığınızı düşünün.
Oda kartınız sadece kendi odanızı açar.

Erişim Kontrolü (Access Control),
kimin hangi kaynağa erişebileceğini
belirleyen temel güvenlik mekanizmasıdır.

Bu mekanizma bozulursa,
saldırgan başkalarının verilerine ulaşabilir.
      `
    },

    {
      type: 'text',
      content: `
Erişim kontrolü sistemleri farklı modellere dayanır.
Her model, farklı seviyede esneklik ve güvenlik sunar.
      `
    },

    {
      type: 'list',
      items: [
        'RBAC – Role Based Access Control',
        'ABAC – Attribute Based Access Control',
        'MAC – Mandatory Access Control',
        'DAC – Discretionary Access Control'
      ]
    },

    {
      type: 'text',
      content: `
RBAC modelinde yetkiler kullanıcılara değil rollere atanır.
ABAC ise erişimi bağlam ve özniteliklere göre belirler.

MAC askeri seviyede katıdır,
DAC ise dosya sahibine kontrol verir.
      `
    },

    {
      type: 'text',
      content: `
Erişim kontrolü yanlış kurgulanırsa
Broken Access Control ortaya çıkar.

Bu, modern web uygulamalarındaki
en yaygın güvenlik açıklarından biridir.
      `
    },

    {
      type: 'list',
      items: [
        'Dikey Yetki Yükseltme (Vertical Privilege Escalation)',
        'Yatay Yetki Yükseltme (Horizontal Privilege Escalation)'
      ]
    },

    {
      type: 'text',
      content: `
IDOR (Insecure Direct Object Reference),
Broken Access Control’ün en sinsi örneklerinden biridir.

Sadece URL veya parametre değiştirerek
başkasına ait verilere erişilebilir.
      `
    },

    {
      type: 'text',
      content: `
Bir fatura görüntüleme ekranında:

invoice.php?id=850

Eğer kullanıcı bu değeri değiştirip
başkasının faturasını görebiliyorsa,
sistemde IDOR vardır.
      `
    },

    {
      type: 'code',
      language: 'php',
      content: `
❌ Vulnerable
$id = $_GET['id'];
$query = "SELECT * FROM invoices WHERE id = " . $id;
      `
    },

    {
      type: 'code',
      language: 'php',
      content: `
✅ Secure
$id = $_GET['id'];
$user_id = $_SESSION['user_id'];
$query = "SELECT * FROM invoices WHERE id = ? AND owner_id = ?";
      `
    },

    {
      type: 'list',
      items: [
        'Deny by Default yaklaşımı',
        'Sunucu taraflı yetkilendirme',
        'UUID kullanımı',
        'Frontend’e güvenmeme'
      ]
    },

    {
      type: 'warning',
      content:
        'Yetkilendirme kontrolleri asla frontend tarafında yapılmamalıdır.'
    },

    {
      type: 'lab',
      template: 'idor-lab',
      text: 'IDOR ve Broken Access Control açıklarını lab ortamında test et'
    }
  ]
};
