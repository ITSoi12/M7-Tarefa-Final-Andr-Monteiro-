export function filterAndSortShows(shows, { genre = '', status = '', sort = 'title' }) {
  const filtered = shows.filter((show) =>
    (!genre || show.genres.includes(genre)) &&
    (!status || show.status === status)
  );

  return filtered.sort((a, b) => {
    if (sort === 'rating') return b.rating - a.rating || a.title.localeCompare(b.title);
    if (sort === 'premiered') {
      return (b.premiered || '').localeCompare(a.premiered || '') ||
        a.title.localeCompare(b.title);
    }
    return a.title.localeCompare(b.title);
  });
}
