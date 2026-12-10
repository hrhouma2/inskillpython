import type {APIRoute} from 'astro';
import {extraLocales} from '../../../lib/locale-packs';
import {localeInfo} from '../../../lib/i18n';
import {archivePaths,createArchive} from '../../../lib/archive';
export async function getStaticPaths() { return (await Promise.all(extraLocales.map(async locale => (await archivePaths(locale)).map(item => ({params:{...item.params,lang:localeInfo[locale].prefix.slice(1)},props:item.props}))))).flat(); }
export const GET: APIRoute=({props})=>createArchive(props.lesson);
