import { useState } from 'react';
import SearchBar from './components/SearchBar';
import StatusMessage from './components/StatusMessage';
import Filters from './components/Filters';
import FavoritesPanel, { ShowCard } from './components/FavoritesPanel';
import useShowSearch from './hooks/useShowSearch';
import useFavorites from './hooks/useFavorites';
import useLocalStorage from './hooks/useLocalStorage';
import { filterAndSortShows } from './utils/filterSort';
import './App.css';

const defaultFilters = { genre: '', status: '', sort: 'title' };

function App() {
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [filters, setFilters] = useState(defaultFilters);
  const [darkMode, setDarkMode] = useLocalStorage('tvmaze-dark-mode', false);
  const { results, isLoading, error, searchShows } = useShowSearch();
  const { favorites, toggleFavorite } = useFavorites();
  const visibleShows = filterAndSortShows(results, filters);

  function handleSearch(event) {
    event?.preventDefault();
    if (!query.trim()) return;
    setHasSearched(true);
    setFilters(defaultFilters);
    searchShows(query.trim());
  }

  return (
    <main className={darkMode ? 'app app--dark' : 'app'}>
      <header className="app__header">
        <h1>Pesquisa de séries</h1>
        <p>Pesquise séries através da TVmaze.</p>
        <button type="button" aria-pressed={Boolean(darkMode)} onClick={() => setDarkMode(!darkMode)}>
          Modo escuro
        </button>
      </header>

      <section aria-labelledby="search-title">
        <h2 id="search-title">Pesquisar</h2>
        <SearchBar value={query} onChange={(event) => setQuery(event.target.value)}
          onSubmit={handleSearch} disabled={isLoading} />
      </section>

      <section aria-labelledby="results-title" aria-live="polite">
        <h2 id="results-title">Resultados</h2>
        <StatusMessage isLoading={isLoading} error={error} hasResults={results.length > 0}
          hasSearched={hasSearched} onRetry={handleSearch} />
        {!isLoading && !error && results.length > 0 && (
          <>
            <Filters filters={filters} onChange={setFilters} shows={results} />
            <p>{visibleShows.length} {visibleShows.length === 1 ? 'resultado' : 'resultados'}.</p>
            <div className="show-list">
              {visibleShows.map((show) => (
                <ShowCard key={show.id} show={show}
                  isFavorite={favorites.some((item) => item.id === show.id)}
                  onToggleFavorite={toggleFavorite} />
              ))}
            </div>
          </>
        )}
      </section>

      <FavoritesPanel favorites={favorites} onToggleFavorite={toggleFavorite} />
    </main>
  );
}

export default App;
