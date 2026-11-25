/* ---------- contagem de meses ---------- */
export function mesesEntre(inicio, fim) {
  const a = new Date(`${inicio}T00:00:00`)
  const b = fim ? new Date(`${fim}T00:00:00`) : new Date()
  let meses = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth())
  if (b.getDate() < a.getDate()) meses-- // só conta mês completo
  return Math.max(0, meses)
}

export function formatarDuracao(meses) {
  if (meses < 1) return 'menos de 1 mês'
  const anos = Math.floor(meses / 12)
  const resto = meses % 12
  const partes = []
  if (anos) partes.push(`${anos} ${anos === 1 ? 'ano' : 'anos'}`)
  if (resto) partes.push(`${resto} ${resto === 1 ? 'mês' : 'meses'}`)
  return partes.join(' e ')
}
