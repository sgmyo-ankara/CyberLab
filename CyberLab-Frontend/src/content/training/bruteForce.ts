export const bruteForce = {
  slug: 'brute-force',
  title: 'Brute Force – Dijital Kapıları Omuzlamak',
  level: 'Beginner',
  readTime: '20 min',

  sections: [
    {
      type: 'text',
      content: `
Brute Force saldırısını, evinizin kapısını binlerce anahtarla tek tek denemeye benzetebiliriz.
İlk anahtar açabilir, sonuncusu da… ama kapının açılacağı kesindir.

Siber güvenlik dünyasında zarif bir açık bulamayan saldırganlar,
bu kaba ama etkili yöntemi kullanır.
      `
    },

    {
      type: 'text',
      content: `
Brute Force, bir kimlik doğrulama mekanizmasını
deneme–yanılma yöntemiyle aşmayı hedefler.

Bu saldırı türü yazılım hatasına değil,
matematiksel olasılıklara ve işlem hızına dayanır.
      `
    },

    {
      type: 'list',
      items: [
        'Klasik Brute Force: Tüm karakter kombinasyonları sırayla denenir',
        'Dictionary Attack: En sık kullanılan şifre listeleri kullanılır',
        'Gerçek sızıntılardan elde edilen wordlist’ler başarı oranını artırır'
      ]
    },

    {
      type: 'text',
      content: `
Bu saldırıların güvenli ortamda test edilmesi için
siber güvenlik uzmanları çeşitli araçlar kullanır.
      `
    },

    {
      type: 'code',
      language: 'bash',
      content: `hydra -l admin -P /usr/share/wordlists/rockyou.txt ssh://192.168.1.50`
    },

    {
      type: 'text',
      content: `
Bu komut, admin kullanıcısı için
rockyou.txt içindeki şifreleri SSH servisi üzerinden dener.
      `
    },

    {
      type: 'list',
      items: [
        'Account Lockout Policy ile hesap kilitleme',
        'Rate Limiting ile istek sınırlandırma',
        'Progressive Delay ile deneme hızını düşürme',
        '2FA / MFA ile ikinci doğrulama katmanı ekleme',
        'CAPTCHA ile botları engelleme'
      ]
    },

    {
      type: 'warning',
      content: 'Bu teknikler yalnızca yetkili ve eğitim amaçlı ortamlarda kullanılmalıdır.'
    },

    {
      type: 'lab',
      template: 'dvwa',
      text: 'Brute Force konusunu DVWA lab ortamında pratik et'
    }
  ]
};
