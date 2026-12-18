import type { CharId } from './characters/types';
import type { Background, Costume } from './engine/script';

/**
 * Compilations (built with scripts/compilation.mjs from already-rendered chapters; only chapters already on YouTube).
 * `text` = big words on the thumbnail (use \n for two lines), `badge` = duration pill.
 */
export type Compilation = {
  id: string;
  episodes: string[];
  text: string;
  badge: string;
  bg?: Background;
  variant?: string;
  /** Optional costumes on the thumbnail, e.g. { hijo: 'santa', papa: 'sweater' }. */
  costumes?: Partial<Record<CharId, Costume>>;
};

export const COMPILATIONS: Compilation[] = [
  {
    id: 'compilado-01-10',
    episodes: [
      'ep01-la-torta-sorpresa',
      'ep02-la-pelota-de-todos',
      'ep03-un-dia-de-lluvia',
      'ep04-no-me-gusta-el-brocoli',
      'ep05-no-quiero-ir-al-dentista',
      'ep06-mi-primera-pijamada',
      'ep07-a-ordenar-mi-cuarto',
      'ep08-el-primer-dia-de-escuela',
      'ep09-fue-sin-querer',
      'ep10-hermanos-al-rescate',
    ],
    text: '¡10 CAPÍTULOS\nSEGUIDOS!',
    badge: '+9 MIN',
  },
  {
    id: 'maraton-navidad',
    episodes: [
      'ep21-la-carta-a-papa-noel',
      'ep54-el-regalo-que-no-me-gusto',
      'ep52-hay-un-monstruo-en-mi-cuarto',
      'ep49-perdon-por-gritar',
      'ep50-mi-companero-juanchi',
      'ep53-el-empezo',
      'ep55-dijo-una-mala-palabra',
      'ep46-te-extrano-papa',
      'ep14-la-abuela-viene-de-visita',
      'ep44-no-quiero-dar-un-beso',
      'ep47-las-letras-de-benja',
      'ep39-ya-no-soy-tu-amiga',
      'ep56-no-quiero-hacer-la-tarea',
      'ep42-lo-hago-yo-solita',
      'ep35-las-palabras-magicas',
      'ep31-yo-no-fui',
      'ep30-me-perdi-en-el-supermercado',
      'ep40-mama-mama-mama',
      'ep51-me-da-miedo-la-vacuna',
      'ep43-mi-primer-diente-flojo',
      'ep45-me-equivoque',
      'ep13-quiero-ganar-siempre',
      'ep32-el-cumpleanos-de-tini',
      'ep02-la-pelota-de-todos',
    ],
    text: '¡MARATÓN\nDE NAVIDAD!',
    badge: '+30 MIN',
    bg: 'living',
    variant: 'christmas',
    costumes: { papa: 'sweater', mama: 'sweater', hijo: 'santa', hija: 'santa' },
  },
];
