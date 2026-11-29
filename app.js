const defaultEvents = [
  { title: 'Ngày giỗ ông nội', date: '2026-12-05', lunar: '16/10 ÂL', reminder: 'Nhắc trước 3 ngày', tag: 'Lịch âm' },
  { title: 'Kỷ niệm ngày cưới', date: '2026-12-12', lunar: '23/10 ÂL', reminder: 'Nhắc trước 1 ngày', tag: 'Hằng năm' },
  { title: 'Ngày rằm tháng 10', date: '2026-12-24', lunar: '15/10 ÂL', reminder: 'Chuẩn bị lễ', tag: 'Lịch âm' }
];
let events = JSON.parse(localStorage.getItem('anlich-events') || 'null') || defaultEvents;
let viewDate = new Date(2026, 10, 1);
const $ = (s) => document.querySelector(s);
const pad = n => String(n).padStart(2, '0');
function iso(d) { return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }
function renderCalendar() {
  const year = viewDate.getFullYear(), month = viewDate.getMonth();
  $('#calendarLabel').textContent = `Tháng ${month + 1} ${year}`;
  const first = new Date(year, month, 1), offset = (first.getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate(), prevDays = new Date(year, month, 0).getDate();
  const cells = [];
  for (let i = offset - 1; i >= 0; i--) cells.push({ n: prevDays - i, muted: true });
  for (let n = 1; n <= days; n++) cells.push({ n });
  while (cells.length < 42) cells.push({ n: cells.length - offset - days + 1, muted: true });
  $('#calendarGrid').innerHTML = cells.map((c, i) => {
    const date = new Date(year, month, c.n);
    const event = !c.muted && events.some(e => e.date === iso(date));
    const selected = !c.muted && year === 2026 && month === 10 && c.n === 29;
    return `<button class="day-cell ${c.muted ? 'muted' : ''} ${selected ? 'selected' : ''} ${selected ? 'today' : ''} ${event ? 'has-event' : ''}" ${c.muted ? 'disabled' : ''}>${c.n}</button>`;
  }).join('');
}
function renderEvents() {
  const sorted = [...events].sort((a,b) => a.date.localeCompare(b.date));
  $('#eventList').innerHTML = sorted.slice(0, 3).map(e => { const d = new Date(`${e.date}T00:00:00`); return `<article class="event-item"><div class="event-date"><strong>${pad(d.getDate())}</strong><small>THÁNG ${d.getMonth()+1}</small></div><div class="event-divider"></div><div class="event-content"><strong>${e.title}</strong><small>${e.lunar || 'Ngày dương lịch'} · ${e.reminder || 'Nhắc đúng ngày'}</small></div><span class="event-tag">${e.tag || (e.lunar ? 'Lịch âm' : 'Lịch dương')}</span></article>`; }).join('');
}
function openModal(id) { $(id).classList.remove('hidden'); }
function closeModal(id) { $(id).classList.add('hidden'); }
$('#addEvent').addEventListener('click', () => openModal('#modalBackdrop'));
$('#modalClose').addEventListener('click', () => closeModal('#modalBackdrop'));
$('#loginButton').addEventListener('click', () => openModal('#loginBackdrop'));
$('#loginClose').addEventListener('click', () => closeModal('#loginBackdrop'));
$('#googleLogin').addEventListener('click', () => { $('#loginButton').textContent = 'DU'; closeModal('#loginBackdrop'); });
$('#appleLogin').addEventListener('click', () => { $('#loginButton').textContent = 'DU'; closeModal('#loginBackdrop'); });
$('#themeToggle').addEventListener('click', () => { document.body.classList.toggle('dark'); localStorage.setItem('anlich-dark', document.body.classList.contains('dark')); });
$('#prevMonth').addEventListener('click', () => { viewDate.setMonth(viewDate.getMonth() - 1); renderCalendar(); });
$('#nextMonth').addEventListener('click', () => { viewDate.setMonth(viewDate.getMonth() + 1); renderCalendar(); });
$('#eventForm').addEventListener('submit', e => { e.preventDefault(); const data = new FormData(e.target); const d = new Date(`${data.get('date')}T00:00:00`); events.push({ title: data.get('title'), date: data.get('date'), lunar: data.get('lunar') ? 'Lặp theo lịch âm' : 'Ngày dương lịch', reminder: data.get('reminder') === '0' ? 'Nhắc đúng ngày' : `Nhắc trước ${data.get('reminder')} ngày`, tag: data.get('lunar') ? 'Lịch âm' : 'Lịch dương' }); localStorage.setItem('anlich-events', JSON.stringify(events)); renderEvents(); renderCalendar(); closeModal('#modalBackdrop'); e.target.reset(); });
document.addEventListener('click', e => { if (e.target.classList.contains('modal-backdrop')) e.target.classList.add('hidden'); });
if (localStorage.getItem('anlich-dark') === 'true') document.body.classList.add('dark');
renderCalendar(); renderEvents();
