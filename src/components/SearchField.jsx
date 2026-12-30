import { MagnifyingGlassIcon } from '@phosphor-icons/react'

export default function SearchField({ value, onChange }) {
  return (
    <div className="search-field">
      <label className="sr-only" htmlFor="search">Buscar oportunidade</label>
      <MagnifyingGlassIcon className="search-icon" size={20} aria-hidden="true" />
      <input
        type="search"
        id="search"
        autoComplete="off"
        placeholder="Buscar oportunidade"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
