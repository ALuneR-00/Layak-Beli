// ══ PETAL GENERATOR ══
(function(){
const container = document.getElementById('petals');
const colors = [
'rgba(240,160,185,.7)','rgba(255,182,200,.6)','rgba(220,140,165,.5)',
'rgba(245,200,215,.8)','rgba(255,210,220,.6)','rgba(200,160,200,.5)',
'rgba(255,230,240,.7)','rgba(235,180,210,.6)',
 ];
for(let i=0; i<22; i++){
const el = document.createElement('div');
el.className = 'petal';
const size = 8 + Math.random() * 14;
const left = Math.random() * 110 - 5;
const dur = 8 + Math.random() * 14;
const delay = Math.random() * 20;
const sway = (Math.random() - 0.5) * 200;
el.style.cssText = left:${left}%; width:${size}px; height:${size*1.2}px; background:${colors[Math.floor(Math.random()*colors.length)]}; --sway:${sway}px; animation-duration:${dur}s; animation-delay:${delay}s; transform:rotate(${Math.random()*360}deg);;
container.appendChild(el);
}
})();

// ══ STORAGE ══
const LS = {
get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};
const getUsers = () => LS.get('lb_users') || {};
const saveUsers = u => LS.set('lb_users', u);
const getHistory = u => LS.get(lb_hist_${u}) || []; const saveHistory = (u, h) =&gt; LS.set(lb_hist_${u}, h);

// ══ SESSION ══
let session = { user: null, profile: null, isGuest: false };
let selectedProfile = null, payMode = 'cash', quizAns = [], curQ = 0, lastResult = null;

// ══ HELPERS ══
const (id)?.value || '').replace(/\D/g, '')) || 0;
const fmt = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
function toast(msg, dur = 2600) {
const t = latex
('toast'); t.textContent = msg; t.classList.add('show'); setTimeout(() =&gt; t.classList.remove('show'), dur); } function showErr(id, msg) { const el = 

(id); el.textContent = msg; el.style.display = 'block'; }
function hideErr(id) { $`(id).style.display = 'none'; }

['income', 'price', 'savings', 'installment'].forEach(id => {
const el = `$(id); if (!el) return;
el.addEventListener('input', function () {
const r = this.value.replace(/\D/g, '');
this.value = r ? parseInt(r).toLocaleString('id-ID') : '';
});
});

// ══ PAGES ══
function goPage(id) {
document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
('nb-analyze').classList.toggle('active', id === 'pg-app');
if (('nb-hist').classList.toggle('active', id === 'pg-history');
if (id === 'pg-history') renderHistory();
}

// ══ AUTH ══
function switchTab(tab) {
document.querySelectorAll('.auth-tab').forEach((t, i) => t.classList.toggle('active', i === (tab === 'login' ? 0 : 1)));
('tab-register').style.display = tab === 'login' ? 'none' : 'block';
}

function doLogin() {
hideErr('l-err');
const u = ('l-pass').value.trim();
const users = getUsers();
if (!users[u] || users[u].password !== p) { showErr('l-err', 'Username atau password salah 🥺'); return; }
session = { user: u, profile: users[u].profile, isGuest: false };
startApp();
}

function doRegister() {
hideErr('r-err');
const name = ('r-user').value.trim().toLowerCase(), p = $`('r-pass').value.trim();
if (!name || !u || !p) { toast('Lengkapi semua field dulu ya~ 🌸'); return; }
if (p.length < 4) { toast('Password minimal 4 karakter ya 🌷'); return; }
const users = getUsers();
if (users[u]) { showErr('r-err', 'Username udah dipakai, coba yang lain 🌷'); return; }
users[u] = { password: p, name, profile: null, createdAt: new Date().toISOString() };
saveUsers(users);
session = { user: u, profile: null, isGuest: false };
goPage('pg-profile');
}

function guestMode() { session = { user: 'guest', profile: 'worker', isGuest: true }; startApp(); }

// ══ PROFILE ══
function selectProfile(p) {
selectedProfile = p;
$('pc-student').classList.toggle('sel', p === 'student'); $('pc-worker').classList.toggle('sel', p === 'worker');
}

function saveProfile() {
if (!selectedProfile) { toast('Pilih salah satu dulu~ 🌸'); return; }
const users = getUsers();
if (users[session.user]) { users[session.user].profile = selectedProfile; saveUsers(users); }
session.profile = selectedProfile; startApp();
}

// ══ START APP ══
function startApp() {
const nav = $('navbar'); nav.classList.add('show'); if (!session.isGuest) { const users = getUsers(), name = users[session.user]?.name || session.user; $('nb-avatar').textContent = name[0].toUpperCase();
$('nb-hist').style.display = 'flex'; } else { $('nb-avatar').textContent = '?'; $('nb-hist').style.display = 'none'; } const p = session.profile; if (session.isGuest) { $('profile-badge-el').innerHTML = '<div class="profile-badge badge-guest">👤 Mode Tamu</div>';
} else {
const lbl = p === 'student' ? 'Pelajar' : 'Pekerja', cls = p === 'student' ? 'badge-student' : 'badge-worker';
$('profile-badge-el').innerHTML =<div class="profile-badge {lbl}</div>; } if (p === 'student') { $('income-label').textContent = '💰 Uang Saku / Beasiswa per Bulan';
$('income').placeholder = '800.000'; $('price').placeholder = '150.000'; $('savings').placeholder = '300.000'; $('app-subtitle').textContent = 'Sebelum transfer atau jajan, cek dulu sama logika~';
}
resetApp(); goPage('pg-app');
}

function logout() {
session = { user: null, profile: null, isGuest: false };
$('navbar').classList.remove('show'); $('nb-hist').style.display = 'none';
['income', 'price', 'savings', 'installment'].forEach(id => { const el = $(id); if (el) el.value = ''; }); $('item-name').value = '';
goPage('pg-auth');
}

// ══ APP ══
function setPayment(m, el) {
payMode = m;
document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
el.classList.add('active');
`$('cicil-field').style.display = m === 'cicil' ? 'block' : 'none';
}

function setStep(n) {
document.querySelectorAll('.step').forEach((s, i) => s.classList.toggle('active', i === n - 1));
for (let i = 1; i <= 3; i++) {
const p = {i}); p.classList.remove('active', 'done'); if (i &lt; n) p.classList.add('done'); if (i === n) p.classList.add('active'); } for (let i = 1; i &lt;= 2; i++) $(pl${i}`).classList.toggle('done', i < n);
window.scrollTo({ top: 0, behavior: 'smooth' });
}

const Qs = [
{
q: "Udah berapa lama kepikiran beli ini?", hint: "Jujur ya — kapan pertama kali pengen? 🤔",
opts: [{ i: "⚡", t: "Baru tadi / hari ini", s: 2 }, { i: "📅", t: "Udah sekitar seminggu", s: 1 }, { i: "🗓️", t: "Lebih dari sebulan", s: 0 }]
},
{
q: "Kondisi kamu saat ini gimana?", hint: "Mood ngaruh banget ke keputusan belanja, lho~ 🧠",
opts: [{ i: "😊", t: "Santai, lagi baik-baik aja", s: 0 }, { i: "😩", t: "Lagi bosen / stress / capek", s: 2 }, { i: "🛍️", t: "Habis lihat iklan / influencer", s: 2 }]
},
{
q: "Kalau harganya 2× lipat, masih mau beli?", hint: "Ini buat ngukur seberapa penting ini buat kamu 💭",
opts: [{ i: "💪", t: "Iya, tetap butuh / mau beli", s: 0 }, { i: "🤔", t: "Mikir dulu deh...", s: 1 }, { i: "❌", t: "Ngga jadi sih kalau segitu", s: 2 }]
}
];

function goQuiz() {
if (!rp('income') || !rp('price')) { toast('Isi penghasilan dan harga barang dulu ya~ 🌸'); return; }
quizAns = []; curQ = 0; setStep(2); renderQ();
}

function renderQ() {
{i < curQ ? 'done' : i === curQ ? 'active' : ''}"></div>).join(''); const q = Qs[curQ]; $('quiz-body').innerHTML = <div class="quiz-q"&gt;${q.q}</div><div class="quiz-hint">{q.opts.map((o, i) => <div class="qopt" onclick="pickAns(${i})"><span class="qopt-icon">${o.i}&lt;/span&gt;&lt;span&gt;${o.t}</span></div>).join('')}&lt;/div>;
}

function pickAns(idx) {
document.querySelectorAll('.qopt').forEach(o => o.classList.remove('sel'));
document.querySelectorAll('.qopt')[idx].classList.add('sel');
setTimeout(() => { quizAns.push(Qs[curQ].opts[idx].s); curQ++; curQ < Qs.length ? renderQ() : buildResults(); }, 380);
}

function getConfig() {
const p = session.profile;
if (p === 'student') return {
bN: .40, bW: .20, bI: .15, bS: .25, efMult: 1,
comps: [
{ e: '🍜', u: 5000, l: 'Indomie rebus warung' }, { e: '🧋', u: 8000, l: 'Es teh susu kampus' },
{ e: '🖨️', u: 5000, l: 'Print dokumen' }, { e: '🎮', u: 10000, l: 'Top-up game' },
{ e: '🚗', u: 3000, l: 'Parkir motor kampus' }, { e: '🌯', u: 8000, l: 'Jajan di kantin' },
 ]
};
return {
bN: .50, bW: .30, bI: .25, bS: .20, efMult: 3,
comps: [
{ e: '🍱', u: 20000, l: 'Makan siang sederhana' }, { e: '☕', u: 38000, l: 'Kopi kekinian' },
{ e: '⛽', u: 10000, l: 'Liter bensin Pertalite' }, { e: '📱', u: 55000, l: 'Bulan Netflix' },
{ e: '🧋', u: 25000, l: 'Cup boba / teh susu' }, { e: '🎮', u: 30000, l: 'Top-up game (30rb)' },
 ]
};
}

function buildResults() {
const cfg = getConfig();
const income = rp('income'), price = rp('price'), savings = rp('savings'),
cat = $('category').value, inst = payMode === 'cicil' ? rp('installment') : 0, ec = payMode === 'cicil' ? inst : price, itemName = $('item-name').value.trim() || 'Barang ini';
const lim = cat === 'need' ? income * cfg.bN : cat === 'want' ? income * cfg.bW : income * cfg.bI;
const efT = income * cfg.efMult, inBudget = ec <= lim, efOk = savings >= efT, ratio = ec / income;
const canAff = payMode === 'cash' ? savings >= price : true;
const impS = quizAns.reduce((a, b) => a + b, 0);

let score = 100;
if (ratio > .5) score -= 50; else if (ratio > .3) score -= 30; else if (ratio > .2) score -= 15; else if (ratio > .1) score -= 5;
if (!inBudget) score -= 18; if (!efOk) score -= 12; if (!canAff) score -= 20;
if (cat === 'invest') score += 8;
if (impS >= 4) score -= 15; else if (impS === 3) score -= 8;
score = Math.max(0, Math.min(100, score));

let cls, badge, title, sub;
if (score >= 68) { cls = 'green'; badge = '🌸 Layak Beli'; title = 'Gas Beli!'; sub = 'Kondisi keuanganmu cukup sehat untuk pembelian ini. Lanjut!'; }
else if (score >= 38) { cls = 'yellow'; badge = '🌼 Pertimbangkan'; title = 'Pikir Dua Kali'; sub = 'Bukan berarti ngga boleh — tapi ada hal yang perlu diperhatiin dulu sebelum checkout ya~'; }
else { cls = 'red'; badge = '🌷 Belum Saatnya'; title = 'Tahan Dulu!'; sub = 'Kondisi keuanganmu belum ideal untuk ini. Simpan dulu — nanti pasti bisa beli dengan lebih tenang! 💕'; }

let ipCls, ipMsg;
if (impS <= 1) { ipCls = 'iok'; ipMsg = '✓ Bukan pembelian impulsif'; }
else if (impS <= 3) { ipCls = 'iwn'; ipMsg = '⚠ Ada sedikit dorongan impulsif'; }
else { ipCls = 'ibd'; ipMsg = '✕ Kemungkinan pembelian impulsif'; }

const bS = income * cfg.bS, mNeeded = bS > 0 ? Math.ceil(price / bS) : 999;
const catL = cat === 'need' ? Kebutuhan (${Math.round(cfg.bN * 100)}%): cat === 'want' ?Keinginan ({Math.round(cfg.bI * 100)}%)`;

lastResult = { id: Date.now(), date: new Date().toISOString(), itemName, price, income, score, cls, verdict: title, category: cat, payMode, profile: session.profile || 'worker', impS };

setStep(3);
('vbadge').textContent = badge; ('vsub').textContent = sub;
('ipill-el').innerHTML = <div class="ipill ${ipCls}">${ipMsg}&lt;/div>;
setTimeout(() => { $`('bfill').style.width = score + '%'; }, 200);
if (score >= 68) confetti();

if (session.isGuest) {
$('guest-nudge-el').innerHTML =<div class="guest-nudge"><div class="gn-text"><b>Mode Tamu 🌸</b><br>Histori tidak tersimpan. Daftar buat lacak kebiasaan belanjamu!</div><div class="gn-btn" onclick="logout()">Daftar →</div></div>; } else { saveToHistory(); $('guest-nudge-el').innerHTML = <div class="guest-nudge" style="border-color:rgba(106,170,138,.3);background:rgba(106,170,138,.05);"&gt;&lt;div class="gn-text" style="color:var(--sage);"&gt;🌸 Analisis disimpan ke histori kamu!&lt;/div&gt;&lt;div class="gn-btn" onclick="goPage('pg-history')" style="color:var(--sage);border-color:rgba(106,170,138,.4);background:rgba(106,170,138,.1);"&gt;Lihat →&lt;/div&gt;&lt;/div>;
}

$('breakdown').innerHTML = [ { l: session.profile === 'student' ? 'Uang Saku Bulanan' : 'Penghasilan Bulanan', v: fmt(income), c: 'nu' }, { l: 'Budget ' + catL, v: fmt(lim), c: 'ok' }, { l: payMode === 'cicil' ? 'Cicilan / bln' : 'Harga Barang', v: fmt(ec), c: inBudget ? 'ok' : 'bd' }, { l:Dana Darurat Ideal (latex
{cfg.efMult}× gaji)`, v: fmt(efT), c: 'wn' }, { l: 'Tabungan Kamu', v: fmt(savings), c: efOk ? 'ok' : 'wn' }, { l: '% Penghasilan Terpakai', v: Math.round(ratio * 100) + '%', c: ratio &lt;= .1 ? 'ok' : ratio &lt;= .3 ? 'wn' : 'bd' }, ].map(r =&gt; `<div class="brow-row"&gt;&lt;span class="lbl"&gt;

{r.l}</span><span class="val {r.v}</span></div>`).join('');

const maxShow = Math.min(mNeeded, 24); let chips = '';
for (let i = 1; i <= maxShow; i++) chips += <div class="mc ${i === mNeeded ? 'final' : 'filled'}">${i}&lt;/div>;
if (mNeeded > 24) chips += <div class="mc extra"&gt;+${mNeeded - 24} bln</div>; const tnote = mNeeded &lt;= 1 ? '🎉 Tabunganmu sudah cukup buat beli ini sekarang!' : mNeeded &lt;= 3 ?💪 Nabung <b>${mNeeded} bulan&lt;/b&gt; dan siap! : ⏳ Butuh &lt;b&gt;${mNeeded} bulan</b> nabung. Sanggup?;$('timeline').innerHTML = <div class="t-months"&gt;${chips}</div><div class="t-note">${tnote} Kita asumsikan kamu nabung &lt;b&gt;${fmt(bS)}/bulan</b>. Worth it ngga nih?</div>`;

$('cmp-grid').innerHTML = cfg.comps.map(c =&gt;<div class="cmp-item"><div class="cmp-emoji">{Math.floor(price / c.u)}×</div><div class="cmp-lbl">${c.l}&lt;/div&gt;&lt;/div>).join('');

const tips = [];
if (!inBudget) tips.push({ i: '📊', t: Ini melebihi budget${catL}. Coba hemat pos lain dulu bulan ini ya~}); if (!efOk) tips.push({ i: '🏦', t:Dana darurat idealnya latex
{fmt(efT)}. Prioritasin ini sebelum belanja besar~` }); if (impS &gt;= 4) tips.push({ i: '🧠', t: 'Kelihatannya impulsif nih. Tunggu 48 jam — kalau masih mau, baru beli!' }); if (ratio &gt; .3) tips.push({ i: '⏳', t: `Harga ini 

{Math.round(ratio * 100)}% dari penghasilanmu. Nabung dulu biar lebih tenang~}); if (payMode === 'cicil') tips.push({ i: '💳', t: 'Pastiin total semua cicilanmu ngga lebih dari 30% penghasilan bulanan ya.' }); if (cat === 'invest') tips.push({ i: '📈', t: 'Investasi & alat belajar bisa balik modal. Kalau bikin makin produktif, worth it banget!' }); if (score &gt;= 68) tips.push({ i: '✨', t: 'Keuanganmu sehat! Tapi tetap tanya diri sendiri: butuh atau cuma pengen? 💕' }); if (!tips.length) tips.push({ i: '💡', t:Terapkan ${session.profile === 'student' ? '40/20/30' : '50/30/20'} rule tiap bulan ya~ 🌸 });

$('tips').innerHTML = tips.map(t =&gt;<div class="tip-row"><span class="ticon">{t.t}</span></div>`).join('');
}

function saveToHistory() {
if (!lastResult || session.isGuest) return;
const h = getHistory(session.user); h.unshift(lastResult); if (h.length > 50) h.pop(); saveHistory(session.user, h);
}

function renderHistory() {
const h = getHistory(session.user), total = h.length;
if (total === 0) {
('hist-stats').innerHTML = ''; return;
}
const avg = Math.round(h.reduce((a, b) => a + b.score, 0) / total);
const gasC = h.filter(x => x.cls === 'green').length;
{total}</div><div class="hstat-lbl">Total Analisis</div></div><div class="hstat"><div class="hstat-val">${gasC}×&lt;/div&gt;&lt;div class="hstat-lbl"&gt;Gas Beli 🌿&lt;/div&gt;&lt;/div>;

const cM = { need: 'Kebutuhan', want: 'Keinginan', invest: 'Investasi' };
const vM = { green: 'Layak Beli', yellow: 'Pikir Dulu', red: 'Tahan Dulu' };
const pM = { student: 'Pelajar', worker: 'Pekerja' };

$('hist-list').innerHTML = h.map(item =&gt; { const d = new Date(item.date); const ds = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); const ts = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }); const harusnya = item.cls === 'red' ? '&lt;div class="harusnya-tag"&gt;😬 Harusnya dipikir ulang nih!&lt;/div&gt;' : ''; return<div class="hist-item"><div class="hi-top"><div><div class="hi-name">{ds} · {pM[item.profile] || ''}</div>{item.cls}">{item.score}/100</div></div></div><div class="hi-bar"><div class="hi-bar-fill {item.score}%"></div></div><div class="hi-bottom"><div class="hi-price">{cM[item.category] || ''} · ${item.payMode === 'cicil' ? 'Cicilan' : 'Cash'}&lt;/div&gt;&lt;/div&gt;&lt;/div>;
}).join('');
}

function resetApp() {
quizAns = []; curQ = 0; lastResult = null; $('bfill').style.width = '0%'; document.querySelectorAll('.step').forEach((s, i) =&gt; s.classList.toggle('active', i === 0)); for (let i = 1; i &lt;= 3; i++) { const p = $(ps${i}); p.classList.remove('active', 'done'); if (i === 1) p.classList.add('active'); } $('pl1').classList.remove('done'); `$('pl2').classList.remove('done');
}

function confetti() {
const cols = ['#f0a8b8', '#d4607a', '#a07cc5', '#6aaa8a', '#f5c0d0', '#e8d0f0', '#b0d8c0'];
for (let i = 0; i < 60; i++) setTimeout(() => {
const el = document.createElement('div'); el.className = 'cp';
el.style.cssText = left:${Math.random() * 100}vw; background:${cols[Math.floor(Math.random() * cols.length)]}; width:${7 + Math.random() * 7}px; height:${7 + Math.random() * 7}px; border-radius:50%; --d:${(Math.random() - 0.5) * 200}px; animation-duration:${2 + Math.random() * 2}s; animation-delay:${Math.random() * 0.4}s;;
document.body.appendChild(el); el.addEventListener('animationend', () => el.remove());
}, i * 25);
}