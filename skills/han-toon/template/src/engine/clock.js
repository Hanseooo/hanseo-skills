// Turns the list of lines and the measured voice into the film's clock. With no voice yet, lengths are guessed so you can already block the film.
const guess = (text) => { const n = text.replace(/[*]|<br>/g, '').length; return Math.max(0.5, n / 14 + (text.match(/[.,?!]/g)?.length ?? 0) * 0.12) }

// lines: [id, who, silence before it in seconds, words, 'cap' | 'bubble' | 'none']
export function clock(lines, voice) {
  const LINE = {}
  let t = 0
  for (const [id, who, gap, text, how = 'cap'] of lines) {
    if (LINE[id]) throw new Error(`two lines are called "${id}"`)
    const len = voice[id]?.len ?? guess(text)
    t += gap
    LINE[id] = { id, who, text, how, at: +t.toFixed(3), len, end: +(t + len).toFixed(3), guessed: !voice[id] }
    t += len
  }
  // How loud a line is at time t, 0 to 1. The mouth reads this.
  const loud = (id, t) => {
    const l = LINE[id], u = t - l.at
    if (u < 0 || u > l.len) return 0
    const e = voice[id]?.env
    if (!e) return 0.25 + 0.6 * Math.abs(Math.sin(u * 13) * Math.sin(u * 4.1 + 1))
    const k = u * 60, j = Math.floor(k)
    return j >= e.length - 1 ? 0 : e[j] + (e[j + 1] - e[j]) * (k - j)
  }
  return { LINE, loud }
}

// Captions a few words at a time. Words are shared out over the parts of the line where somebody is speaking.
// own: { id: [[seconds into the line, 'words'], ...] } for lines you time by hand. *word* is coloured.
export function captions(LINE, voice, own = {}, most = 20) {
  return Object.values(LINE).filter((l) => l.how === 'cap').flatMap((l) => {
    let parts = own[l.id]
    if (!parts) {
      const chunks = []
      for (const w of l.text.split(' ')) {
        const last = chunks.at(-1)
        if (last && (last + ' ' + w).replace(/\*/g, '').length <= most && !/[.?!,]$/.test(last.replace(/\*/g, ''))) chunks[chunks.length - 1] += ' ' + w
        else chunks.push(w)
      }
      const quiet = voice[l.id]?.gaps ?? [], speech = l.len - quiet.reduce((a, [x, y]) => a + y - x, 0), all = chunks.join('').length
      let said = 0
      parts = chunks.map((c) => {
        let at = said / all * speech
        for (const [x, y] of quiet) if (x <= at + 0.12) at += y - x
        said += c.length
        return [at, c]
      })
      for (let i = 1, open = false; i <= parts.length; i++) { // a coloured phrase can run over two chunks
        const p = parts[i - 1], odd = (p[1].match(/\*/g)?.length ?? 0) % 2
        if (open) p[1] = '*' + p[1]
        if (odd) open = !open
        if (open) p[1] += '*'
      }
    }
    return parts.map(([d, text], i) => ({ id: l.id, text, from: l.at + d - 0.03, to: i < parts.length - 1 ? l.at + parts[i + 1][0] - 0.03 : l.end + 0.3 }))
  })
}
