export const localeInfo = {
  fr: { prefix: '', label: 'Français', short: 'FR', og: 'fr_FR', image: '/og.png', imageAlt: 'InSkill Python — Apprenez Python, une ligne à la fois.' },
  ar: { prefix: '/ar', label: 'العربية', short: 'العربية', og: 'ar_AR', image: '/og-ar.png', imageAlt: 'InSkill Python — تعلّم بايثون سطرًا بعد سطر.' },
  'pt-BR': { prefix: '/pt-br', label: 'Português (BR)', short: 'PT-BR', og: 'pt_BR', image: '/og-pt-br.png', imageAlt: 'InSkill Python — Aprenda Python, uma linha de cada vez.' },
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
