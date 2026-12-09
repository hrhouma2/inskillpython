import type { CollectionEntry } from 'astro:content';

export const sections = {
  guides: {
    name: 'Guides Python',
    title: 'Les idées reliées, sur une grande fiche.',
    description: 'Retrouvez les fondamentaux de Python 3 dans un guide complet en français. Syntaxe, structures, fonctions, modules, exceptions et bibliothèque standard.',
    intro: 'Une référence à garder ouverte pendant que vous codez. Utilisez le sommaire pour retrouver une notion, puis essayez son exemple.',
  },
  cours: {
    name: 'Cours Python',
    title: 'Apprendre Python, étape par étape.',
    description: 'Un parcours gratuit en français pour apprendre Python. Installation, variables, conditions, boucles, listes et fonctions avec du code à essayer.',
    intro: 'Commencez par les fondations. Chaque leçon explique une notion, montre un exemple et vous donne une petite chose à construire.',
  },
  tutoriels: {
    name: 'Tutoriels Python',
    title: 'Une question. Du code qui répond.',
    description: 'Des tutoriels Python en français pour lire des CSV, manipuler des fichiers et résoudre les erreurs courantes, avec exemples et résultats attendus.',
    intro: 'Un problème concret, les étapes pour le résoudre et un exemple que vous pouvez adapter à votre projet.',
  },
  exercices: {
    name: 'Exercices Python',
    title: 'C’est en codant qu’on apprend.',
    description: 'Pratiquez Python avec des exercices progressifs sur les boucles for. Indices, résultats attendus et corrigés expliqués disponibles gratuitement.',
    intro: 'Essayez d’abord. Dépliez un indice quand vous en avez besoin, puis comparez votre raisonnement avec le corrigé.',
  },
};

export function lessonUrl(lesson: CollectionEntry<'lessons'>) {
  return `/${lesson.data.category}/${lesson.id}/`;
}
