// --- Part A: access ---

export const getEpisodeTitle = (show, seasonIndex, episodeIndex) =>
  show?.seasons?.[seasonIndex]?.episodes?.[episodeIndex]?.title;

export const getLastSeasonNumber = show => {
  if (!show?.seasons?.length) return 0;
  return show.seasons[show.seasons.length - 1].number;
};

export const getNextSeasonYear = show =>
  show?.nextSeason?.year ?? "No announcement";