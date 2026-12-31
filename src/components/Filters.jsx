function Filters({ filters, onChange, shows }) {
  const genres = [...new Set(shows.flatMap((show) => show.genres))].sort();
  const statuses = [...new Set(shows.map((show) => show.status))].sort();

  function update(event) {
    onChange({ ...filters, [event.target.name]: event.target.value });
  }

  return (
    <fieldset className="filters">
      <legend>Filtros e ordenação</legend>
      <label>
        Género
        <select name="genre" value={filters.genre} onChange={update}>
          <option value="">Todos</option>
          {genres.map((genre) => <option key={genre} value={genre}>{genre}</option>)}
        </select>
      </label>
      <label>
        Estado
        <select name="status" value={filters.status} onChange={update}>
          <option value="">Todos</option>
          {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
        </select>
      </label>
      <label>
        Ordenar por
        <select name="sort" value={filters.sort} onChange={update}>
          <option value="title">Título</option>
          <option value="rating">Melhor classificação</option>
          <option value="premiered">Estreia mais recente</option>
        </select>
      </label>
      <button type="button" onClick={() => onChange({ genre: '', status: '', sort: 'title' })}>
        Limpar filtros
      </button>
    </fieldset>
  );
}

export default Filters;
