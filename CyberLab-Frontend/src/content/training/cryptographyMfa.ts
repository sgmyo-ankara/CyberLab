export const cryptographyMfa = {
  slug: 'cryptography-mfa',
  title: 'Kriptografi & MFA – Sırları Saklama Sanatı',
  level: 'Beginner',
  readTime: '30 min',

  sections: [
    {
      type: 'text',
      content: `
Kriptografi, veriyi gizlemek veya
doğruluğunu garanti etmek için kullanılır.

En çok karıştırılan iki kavram:
Encryption ve Hashing.
      `
    },
    {
      type: 'list',
      items: [
        'Encryption – Geri döndürülebilir',
        'Hashing – Tek yönlü'
      ]
    },
    {
      type: 'text',
      content: `
Şifreleme (Encryption),
veriyi gizlemek için kullanılır.
      `
    },
    {
      type: 'list',
      items: [
        'AES – Simetrik şifreleme',
        'RSA – Asimetrik şifreleme'
      ]
    },
    {
      type: 'text',
      content: `
Hashing, veriden eşsiz bir parmak izi üretir.
Asla geri döndürülemez.
      `
    },
    {
      type: 'text',
      content: `
Rainbow Table saldırıları,
önceden hesaplanmış hash listeleri kullanır.
      `
    },
    {
      type: 'text',
      content: `
Salting, hash öncesi veriye
rastgele karakterler ekleyerek
bu saldırıları boşa çıkarır.
      `
    },
    {
      type: 'text',
      content: `
MFA (Multi-Factor Authentication),
tek bir güvenlik katmanına güvenmemektir.
      `
    },
    {
      type: 'list',
      items: [
        'Bildiğiniz bir şey (şifre)',
        'Sahip olduğunuz bir şey (telefon)',
        'Olduğunuz bir şey (biyometri)'
      ]
    },
    {
      type: 'lab',
      template: 'hashcat-lab',
      text: 'Hash kırma ve MFA etkisini lab ortamında gözlemle'
    }
  ]
};
