/* Troca os códigos dos dados (ex.: 'math') pelos nomes (ex.: 'Matemática') */
export const getLabels = (codes, labels) => codes?.map((code) => labels[code]).join('; ')

/* Versão curta, para o cartão: com 3 ou mais, mostra os 2 primeiros "e mais X" */
export function getShortLabels(codes, labels) {
  if (!codes || codes.length < 3) return getLabels(codes, labels)
  return `${getLabels(codes.slice(0, 2), labels)} e mais ${codes.length - 2}`
}
