export type OpeningFilm = {
  desktop: string;
  mobile: string;
  poster: string;
  mobilePoster: string;
  version: string;
};

// Production gate: activate only after the actual hands film and both posters
// have been rendered, optimized and visually approved. No substitute animation.
export const openingFilm: OpeningFilm | null = null;
