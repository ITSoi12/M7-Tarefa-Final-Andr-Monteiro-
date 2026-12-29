import { useCallback, useEffect, useRef, useState } from 'react';

const SEARCH_DELAY = 400;
const REQUEST_TIMEOUT = 8000;

function normalizeShow(item) {
  const show = item?.show ?? item;

  return {
    id: show?.id,
    title: show?.name || '—',
    genres: Array.isArray(show?.genres) ? show.genres : [],
    status: show?.status || '—',
    premiered: show?.premiered || null,
    rating: Number(show?.rating?.average) || 0,
    imageUrl: show?.image?.medium || '',
    officialSite: show?.officialSite || ''
  };
}

function useShowSearch() {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const controllerRef = useRef(null);
  const timeoutRef = useRef(null);

  const searchShows = useCallback(async (query) => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setResults([]);
      setError(null);
      return;
    }

    controllerRef.current?.abort();
    clearTimeout(timeoutRef.current);

    const controller = new AbortController();
    controllerRef.current = controller;

    timeoutRef.current = setTimeout(() => {
      controller.abort();
    }, REQUEST_TIMEOUT);

    setIsLoading(true);
    setError(null);

    try {
      const url = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(
        trimmedQuery
      )}`;

      const response = await fetch(url, {
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error('Não foi possível obter os resultados.');
      }

      const data = await response.json();

      setResults(
        Array.isArray(data)
          ? data.map(normalizeShow)
          : []
      );
    } catch (requestError) {
      if (requestError.name === 'AbortError') {
        return;
      }

      setResults([]);
      setError(
        'Ocorreu um erro ao pesquisar. Tente novamente.'
      );
    } finally {
      clearTimeout(timeoutRef.current);
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    return () => {
      controllerRef.current?.abort();
      clearTimeout(timeoutRef.current);
    };
  }, []);

  return {
    results,
    isLoading,
    error,
    searchShows
  };
}

export default useShowSearch;