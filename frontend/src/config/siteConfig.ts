export type FilmMotif =
  | 'pather-panchali'
  | 'meghe-dhaka-tara'
  | 'se7en'
  | 'the-godfather'
  | 'goodfellas'
  | 'dark-knight'
  | 'parasite';

export interface FilmPosterItem {
  id: string;
  slot?: 1 | 2 | 3; // Slots 1-3 hydrate dynamically from backend PosterOut when `/portfolio` is implemented
  title: string;
  director: string;
  year: string;
  motif: FilmMotif;
}

export interface BookSpineItem {
  id: string;
  spineLabel: string;
  title: string;
  author: string;
  quip?: string;
  category: 'literature' | 'engineering';
  color: string;
  accent: string;
  textColor: string;
  height: number;
  width: number;
  tilt?: number;
}

/**
 * Static room art configuration (posters & bookshelf spines).
 * All dynamic content (projects, certs, experience, achievements, hero, about,
 * posts, and poster slots 1–3) hydrates strictly from backend API schemas.
 */
export const siteConfig = {
  /**
   * Used exclusively on the hero diorama under-desk plaque until `GET /portfolio`
   * returns `hero.name` and `hero.one_liner`. No fallback bio/about/skills/links live here.
   */
  name: 'Devarya Sen',
  oneLiner:
    (import.meta.env.VITE_ONE_LINER as string | undefined)?.trim() ||
    'Backend & AI engineer turning messy business problems into resilient APIs and agentic RAG systems.',
  filmPosters: [
    {
      id: 'pather-panchali',
      slot: 1,
      title: 'Pather Panchali',
      director: 'Satyajit Ray',
      year: '1955',
      motif: 'pather-panchali',
    },
    {
      id: 'meghe-dhaka-tara',
      slot: 2,
      title: 'Meghe Dhaka Tara',
      director: 'Ritwik Ghatak',
      year: '1960',
      motif: 'meghe-dhaka-tara',
    },
    {
      id: 'se7en',
      slot: 3,
      title: 'Se7en',
      director: 'David Fincher',
      year: '1995',
      motif: 'se7en',
    },
    {
      id: 'the-godfather',
      title: 'The Godfather',
      director: 'Francis Ford Coppola',
      year: '1972',
      motif: 'the-godfather',
    },
    {
      id: 'goodfellas',
      title: 'Goodfellas',
      director: 'Martin Scorsese',
      year: '1990',
      motif: 'goodfellas',
    },
    {
      id: 'dark-knight',
      title: 'The Dark Knight',
      director: 'Christopher Nolan',
      year: '2008',
      motif: 'dark-knight',
    },
    {
      id: 'parasite',
      title: 'Parasite',
      director: 'Bong Joon-ho',
      year: '2019',
      motif: 'parasite',
    },
  ] as FilmPosterItem[],
  /** Authentic mix of philosophy/literature & real-world software engineering spines. */
  booksTopShelf: [
    {
      id: 'critique-pure-reason',
      spineLabel: 'KANT',
      title: 'Critique of Pure Reason',
      author: 'Immanuel Kant',
      quip: 'bring coffee',
      category: 'literature',
      color: '#2C3446',
      accent: '#C9B996',
      textColor: '#F2EDE2',
      height: 82,
      width: 34,
    },
    {
      id: 'candide',
      spineLabel: 'VOLTAIRE',
      title: 'Candide',
      author: 'Voltaire',
      quip: 'tend your garden',
      category: 'literature',
      color: '#6C3D35',
      accent: '#E5CFA0',
      textColor: '#F8F0E2',
      height: 84,
      width: 30,
    },
    {
      id: 'the-trial',
      spineLabel: 'KAFKA',
      title: 'The Trial',
      author: 'Franz Kafka',
      quip: 'ticket still pending',
      category: 'literature',
      color: '#2B353B',
      accent: '#CFC4AD',
      textColor: '#F2EBE0',
      height: 76,
      width: 28,
    },
    {
      id: 'the-stranger',
      spineLabel: 'CAMUS',
      title: 'The Stranger',
      author: 'Albert Camus',
      quip: 'too much sun',
      category: 'literature',
      color: '#B89254',
      accent: '#231C14',
      textColor: '#1B140D',
      height: 74,
      width: 28,
    },
    {
      id: 'crime-and-punishment',
      spineLabel: 'FYODOR',
      title: 'Crime and Punishment',
      author: 'Fyodor Dostoevsky',
      quip: 'fever dream',
      category: 'literature',
      color: '#4F2A26',
      accent: '#D8BA80',
      textColor: '#F6ECDA',
      height: 82,
      width: 32,
      tilt: -4,
    },
    {
      id: 'meditations',
      spineLabel: 'MARCUS',
      title: 'Meditations',
      author: 'Marcus Aurelius',
      quip: 'notes to self',
      category: 'literature',
      color: '#5B4C38',
      accent: '#E2C98A',
      textColor: '#F8F1E4',
      height: 80,
      width: 32,
      tilt: -4,
    },
    {
      id: 'ficciones',
      spineLabel: 'BORGES',
      title: 'Ficciones',
      author: 'Jorge Luis Borges',
      quip: 'infinite library',
      category: 'literature',
      color: '#3F4A3E',
      accent: '#DDD0B2',
      textColor: '#F4F0E7',
      height: 78,
      width: 30,
    },
  ] as BookSpineItem[],
  booksBottomShelf: [
    {
      id: 'ddia',
      spineLabel: 'DDIA',
      title: 'Designing Data-Intensive Applications',
      author: 'Martin Kleppmann',
      quip: 'distributed truth',
      category: 'engineering',
      color: '#7B302C',
      accent: '#EAE2D2',
      textColor: '#FAF5EB',
      height: 82,
      width: 36,
    },
    {
      id: 'clrs',
      spineLabel: 'CLRS',
      title: 'Introduction to Algorithms',
      author: 'CLRS',
      quip: 'o(log n) comfort',
      category: 'engineering',
      color: '#253947',
      accent: '#D9C28E',
      textColor: '#F3EFE6',
      height: 84,
      width: 36,
    },
    {
      id: 'geb',
      spineLabel: 'GEB',
      title: 'Gödel, Escher, Bach',
      author: 'Douglas Hofstadter',
      quip: 'strange loops',
      category: 'engineering',
      color: '#2A2932',
      accent: '#E3A45F',
      textColor: '#F4EEE4',
      height: 80,
      width: 34,
    },
    {
      id: 'stoner',
      spineLabel: 'STONER',
      title: 'Stoner',
      author: 'John Williams',
      quip: 'quiet devastation',
      category: 'literature',
      color: '#4B5242',
      accent: '#DAD0B6',
      textColor: '#F4F0E8',
      height: 76,
      width: 30,
    },
    {
      id: 'myth-of-sisyphus',
      spineLabel: 'SISYPHUS',
      title: 'The Myth of Sisyphus',
      author: 'Albert Camus',
      quip: 'keep pushing',
      category: 'literature',
      color: '#314454',
      accent: '#E3BA78',
      textColor: '#F1ECE2',
      height: 82,
      width: 32,
      tilt: 4,
    },
    {
      id: 'notes-underground',
      spineLabel: 'NOTES',
      title: 'Notes from Underground',
      author: 'Fyodor Dostoevsky',
      quip: 'spiteful classic',
      category: 'literature',
      color: '#47362E',
      accent: '#C9AF7E',
      textColor: '#F3EADA',
      height: 76,
      width: 30,
      tilt: 4,
    },
  ] as BookSpineItem[],
};
