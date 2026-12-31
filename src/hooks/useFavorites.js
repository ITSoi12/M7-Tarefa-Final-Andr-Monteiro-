import { useCallback } from 'react';
import useLocalStorage from './useLocalStorage';

function useFavorites() {
  const [storedFavorites, setFavorites] = useLocalStorage('tvmaze-favorites', []);
  const favorites = Array.isArray(storedFavorites) ? storedFavorites : [];

  const toggleFavorite = useCallback((show) => {
    setFavorites((current) => {
      const list = Array.isArray(current) ? current : [];
      return list.some((item) => item.id === show.id)
        ? list.filter((item) => item.id !== show.id)
        : [...list, show];
    });
  }, [setFavorites]);

  return { favorites, toggleFavorite };
}

export default useFavorites;
