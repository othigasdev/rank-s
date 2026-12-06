const MINUTO = 60 * 1000
const HORA = 60 * MINUTO
const DIA = 24 * HORA
const MES = 30 * DIA
const ANO = 365 * DIA

const rtf = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' })

export function timeAgo(timestamp: number, now: number = Date.now()): string {
  const diff = now - timestamp

  if (diff < MINUTO) return 'agora mesmo'
  if (diff < HORA) return rtf.format(-Math.floor(diff / MINUTO), 'minute')
  if (diff < DIA) return rtf.format(-Math.floor(diff / HORA), 'hour')
  if (diff < MES) return rtf.format(-Math.floor(diff / DIA), 'day')
  if (diff < ANO) return rtf.format(-Math.floor(diff / MES), 'month')
  return rtf.format(-Math.floor(diff / ANO), 'year')
}