export default function InfoRow({ label, value }) {
  return (
    <div>
      <dt>{label}:</dt> <dd>{value || 'Não informado'}</dd>
    </div>
  )
}
