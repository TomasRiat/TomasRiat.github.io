import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import { routes, useTranslations, type Lang } from '@/i18n/ui';

export type Project = CollectionEntry<'projects'>;

export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects');
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Imagen principal: la portada, o la primera captura disponible. */
export function coverOf(p: Project) {
  return p.data.cover ?? p.data.gallery[0];
}

export type CardData = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  categoryLabel: string;
  kindLabel: string;
  statusLabel: string;
  status: string;
  featured: boolean;
  accent: string;
  stack: string[];
  demo?: string;
  live?: string;
  href: string;
  img?: { src: string; srcset: string; w: number; h: number };
};

export async function toCards(projects: Project[], lang: Lang): Promise<CardData[]> {
  const t = useTranslations(lang);
  const kinds = { client: t('work.client'), own: t('work.own'), partners: t('work.partners') } as const;
  return Promise.all(
    projects.map(async (p) => {
      const d = p.data;
      const c = coverOf(p);
      let img: CardData['img'];
      if (c) {
        const out = await getImage({ src: c, widths: [640, 960, 1440], format: 'webp', quality: 90 });
        img = {
          src: out.src,
          srcset: out.srcSet.attribute,
          w: c.width,
          h: c.height,
        };
      }
      return {
        slug: p.id,
        title: d.title[lang],
        tagline: d.tagline[lang],
        category: d.category,
        categoryLabel: t(`cat.${d.category}`),
        kindLabel: kinds[d.kind],
        status: d.status,
        statusLabel: t(`status.${d.status}`),
        featured: d.featured,
        accent: d.accent,
        stack: d.stack,
        demo: d.demo,
        live: d.live,
        href: routes.project[lang](p.id),
        img,
      };
    }),
  );
}

export async function getStats() {
  const ps = await getProjects();
  return {
    projects: ps.length,
    demos: ps.filter((p) => p.data.demo).length,
    prod: ps.filter((p) => p.data.status === 'production').length,
  };
}
