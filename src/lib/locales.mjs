export const localeInfo = {
  fr: { prefix: '', label: 'Français', short: 'FR', og: 'fr_FR', image: '/og.png', imageAlt: 'InSkill Python — Apprenez Python, une ligne à la fois.' },
  ar: { prefix: '/ar', label: 'العربية', short: 'العربية', og: 'ar_AR', image: '/og-ar.png', imageAlt: 'InSkill Python — تعلّم بايثون سطرًا بعد سطر.' },
  'pt-BR': { prefix: '/pt-br', label: 'Português (BR)', short: 'PT-BR', og: 'pt_BR', image: '/og-pt-br.png', imageAlt: 'InSkill Python — Aprenda Python, uma linha de cada vez.' },
  en: { prefix: '/en', label: 'English', short: 'EN', og: 'en_US', image: '/og-international.png', imageAlt: 'InSkill Python — learn, practise and build.' },
  es: { prefix: '/es', label: 'Español', short: 'ES', og: 'es_ES', image: '/og-international.png', imageAlt: 'InSkill Python — aprende, practica y construye.' },
  hi: { prefix: '/hi', label: 'हिन्दी', short: 'हिन्दी', og: 'hi_IN', image: '/og-international.png', imageAlt: 'InSkill Python — सीखें, अभ्यास करें और बनाएँ।' },
  'zh-Hans': { prefix: '/zh-hans', label: '简体中文', short: '中文', og: 'zh_CN', image: '/og-international.png', imageAlt: 'InSkill Python — 学习、练习、创造。' },
  id: { prefix: '/id', label: 'Bahasa Indonesia', short: 'ID', og: 'id_ID', image: '/og-international.png', imageAlt: 'InSkill Python — belajar, berlatih, dan berkarya.' },
  bn: { prefix: '/bn', label: 'বাংলা', short: 'বাংলা', og: 'bn_BD', image: '/og-international.png', imageAlt: 'InSkill Python — শিখুন, অনুশীলন করুন ও তৈরি করুন।' },
};

/** @param {string} pathname */
export function basePath(pathname) {
  for (const { prefix } of Object.values(localeInfo)) {
    if (prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))) return pathname.slice(prefix.length) || '/';
  }
  return pathname;
}

/** @param {string} pathname */
export function localeForPath(pathname) {
  return Object.entries(localeInfo).find(([, { prefix }]) => prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`)))?.[0] ?? 'fr';
}
