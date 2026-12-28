/** Booking form and 3D room preview for /free-3d-consultation (standalone page, no React). Styled with the main site's Tailwind tokens. */
import { track } from '../utils/tracking'

const PLACES = {
  ban: { name: 'Banashankari', whatsapp: '919606977677' },
  hsr: { name: 'HSR Layout', whatsapp: '919686659524' },
  whi: { name: 'Whitefield', whatsapp: '916366366642' },
  onl: { name: 'Online', whatsapp: '919606977677' },
}

const $ = (sel) => document.querySelector(sel)
const $$ = (sel) => [...document.querySelectorAll(sel)]
const setText = (key, value) => $$(`[data-text="${key}"]`).forEach((el) => (el.textContent = value))

const answers = { place: '', home: '', when: '', budget: '' }

function showStep(step) {
  $$('[data-step]').forEach((el) => (el.hidden = el.dataset.step !== String(step)))
  setText('err', '')
}

/** Which ad or link brought the visitor here, e.g. "google / brand-search". */
function campaign() {
  const q = new URLSearchParams(window.location.search)
  return ['utm_source', 'utm_medium', 'utm_campaign'].map((k) => q.get(k)).filter(Boolean).join(' / ')
}

/** Saves the lead to the admin dashboard. WhatsApp stays the main route, so a failure here never blocks the visitor. */
async function saveLead(lead) {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY
  if (!url || !key) return
  try {
    const res = await fetch(`${url}/rest/v1/consultation_bookings`, {
      method: 'POST',
      keepalive: true,
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(lead),
    })
    if (!res.ok) console.error('[Maywood] Could not save landing page lead:', res.status)
  } catch (err) {
    console.error('[Maywood] Could not save landing page lead:', err)
  }
}

function send() {
  const name = $('[name="name"]').value.trim()
  const digits = $('[name="phone"]').value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')
  const offers = $('[name="ok2"]').checked ? 'Yes' : 'No'

  if (!name) return setText('err', 'Enter your name.')
  if (!/^[6-9]\d{9}$/.test(digits)) return setText('err', 'Enter a 10-digit WhatsApp number.')
  if (!$('[name="ok1"]').checked) return setText('err', 'Tick the first box so we can contact you about your slot.')

  const place = PLACES[answers.place]
  const message = [
    `New 3D consultation request (${place.name})`,
    `Name: ${name}`,
    `WhatsApp: ${digits}`,
    `Home: ${answers.home}`,
    `Start: ${answers.when}`,
    `Budget: ${answers.budget}`,
    `Offers and updates: ${offers}`,
  ].join('\n')
  const waUrl = `https://wa.me/${place.whatsapp}?text=${encodeURIComponent(message)}`

  setText('name', name)
  $('[data-wa]').href = waUrl
  showStep(4)
  window.open(waUrl, '_blank')

  const from = campaign()
  void saveLead({
    name,
    phone: `+91${digits}`,
    preferred_center: place.name,
    project_note: [
      `Home: ${answers.home}`,
      `Start: ${answers.when}`,
      `Budget: ${answers.budget}`,
      `Offers and updates: ${offers}`,
      from && `Campaign: ${from}`,
    ]
      .filter(Boolean)
      .join(' | '),
    source: 'landing-3d-consultation',
  })
  track.formSubmit('landing_3d_consultation')
}

const actions = {
  goOne: () => showStep(1),
  goTwo: () => showStep(2),
  toThree: () =>
    answers.home && answers.when && answers.budget
      ? showStep(3)
      : setText('err', 'Choose one answer in each row to continue.'),
  send,
}

$$('[data-pick]').forEach((el) =>
  el.addEventListener('click', () => {
    answers.place = el.dataset.pick
    $$('button[data-pick]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === answers.place)))
    setText('place', PLACES[answers.place].name)
    showStep(2)
  }),
)

$$('[data-field]').forEach((el) =>
  el.addEventListener('click', () => {
    const { field, value } = el.dataset
    answers[field] = value
    $$(`[data-field="${field}"]`).forEach((b) => b.setAttribute('aria-pressed', String(b === el)))
    setText('err', '')
  }),
)

$$('[data-action]').forEach((el) => el.addEventListener('click', () => actions[el.dataset.action]()))

$$('[name="name"], [name="phone"]').forEach((el) => {
  el.addEventListener('input', () => setText('err', ''))
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') send()
  })
})

$('[data-wa]').addEventListener('click', () => track.whatsappClick())

const room = $('[data-room]')
function showRoom(view, tier = room.dataset.tier) {
  room.dataset.view = view
  room.dataset.tier = tier
  $$('.seg').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)))
  $$('.tier').forEach((b) => b.setAttribute('aria-pressed', String(view === '3d' && b.dataset.tier === tier)))
}
$$('.seg').forEach((b) => b.addEventListener('click', () => showRoom(b.dataset.view)))
$$('.tier').forEach((b) => b.addEventListener('click', () => showRoom('3d', b.dataset.tier)))
const whatsappButton = $('[data-whatsapp]')
whatsappButton.addEventListener('click', () => track.whatsappClick())
// On phones the floating button would sit on top of the form, so hide it while the form is on screen.
new IntersectionObserver(([entry]) => {
  whatsappButton.dataset.nearForm = String(entry.isIntersecting)
}).observe($('#book'))
