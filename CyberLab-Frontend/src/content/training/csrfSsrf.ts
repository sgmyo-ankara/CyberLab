export const csrfSsrf = {
  slug: 'csrf-ssrf',
  title: 'CSRF & SSRF – Sahte İsteklerin Gücü',
  level: 'Intermediate',
  readTime: '25 min',

  sections: [
    {
      type: 'text',
      content: `
CSRF (Cross-Site Request Forgery), 
kullanıcının açık olan oturumunu kullanarak
onun adına işlem yaptırma saldırısıdır.
      `
    },
    {
      type: 'text',
      content: `
Bir bankada sıradayken elinize fark etmeden
bir kağıt tutuşturulduğunu düşünün.
Veznedar imzaya bakar ve işlemi yapar.

CSRF tam olarak budur.
      `
    },
    {
      type: 'list',
      items: [
        'Şifre değiştirme',
        'Para transferi',
        'E-posta güncelleme'
      ]
    },
    {
      type: 'text',
      content: `
Tarayıcı, kullanıcının oturumu açık olduğu için
Session Cookie’leri otomatik olarak ekler
ve sunucu isteği meşru kabul eder.
      `
    },
    {
      type: 'list',
      items: [
        'CSRF Token kullanımı',
        'SameSite Cookie ayarı',
        'GET ile state değiştirmemek'
      ]
    },
    {
      type: 'warning',
      content: 'GET istekleriyle işlem yapan endpointler CSRF için risklidir.'
    },
    {
      type: 'text',
      content: `
SSRF (Server-Side Request Forgery),
kullanıcı yerine sunucunun kandırılmasıdır.

Sunucu, saldırgan adına
kendi iç ağına istek atar.
      `
    },
    {
      type: 'text',
      content: `
Özellikle bulut ortamlarında
169.254.169.254 adresi kritik bir hedeftir.
      `
    },
    {
      type: 'list',
      items: [
        'Cloud metadata sızıntısı',
        'İç ağ keşfi',
        'Firewall bypass'
      ]
    },
    {
      type: 'list',
      items: [
        'Whitelist URL kullanımı',
        'İç IP erişimini engelleme',
        'DNS ve IP doğrulama'
      ]
    },
    {
      type: 'lab',
      template: 'csrf-ssrf-lab',
      text: 'CSRF ve SSRF açıklarını lab ortamında test et'
    }
  ]
};
