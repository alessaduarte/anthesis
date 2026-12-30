/* Troca os códigos dos dados (ex.: 'math') pelos nomes (ex.: 'Matemática') */
export const getLabels = (codes, labels) => codes?.map((code) => labels[code]).join('; ')
