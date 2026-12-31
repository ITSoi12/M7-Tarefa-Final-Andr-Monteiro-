export function ShowCard({ show, isFavorite, onToggleFavorite }) {
  return (
    <article className="show-card">
      {show.imageUrl && <img src={show.imageUrl} alt="" loading="lazy" />}
      <div>
        <h3>{show.title}</h3>
        <p>{show.genres.join(', ') || 'Sem género'} · {show.status}</p>
        <p>Estreia: {show.premiered || 'Desconhecida'} · Classificação: {show.rating || 'Sem avaliação'}</p>
        <button type="button" aria-pressed={isFavorite} onClick={() => onToggleFavorite(show)}>
          {isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        </button>
      </div>
    </article>
  );
}

function FavoritesPanel({ favorites, onToggleFavorite }) {
  return (
    <section aria-labelledby="favorites-title">
      <h2 id="favorites-title">Favoritos</h2>
      {favorites.length === 0 ? <p>Ainda não há favoritos.</p> : (
        <div className="show-list">
          {favorites.map((show) => (
            <ShowCard key={show.id} show={show} isFavorite onToggleFavorite={onToggleFavorite} />
          ))}
        </div>
      )}
    </section>
  );
}

export default FavoritesPanel;
