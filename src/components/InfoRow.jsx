/* O valor pode ser um texto ou uma lista de textos. Com dois ou mais itens, vira lista com marcadores. */
export default function InfoRow({ label, value }) {
  const items = [value].flat().filter(Boolean)

  return (
    <div>
      <dt>{label}</dt>
      <dd>
        {items.length > 1 ? (
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          items[0] || 'Não informado'
        )}
      </dd>
    </div>
  )
}
