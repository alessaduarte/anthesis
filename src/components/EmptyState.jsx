export default function EmptyState({ onClear }) {
  return (
    <div className="empty-state">
      <h2>Nenhuma oportunidade encontrada</h2>
      <p>Tente outra palavra na busca ou tire algum filtro.</p>
      <button type="button" className="button" onClick={onClear}>
        Limpar busca e filtros
      </button>
    </div>
  )
}
