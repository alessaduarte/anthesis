import { useEffect, useRef } from 'react'

/* Ao abrir uma página: volta ao topo, leva o leitor de tela para o título
   e escreve o título na aba do navegador. Use a referência devolvida no h1. */
export function usePageTitle(title) {
  const titleRef = useRef(null)

  useEffect(() => {
    const siteTitle = document.title
    document.title = `${title} | ${siteTitle}`
    window.scrollTo(0, 0)
    titleRef.current.focus({ preventScroll: true })
    return () => {
      document.title = siteTitle
    }
  }, [title])

  return titleRef
}
