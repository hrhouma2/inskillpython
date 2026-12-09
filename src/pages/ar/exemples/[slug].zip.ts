import type { APIRoute } from 'astro';
import { archivePaths, createArchive } from '../../../lib/archive';
export const getStaticPaths = () => archivePaths('ar');
export const GET: APIRoute = ({ props }) => createArchive(props.lesson);
