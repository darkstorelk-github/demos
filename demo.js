// Shows any website published in DARKSTORE (PVT) LTD by its code: https://darkstorelk-github.github.io/demos/?s=lanka-laptops
import * as school from './school.js'
import * as shop from './shop.js'
const DESIGNS = { school, shop }, $ = (s) => document.querySelector(s)
const local = ['127.0.0.1', 'localhost'].includes(location.hostname)
const server = local ? `${location.origin}/websites` : 'https://glexzaeeoszqmxvrmidn.supabase.co/functions/v1/websites'
const code = new URLSearchParams(location.search).get('s') ?? ''
const ask = async (action, body) => (await fetch(`${server}/${action}`, { method: 'POST', body: JSON.stringify({ code, ...body }), signal: AbortSignal.timeout(15000) })).json()
const note = (text) => { const p = document.createElement('p'); p.className = 'ds-wait'; p.textContent = text; $('#page').replaceChildren(p) }

let known = 0
async function show() {
  if (!/^[a-z][a-z0-9-]{1,39}$/.test(code)) return note('This link is not complete. Please ask us to send it again.')
  try {
    const a = await ask('view')
    if (!a.ok) return note('This demo is not ready yet. Please try again later.')
    if (a.status === 'paused') return note('This demo is closed. WhatsApp us and we will open it for you.')
    const design = Object.hasOwn(DESIGNS, a.template) ? DESIGNS[a.template] : null
    if (!design) return note('This demo cannot be shown here.')
    if (a.version === known) return
    const p = design.render(a.content), look = new CSSStyleSheet()
    look.replaceSync(p.css)
    document.adoptedStyleSheets = [look]
    document.title = `${p.title} | Demo by DARKSTORE`
    $('#page').innerHTML = p.html
    if (!known && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
    known = a.version
    $('#ds-want').href = `https://wa.me/94779739944?text=${encodeURIComponent(`Hello DARKSTORE, I saw the demo website "${a.name}" and I want to know more.`)}`
  } catch { if (!known) note('No connection. Please check your internet and open the page again.') }
}
await show()

document.addEventListener('click', (e) => { if (e.target.closest('.menu nav a')) $('.menu').open = false })
document.addEventListener('submit', async (e) => {
  if (e.target.id !== 'ask') return
  e.preventDefault()
  const form = e.target, say = form.querySelector('.say'), go = form.querySelector('button'), f = Object.fromEntries(new FormData(form))
  if (f.name.trim().length < 2) return void (say.textContent = 'Type your name.')
  if (f.phone.replace(/\D/g, '').length < 7 && !/^\S+@\S+\.\S+$/.test(f.email)) return void (say.textContent = 'Type a phone number or email, so we can answer.')
  if (f.message.trim().length < 5) return void (say.textContent = 'Write your message.')
  go.disabled = true
  say.textContent = 'Sending…'
  try {
    const a = await ask('enquire', f)
    say.textContent = a.ok ? 'Thank you. Your message was sent.' : a.code === 'too_many' ? 'Too many messages just now. Please WhatsApp us instead.' : 'It could not be sent. Please WhatsApp us instead.'
    if (a.ok) form.reset()
  } catch { say.textContent = 'It could not be sent. Check your internet and try again.' }
  go.disabled = false
})
