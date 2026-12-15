/**
 * サーバーレス .ics カレンダーファイル動的生成ユーティリティ（0円実装）
 */
export function downloadIcsEvent(event) {
  if (!event || !event.ics) return

  const formatIcsDate = (isoString) => {
    const d = new Date(isoString)
    const pad = (n) => String(n).padStart(2, '0')
    return (
      d.getUTCFullYear() +
      pad(d.getUTCMonth() + 1) +
      pad(d.getUTCDate()) +
      'T' +
      pad(d.getUTCHours()) +
      pad(d.getUTCMinutes()) +
      pad(d.getUTCSeconds()) +
      'Z'
    )
  }

  const escapeIcs = (str = '') =>
    String(str)
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n')

  const uid = `${event.id}@aquratum.stratum-works.local`
  const dtStamp = formatIcsDate(new Date().toISOString())
  const dtStart = formatIcsDate(event.ics.start)
  const dtEnd = formatIcsDate(event.ics.end)
  const venueStr = event.venue?.address
    ? `${event.venue.name} (${event.venue.address})`
    : event.venue?.name || ''

  const descriptionLines = [
    event.title,
    `OPEN ${event.open} / START ${event.start}`,
    `料金: ${event.price?.summary || ''}`,
    event.appearance ? `出演: ${event.appearance}` : '',
    event.merch ? `${event.merch.type}: ${event.merch.time}` : '',
    event.bonus ? `特典: ${event.bonus}` : '',
    event.accessNote ? `ACCESS NOTE: ${event.accessNote}` : '',
  ].filter(Boolean)

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//STRATUM WORKS LLC//aquratum schedule//JA',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcs(`[aquratum] ${event.title}`)}`,
    `LOCATION:${escapeIcs(venueStr)}`,
    `DESCRIPTION:${escapeIcs(descriptionLines.join('\n'))}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `aquratum-${event.date.replace(/\./g, '')}.ics`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
