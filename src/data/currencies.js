// src/data/currencies.js
// Currency list with code, label, and flag emoji (simplified)
const currencies = [
  { code: 'USD', label: '🇺🇸 USD — US Dollar', flag: '🇺🇸' },
  { code: 'GBP', label: '🇬🇧 GBP — British Pound', flag: '🇬🇧' },
  { code: 'CAD', label: '🇨🇦 CAD — Canadian Dollar', flag: '🇨🇦' },
  { code: 'AUD', label: '🇦🇺 AUD — Australian Dollar', flag: '🇦🇺' },
  { code: 'NZD', label: '🇳🇿 NZD — New Zealand Dollar', flag: '🇳🇿' },
  // EUR variants and base
  { code: 'EUR', label: '🇪🇺 EUR — Euro (General)', flag: '🇪🇺' },
  { code: 'EUR-DE', label: '🇩🇪 EUR — Euro (Germany)', flag: '🇩🇪' },
  { code: 'EUR-FR', label: '🇫🇷 EUR — Euro (France)', flag: '🇫🇷' },
  { code: 'EUR-IE', label: '🇮🇪 EUR — Euro (Ireland)', flag: '🇮🇪' },
  // APAC/Other
  { code: 'SGD', label: '🇸🇬 SGD — Singapore Dollar', flag: '🇸🇬' },
  { code: 'BDT', label: '🇧🇩 BDT — Bangladeshi Taka', flag: '🇧🇩' },
  { code: 'INR', label: '🇮🇳 INR — Indian Rupee', flag: '🇮🇳' },
];

export default currencies;