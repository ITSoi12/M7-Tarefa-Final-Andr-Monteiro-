function StatusMessage({
  isLoading,
  error,
  hasResults,
  hasSearched,
  onRetry
}) {
  if (isLoading) {
    return <p role="status">A carregar resultados...</p>;
  }

  if (error) {
    return (
      <div role="alert">
        <p>{error}</p>
        <button type="button" onClick={onRetry}>
          Tentar novamente
        </button>
      </div>
    );
  }

  if (hasSearched && !hasResults) {
    return <p role="status">Não foram encontrados resultados.</p>;
  }

  if (!hasSearched) {
    return <p role="status">Introduza o nome de uma série.</p>;
  }

  return null;
}

export default StatusMessage;