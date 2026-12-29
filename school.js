// The school website: what can be edited, the sample text, and how it is drawn.
// The website and the preview in DARKSTORE (PVT) LTD both use this file, so they always look the same.
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
const web = (v) => { const s = String(v ?? '').trim(); return /^(https?:\/\/|mailto:|tel:|#)/i.test(s) ? s : /^[\w-]+(\.[\w-]+)+([/?#]|$)/.test(s) ? `https://${s}` : '' }
const lines = (v) => String(v ?? '').split('\n').map((s) => s.trim()).filter(Boolean)
const paras = (v) => String(v ?? '').split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean).map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('')
const colour = (v, or) => (/^#[0-9a-f]{6}$/i.test(v) ? v : or)
const light = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => { const c = parseInt(hex.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
const on = (hex) => (light(hex) > 0.3 ? '#1d1518' : '#ffffff') // readable text on any colour
const dateOf = (v) => (/^\d{4}-\d\d-\d\d$/.test(v) ? new Date(`${v}T00:00:00Z`) : null)
const day = (v, o) => dateOf(v)?.toLocaleDateString('en-GB', { timeZone: 'UTC', ...o }) ?? ''
const whatsapp = (v) => { let d = String(v ?? '').replace(/\D/g, ''); if (d.length === 10 && d[0] === '0') d = '94' + d.slice(1); return d.length > 8 ? `https://wa.me/${d}` : '' }

const T = (key, label, hint) => ({ key, label, type: 'text', hint })
const L = (key, label, hint) => ({ key, label, type: 'long', hint })
const P = (key, label, hint) => ({ key, label, type: 'picture', hint })
const list = (label, one, of) => ({ key: 'items', label, type: 'list', one, of })

export const id = 'school'
export const label = 'School website'
export const groups = [
  { key: 'school', label: 'School details', fields: [T('name', 'School name'), T('motto', 'Motto'), P('logo', 'Logo', 'A square picture works best'), { key: 'main', label: 'Main colour', type: 'colour' }, { key: 'accent', label: 'Second colour', type: 'colour' },
    T('phone', 'Phone'), T('whatsapp', 'WhatsApp number'), T('email', 'Email'), L('address', 'Address'), T('hours', 'Office hours'), T('map', 'Google Maps link'), T('facebook', 'Facebook link'), T('instagram', 'Instagram link'), T('youtube', 'YouTube link')] },
  { key: 'notice', label: 'Notice at the top', part: true, fields: [T('text', 'Notice', 'For example: School is closed on Friday'), T('link', 'Link (optional)')] },
  { key: 'hero', label: 'First screen', fields: [T('title', 'Big heading'), L('text', 'Text under it'), T('button', 'Button'), P('photo', 'Photo of the school', 'A wide picture. Without one, a drawing is shown')] },
  { key: 'about', label: 'About', part: true, fields: [T('title', 'Heading'), L('text', 'Text'), P('photo', 'Photo'), T('principal', 'Principal’s name'), L('message', 'Principal’s message'), P('portrait', 'Principal’s photo')] },
  { key: 'classes', label: 'Classes', part: true, fields: [T('title', 'Heading'), L('text', 'Text'), list('Classes', 'class', [T('name', 'Name'), T('ages', 'Ages or grades'), L('text', 'About it')])] },
  { key: 'day', label: 'School day', part: true, fields: [T('title', 'Heading'), L('text', 'Text'), list('Times', 'time', [T('time', 'Time'), T('what', 'What happens')])] },
  { key: 'places', label: 'Facilities', part: true, fields: [T('title', 'Heading'), L('text', 'Text'), list('Places', 'place', [T('name', 'Name'), L('text', 'About it'), P('photo', 'Photo')])] },
  { key: 'numbers', label: 'School in numbers', part: true, fields: [list('Numbers', 'number', [T('number', 'Number'), T('label', 'What it counts')])] },
  { key: 'news', label: 'News', part: true, fields: [T('title', 'Heading'), list('News', 'news item', [{ key: 'date', label: 'Date', type: 'date' }, T('title', 'Title'), L('text', 'Text'), P('photo', 'Photo')])] },
  { key: 'events', label: 'Dates to remember', part: true, fields: [T('title', 'Heading'), list('Dates', 'date', [{ key: 'date', label: 'Date', type: 'date' }, T('title', 'What'), T('where', 'Time or place')])], hint: 'A date disappears from the website once it has passed.' },
  { key: 'gallery', label: 'Photos', part: true, fields: [T('title', 'Heading'), list('Photos', 'photo', [P('photo', 'Photo'), T('caption', 'Words under it')])] },
  { key: 'admissions', label: 'Admissions', part: true, fields: [T('title', 'Heading'), L('text', 'Text'), list('Steps', 'step', [T('title', 'Step'), L('text', 'What to do')]), L('papers', 'Papers to bring', 'One on each line')] },
  { key: 'questions', label: 'Questions', part: true, fields: [T('title', 'Heading'), list('Questions', 'question', [T('q', 'Question'), L('a', 'Answer')])] },
  { key: 'contact', label: 'Contact', part: true, fields: [T('title', 'Heading'), L('text', 'Text'), { key: 'form', label: 'Visitors can send a message', type: 'yes' }] },
  { key: 'google', label: 'Google and sharing', fields: [T('title', 'Title in Google'), L('text', 'Short description in Google')] },
]

const item = (...keys) => (...v) => Object.fromEntries(keys.map((k, i) => [k, v[i] ?? '']))
const cls = item('name', 'ages', 'text'), time = item('time', 'what'), place = item('name', 'text', 'photo'), step = item('title', 'text'), qa = item('q', 'a')
/** The words a new school website starts with. Everything can be changed. */
export const sample = (name = 'Your School') => ({
  school: { name, motto: 'Learn well. Be kind.', logo: '', main: '#8a1f35', accent: '#f6b73c', phone: '', whatsapp: '', email: '', address: '', hours: 'Monday to Friday, 7.30 am to 1.30 pm', map: '', facebook: '', instagram: '', youtube: '' },
  notice: { text: 'This is a new website with sample words. The real details are coming soon.', link: '' },
  hero: { title: 'A good place to grow up', text: 'Small classes, teachers who know every child by name, and a playground that is never empty.', button: 'How to join', photo: '' },
  about: { title: 'A school that knows your child', text: 'Children learn best when they feel safe and noticed. Our teachers stay with a class for the whole year, talk with parents often, and make time for the child who is quiet as well as the one who is quick.\n\nWe teach the national syllabus, and we leave room every day for reading, art, music and sport.', photo: '', principal: '', message: 'Come and see a normal morning here. Walk through the classrooms, talk to the teachers, and ask the children what they like. That tells you more than any website can.', portrait: '' },
  classes: { title: 'From first steps to exams', text: '', items: [cls('Nursery', 'Ages 3 to 5', 'Songs, stories, drawing and play, with first letters and numbers.'), cls('Primary', 'Grades 1 to 5', 'Reading, writing and maths every morning, and hands-on lessons after the break.'), cls('Middle school', 'Grades 6 to 9', 'Subject teachers, science in the lab, and clubs to find out what they love.'), cls('Upper school', 'Grades 10 and 11', 'Careful preparation for the O/L exam, with extra help in small groups.')] },
  day: { title: 'A day at school', text: '', items: [time('7.30 am', 'Gates open and morning assembly'), time('7.50 am', 'First lessons'), time('10.10 am', 'Break, food and play'), time('10.30 am', 'Lessons, art, music or sport'), time('1.30 pm', 'Home time'), time('2.00 pm', 'Clubs and sports practice')] },
  places: { title: 'Room to learn and play', text: '', items: [place('Library', 'A quiet room full of books, with a reading hour for every class.'), place('Science lab', 'Children do the experiments themselves, with a teacher beside them.'), place('Computer room', 'One computer for each child during the lesson.'), place('Playground', 'Cricket, netball and running about, under big old trees.')] },
  numbers: { items: [] },
  news: { title: 'News', items: [] },
  events: { title: 'Dates to remember', items: [] },
  gallery: { title: 'Life at school', items: [] },
  admissions: { title: 'How to join', text: 'You can apply at any time. If a class is full, we put your child on the waiting list and call you.', items: [step('Visit us', 'Call the office and choose a morning. Bring your child.'), step('Fill in the form', 'The office gives you the form and helps you with it.'), step('Meet the teacher', 'A short, friendly talk, so we know your child before the first day.')], papers: 'Birth certificate\nVaccination card\nLast school report\n2 passport-size photos' },
  questions: { title: 'Questions parents ask', items: [qa('Which language are lessons in?', 'Please ask the office about the classes open in each language.'), qa('Is there a school van?', 'The office can give you the numbers of the van drivers who come to our school.'), qa('What do children bring to eat?', 'A small, healthy meal from home and a bottle of water.')] },
  contact: { title: 'Come and see us', text: 'Ask us anything. We answer on school days.', form: true },
  google: { title: '', text: '' },
  order: [['notice', true], ['about', true], ['classes', true], ['day', true], ['places', true], ['numbers', false], ['news', false], ['events', false], ['gallery', false], ['admissions', true], ['questions', true], ['contact', true]].map(([key, show]) => ({ key, show })),
})

/** Fills in anything an older website does not have yet. */
export function complete(c) {
  const base = sample(), out = {}
  for (const g of groups) {
    const was = c?.[g.key] ?? {}
    out[g.key] = Object.fromEntries(g.fields.map((f) => {
      const v = was[f.key] ?? (c ? { list: [], yes: false }[f.type] ?? '' : base[g.key][f.key])
      return [f.key, f.type === 'list' ? (Array.isArray(v) ? v : []) : f.type === 'yes' ? !!v : String(v)]
    }))
  }
  const known = base.order.map((o) => o.key), had = (Array.isArray(c?.order) ? c.order : []).filter((o) => known.includes(o?.key))
  out.order = [...had, ...base.order.filter((o) => !had.some((h) => h.key === o.key)).map((o) => (c ? { ...o, show: false } : o))]
  return out
}

/** picture(address) lets the preview show pictures another way. today is YYYY-MM-DD. */
export function render(content, { picture = (u) => u, today = new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(0, 10) } = {}) {
  const c = complete(content), s = c.school
  const main = colour(s.main, '#8a1f35'), accent = colour(s.accent, '#f6b73c')
  const photo = (u, alt = '', x = '') => { const src = /^(https:\/\/|http:\/\/127\.0\.0\.1:|data:image\/)/.test(u) ? picture(u) : ''; return src ? `<img src="${esc(src)}" alt="${esc(alt)}" ${x}>` : '' }
  const head = (g) => `<h2>${esc(g.title)}</h2>${g.text ? `<div class="lead">${paras(g.text)}</div>` : ''}`
  const phone = s.phone.replace(/[^\d+]/g, ''), chat = whatsapp(s.whatsapp)
  const dates = c.events.items.filter((e) => dateOf(e.date) && e.date >= today).sort((a, b) => a.date.localeCompare(b.date))
  const news = c.news.items.filter((n) => n.title).sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 6)

  const parts = {
    notice: () => { const link = web(c.notice.link); return c.notice.text && `<aside class="notice" data-part="notice"><p>${link ? `<a href="${esc(link)}">${esc(c.notice.text)}</a>` : esc(c.notice.text)}</p></aside>` },
    about: (g) => `<div class="cols"><div>${head({ title: g.title })}<div class="body">${paras(g.text)}</div></div>
      <div class="side">${photo(g.photo, '', 'class="wide" loading="lazy"')}${g.message ? `<figure class="principal">${photo(g.portrait, g.principal, 'class="face" loading="lazy"')}<blockquote>${paras(g.message)}</blockquote><figcaption>${g.principal ? `${esc(g.principal)}, ` : ''}Principal</figcaption></figure>` : ''}</div></div>`,
    classes: (g) => g.items.length && `${head(g)}<ol class="classes">${g.items.map((x) => `<li><h3>${esc(x.name)}</h3><b>${esc(x.ages)}</b><p>${esc(x.text)}</p></li>`).join('')}</ol>`,
    day: (g) => g.items.length && `${head(g)}<ol class="day">${g.items.map((x) => `<li><time>${esc(x.time)}</time><p>${esc(x.what)}</p></li>`).join('')}</ol>`,
    places: (g) => g.items.length && `${head(g)}<ul class="places">${g.items.map((x) => `<li>${photo(x.photo, x.name, 'loading="lazy"')}<h3>${esc(x.name)}</h3><p>${esc(x.text)}</p></li>`).join('')}</ul>`,
    numbers: (g) => g.items.length && `<h2 class="hide">School in numbers</h2><dl class="numbers">${g.items.map((x) => `<div><dt>${esc(x.label)}</dt><dd>${esc(x.number)}</dd></div>`).join('')}</dl>`,
    news: (g) => news.length && `${head(g)}<div class="news">${news.map((n) => `<article>${photo(n.photo, '', 'loading="lazy"')}<time>${day(n.date, { day: 'numeric', month: 'long', year: 'numeric' })}</time><h3>${esc(n.title)}</h3>${paras(n.text)}</article>`).join('')}</div>`,
    events: (g) => dates.length && `${head(g)}<ul class="dates">${dates.map((e) => `<li><time datetime="${esc(e.date)}"><b>${day(e.date, { day: 'numeric' })}</b>${day(e.date, { month: 'short' })}</time><div><h3>${esc(e.title)}</h3><p>${day(e.date, { weekday: 'long' })}${e.where ? `, ${esc(e.where)}` : ''}</p></div></li>`).join('')}</ul>`,
    gallery: (g) => { const all = g.items.map((x) => [photo(x.photo, x.caption, 'loading="lazy"'), x.caption]).filter(([p]) => p); return all.length && `${head(g)}<div class="gallery">${all.map(([p, w]) => `<figure>${p}${w ? `<figcaption>${esc(w)}</figcaption>` : ''}</figure>`).join('')}</div>` },
    admissions: (g) => `<div class="cols"><div>${head(g)}<ol class="steps">${g.items.map((x) => `<li><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`).join('')}</ol></div>${lines(g.papers).length ? `<div class="papers"><h3>Papers to bring</h3><ul>${lines(g.papers).map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>` : ''}</div>`,
    questions: (g) => g.items.length && `${head(g)}<div class="faq">${g.items.map((x) => `<details><summary>${esc(x.q)}</summary>${paras(x.a)}</details>`).join('')}</div>`,
    contact: (g) => `<div class="cols"><div>${head(g)}<dl class="reach">${[
      ['Phone', s.phone && `<a href="tel:${esc(phone)}">${esc(s.phone)}</a>`], ['WhatsApp', chat && `<a href="${chat}">${esc(s.whatsapp)}</a>`], ['Email', s.email && `<a href="mailto:${esc(s.email)}">${esc(s.email)}</a>`],
      ['Address', s.address && `${esc(s.address).replace(/\n/g, '<br>')}${web(s.map) ? `<br><a href="${esc(web(s.map))}">Open in Google Maps</a>` : ''}`], ['Office hours', esc(s.hours)]].filter(([, v]) => v).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
      ${g.form ? `<form id="ask" novalidate><label>Your name<input name="name" autocomplete="name" maxlength="100"></label><label>Phone<input name="phone" type="tel" autocomplete="tel" maxlength="30"></label><label>Email (optional)<input name="email" type="email" autocomplete="email" maxlength="200"></label><label>Your message<textarea name="message" rows="4" maxlength="3000"></textarea></label><label class="hide" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><p class="say" role="status"></p><button>Send message</button><p class="small">DARKSTORE (PVT) LTD looks after this website and passes your message to the school.</p></form>` : ''}</div>`,
  }
  const shown = c.order.filter((o) => o.show).map((o) => [o.key, parts[o.key](c[o.key])]).filter(([, h]) => h)
  const notice = shown.find(([k]) => k === 'notice')?.[1] ?? '', body = shown.filter(([k]) => k !== 'notice')
  const names = { about: 'About', classes: 'Classes', day: 'School day', places: 'Facilities', news: 'News', events: 'Dates', gallery: 'Photos', admissions: 'Admissions', questions: 'Questions', contact: 'Contact' }
  const nav = body.filter(([k]) => names[k]).map(([k]) => `<a href="#${k}">${names[k]}</a>`).join('')
  const target = body.some(([k]) => k === 'admissions') ? '#admissions' : body.some(([k]) => k === 'contact') ? '#contact' : ''
  const badge = photo(s.logo, '', 'class="logo"') || `<span class="logo" aria-hidden="true">${esc((s.name.match(/\p{L}/u) ?? ['S'])[0])}</span>`
  const social = [['Facebook', s.facebook], ['Instagram', s.instagram], ['YouTube', s.youtube]].filter(([, u]) => web(u)).map(([n, u]) => `<a href="${esc(web(u))}">${n}</a>`).join('')
  const html = `<a class="skip" href="#main">Skip to the page</a>${notice}
<header data-part="school"><a class="brand" href="#top">${badge}<span>${esc(s.name)}</span></a><nav class="wide-nav" aria-label="Main">${nav}</nav><details class="menu"><summary>Menu</summary><nav aria-label="Menu">${nav}</nav></details></header>
<main id="main"><div class="hero" id="top" data-part="hero">${photo(c.hero.photo, `${s.name}`, 'class="scene"') || scene(main, accent)}<div class="card"><h1>${esc(c.hero.title)}</h1>${paras(c.hero.text)}${c.hero.button && target ? `<a class="button" href="${target}">${esc(c.hero.button)}</a>` : ''}</div></div>
${body.map(([k, h]) => `<section class="${k}-part" id="${k}" data-part="${k}"><div class="in">${h}</div></section>`).join('\n')}</main>
<footer data-part="school"><div class="in"><div><strong>${esc(s.name)}</strong>${s.motto ? `<p>${esc(s.motto)}</p>` : ''}</div><nav aria-label="Social media">${social}</nav><p class="small">Website by <a href="https://www.darkstore.lk">DARKSTORE</a></p></div></footer>`
  return { title: c.google.title || `${s.name}${s.motto ? ` | ${s.motto}` : ''}`, description: c.google.text || c.hero.text, css: css(main, accent), html }
}

// A morning at the school gate, in the school's own colours. Shown until there is a photo.
const scene = (main, accent) => {
  const windows = (y, n, x0, gap) => Array.from({ length: n }, (_, i) => { const x = x0 + i * gap; return `<path d="M${x} ${y + 54}v-34a15 15 0 0 1 30 0v34z" fill="#4d6f86"/><path d="M${x} ${y + 54}v-34a15 15 0 0 1 15-15v49z" fill="#6d93ab"/>` }).join('')
  const palm = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-7 0C-4-70 8-120 22-168l9 3C20-118 10-70 10 0z" fill="#8d6b4d"/><path d="M4 0C6-70 14-118 27-166l4 1C20-118 10-70 10 0z" fill="#6f5139"/>${[[-88, 8], [-70, -38], [-20, -66], [42, -62], [84, -26], [88, 22]].map(([dx, dy], i) => `<path d="M26-168q${dx * 0.55} ${dy - 34} ${dx} ${dy + 22}q${-dx * 0.42} ${-24} ${-dx} ${-dy - 22}z" fill="${i % 2 ? '#2f7d4f' : '#46985f'}"/>`).join('')}</g>`
  const child = (x, y, bag, step) => `<g transform="translate(${x} ${y})"><ellipse cx="14" cy="2" rx="26" ry="5" fill="#000" opacity=".14"/><path d="M-5-26l${-step} 26M5-26l${step} 26" stroke="#6b4630" stroke-width="6" stroke-linecap="round"/><path d="M-11-24l4-32h14l4 32z" fill="#fff"/><path d="M1-56h6l4 32h-9z" fill="#dfe7ee"/><rect x="-17" y="-54" width="11" height="22" rx="4" fill="${bag}"/><circle cy="-66" r="10" fill="#8a5a3c"/><path d="M-10-67a10 10 0 0 1 20-1c-6-3-13-3-20 1z" fill="#2a1a14"/></g>`
  return `<svg class="scene" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#8fcbea"/><stop offset="1" stop-color="#fdf0d2"/></linearGradient><linearGradient id="yard" x2="0" y2="1"><stop stop-color="#e2b98a"/><stop offset="1" stop-color="#cf9a66"/></linearGradient></defs>
<rect width="1440" height="720" fill="url(#sky)"/><circle cx="1180" cy="150" r="54" fill="#fff6d8"/><path d="M160 150q20-34 58-22 22-34 62-12 40-8 46 34H150q-6-2 10 0zM700 92q14-24 42-15 18-24 46-8 28-4 32 23H694z" fill="#fff" opacity=".85"/>
<path d="M0 452q170-120 360-62t360-28 370 32 350-30v260H0z" fill="#a9cdb4"/><path d="M0 500q220-76 460-30t500-14 480 6v220H0z" fill="#7fb58d"/>
${palm(1330, 566, 1.35)}${palm(96, 572, 1.2)}
<path d="M560 560V330h720v230z" fill="#fbf3e4"/><path d="M1000 560V330h280v230z" fill="#efe2cc"/><path d="M530 336l64-74h652l64 74z" fill="${main}"/><path d="M530 336l64-74h40l-44 74z" fill="#fff" opacity=".16"/><path d="M530 336h780v10H530z" fill="#000" opacity=".22"/>
<path d="M560 442h720v12H560z" fill="${main}"/><path d="M560 454h720v9H560z" fill="#000" opacity=".12"/>
${windows(362, 4, 596, 62)}${windows(362, 5, 1002, 54)}${windows(484, 4, 596, 62)}${windows(484, 5, 1002, 54)}
<path d="M846 560V270l74-62 74 62v290z" fill="#fffaf0"/><path d="M920 208l74 62v290h-74z" fill="#f3e6d1"/><path d="M828 282l92-82 92 82-10 12-82-70-82 70z" fill="${main}"/><circle cx="920" cy="318" r="29" fill="${accent}"/><circle cx="920" cy="318" r="23" fill="#fff"/><path d="M920 318v-15M920 318l-11 7" stroke="#2a1a14" stroke-width="4" stroke-linecap="round"/><path d="M880 560v-84a40 40 0 0 1 80 0v84z" fill="#3b2a26"/><path d="M880 560v-84a40 40 0 0 1 40-40v124z" fill="#5a4038"/>
<path d="M917 200v-92h5v92z" fill="#6f5139"/><path d="M922 110q26-13 48 0t38 0v34q-18 12-38 0t-48 0z" fill="${accent}"/>
<path d="M0 556h1440v164H0z" fill="url(#yard)"/><path d="M880 560h80l170 160H700z" fill="#f2d7ae"/><path d="M560 560h720l60 22H590z" fill="#000" opacity=".1"/>
<g class="tree"><path d="M396 566q-8-60 0-96h20q8 36 2 96z" fill="#7d5a40"/><g fill="#3d8a55"><circle cx="340" cy="430" r="70"/><circle cx="470" cy="426" r="74"/><circle cx="404" cy="372" r="84"/></g><g fill="#5aa56d"><circle cx="322" cy="414" r="46"/><circle cx="384" cy="350" r="54"/></g><ellipse cx="420" cy="572" rx="150" ry="13" fill="#000" opacity=".13"/></g>
${child(800, 648, accent, 9)}${child(858, 628, main, 7)}${child(1010, 662, main, 10)}${child(1090, 624, accent, 6)}${child(500, 640, main, 8)}</svg>`
}

const css = (main, accent) => `:root{color-scheme:light;--main:${main};--on:${on(main)};--accent:${accent};--on-accent:${on(accent)};--ink:#2a1a1e;--soft:#66565a;--link:${light(main) > 0.18 ? '#2a1a1e' : main};--tint:color-mix(in srgb,${main} 7%,#fff)}
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth;scroll-padding-top:84px}
body{margin:0;background:#fff;color:var(--ink);font:17px/1.6 "Avenir Next","Segoe UI",system-ui,-apple-system,"Noto Sans","Noto Sans Sinhala","Noto Sans Tamil",sans-serif;overflow-x:clip}
h1,h2,h3{font-family:"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif;line-height:1.1;margin:0;text-wrap:balance;overflow-wrap:break-word}
h1{font-size:clamp(34px,4.6vw,58px)}h2{font-size:clamp(29px,3.4vw,44px)}h3{font-size:22px;line-height:1.25}p{margin:0}p+p{margin-top:1em}ul,ol,dl,dd,figure,blockquote{margin:0;padding:0;list-style:none}img,svg{display:block;max-width:100%}a{color:var(--link);text-underline-offset:3px}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px;border-radius:4px}.small{font-size:14px;color:var(--soft)}.hide{position:absolute!important;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.skip{position:absolute;left:-999px;z-index:9;background:#fff;padding:12px 18px}.skip:focus{left:12px;top:12px}
.notice{background:var(--accent);color:var(--on-accent);text-align:center;padding:10px 20px;font-weight:600;font-size:15px}.notice a{color:inherit}
header{position:sticky;top:0;z-index:5;background:#fff;display:flex;align-items:center;gap:24px;padding:12px max(5vw,18px);box-shadow:0 1px 0 rgba(0,0,0,.09)}
.brand{display:flex;align-items:center;gap:12px;margin-right:auto;text-decoration:none;color:var(--ink);font:600 20px/1.15 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif}.logo{width:46px;height:46px;flex:none;object-fit:contain}span.logo{display:grid;place-items:center;background:var(--main);color:var(--on);border-radius:50% 50% 46% 46%/42% 42% 62% 62%;font-size:24px}
.wide-nav{display:flex;gap:4px}header nav a{color:var(--ink);text-decoration:none;padding:10px 11px;font-size:15.5px;font-weight:500;border-radius:8px}header nav a:hover{background:var(--tint)}
.menu{display:none;position:relative}.menu summary{list-style:none;cursor:pointer;padding:10px 16px;border-radius:10px;background:var(--main);color:var(--on);font-weight:600}.menu summary::-webkit-details-marker{display:none}.menu nav{position:absolute;right:0;top:54px;width:230px;background:#fff;border-radius:14px;padding:8px;box-shadow:0 14px 40px rgba(0,0,0,.22);display:grid}.menu nav a{padding:12px 14px}
.hero{position:relative;display:grid;min-height:min(78vh,720px);overflow:hidden;background:#8fcbea}.scene{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.card{position:relative;align-self:center;margin:44px max(5vw,18px);width:min(470px,100% - 36px);background:#fff;padding:36px;border-radius:4px 44px 4px 4px;display:grid;gap:16px;box-shadow:0 18px 50px rgba(40,20,20,.2)}.card p{color:var(--soft);font-size:18px;margin:0}
.button,form button{justify-self:start;display:inline-block;background:var(--main);color:var(--on);border:0;border-radius:10px;padding:14px 24px;font-family:inherit;font-size:17px;font-weight:600;line-height:1.2;text-decoration:none;cursor:pointer}.button:hover,form button:hover{filter:brightness(1.12)}form button:disabled{opacity:.6}
section{padding:clamp(48px,7vw,96px) max(5vw,18px)}.in{max-width:1180px;margin:auto}.cols{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(32px,6vw,84px);align-items:start}.lead{margin-top:14px;max-width:62ch;font-size:18px;color:var(--soft)}.body{margin-top:20px;max-width:62ch}
.side{display:grid;gap:24px}.side .wide{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:4px 44px 4px 4px}.principal{background:var(--tint);padding:30px;border-radius:4px 44px 4px 4px;display:grid;gap:16px}.principal blockquote{font:italic 20px/1.5 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif}.principal figcaption{font-weight:600}.face{width:84px;height:84px;border-radius:50%;object-fit:cover}
.classes-part{background:var(--main);color:var(--on)}.classes-part .lead{color:inherit}.classes{margin-top:36px;border-top:1px solid color-mix(in srgb,var(--on) 35%,transparent)}.classes li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.7fr) minmax(0,1.6fr);gap:8px 28px;align-items:baseline;padding:22px 0;border-bottom:1px solid color-mix(in srgb,var(--on) 35%,transparent)}.classes h3{font-size:28px}.classes b{font-weight:600}
.day{margin-top:40px;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:28px 0}.day li{border-top:4px solid var(--accent);padding:18px 20px 0 0;position:relative}.day li:before{content:"";position:absolute;left:0;top:-11px;width:18px;height:18px;border-radius:50%;background:var(--main);border:4px solid #fff;box-sizing:border-box;box-shadow:0 0 0 2px var(--main)}.day time{font:600 24px/1.2 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;display:block;margin-bottom:4px}
.places-part,.questions-part{background:var(--tint)}.places{margin-top:36px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:32px 36px}.places img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:4px 28px 4px 4px;margin-bottom:16px}.places p{margin-top:6px;color:var(--soft)}
.numbers-part{background:var(--accent);color:var(--on-accent);padding-block:44px}.numbers{display:flex;flex-wrap:wrap;gap:24px 72px}.numbers div{display:flex;flex-direction:column-reverse}.numbers dd{font:600 58px/1 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif}
.news{margin-top:32px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:36px}.news img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:4px 28px 4px 4px;margin-bottom:14px}.news time{font-size:15px;color:var(--soft)}.news h3{margin:4px 0 8px}
.dates{margin-top:28px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(330px,100%),1fr));gap:22px 40px}.dates li{display:flex;gap:20px;align-items:center}.dates time{flex:none;width:74px;text-align:center;background:var(--main);color:var(--on);border-radius:4px 20px 4px 4px;padding:9px 0;font-size:15px;line-height:1.2}.dates b{display:block;font-size:30px;line-height:1.1}.dates p{color:var(--soft)}
.gallery{margin-top:32px;columns:3 260px;column-gap:16px}.gallery figure{break-inside:avoid;margin-bottom:16px}.gallery img{width:100%;border-radius:6px}.gallery figcaption{font-size:15px;color:var(--soft);padding-top:6px}
.steps{margin-top:32px;display:grid;gap:26px;counter-reset:n}.steps li{counter-increment:n;padding-left:64px;position:relative}.steps li:before{content:counter(n);position:absolute;left:0;top:-4px;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--accent);color:var(--on-accent);font-weight:700;font-size:20px}.papers{background:var(--main);color:var(--on);border-radius:4px 44px 4px 4px;padding:34px}.papers li{padding:13px 0;border-bottom:1px solid color-mix(in srgb,var(--on) 30%,transparent)}.papers li:last-child{border:0;padding-bottom:0}.papers ul{margin-top:10px}
.faq{margin-top:28px;max-width:820px}.faq details{border-bottom:1px solid rgba(0,0,0,.16)}.faq summary{cursor:pointer;padding:19px 0;font-weight:600;font-size:18px}.faq details p{padding-bottom:20px;color:var(--soft);max-width:65ch}
.reach{margin-top:28px;display:grid;gap:18px}.reach dt{font-size:15px;color:var(--soft)}.reach dd{font-size:19px;overflow-wrap:anywhere}form{background:var(--tint);padding:30px;border-radius:4px 44px 4px 4px;display:grid;gap:16px}label{display:grid;gap:6px;font-weight:600;font-size:15px}input,textarea{font-family:inherit;font-size:17px;font-weight:400;line-height:1.4;width:100%;padding:12px 14px;border:1px solid #9c8b8f;border-radius:8px;background:#fff;color:var(--ink)}.say{font-weight:600}.say:empty{display:none}
footer{background:var(--main);color:var(--on);padding:40px max(5vw,18px)}footer .in{display:flex;flex-wrap:wrap;gap:20px 40px;align-items:center;justify-content:space-between}footer a,footer .small{color:inherit}footer strong{font:600 22px/1.2 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif}footer nav{display:flex;gap:20px}
@media(min-width:761px){.tree{display:none}}
@media(max-width:1080px){.wide-nav{display:none}.menu{display:block}}
@media(max-width:760px){.cols{grid-template-columns:minmax(0,1fr)}.classes li{grid-template-columns:minmax(0,1fr)}.hero{min-height:0;display:block;background:#fff}.scene{position:static;height:auto;aspect-ratio:4/3}.card{margin:-34px 18px 0;width:auto;padding:26px}.brand{font-size:18px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`
