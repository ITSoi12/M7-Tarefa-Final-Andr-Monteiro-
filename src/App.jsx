import { useCallback, useState } from 'react';
import SearchBar from './components/SearchBar';
import StatusMessage from './components/StatusMessage';
import useShowSearch from './hooks/useShowSearch';

function App() {
  const [query, setQuery] = useState('');

  const {
    results,
    isLoading,
    error,
    searchShows
  } = useShowSearch();

  const handleQueryChange = useCallback((event) => {
    setQuery(event.target.value);
  }, []);

  const handleSearch = useCallback(
    (event) => {
      event?.preventDefault();

      const trimmedQuery = query.trim();

      if (!trimmedQuery) {
        return;
      }

      searchShows(trimmedQuery);
    },
    [query, searchShows]
  );

  const handleRetry = useCallback(() => {
    const trimmedQuery = query.trim();

    if (trimmedQuery) {
      searchShows(trimmedQuery);
    }
  }, [query, searchShows]);

  const hasResults = results.length > 0;
  const hasSearched = Boolean(query.trim());

  return (
    <main className="app">
      <header className="app__header">
        <h1>Pesquisa de séries</h1>
        <p>Pesquise séries através da TVmaze.</p>
      </header>

      <section
        className="search-section"
        aria-labelledby="search-title"
      >
        <h2 id="search-title">Pesquisar</h2>

        <SearchBar
          value={query}
          onChange={handleQueryChange}
          onSubmit={handleSearch}
          disabled={isLoading}
        />
      </section>

      <section
        className="results-section"
        aria-labelledby="results-title"
        aria-live="polite"
      >
        <h2 id="results-title">Resultados</h2>

        <StatusMessage
          isLoading={isLoading}
          error={error}
          hasResults={hasResults}
          hasSearched={hasSearched}
          onRetry={handleRetry}
        />

        {hasResults && (
          <div className="results-placeholder">
            <p>
              Foram encontrados {results.length}{' '}
              {results.length === 1 ? 'resultado' : 'resultados'}.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;