export const socialEngineering = {
  slug: 'social-engineering',
  title: 'Sosyal Mühendislik & Phishing – İnsan Psikolojisini Hacklemek',
  level: 'Beginner',
  readTime: '30 min',

  sections: [
    {
      type: 'text',
      content: `
Siber güvenlikte en zayıf halka
her zaman insandır.
      `
    },
    {
      type: 'text',
      content: `
Sosyal mühendislik,
insanları manipüle ederek
bilgi sızdırmayı hedefler.
      `
    },
    {
      type: 'list',
      items: [
        'Korku ve aciliyet',
        'Merak',
        'Yardımseverlik',
        'Güven'
      ]
    },
    {
      type: 'text',
      content: `
Phishing, sosyal mühendisliğin
en yaygın saldırı türüdür.
      `
    },
    {
      type: 'list',
      items: [
        'Bulk Phishing',
        'Spear Phishing',
        'Whaling',
        'Vishing',
        'Smishing'
      ]
    },
    {
      type: 'text',
      content: `
Sahte giriş sayfaları,
gerçek sitelerin birebir kopyası olabilir.
      `
    },
    {
      type: 'list',
      items: [
        'URL kontrolü',
        'Kaynağı sorgulama',
        'Acele etmemek',
        'MFA kullanımı'
      ]
    },
    {
      type: 'lab',
      template: 'phishing-awareness-lab',
      text: 'Phishing senaryolarını analiz et'
    }
  ]
};
