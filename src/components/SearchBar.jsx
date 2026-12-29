function SearchBar({
  value,
  onChange,
  onSubmit,
  disabled
}) {
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="search-input">
        Nome da série
      </label>

      <input
        id="search-input"
        type="search"
        value={value}
        onChange={onChange}
        placeholder="Ex.: Breaking Bad"
        required
        disabled={disabled}
      />

      <button type="submit" disabled={disabled}>
        {disabled ? 'A pesquisar...' : 'Pesquisar'}
      </button>
    </form>
  );
}

export default SearchBar;