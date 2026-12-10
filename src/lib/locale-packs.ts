import en from './translations/en/extras.json';
import es from './translations/es/extras.json';
import hi from './translations/hi/extras.json';
import zh from './translations/zh-hans/extras.json';
import id from './translations/id/extras.json';
import bn from './translations/bn/extras.json';
import { localeInfo } from './locales.mjs';

export const localePacks = { en, es, hi, 'zh-Hans': zh, id, bn };
export type ExtraLocale = keyof typeof localePacks;
export const extraLocales = Object.keys(localePacks) as ExtraLocale[];
export const extraLocalePaths = () => extraLocales.map(locale => ({ params: { lang: localeInfo[locale].prefix.slice(1) }, props: { locale } }));
