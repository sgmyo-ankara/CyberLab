export const zeroTrust = {
  slug: 'zero-trust',
  title: 'Zero Trust – Dijital Dünyanın “Kimlik Soran” Muhafızı',
  level: 'Intermediate',
  readTime: '25 min',

  sections: [
    {
      type: 'text',
      content: `
Geleneksel siber güvenlik anlayışı, orta çağ kaleleri gibiydi.
Dışarıyı tehlikeli, içeriyi güvenli kabul ederdi.

Ancak uzaktan çalışma, bulut sistemleri ve mobil cihazlar
bu kale mantığını tamamen yıktı.

Zero Trust felsefesi bu noktada ortaya çıktı:
"Asla güvenme, her zaman doğrula."
      `
    },

    {
      type: 'text',
      content: `
Zero Trust bir ürün değil, bir güvenlik mimarisidir.
Ağın içinde veya dışında olmanın hiçbir önemi yoktur.

Her erişim isteği, her kaynak talebi
yeniden doğrulanmak zorundadır.
      `
    },

    {
      type: 'list',
      items: [
        'Varsayılan güven yoktur',
        'Her erişim isteği doğrulanır',
        'Kimlik, cihaz ve bağlam birlikte değerlendirilir'
      ]
    },

    {
      type: 'text',
      content: `
Zero Trust mimarisini ayakta tutan üç temel direk vardır.
Bu üç kural uygulanmadan Zero Trust’tan bahsedilemez.
      `
    },

    {
      type: 'list',
      items: [
        'Sürekli Doğrulama (Continuous Verification)',
        'En Az Yetki İlkesi (Least Privilege Access)',
        'İhlal Varsayımı (Assume Breach)'
      ]
    },

    {
      type: 'text',
      content: `
Sürekli Doğrulama, kullanıcının sadece giriş anında değil
oturum boyunca izlenmesini ifade eder.

Konum değişti mi?
Cihaz güvenilir mi?
Davranış anormal mi?
      `
    },

    {
      type: 'text',
      content: `
En Az Yetki İlkesi, bir kullanıcının yalnızca işini yapması
için gerekli minimum yetkiye sahip olmasını savunur.

Bir hesap ele geçirilse bile,
saldırganın hareket alanı ciddi şekilde kısıtlanır.
      `
    },

    {
      type: 'text',
      content: `
İhlal Varsayımı yaklaşımı ise en gerçekçi bakış açısıdır:

"Sistemim zaten ihlal edildi,
saldırgan şu an içeride ne yapabilir?"
      `
    },

    {
      type: 'list',
      items: [
        'Micro-segmentation ile ağ bölünür',
        'Yan hareketler (Lateral Movement) engellenir',
        'Her servis ayrı bir güvenlik sınırıyla korunur'
      ]
    },

    {
      type: 'text',
      content: `
Zero Trust lab ortamlarında da test edilebilir.

Bu senaryolarda kimlik doğrulama,
yetkilendirme ve ağ segmentasyonu birlikte çalışır.
      `
    },

    {
      type: 'list',
      items: [
        'IAM sistemleri (Microsoft Entra ID, Okta)',
        'MFA (Telefon, uygulama veya donanım anahtarı)',
        'Micro-segmentation (VLAN, Firewall kuralları)',
        'Jump Host üzerinden kontrollü erişim'
      ]
    },

    {
      type: 'code',
      language: 'bash',
      content: `
# Jump Host üzerinden sadece belirli porttan SSH erişimi
ssh user@jump-host -p 2222
      `
    },

    {
      type: 'text',
      content: `
Zero Trust özellikle modern tehditlerin yoğunlaştığı
uzaktan çalışma ve bulut ortamlarında kritik hale gelmiştir.
      `
    },

    {
      type: 'list',
      items: [
        'Uzaktan çalışma modelleri',
        'Bulut servisleri (AWS, Azure, GCP)',
        'Hibrit ağ yapıları'
      ]
    },

    {
      type: 'warning',
      content:
        'Zero Trust, tek başına bir araç değil; tüm sistemlere yayılan bir mimaridir.'
    },

    {
      type: 'lab',
      template: 'zero-trust-lab',
      text: 'Zero Trust mimarisini mikro-segmente lab ortamında test et'
    }
  ]
};
