import { useSyncExternalStore } from 'react'

/* Diz se a tela atende a uma regra de largura, ex.: '(min-width: 960px)',
   e avisa o componente quando isso mudar. */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query)
      media.addEventListener('change', onChange)
      return () => media.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
  )
}
