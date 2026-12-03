
/* ============ Иконки (Material) ============ */
const IC = {
  home:'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
  person:'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
  settings:'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
  shield:'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z',
  add:'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  edit:'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
  del:'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
  check:'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  close:'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  back:'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  wheel:'M12 2a10 10 0 100 20 10 10 0 000-20zM13 4.06A8 8 0 0119.94 11H13V4.06zM11 4.06V11H4.06A8 8 0 0111 4.06zM4.06 13H11v6.94A8 8 0 014.06 13zM13 19.94V13h6.94A8 8 0 0113 19.94z',
  posts:'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
  logout:'M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z'
};
const ic = (n, cls='') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path ${n==='wheel'?'fill-rule="evenodd" ':''}d="${IC[n]}"/></svg>`;

/* ============ Общее состояние (теперь приходит из Supabase, а не localStorage) ============ */
const KEY_LANG = 'inkli_lang', KEY_SET = 'inkli_settings', KEY_GUEST = 'inkli_guest';

let siteSettings = { ru: 'Кастомки Инкли', en: 'Kastomki Inkli' };
let modesList = [];   // {id, title, desc, cover, examples:[{img,cap}], created, author, status, reason}
let usersList = [];   // {id, name, role, banned, created, displayName, bio, avatar}
let booting = true;
let dbError = '';

let lang = localStorage.getItem(KEY_LANG) || 'ru';
let me = null;
let view = {name:'home', id:null};
let flash = null, editor = null, profDraft = null, homeFilter = 'all';

/* ============ Настройки оформления (это только предпочтение устройства — ок хранить локально) ============ */
const THEMES = {
  rug:    {dots:['#59150E','#BB7935','#261B15','#6A7568','#08080A'], wheel:['#59150E','#BB7935','#261B15','#6A7568','#08080A'], dark:'#08080a', acc:'#bb7935', cur:['#BB7935','#08080A','#F1E3C4']},
  bauhaus:{dots:['#E5432B','#141414','#F4EEDF'], wheel:['#E5432B','#141414','#F4EEDF'], dark:'#141414', acc:'#e5432b', cur:['#E5432B','#141414','#F4EEDF']},
  royal:  {dots:['#390040','#1F0035','#5A0060','#C7940E'], wheel:['#390040','#C7940E','#1F0035','#5A0060'], dark:'#14001f', acc:'#c7940e', cur:['#C7940E','#1F0035','#F3D77A']},
  gold:   {dots:['#19171B','#D29F22','#252628','#5D0018'], wheel:['#19171B','#D29F22','#5D0018','#252628'], dark:'#19171b', acc:'#d29f22', cur:['#D29F22','#19171B','#F0D98A']},
  chevron:{dots:['#56656C','#C8C078','#F1B255','#D15A30','#AD4E2E'], wheel:['#56656C','#C8C078','#F1B255','#D15A30','#AD4E2E'], dark:'#3b2a22', acc:'#f1b255', cur:['#F1B255','#56656C','#FFFFFF']},
  crimson:{dots:['#0C011F','#2B0128','#6D0122','#EC0123','#AB0120'], wheel:['#0C011F','#6D0122','#EC0123','#2B0128','#AB0120'], dark:'#0c011f', acc:'#ec0123', cur:['#EC0123','#0C011F','#FF9AAD']},
  splat:  {dots:['#FF2E93','#6C2BFF','#B7FF1A','#FF8A00','#111111'], wheel:['#FF2E93','#6C2BFF','#B7FF1A','#FF8A00','#111111'], dark:'#000000', acc:'#b7ff1a', cur:['#B7FF1A','#000000','#FF2E93']},
  banner: {dots:['#FFD60A','#12C28D','#FF2D6B','#1E4DFF','#1B1B1F'], wheel:['#FFD60A','#12C28D','#FF2D6B','#1E4DFF','#1B1B1F'], dark:'#1b1b1f', acc:'#e6194b', cur:['#FF2D6B','#1B1B1F','#FFD60A']}
};
function cursorUrl(fill, stroke, hover){
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><path d='M4 3v21l5.5-5 4 9 3.5-1.6-4-8.6h7.6z' fill='${fill}' stroke='${stroke}' stroke-width='2' stroke-linejoin='round'/>${hover?`<circle cx='26' cy='7' r='3.2' fill='${stroke}'/><circle cx='26' cy='7' r='1.5' fill='${fill}'/>`:''}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 4 3, ${hover?'pointer':'auto'}`;
}
const FRAMES_OK = ['1','2','3','4','5'];
const defSet = {theme:'rug', size:'16', cursor:'1', frame:'1', emb:{}};
let set = (()=>{ try { return {...defSet, ...JSON.parse(localStorage.getItem(KEY_SET))}; } catch { return {...defSet}; } })();
if(!THEMES[set.theme]) set.theme = 'rug';
if(!(set.frame === '0' || FRAMES_OK.includes(set.frame))) set.frame = '1';
if(!set.emb || typeof set.emb !== 'object') set.emb = {};
function applySettings(){
  const r = document.documentElement;
  r.dataset.theme = THEMES[set.theme] ? set.theme : 'rug';
  r.style.fontSize = ({'14':14,'16':16,'18':18}[set.size] || 16) + 'px';
  const th = THEMES[r.dataset.theme];
  if(set.cursor === '0'){ r.style.removeProperty('--cur'); r.style.removeProperty('--cur-p'); }
  else { r.style.setProperty('--cur', cursorUrl(th.cur[0], th.cur[1])); r.style.setProperty('--cur-p', cursorUrl(th.cur[2], th.cur[1], true)); }
}
function setSet(k, v){ set[k] = v; localStorage.setItem(KEY_SET, JSON.stringify(set)); applySettings(); render(); }
function resetSet(){ set = {...defSet, emb:{}}; localStorage.setItem(KEY_SET, JSON.stringify(set)); applySettings(); render(); }
function setLang(l){ lang = l; localStorage.setItem(KEY_LANG, l); render(); }

const t = k => T[lang][k];

/* ============ Утилиты и права ============ */
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img = s => (typeof s === 'string' && /^data:image\//.test(s)) ? s : '';
const rank = {user:0,moder:1,admin:2,owner:3};
const isStaff = u => u && rank[u.role] >= 1;
const isAdmin = u => u && rank[u.role] >= 2;
const badge = r => `<span class="badge r-${r}">${esc(T[lang].roles[r])}</span>`;
const shown = u => u.displayName || u.name;
const avatarHtml = (u, big) => {
  const a = img(u.avatar);
  return `<span class="avatar ${big?'big':''}">${a ? `<img src="${a}" alt="">` : esc(shown(u).charAt(0).toUpperCase())}</span>`;
};
const stBadge = s => s==='approved' ? '' :
  `<span class="badge st-${s}">${esc(s==='pending' ? t('stPending') : t('stRejected'))}</span>`;
const win = (v, html, style='') => `<section class="card win v-${v}" ${style?`style="${style}"`:''}>${html}</section>`;
const VARIANTS = ['ochre','heath','willow','oil','night'];

const isMine = m => me && m.author === me.name;
const canCreate = () => isStaff(me);
const canSee    = m => m.status==='approved' || isAdmin(me) || isMine(m);
const canEdit   = m => isAdmin(me) || (isStaff(me) && isMine(m) && m.status!=='approved');
const canReview = m => isAdmin(me) && m.status==='pending';
const pendingCount = () => isAdmin(me) ? modesList.filter(m=>m.status==='pending').length : 0;

function readImage(file, max){
  return new Promise((res, rej) => {
    if(!file || !file.type.startsWith('image/')) return rej();
    const fr = new FileReader();
    fr.onload = () => {
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, max / Math.max(im.width, im.height));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(im.width*k)); c.height = Math.max(1, Math.round(im.height*k));
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0,0,c.width,c.height); x.drawImage(im,0,0,c.width,c.height);
        res(c.toDataURL('image/jpeg', .82));
      };
      im.onerror = rej; im.src = fr.result;
    };
    fr.onerror = rej; fr.readAsDataURL(file);
  });
}
function openImg(src){ document.getElementById('lbImg').src = src; document.getElementById('lb').classList.remove('hidden'); }

/* ============ Supabase: подключение и обёртки над данными ============ */
const CONFIGURED = !/ВСТАВЬ_СЮДА/.test(SUPABASE_URL) && !/ВСТАВЬ_СЮДА/.test(SUPABASE_ANON_KEY);
const sb = CONFIGURED ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

// Детерминированный псевдоемейл из имени пользователя (логины у нас не емейлы,
// а Supabase Auth нужен емейл; кодируем имя в hex, чтобы годились любые символы/кириллица)
async function usernameToEmail(name){
  const norm = name.trim().toLowerCase();
  let hex;
  try{
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('inkli|'+norm));
    hex = [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,40);
  }catch{ hex = [...new TextEncoder().encode(norm)].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,60); }
  return `u${hex}@${EMAIL_DOMAIN}`;
}

function rowToUser(r){ return {id:r.id, name:r.name, role:r.role, banned:r.banned, created:r.created, displayName:r.display_name||'', bio:r.bio||'', avatar:r.avatar||''}; }
function rowToMode(r){ return {id:r.id, title:r.title, desc:r.description||'', cover:r.cover||'', examples:(r.examples||[]).filter(e => !(e && e._emb)), emb:((r.examples||[]).find(e => e && e._emb) || {})._emb || {}, created:r.created, author:r.author||'', status:r.status, reason:r.reason||''}; }

async function fetchSiteSettings(){
  const {data, error} = await sb.from('site_settings').select('*').eq('id',1).maybeSingle();
  if(error) dbError = error.message;
  if(data) siteSettings = {ru:data.name_ru, en:data.name_en};
}
// Быстрая загрузка: список режимов идёт БЕЗ тяжёлых примеров (examples), они подтягиваются фоном.
const MODE_COLS = 'id,title,description,cover,created,author,author_id,status,reason';
let modesFullP = null;
async function fetchModes(){
  const {data, error} = await sb.from('modes').select(MODE_COLS).order('created', {ascending:false});
  if(error) dbError = error.message;
  const old = new Map(modesList.map(m => [m.id, m]));
  modesList = (data||[]).map(r => { const m = rowToMode(r), o = old.get(m.id); if(o && o.full){ m.examples = o.examples; m.emb = o.emb; m.full = true; } return m; });
  modesFullP = fetchModesExtra();   // фоном, не ждём
}
async function fetchModesExtra(){
  const {data, error} = await sb.from('modes').select('id,examples');
  if(error || !data) return;
  const ex = new Map(data.map(r => [r.id, r.examples || []]));
  modesList.forEach(m => { if(ex.has(m.id)){ const a = ex.get(m.id); m.examples = a.filter(e => !(e && e._emb)); m.emb = (a.find(e => e && e._emb) || {})._emb || {}; m.full = true; } });
  if(me && !editor && !booting) render();
}
async function fetchUsersList(){
  const {data, error} = await sb.from('profiles').select('*').order('created', {ascending:true});
  if(error) dbError = error.message;
  usersList = (data||[]).map(rowToUser);
}
async function fetchMyProfile(){
  const {data:{user}} = await sb.auth.getUser();
  if(!user){ if(!(me && me.guest)) me = null; return; }
  const {data, error} = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if(error) dbError = error.message;
  if(!data){ await sb.auth.signOut(); me = null; flash = {type:'err', text:t('noProfile')}; return; }
  const u = rowToUser(data);
  if(u.banned){ await sb.auth.signOut(); me = null; flash = {type:'err', text:t('isBanned')}; return; }
  me = u;
}
async function loadAll(){
  dbError = '';
  await Promise.all([fetchSiteSettings(), fetchModes(), fetchUsersList(), fetchMyProfile()]);
}
function subscribeRealtime(){
  sb.channel('inkli-sync')
    .on('postgres_changes', {event:'*', schema:'public', table:'modes'}, async () => { await fetchModes(); render(); })
    .on('postgres_changes', {event:'*', schema:'public', table:'posts'}, async () => { if(!postsLoaded) return; await fetchPosts(); if(view.name==='posts') render(); })
    .on('postgres_changes', {event:'*', schema:'public', table:'site_settings'}, async () => { await fetchSiteSettings(); render(); })
    .on('postgres_changes', {event:'*', schema:'public', table:'profiles'}, async () => {
      await fetchUsersList();
      if(me && !me.guest) await fetchMyProfile();
      render();
    })
    .subscribe();
}

/* ============ Рендер ============ */
function renderHeader(){
  const name = siteSettings[lang] || siteSettings.ru;
  document.getElementById('siteName').textContent = name;
  document.title = name;
  document.documentElement.lang = lang;
  document.getElementById('langBtn').textContent = lang==='ru' ? 'EN' : 'RU';
  const lo = document.getElementById('logoutBtn');
  document.getElementById('whoami').innerHTML = me ? (me.guest ? `<span class="muted">${esc(t('guest'))}</span>` : `<span onclick="go('profile')" style="cursor:pointer">${avatarHtml(me)}</span>`) : '';
  lo.classList.toggle('hidden', !me); lo.innerHTML = ic('logout'); lo.title = me && me.guest ? t('loginOrReg') : t('logout');
}

function renderNav(){
  const host = document.getElementById('navHost');
  if(!me){ host.innerHTML = ''; return; }
  const items = [['home','home',t('home')],['pick','wheel',t('pick')],['posts','posts',t('posts')]];
  if(!me.guest) items.push(['profile','person',t('profile')]);
  items.push(['settings','settings',t('settings')]);
  if(isStaff(me)) items.push(['admin','shield',t('admin')]);
  const pc = pendingCount();
  host.innerHTML = `<nav class="win v-night">${items.map(([k,icon,label]) => {
    const on = view.name===k || (k==='home' && view.name==='mode');
    return `<button class="${on?'on':''}" onclick="go('${k}')"><span class="pill">${ic(icon)}${k==='home' && pc ? `<span class="count">${pc}</span>` : ''}</span>${esc(label)}</button>`;
  }).join('')}</nav>`;
}
function renderFab(){
  const host = document.getElementById('fabHost');
  host.innerHTML = (me && canCreate() && view.name==='home' && !editor)
    ? `<button class="fab" onclick="newMode()">${ic('add')}${esc(t('newMode'))}</button>` : '';
}

function render(){
  if(!CONFIGURED){
    document.getElementById('app').innerHTML = `<section class="card win v-heath setupbox">
      <h2 class="hd">${t('setupTitle')}</h2><p>${t('setupBody')}</p></section>`;
    document.getElementById('navHost').innerHTML = ''; document.getElementById('fabHost').innerHTML = '';
    return;
  }
  if(booting){
    const app0 = document.getElementById('app');
    if(!app0.querySelector('.boot')) app0.innerHTML = `<div class="boot"><img class="boot-face" src="assets/mascot/faces/${window.BOOT_FACE || 'peace'}.webp" alt="${esc(t('loading'))}"></div>`;
    document.getElementById('navHost').innerHTML = ''; document.getElementById('fabHost').innerHTML = '';
    return;
  }
  renderHeader();
  const app = document.getElementById('app');
  const f = flash ? `<div class="msg ${flash.type}">${esc(flash.text)}</div>` : ''; flash = null;
  const dbb = dbError ? win('heath', `<h2 class="hd">${t('dbErr')}</h2><p>${esc(dbError)}</p><p class="muted">${/permission denied/i.test(dbError) ? t('grantHelp') : t('dbHelp')}</p>`) : '';
  if(!me){ app.innerHTML = dbb + f + authView(); renderNav(); renderFab(); return; }
  if(me.guest && view.name==='profile') view = {name:'home', id:null};
  let body;
  if(view.name==='admin' && isStaff(me)) body = adminView();
  else if(view.name==='pick') body = pickView();
  else if(view.name==='posts'){
    if(!postsLoaded && !postsLoading){ postsLoading = true; fetchPosts().finally(() => { postsLoading = false; if(view.name==='posts') render(); }); }
    body = postsView();
  }
  else if(view.name==='profile') body = profileView();
  else if(view.name==='settings') body = settingsView();
  else if(view.name==='mode') body = modeView();
  else body = homeView();
  app.innerHTML = dbb + f + body;
  renderNav(); renderFab();
  if(view.name==='pick' && pickMode==='wheel') startWheelLoop();
}

let authMode = 'login';
let authBusy = false;
function authView(){
  const reg = authMode==='register';
  return win('heath', `<h2 class="hd">${reg?t('register'):t('login')}</h2>
    ${reg && usersList.length===0 ? `<p class="muted">${t('firstInfo')}</p>`:''}
    <form onsubmit="submitAuth(event)">
      <label>${t('username')}</label><input id="u" autocomplete="username" required ${authBusy?'disabled':''}>
      <label>${t('password')}</label><input id="p" type="password" autocomplete="${reg?'new-password':'current-password'}" required ${authBusy?'disabled':''}>
      <button class="btn full" style="margin-top:.7rem" ${authBusy?'disabled':''}>${reg?t('create'):t('enter')}</button>
    </form>
    <div class="muted" style="text-align:center;margin:.9rem 0 .6rem;letter-spacing:.14em;text-transform:uppercase;font-size:.7rem">${t('or')}</div>
    <button class="btn outline full" onclick="enterGuest()" ${authBusy?'disabled':''}>${t('guestBtn')}</button>
    <p class="muted" style="margin:.6rem 0 0;text-align:center">${t('guestNote')}</p>
    <p class="muted" style="margin:1rem 0 0">${reg?t('haveacc'):t('noacc')}
      <a href="#" style="color:var(--ti);font-weight:700" onclick="authMode='${reg?'login':'register'}';render();return false">${reg?t('login'):t('register')}</a></p>`,
    'max-width:440px;margin:2.5rem auto');
}

/* ---------- Посты ---------- */
let postsList = [], postsErr = '', postsLoaded = false, postsLoading = false, postsLimit = 20;
let postDraft = {body:'', images:[]}, postBusy = false;
const POST_MAX_IMG = 4;
function rowToPost(r){ return {id:r.id, authorId:r.author_id, author:r.author||'', body:r.body||'', images:(Array.isArray(r.images)?r.images:[]).filter(x=>img(x)), created:r.created}; }
async function fetchPosts(){
  const {data, error} = await sb.from('posts').select('*').order('created', {ascending:false}).limit(postsLimit);
  postsLoaded = true;
  if(error){ postsErr = error.message; postsList = []; return; }
  postsErr = ''; postsList = (data||[]).map(rowToPost);
}
const canPost = () => !!(me && !me.guest);
const canDelPost = p => !!(me && !me.guest && (isAdmin(me) || p.authorId === me.id));
function postsView(){
  const err = postsErr ? win('heath', `<h2 class="hd">${t('postsErr')}</h2><p>${esc(postsErr)}</p><p class="muted">${t('postsHelp')}</p>`) : '';
  const comp = canPost() ? win('willow', `<h2 class="hd">${t('postsTitle')}</h2>
    <textarea maxlength="2000" placeholder="${esc(t('postPh'))}" oninput="postDraft.body=this.value">${esc(postDraft.body)}</textarea>
    ${postDraft.images.length ? `<div class="pthumbs">${postDraft.images.map((s,i)=>`<div class="pth"><img src="${s}" alt=""><button type="button" onclick="postImgDel(${i})" aria-label="x">×</button></div>`).join('')}</div>` : ''}
    <div class="prow">
      <label class="btn outline sm">${ic('add')}${esc(t('postAddImg'))}<input type="file" accept="image/*" multiple style="display:none" onchange="postImgAdd(this)"></label>
      <span class="grow"></span>
      <button class="btn" onclick="publishPost()" ${postBusy?'disabled':''}>${esc(t('postPublish'))}</button>
    </div>`) : win('night', `<p style="margin:0">${esc(t('postGuest'))}</p>`);
  const feed = postsList.map((p, n) => {
    const u = usersList.find(x => x.id === p.authorId) || {name:p.author||'?', role:'user', avatar:'', displayName:''};
    const when = new Date(p.created).toLocaleString(lang==='ru'?'ru-RU':'en-GB', {dateStyle:'medium', timeStyle:'short'});
    return win(VARIANTS[n % VARIANTS.length], `<div class="post">
      <div class="phead">${avatarHtml(u)}<div class="grow"><b>${esc(shown(u))}</b>${badge(u.role)}<div class="muted">${esc(when)}</div></div>
        ${canDelPost(p) ? `<button class="btn sm outline" onclick="delPost('${esc(p.id)}')">${ic('del')}</button>` : ''}</div>
      ${p.body ? `<div class="pbody">${esc(p.body)}</div>` : ''}
      ${p.images.length ? `<div class="pimgs n${Math.min(p.images.length,4)}">${p.images.map(s=>`<img src="${s}" alt="" loading="lazy" onclick="openImg(this.src)">`).join('')}</div>` : ''}
    </div>`);
  }).join('');
  const more = postsList.length >= postsLimit ? `<p style="text-align:center"><button class="btn outline" onclick="postsMore()">${esc(t('postMore'))}</button></p>` : '';
  if(!postsLoaded) return err + comp + `<p class="muted" style="text-align:center">${esc(t('loading'))}</p>`;
  return err + comp + (postsList.length ? feed + more : (postsErr ? '' : `<p class="muted" style="text-align:center">${esc(t('postEmpty'))}</p>`));
}
async function postImgAdd(inp){
  const files = [...inp.files];
  for(const f of files){
    if(postDraft.images.length >= POST_MAX_IMG){ flash = {type:'err', text:t('postImgMax')}; break; }
    try{ postDraft.images.push(await readImage(f, 1100)); } catch { flash = {type:'err', text:t('imgErr')}; }
  }
  render();
}
async function postsMore(){ postsLimit += 20; await fetchPosts(); render(); }
function postImgDel(i){ postDraft.images.splice(i,1); render(); }
async function publishPost(){
  if(!canPost() || postBusy) return;
  const body = postDraft.body.trim();
  if(!body && !postDraft.images.length){ flash = {type:'err', text:t('postEmptyErr')}; render(); return; }
  postBusy = true; render();
  const {error} = await sb.from('posts').insert({author_id: me.id, author: me.name, body, images: postDraft.images});
  postBusy = false;
  if(error){ flash = {type:'err', text:error.message}; render(); return; }
  postDraft = {body:'', images:[]};
  await fetchPosts();
  flash = {type:'ok', text:t('postPosted')}; render();
}
async function delPost(id){
  if(!confirm(t('postDelAsk'))) return;
  const {error} = await sb.from('posts').delete().eq('id', id);
  if(error){ flash = {type:'err', text:error.message}; render(); return; }
  await fetchPosts(); flash = {type:'ok', text:t('postDeleted')}; render();
}

/* ---------- Главная: список режимов ---------- */
function homeView(){
  if(editor) return editorView();
  const staff = isStaff(me);
  let list;
  if(homeFilter==='pending' && isAdmin(me)) list = modesList.filter(m=>m.status==='pending');
  else if(homeFilter==='mine' && staff) list = modesList.filter(m=>isMine(m));
  else { homeFilter='all'; list = modesList.filter(m=>m.status==='approved'); }

  const pc = pendingCount();
  const chips = !staff ? '' : `<div class="chips">
    <button class="chip ${homeFilter==='all'?'on':''}" onclick="homeFilter='all';render()">${t('fAll')}</button>
    ${isAdmin(me) ? `<button class="chip ${homeFilter==='pending'?'on':''}" onclick="homeFilter='pending';render()">${t('fPending')}${pc?` <span class="count">${pc}</span>`:''}</button>` : ''}
    <button class="chip ${homeFilter==='mine'?'on':''}" onclick="homeFilter='mine';render()">${t('fMine')}</button></div>`;

  const cards = list.map((m,i) => {
    const c = img(m.cover);
    const acts = [];
    if(canReview(m)) acts.push(`<button class="btn sm" onclick="approveMode('${m.id}')">${ic('check','s')}${t('approve')}</button>
                                <button class="btn sm danger" onclick="rejectMode('${m.id}')">${ic('close','s')}${t('reject')}</button>`);
    if(canEdit(m)) acts.push(`<button class="ib" title="${esc(t('edit'))}" onclick="editMode('${m.id}')">${ic('edit')}</button>
                              <button class="ib" title="${esc(t('del'))}" onclick="delMode('${m.id}')">${ic('del')}</button>`);
    if(set.frame !== '0'){
      const st = `${stBadge(m.status)}${m.author && staff ? `<span class="muted">${esc(m.author)}</span>`:''}`;
      return frameBox(set.frame, `${picEl(c)}<div class="ftitle">${esc(m.title)}</div>
        <div class="row">${st}</div>${acts.length ? `<div class="row" onclick="event.stopPropagation()">${acts.join('')}</div>` : ''}`,
        m, `mode win v-${VARIANTS[i%VARIANTS.length]}`, `onclick="openMode('${m.id}')"`);
    }
    return `<div class="mode win v-${VARIANTS[i%VARIANTS.length]}" onclick="openMode('${m.id}')">
      <div class="pic">${c ? `<img src="${c}" alt="">` : esc(t('noPic'))}</div>
      <div class="info"><b>${esc(m.title)}</b>
        <div class="row">${stBadge(m.status)}${m.author && staff ? `<span class="muted">${esc(m.author)}</span>`:''}</div>
        ${acts.length ? `<div class="row" onclick="event.stopPropagation()">${acts.join('')}</div>` : ''}
      </div></div>`;
  }).join('');

  const empty = homeFilter==='pending' ? t('noPending') : homeFilter==='mine' ? t('noMine') : (canCreate() ? t('noModesStaff') : t('noModes'));
  return win('night', `<h2 class="hd" style="margin-bottom:.8rem">${t('modes')}</h2>${chips}`) +
    (list.length ? `<div class="grid ${set.frame!=='0'?'gf':''}">${cards}</div>` : win('oil', `<span class="muted" style="font-size:1rem">${empty}</span>`));
}

/* ---------- Лобби режима ---------- */
function modeView(){
  if(editor) return editorView();
  const m = modesList.find(m => m.id === view.id);
  if(!m || !canSee(m)){ view = {name:'home', id:null}; return homeView(); }
  const c = img(m.cover);
  const ex = (m.examples||[]).filter(e=>img(e.img)).map(e =>
    `<figure><img src="${img(e.img)}" alt="" onclick="openImg(this.src)">${e.cap ? `<figcaption>${esc(e.cap)}</figcaption>`:''}</figure>`).join('');
  const note = m.status==='pending' ? `<div class="note warn">${t('pendingNote')}</div>`
    : m.status==='rejected' ? `<div class="note bad"><b>${t('rejectedNote')}:</b> ${esc(m.reason || t('noReason'))}</div>` : '';
  const review = canReview(m) ? `<div class="row" style="margin-bottom:1.2rem">
      <button class="btn" onclick="approveMode('${m.id}')">${ic('check','s')}${t('approve')}</button>
      <button class="btn danger" onclick="rejectMode('${m.id}')">${ic('close','s')}${t('reject')}</button></div>` : '';
  const head = win('heath', `<div class="title-row">
      <button class="ib" onclick="go('home')" title="${esc(t('back'))}">${ic('back')}</button>
      <div class="grow"><h2 class="hd" style="margin:0">${esc(m.title)}</h2></div>
      ${stBadge(m.status)}
      ${canEdit(m) ? `<button class="btn sm" onclick="editMode('${m.id}')">${ic('edit','s')}${t('edit')}</button>` : ''}</div>`);
  const descHtml = `<div class="desc ${m.desc?'':'muted'}">${m.desc ? esc(m.desc) : t('noDesc')}</div>
      ${m.author ? `<p class="muted" style="margin:1rem 0 0">${t('author')}: ${esc(m.author)}</p>` : ''}`;
  const body = set.frame !== '0'
    ? win('oil', `<div class="lobrow"><div class="lobfr">${frameBox(set.frame, `${picEl(c, c?`onclick="openImg('${c}')" style="cursor:zoom-in"`:'')}<div class="ftitle">${esc(m.title)}</div>`, m)}</div>
        <div class="lobtxt">${descHtml}</div></div>`)
    : win('oil', `
      ${c ? `<img src="${c}" alt="" style="max-width:100%;max-height:320px;border-radius:22px;margin-bottom:1rem;cursor:zoom-in" onclick="openImg(this.src)">` : ''}
      ${descHtml}`);
  const examples = win('ochre', `<h2 class="hd">${t('howTo')}</h2>
      ${ex ? `<div class="gallery">${ex}</div>` : `<div class="muted">${t('noExamples')}</div>`}`);
  return note + review + head + body + examples;
}

/* ---------- Редактор режима ---------- */
function editorView(){
  const d = editor.draft, c = img(d.cover);
  const exs = d.examples.map((e,i) => `<div class="ex-edit">
      <img src="${img(e.img)}" alt="">
      <input placeholder="${esc(t('caption'))}" value="${esc(e.cap)}" oninput="editor.draft.examples[${i}].cap=this.value">
      <button class="ib" onclick="rmExample(${i})" title="${esc(t('remove'))}">${ic('close')}</button></div>`).join('');
  const modHint = !isAdmin(me) ? `<div class="note warn">${editor.id ? t('resubmitHint') : t('pendingNote')}</div>` : '';
  return win('oil', `<h2 class="hd">${editor.id ? t('editMode') : t('createMode')}</h2>
    ${modHint}
    <label>${t('mTitle')}</label><input maxlength="60" value="${esc(d.title)}" oninput="editor.draft.title=this.value">
    <label>${t('mDesc')}</label><textarea oninput="editor.draft.desc=this.value">${esc(d.desc)}</textarea>
    <label>${t('cover')}</label>
    ${c ? `<img class="cover-prev" src="${c}" alt="">` : ''}
    <div class="row" style="margin-bottom:1rem"><input type="file" accept="image/*" style="margin:0;width:auto" onchange="pickCover(this)">
      ${c ? `<button class="btn text sm" onclick="editor.draft.cover='';render()">${t('remove')}</button>` : ''}</div>
    <label>${t('modeEmb')}</label>
    <div class="ebox">${['1','2','3','4','5'].map(k => { const cur = (d.emb||{})[k] || 'auto';
      return `<h4>${esc(T[lang].frameN[+k-1])}</h4><div class="etiles" style="margin:0 0 .6rem">${['auto','0'].concat(EMBS.map((_,i)=>String(i+1))).map(v =>
        `<button type="button" class="etile ${cur===v?'on':''}" onclick="setDraftEmb('${k}','${v}')">${v==='auto' ? `<span class="txt">${t('embDef')}</span>` : v==='0' ? `<span class="txt">${t('embNone')}</span>` : embSvg(+v-1)}</button>`).join('')}</div>`; }).join('')}</div>
    <label>${t('examples')}</label>
    <div style="margin:.5rem 0">${exs}</div>
    <input type="file" accept="image/*" multiple onchange="addExamples(this)" title="${esc(t('addExamples'))}">
    <div class="row" style="margin-top:.9rem"><button class="btn" onclick="saveEditor()">${t('save')}</button>
      <button class="btn outline" onclick="editor=null;render()">${t('cancel')}</button></div>`);
}

/* ---------- Профиль ---------- */
function profileView(){
  if(!profDraft) profDraft = {displayName: me.displayName || '', bio: me.bio || '', avatar: me.avatar || ''};
  const p = profDraft;
  return win('heath', `<h2 class="hd">${t('profile')}</h2>
    <div class="row" style="margin-bottom:1.2rem;gap:1.2rem">${avatarHtml({...me, avatar:p.avatar, displayName:p.displayName}, true)}
      <div><div style="font-family:var(--disp);font-size:1.4rem;margin-bottom:.45rem">${esc(p.displayName || me.name)}</div>${badge(me.role)}
      <div class="muted" style="margin-top:.5rem;max-width:420px">${esc(T[lang].perms[me.role])}</div></div></div>
    <label>${t('loginName')}</label><input value="${esc(me.name)}" disabled>
    <label>${t('dispName')}</label><input maxlength="30" value="${esc(p.displayName)}" oninput="profDraft.displayName=this.value">
    <label>${t('bio')}</label><textarea maxlength="300" oninput="profDraft.bio=this.value">${esc(p.bio)}</textarea>
    <label>${t('avatar')}</label>
    <div class="row" style="margin-bottom:1rem"><input type="file" accept="image/*" style="margin:0;width:auto" onchange="pickAvatar(this)">
      ${p.avatar ? `<button class="btn text sm" onclick="profDraft.avatar='';render()">${t('remove')}</button>` : ''}</div>
    <button class="btn" onclick="saveProfile()">${t('save')}</button>`)
  + win('willow', `<h2 class="hd">${t('changePass')}</h2>
    <form onsubmit="changePass(event)">
      <label>${t('curPass')}</label><input id="pc" type="password" autocomplete="current-password" required>
      <label>${t('newPass')}</label><input id="pn" type="password" autocomplete="new-password" required>
      <label>${t('newPass2')}</label><input id="pn2" type="password" autocomplete="new-password" required>
      <button class="btn" style="margin-top:.7rem">${t('save')}</button>
    </form>`);
}

/* ---------- Настройки оформления ---------- */
function settingsView(){
  const seg = (key, opts) => `<div class="seg">${opts.map(([v,l]) =>
    `<button class="${set[key]===v?'on':''}" onclick="setSet('${key}','${v}')">${set[key]===v?ic('check','s'):''}${esc(l)}</button>`).join('')}</div>`;
  const tile = (k, label) => `<button class="tile ${set.theme===k?'on':''}" onclick="setSet('theme','${k}')">
      <div class="dots">${THEMES[k].dots.slice(0,5).map(c=>`<i style="background:${c}"></i>`).join('')}</div>
      <b>${set.theme===k?ic('check','s'):''}${esc(label)}</b></button>`;
  return win('oil', `<h2 class="hd">${t('settings')}</h2>
    <h3>${t('theme')}</h3><div class="themes">${Object.keys(THEMES).map(k=>tile(k,T[lang].themes[k])).join('')}</div>
    <h3>${t('frames')}</h3>
    <div class="ftiles">${['0','1','2','3','4','5'].map(k => `<button class="ftile ${set.frame===k?'on':''}" onclick="setSet('frame','${k}')">
      <svg viewBox="0 0 100 140" preserveAspectRatio="none">${k==='0' ? `<rect class="fl" x="8" y="12" width="84" height="116" rx="14"/>` : `<path class="ff" d="${FRAMES[k].d}"/><path class="fl" d="${FRAMES[k].d}"/>`}</svg>
      <span>${k==='0' ? t('frameNone') : esc(T[lang].frameN[+k-1])}</span></button>`).join('')}</div>
    ${set.frame !== '0' ? `<h3>${t('emblem')}</h3><div class="etiles">
      ${['auto','0'].concat(EMBS.map((_,i)=>String(i+1))).map(v => { const cur = (set.emb||{})[set.frame] || 'auto';
        return `<button class="etile ${cur===v?'on':''}" onclick="setEmb('${v}')">${v==='auto' ? `<span class="txt">${t('embAuto')}</span>` : v==='0' ? `<span class="txt">${t('embNone')}</span>` : embSvg(+v-1)}</button>`; }).join('')}</div>
      <p class="muted">${t('embNote')}</p>` : ''}
    <h3>${t('cursor')}</h3>${seg('cursor',[['1',t('curTheme')],['0',t('curPlain')]])}
    <h3>${t('fontSize')}</h3>${seg('size',[['14',t('small')],['16',t('medium')],['18',t('large')]])}
    <h3>${t('language')}</h3>
    <div class="seg"><button class="${lang==='ru'?'on':''}" onclick="setLang('ru')">${lang==='ru'?ic('check','s'):''}Русский</button>
      <button class="${lang==='en'?'on':''}" onclick="setLang('en')">${lang==='en'?ic('check','s'):''}English</button></div>
    <p class="muted">${t('setNote')}</p>
    <button class="btn outline" onclick="resetSet()">${t('reset')}</button>`);
}

/* ---------- Колесо режимов: магический круг ---------- */
const wheel = {angle:0, spinning:false, v:0, pulse:0, hi:-1, loop:false, last:0, ph1:0, ph2:0, ph3:0, pending:null, g1:null, g2:null};
const wheelList = () => modesList.filter(m=>m.status==='approved');
const rnd = n => { try{ const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }catch{ return Math.floor(Math.random()*n); } };
const KEY_WOFF = 'inkli_wheel_off', KEY_WELIM = 'inkli_wheel_elim';
let wheelOff = new Set((() => { try{ return JSON.parse(localStorage.getItem(KEY_WOFF)) || []; }catch{ return []; } })());
let wheelElim = localStorage.getItem(KEY_WELIM) === '1';
const saveOff = () => { try{ localStorage.setItem(KEY_WOFF, JSON.stringify([...wheelOff])); }catch{} };
const wheelPool = () => wheelList().filter(m => !wheelOff.has(m.id));

function wheelView(){
  const pool = wheelPool();
  const top = pool.length
    ? `<div class="mc-wrap"><canvas id="wheelCv" width="800" height="800"></canvas></div>
       <div class="center"><button class="btn" id="spinBtn" onclick="spinWheel()">${ic('wheel','s')}${t('spin')}</button></div>`
    : `<p class="muted center" style="font-size:1rem">${t('wAllOff')}</p>`;
  return win('night', top) + `<div id="pickRes"></div>` + `<div id="wheelPanel">${wheelPanel()}</div>`;
}
function wheelPanel(){
  const all = wheelList(), pool = wheelPool();
  const chips = all.map(m => { const off = wheelOff.has(m.id);
    return `<button class="wchip ${off?'off':''}" onclick="wheelToggle('${m.id}')">${ic(off?'close':'check','s')}${esc(m.title)}</button>`; }).join('');
  return win('oil', `<h3 style="margin-top:0">${t('wList')} <span class="muted">${pool.length}/${all.length}</span></h3>
    <p class="muted" style="margin:.2rem 0 .8rem">${t('wHint')}</p><div class="wchips">${chips}</div>
    <div class="row" style="margin-top:1rem">
      <button class="chip ${wheelElim?'on':''}" onclick="wheelToggleElim()">${wheelElim?ic('check','s'):''}${t('wElim')}</button>
      <button class="btn outline sm" onclick="wheelRestore()">${t('wRestore')}</button></div>`);
}
function wheelToggle(id){
  if(pickBusy) return;
  if(wheelOff.has(id)) wheelOff.delete(id); else wheelOff.add(id);
  saveOff(); wheel.hi = -1; render();
}
function wheelRemove(id){ if(pickBusy) return; wheelOff.add(id); saveOff(); wheel.hi = -1; render(); }
function wheelRestore(){ if(pickBusy) return; wheelOff.clear(); saveOff(); wheel.hi = -1; render(); }
function wheelToggleElim(){ wheelElim = !wheelElim; try{ localStorage.setItem(KEY_WELIM, wheelElim ? '1' : '0'); }catch{} const p = $('wheelPanel'); if(p) p.innerHTML = wheelPanel(); }

function spinWheel(){
  if(pickBusy) return;
  if(wheel.pending){ wheelOff.add(wheel.pending); wheel.pending = null; saveOff(); const p = $('wheelPanel'); if(p) p.innerHTML = wheelPanel(); }
  const list = wheelPool(); if(!list.length) return;
  pickBusy = true; wheel.spinning = true; wheel.hi = -1;
  const res = $('pickRes'); if(res) res.innerHTML = '';
  const b = $('spinBtn'); if(b) b.disabled = true;
  const TAU = Math.PI*2, n = list.length, seg = TAU/n, idx = rnd(n);
  const jitter = (Math.random()-.5) * seg * .7;
  const target = -Math.PI/2 - (idx+.5)*seg + jitter, from = wheel.angle;
  let delta = (((target - from) % TAU) + TAU) % TAU; delta += TAU * (6 + rnd(3));
  const to = from + delta, dur = reduced() ? 600 : 5400 + Math.random()*1300, t0 = performance.now();
  const step = now => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
    wheel.angle = from + (to - from) * e;
    wheel.v = (to - from) * 4 * Math.pow(1 - k, 3) / (dur/1000);
    if(!wheel.loop) drawWheel();
    if(k < 1){ requestAnimationFrame(step); return; }
    wheel.angle = to % TAU; wheel.v = 0; wheel.pulse = 1; wheel.hi = idx; wheel.spinning = false; pickBusy = false;
    if(!wheel.loop) drawWheel();
    const m = list[idx], cv = $('wheelCv');
    if(cv) burstAt(cv, themeColors(), 130, 1.2);
    showResult(m, `<button class="btn outline" onclick="wheelRemove('${m.id}')">${esc(t('wRemoveWin'))}</button>`);
    const bb = $('spinBtn'); if(bb) bb.disabled = false;
    if(wheelElim) wheel.pending = m.id;
  };
  requestAnimationFrame(step);
}

/* глифы «рун» — детерминированные случайные штрихи */
function mkGlyphs(seed, n){
  let s = seed >>> 0; const r = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296, g = [];
  for(let i=0;i<n;i++){
    const st = []; if(r() < .75) st.push([-.5,.5,.5,.5]);
    let x = -.4 + r()*.2, y = .5; const k = 2 + Math.floor(r()*3);
    for(let j=0;j<k;j++){ const nx = -.45 + r()*.9, ny = -.5 + r(); st.push([x,y,nx,ny]); x = nx; y = ny; }
    g.push({s:st, dot:r() < .3});
  }
  return g;
}
const hexRgb = h => [1,3,5].map(i => parseInt(h.substr(i,2),16));
const lumH = h => { const v = hexRgb(h); return .299*v[0] + .587*v[1] + .114*v[2]; };
function neonCols(th){
  const l = th.dots.filter(c => lumH(c) > 70).sort((a,b) => lumH(b) - lumH(a));
  const A = l[0] || th.acc; return [A, l.find(c => c !== A) || th.acc, th.acc];
}
function ringPath(ctx, C, r, col, lw, glow){
  ctx.beginPath(); ctx.arc(C, C, r, 0, 7); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.shadowColor = col; ctx.shadowBlur = glow; ctx.stroke();
}
function runeBand(ctx, C, rIn, rOut, gl, rot, col, glow){
  const n = gl.length, step = Math.PI*2/n, rm = (rIn+rOut)/2, h = (rOut-rIn)*.8, w = step*rm*.78;
  ctx.beginPath();
  for(let i=0;i<n;i++){
    const a = rot + i*step, ca = Math.cos(a), sa = Math.sin(a), g = gl[i];
    const P = (u,v) => [C + (rm+v*h)*ca - u*w*sa, C + (rm+v*h)*sa + u*w*ca];
    for(const s of g.s){ const p = P(s[0],s[1]), q = P(s[2],s[3]); ctx.moveTo(p[0],p[1]); ctx.lineTo(q[0],q[1]); }
    if(g.dot){ const p = P(.2,.62); ctx.moveTo(p[0]+3,p[1]); ctx.arc(p[0],p[1],3,0,7); }
  }
  ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = glow; ctx.stroke();
}
function starPath(ctx, C, r, n, k, rot){
  ctx.beginPath();
  for(let i=0;i<=n;i++){ const a = rot + i*k*Math.PI*2/n; const x = C + Math.cos(a)*r, y = C + Math.sin(a)*r; i ? ctx.lineTo(x,y) : ctx.moveTo(x,y); }
  ctx.closePath();
}

function drawWheel(){
  const cv = $('wheelCv'); if(!cv) return;
  const list = wheelPool(), n = list.length; if(!n) return;
  if(!wheel.g1){ wheel.g1 = mkGlyphs(7, 84); wheel.g2 = mkGlyphs(31, 66); }
  const ctx = cv.getContext('2d'), W = cv.width, C = W/2, R = C - 14;
  const th = THEMES[set.theme] || THEMES.rug, pal = th.wheel, [A, B, G] = neonCols(th);
  const gl = (.4 + Math.min(1, Math.abs(wheel.v)/8) * .6 + wheel.pulse * .9);
  const fam = getComputedStyle(document.documentElement).getPropertyValue('--disp').trim() || 'Georgia, serif';
  ctx.clearRect(0,0,W,W); ctx.save(); ctx.lineJoin = 'round';
  const bg = ctx.createRadialGradient(C,C,R*.15,C,C,R); bg.addColorStop(0,'rgba(4,4,10,.92)'); bg.addColorStop(1,'rgba(4,4,10,.7)');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(C,C,R,0,7); ctx.fill();
  /* внешние рунные кольца вращаются навстречу друг другу */
  ringPath(ctx,C,R*.995,A,3,10*gl); ringPath(ctx,C,R*.9,A,2,8*gl);
  runeBand(ctx,C,R*.905,R*.99,wheel.g1,wheel.ph1,A,8*gl);
  ringPath(ctx,C,R*.875,B,2,8*gl); ringPath(ctx,C,R*.765,B,2,8*gl);
  runeBand(ctx,C,R*.77,R*.87,wheel.g2,wheel.ph2,B,8*gl);
  ringPath(ctx,C,R*.75,G,3,12*gl); ringPath(ctx,C,R*.735,G,1.5,6*gl);
  /* сектора режимов */
  ctx.shadowBlur = 0;
  const r0 = R*.30, r1 = R*.72, seg = Math.PI*2/n, fs = n<=6 ? 30 : n<=12 ? 24 : n<=20 ? 18 : 14;
  ctx.save(); ctx.translate(C,C); ctx.rotate(wheel.angle);
  for(let i=0;i<n;i++){
    let col = pal[i % pal.length]; if(i === n-1 && n > 1 && i % pal.length === 0) col = pal[1];
    ctx.beginPath(); ctx.arc(0,0,r1,i*seg,(i+1)*seg); ctx.arc(0,0,r0,(i+1)*seg,i*seg,true); ctx.closePath();
    ctx.globalAlpha = .92; ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1;
    ctx.lineWidth = 2; ctx.strokeStyle = G; ctx.stroke();
    ctx.save(); ctx.rotate((i+.5)*seg); ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    ctx.fillStyle = lumH(col) > 130 ? '#141414' : '#f4eedf'; ctx.font = `${fs}px ${fam}`;
    let label = list[i].title; const maxW = r1 - r0 - 26;
    while(ctx.measureText(label).width > maxW && label.length > 1) label = label.slice(0,-2).trimEnd() + '…';
    ctx.fillText(label, r1 - 14, 0); ctx.restore();
  }
  if(wheel.hi >= 0 && wheel.hi < n){
    const i = wheel.hi; ctx.beginPath(); ctx.arc(0,0,r1,i*seg,(i+1)*seg); ctx.arc(0,0,r0,(i+1)*seg,i*seg,true); ctx.closePath();
    ctx.globalAlpha = .25 + wheel.pulse*.4; ctx.fillStyle = '#fff'; ctx.fill(); ctx.globalAlpha = 1;
    ctx.lineWidth = 5; ctx.strokeStyle = A; ctx.shadowColor = A; ctx.shadowBlur = 18; ctx.stroke(); ctx.shadowBlur = 0;
  }
  ctx.restore();
  ringPath(ctx,C,r1,G,2.5,8*gl); ringPath(ctx,C,r0,G,2.5,8*gl);
  /* центр: вложенные вращающиеся многоугольники */
  ctx.save(); ctx.fillStyle = 'rgba(4,4,10,.95)'; ctx.beginPath(); ctx.arc(C,C,r0-3,0,7); ctx.fill(); ctx.restore();
  ctx.lineWidth = 1.8; ctx.strokeStyle = G; ctx.shadowColor = G; ctx.shadowBlur = 8*gl;
  for(let k=0;k<3;k++){
    const rr = R*.24 - k*R*.03, a = wheel.ph3*(k%2 ? -1 : 1) + k*Math.PI/8;
    ctx.beginPath();
    for(let q=0;q<4;q++){ const aa = a + q*Math.PI/2 + Math.PI/4, x = C + Math.cos(aa)*rr*1.12, y = C + Math.sin(aa)*rr*1.12; q ? ctx.lineTo(x,y) : ctx.moveTo(x,y); }
    ctx.closePath(); ctx.stroke();
  }
  ctx.strokeStyle = A; ctx.shadowColor = A; starPath(ctx,C,R*.2,8,3,-wheel.ph3*1.6); ctx.stroke();
  ctx.strokeStyle = G; starPath(ctx,C,R*.13,6,2,wheel.ph3*2.2); ctx.stroke();
  ctx.beginPath(); ctx.arc(C,C,R*.055,0,7); ctx.fillStyle = G; ctx.fill();
  /* указатель */
  ctx.shadowColor = G; ctx.shadowBlur = 14*gl; ctx.fillStyle = G; ctx.strokeStyle = '#050508'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(C-26, C-R*.83); ctx.lineTo(C+26, C-R*.83); ctx.lineTo(C, C-R*.6); ctx.closePath(); ctx.stroke(); ctx.fill();
  ctx.restore();
}
function wheelFrame(now){
  const cv = $('wheelCv');
  if(!cv || view.name !== 'pick' || pickMode !== 'wheel'){ wheel.loop = false; return; }
  const dt = Math.min(.05, (now - wheel.last)/1000 || 0); wheel.last = now;
  const sp = Math.min(14, Math.abs(wheel.v));
  wheel.ph1 += dt*(.22 + sp*.28); wheel.ph2 -= dt*(.32 + sp*.42); wheel.ph3 += dt*(.5 + sp*.5);
  wheel.pulse *= Math.pow(.05, dt);
  drawWheel(); requestAnimationFrame(wheelFrame);
}
function startWheelLoop(){
  drawWheel();
  if(reduced() || wheel.loop) return;
  wheel.loop = true; wheel.last = performance.now(); requestAnimationFrame(wheelFrame);
}

/* ---------- «Выбор»: разные способы случайного выбора режима ---------- */
let pickMode = 'wheel', pickBusy = false;
const PICKS = [['wheel','🎡'],['tarot','🃏'],['splat','🎨'],['loot','🎁'],['slots','🎰']];
const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const themeColors = () => (THEMES[set.theme] || THEMES.rug).dots.concat(['#ffffff']);
const pickOne = list => list[rnd(list.length)];
function shuffle(a){ a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = rnd(i+1); [a[i],a[j]] = [a[j],a[i]]; } return a; }
function hashStr(s){ let h = 0; for(const c of String(s)) h = (h*31 + c.charCodeAt(0)) >>> 0; return h; }

/* конфетти поверх страницы */
const fx = {cv:null, ctx:null, parts:[], run:false};
function confetti(x, y, colors, n=90, power=1){
  if(reduced()) return;
  if(!fx.cv){
    fx.cv = document.createElement('canvas');
    fx.cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60';
    document.body.appendChild(fx.cv); fx.ctx = fx.cv.getContext('2d');
  }
  fx.cv.width = innerWidth; fx.cv.height = innerHeight;
  for(let i=0;i<n;i++){
    const a = Math.random()*Math.PI*2, v = (3 + Math.random()*9) * power;
    fx.parts.push({x, y, vx:Math.cos(a)*v, vy:Math.sin(a)*v - 5*power, w:6+Math.random()*7, h:3+Math.random()*5,
                   r:Math.random()*6.28, vr:(Math.random()-.5)*.5, c:colors[i % colors.length], life:70+Math.random()*50});
  }
  if(!fx.run){ fx.run = true; requestAnimationFrame(fxStep); }
}
function fxStep(){
  const c = fx.ctx; c.clearRect(0, 0, fx.cv.width, fx.cv.height);
  fx.parts = fx.parts.filter(p => p.life > 0 && p.y < fx.cv.height + 30);
  for(const p of fx.parts){
    p.vy += .28; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life--;
    c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.globalAlpha = Math.min(1, p.life/25);
    c.fillStyle = p.c; c.fillRect(-p.w/2, -p.h/2, p.w, p.h); c.restore();
  }
  if(fx.parts.length) requestAnimationFrame(fxStep);
  else { fx.run = false; c.clearRect(0, 0, fx.cv.width, fx.cv.height); }
}
function burstAt(el, colors, n, power){
  if(!el) return; const r = el.getBoundingClientRect();
  confetti(r.left + r.width/2, r.top + r.height/2, colors, n, power);
}

/* общий блок результата */
const resultBlock = (m, extra='') => `<div class="pop">${win('heath', `<div class="muted up">${esc(t('wheelWin'))}</div>
  <h2 class="hd" style="margin-top:.3rem">${esc(m.title)}</h2>
  <div class="row"><button class="btn" onclick="openMode('${m.id}')">${esc(t('openMode'))}</button>
  <button class="btn outline" onclick="pickAgain()">${esc(t('again'))}</button>${extra}</div>`)}</div>`;
function showResult(m, extra=''){ const el = $('pickRes'); if(el) el.innerHTML = resultBlock(m, extra); }
function pickAgain(){ if(pickBusy) return; if(pickMode === 'tarot') tarotDeal(); else if(pickMode === 'wheel'){ const r = $('pickRes'); if(r) r.innerHTML = ''; wheel.hi = -1; } else render(); }

function pickView(){
  const list = wheelList();
  const chips = `<div class="chips">${PICKS.map(([k,e]) =>
    `<button class="chip ${pickMode===k?'on':''}" onclick="setPick('${k}')">${e} ${esc(t('m_'+k))}</button>`).join('')}</div>`;
  const head = win('night', `<h2 class="hd" style="margin-bottom:.8rem">${t('pickTitle')}</h2>${chips}`);
  if(!list.length) return head + win('oil', `<span class="muted" style="font-size:1rem">${t('wheelEmpty')}</span>`);
  const body = ({wheel:wheelView, tarot:tarotView, splat:splatView, loot:lootView, slots:slotsView}[pickMode] || wheelView)();
  return head + body;
}
function setPick(k){ if(pickBusy || wheel.spinning) return; pickMode = k; render(); }

/* ---------- Таро ---------- */
const ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];
function sunIcon(){
  let s = '<circle cx="50" cy="50" r="15"/>';
  for(let i=0;i<12;i++){ const a = i*Math.PI/6, r1 = 22, r2 = i%2 ? 32 : 38;
    s += `<path d="M${(50+Math.cos(a)*r1).toFixed(1)} ${(50+Math.sin(a)*r1).toFixed(1)}L${(50+Math.cos(a)*r2).toFixed(1)} ${(50+Math.sin(a)*r2).toFixed(1)}"/>`; }
  return s;
}
const ARC = [
  {bg:'#0b2a30', fg:'#bfe9ea', ic:'<path d="M62 26A24 24 0 1 0 62 70A18 18 0 1 1 62 26Z" fill="currentColor" fill-opacity=".25"/><circle cx="76" cy="30" r="2"/><circle cx="30" cy="78" r="2"/>'},
  {bg:'#0c3a40', fg:'#6fe0e8', ic:'<path d="M18 40c20-14 40-14 52 0c-10-4-20 0-24 8"/><path d="M24 58c14-8 30-8 40 2"/><path d="M60 70l-8 14 12-6-4 12"/>'},
  {bg:'#10204a', fg:'#7aa6ff', ic:'<path d="M50 50c4-6 12-4 12 4s-10 14-20 8s-4-26 14-26s28 20 14 36"/><path d="M14 80q9-8 18 0t18 0t18 0t18 0"/>'},
  {bg:'#2a1450', fg:'#e5b8ff', ic:'<path d="M50 14l6 26 26 6-26 6-6 26-6-26-26-6 26-6z" fill="currentColor" fill-opacity=".25"/><path d="M18 24l5 6-5 6-5-6zM82 24l5 6-5 6-5-6zM20 70l4 5-4 5-4-5zM80 70l4 5-4 5-4-5z"/>'},
  {bg:'#3a2f08', fg:'#ffd24a', ic:sunIcon()},
  {bg:'#123a1c', fg:'#8cf08c', ic:'<path d="M12 74l24-36 14 20 10-14 28 30z" fill="currentColor" fill-opacity=".25"/><path d="M18 84h64"/>'},
  {bg:'#3a0b0b', fg:'#ff5a4a', ic:'<path d="M12 50q38-36 76 0q-38 36-76 0z"/><circle cx="50" cy="50" r="11"/><circle cx="50" cy="50" r="3.5" fill="currentColor"/><path d="M50 14v9M28 20l5 8M72 20l-5 8"/>'}
];
function cardFace(m){
  const h = hashStr(m.id), a = ARC[h % ARC.length], num = ROMAN[h % ROMAN.length], title = m.title.toUpperCase();
  const len = title.length, fs = len > 14 ? 10 : len > 10 ? 12 : 14;
  const tl = len*fs*.62 > 104 ? ' textLength="104" lengthAdjust="spacingAndGlyphs"' : '';
  return `<svg viewBox="0 0 130 210" style="background:${a.bg};color:${a.fg}">
    <rect x="4" y="4" width="122" height="202" rx="8" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <rect x="10" y="10" width="110" height="190" rx="5" fill="none" stroke="currentColor" stroke-width="1" opacity=".5"/>
    <text x="65" y="31" text-anchor="middle" fill="currentColor" font-size="15" style="font-family:var(--disp)">${num}</text>
    <g transform="translate(15 40)" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${a.ic}</g>
    <rect x="10" y="164" width="110" height="36" fill="none" stroke="currentColor" stroke-width="2"/>
    <text x="65" y="187" text-anchor="middle" fill="currentColor" font-size="${fs}"${tl} style="font-family:var(--disp)">${esc(title)}</text></svg>`;
}
const CARD_BACK = `<svg viewBox="0 0 130 210" style="background:#0d0b10"><g fill="none" stroke="var(--acc)" stroke-width="2.5">
  <rect x="4" y="4" width="122" height="202" rx="8"/><rect x="11" y="11" width="108" height="188" rx="4" stroke-width="1" opacity=".6"/>
  <path d="M65 72l26 46H39z"/><path d="M65 138l26-46H39z"/><circle cx="65" cy="105" r="3.5" fill="var(--acc)"/>
  <path d="M44 38a22 22 0 0 0 42 0a18 18 0 0 1-42 0z" fill="var(--acc)" fill-opacity=".85"/>
  <path d="M44 172a22 22 0 0 1 42 0a18 18 0 0 0-42 0z" fill="var(--acc)" fill-opacity=".85"/></g></svg>`;

const tarot = {ids:[], picked:-1, fresh:true};
function tarotEnsure(){
  const pool = wheelList();
  if(!tarot.ids.length || tarot.ids.some(id => !pool.find(m => m.id === id))){
    tarot.ids = shuffle(pool.map(m => m.id)).slice(0, 5); tarot.picked = -1; tarot.fresh = true;
  }
}
function tarotDeal(){ tarot.ids = []; tarotEnsure(); render(); }
function tarotView(){
  tarotEnsure();
  const pool = wheelList(), k = tarot.ids.length, p = tarot.picked;
  const cards = tarot.ids.map((id, i) => {
    const m = pool.find(x => x.id === id);
    const cls = [p === i ? 'flip' : '', p >= 0 && p !== i ? 'dim' : '', p < 0 ? 'can' : '', tarot.fresh ? 'deal' : ''].join(' ');
    return `<div class="tcard ${cls}" style="--r:${((i-(k-1)/2)*4).toFixed(1)}deg;--d:${(i*.12).toFixed(2)}s" onclick="tarotPick(${i})">
      <div class="in"><div class="back">${CARD_BACK}</div><div class="face">${cardFace(m)}</div></div></div>`;
  }).join('');
  if(tarot.fresh) setTimeout(() => { tarot.fresh = false; }, 1600);
  const picked = p >= 0 ? pool.find(x => x.id === tarot.ids[p]) : null;
  return win('night', `<div class="tarot">${cards}</div>
    <p class="muted center">${t('tarotHint')}</p>
    <div class="center"><button class="btn outline" onclick="tarotDeal()">${t('tarotShuffle')}</button></div>`) +
    `<div id="pickRes">${picked ? resultBlock(picked) : ''}</div>`;
}
async function tarotPick(i){
  if(pickBusy || tarot.picked >= 0) return;
  const m = wheelList().find(x => x.id === tarot.ids[i]); if(!m) return;
  pickBusy = true; tarot.picked = i;
  try{
    const els = document.querySelectorAll('.tcard');
    els.forEach((el, j) => { el.classList.remove('can'); el.classList.add(j === i ? 'flip' : 'dim'); });
    await sleep(reduced() ? 100 : 950);
    burstAt(els[i], themeColors(), 90, 1);
    showResult(m);
  } finally { pickBusy = false; }
}

/* ---------- Сплат (чернильный выстрел) ---------- */
const INK = ['#ff2e93','#6c2bff','#b7ff1a','#ff8a00','#1ee6ff'];
function blobPath(cx, cy, r, n){
  let d = '';
  for(let i=0;i<n;i++){
    const a = i/n*Math.PI*2 + Math.random()*.2, rr = i%2 ? r*(.55 + Math.random()*.2) : r*(.95 + Math.random()*.55);
    d += (i ? 'L' : 'M') + (cx + Math.cos(a)*rr).toFixed(1) + ' ' + (cy + Math.sin(a)*rr*.8).toFixed(1);
  }
  return d + 'Z';
}
function splatGroup(cx, cy, r, color, delay){
  let s = `<g class="sp" style="--d:${delay}s"><path d="${blobPath(cx,cy,r,16)}" fill="${color}" stroke="${color}" stroke-width="14" stroke-linejoin="round"/>`;
  for(let i=0;i<9;i++){
    const a = Math.random()*6.28, d = r*(1.25 + Math.random()*.7), rad = 3 + Math.random()*9;
    s += `<circle cx="${(cx+Math.cos(a)*d).toFixed(1)}" cy="${(cy+Math.sin(a)*d*.8).toFixed(1)}" r="${rad.toFixed(1)}" fill="${color}"/>`;
  }
  return s + '</g>';
}
function splatView(){
  return win('night', `<div class="stage" id="splatStage"><div class="gridbg"></div><svg id="splatSvg" viewBox="0 0 640 360"></svg></div>
    <div class="center" style="margin-top:1rem"><button class="btn" id="shootBtn" onclick="splatShoot()">🎨 ${t('splatShoot')}</button></div>
    <p class="muted center">${t('splatHint')}</p>`) + `<div id="pickRes"></div>`;
}
async function splatShoot(){
  const m = pickOne(wheelList()); if(pickBusy || !m) return;
  const st = $('splatStage'), svg = $('splatSvg'), btn = $('shootBtn'); if(!svg) return;
  pickBusy = true;
  try{
    btn.disabled = true; $('pickRes').innerHTML = '';
    const cols = shuffle(INK); let h = '';
    [[130,105],[515,95],[175,272],[480,268]].forEach((p, i) => {
      h += splatGroup(p[0] + (Math.random()-.5)*50, p[1] + (Math.random()-.5)*30, 52 + Math.random()*30, cols[i % cols.length], i*.1);
    });
    [255,320,385].forEach((x, i) => { h += `<rect class="drip" x="${x + (Math.random()-.5)*16}" y="250" width="14" height="${50 + Math.random()*55}" rx="7" fill="#0a0a0a" stroke="#fff" stroke-width="3" style="--d:${.9 + i*.1}s"/>`; });
    const P = blobPath(320, 175, 120, 18), len = m.title.length, fs = Math.max(20, Math.min(60, 480 / Math.max(len, 4)));
    h += `<g class="sp" style="--d:.45s"><path d="${P}" fill="#fff" stroke="#fff" stroke-width="26" stroke-linejoin="round"/><path d="${P}" fill="#0a0a0a" stroke="#0a0a0a" stroke-width="14" stroke-linejoin="round"/></g>`;
    h += `<text class="sp" x="320" y="${175 + fs*.35}" text-anchor="middle" textLength="${Math.min(280, Math.round(len*fs*.75))}" lengthAdjust="spacingAndGlyphs" style="--d:.7s;font-family:var(--disp);font-size:${fs}px;paint-order:stroke;stroke:#000;stroke-width:8px;stroke-linejoin:round;fill:${cols[2]}">${esc(m.title)}</text>`;
    svg.innerHTML = h;
    st.classList.remove('shake'); void st.offsetWidth;
    setTimeout(() => st.classList.add('shake'), reduced() ? 0 : 450);
    await sleep(reduced() ? 100 : 1150);
    burstAt(st, INK, 130, 1.2); showResult(m);
    btn.disabled = false;
  } finally { pickBusy = false; }
}

/* ---------- Лутбокс с редкостью ---------- */
const RAR = [{k:'common', w:60, c:'#9fb0ba', s:1}, {k:'rare', w:25, c:'#4aa3ff', s:2}, {k:'epic', w:10, c:'#b04aff', s:3}, {k:'legendary', w:5, c:'#ffc83a', s:5}];
function rollRarity(){ let r = rnd(100); for(const x of RAR){ if(r < x.w) return x; r -= x.w; } return RAR[0]; }
const LOOT_SVG = `<svg viewBox="0 0 160 140"><rect x="20" y="62" width="120" height="70" rx="8" fill="var(--acc)"/>
  <rect x="72" y="62" width="16" height="70" fill="var(--bg)" opacity=".55"/><rect x="20" y="62" width="120" height="70" rx="8" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="3"/>
  <circle cx="80" cy="94" r="9" fill="var(--bg)"/>
  <g class="lid"><rect x="12" y="36" width="136" height="30" rx="8" fill="var(--acc)"/><rect x="72" y="36" width="16" height="30" fill="var(--bg)" opacity=".55"/>
  <rect x="12" y="36" width="136" height="30" rx="8" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="3"/></g></svg>`;
function lootView(){
  return win('night', `<div class="loot" id="loot"><div class="rays" id="lootRays"></div><div class="flash" id="lootFlash"></div>
      <div class="lootcard" id="lootCard"></div><div class="lootbox" id="lootBox">${LOOT_SVG}</div></div>
    <div class="center" style="margin-top:1rem"><button class="btn" id="lootBtn" onclick="lootOpen()">🎁 ${t('lootOpen')}</button></div>
    <p class="muted center">${t('lootHint')}</p>`) + `<div id="pickRes"></div>`;
}
async function lootOpen(){
  const m = pickOne(wheelList()); if(pickBusy || !m) return;
  const box = $('lootBox'); if(!box) return;
  pickBusy = true;
  try{
    const rar = rollRarity(), rays = $('lootRays'), card = $('lootCard'), flash = $('lootFlash'), btn = $('lootBtn'), wrap = $('loot');
    btn.disabled = true; $('pickRes').innerHTML = ''; wrap.style.setProperty('--rc', rar.c);
    box.classList.add('shake'); rays.classList.add('on');
    await sleep(reduced() ? 150 : 1300);
    if(!$('loot')) return;
    box.classList.remove('shake'); box.classList.add('open'); flash.classList.add('go');
    card.innerHTML = `<div class="lcard" style="--rc:${rar.c}"><div class="lstars">${'★'.repeat(rar.s)}</div><b>${esc(m.title)}</b><span class="rname ${rar.k}">${esc(t('r_'+rar.k))}</span></div>`;
    await sleep(250); card.classList.add('show');
    const cols = [rar.c, '#ffffff'].concat(themeColors());
    burstAt(card, cols, 50 + rar.s*30, .9 + rar.s*.15);
    if(rar.k === 'legendary'){ await sleep(350); burstAt(card, [rar.c, '#ffffff'], 130, 1.7); }
    await sleep(700);
    showResult(m); btn.disabled = false;
  } finally { pickBusy = false; }
}

/* ---------- Слот-машина ---------- */
const ROW = 70;
function slotsView(){
  const list = wheelList();
  const strip = () => [0,1,2].map(() => `<div>${esc(pickOne(list).title)}</div>`).join('');
  return win('night', `<div class="jack" id="slotMsg"></div><div class="slots" id="slotsBox">
      <div class="reels">${[0,1,2].map(i => `<div class="reel"><div class="strip" id="strip${i}">${strip()}</div></div>`).join('')}<div class="payline" id="payline"></div></div></div>
    <div class="center" style="margin-top:1rem"><button class="btn" id="slotBtn" onclick="slotsSpin()">🎰 ${t('slotsSpin')}</button></div>`) + `<div id="pickRes"></div>`;
}
async function slotsSpin(){
  const list = wheelList(), m = pickOne(list); if(pickBusy || !m) return;
  const btn = $('slotBtn'), pl = $('payline'); if(!btn) return;
  pickBusy = true;
  try{
    btn.disabled = true; pl.classList.remove('hit'); $('slotMsg').textContent = ''; $('pickRes').innerHTML = '';
    for(let i=0;i<3;i++){
      const strip = $('strip'+i), L = 22 + i*9, items = [];
      for(let k=0;k<L;k++) items.push(pickOne(list).title);
      items[L-2] = m.title;
      strip.style.transition = 'none'; strip.style.transform = 'translateY(0)';
      strip.innerHTML = items.map(x => `<div>${esc(x)}</div>`).join('');
      void strip.offsetHeight;
      const dur = reduced() ? .2 : 2.2 + i*.7;
      strip.classList.add('spin');
      strip.style.transition = `transform ${dur}s cubic-bezier(.12,.75,.18,1)`;
      strip.style.transform = `translateY(${-(L-3)*ROW}px)`;
      setTimeout(() => strip.classList.remove('spin'), Math.max(0, dur*1000 - 350));
    }
    await sleep(reduced() ? 300 : 3900);
    if(!$('slotsBox')) return;
    pl.classList.add('hit'); $('slotMsg').textContent = t('jackpot');
    burstAt($('slotsBox'), themeColors(), 140, 1.3);
    showResult(m); btn.disabled = false;
  } finally { pickBusy = false; }
}

/* ---------- Рамки и значки-украшения ---------- */
const FRAMES = {
  '1': {n:'spire',  pt:.17, pb:.17, d:'M8 18H42L50 6L58 18H92V108L50 134L8 108Z'},
  '2': {n:'diamond',pt:.15, pb:.13, d:'M8 14H36L50 4L64 14H92V120H64L50 134L36 120H8Z'},
  '3': {n:'arch',   pt:.33, pb:.17, d:'M8 120V56C8 40 30 34 38 18Q44 10 50 4Q56 10 62 18C70 34 92 40 92 56V120L50 136Z'},
  '4': {n:'shield', pt:.20, pb:.13, d:'M12 132V40Q12 22 30 16L50 4L70 16Q88 22 88 40V132L50 122Z'},
  '5': {n:'banner', pt:.12, pb:.20, d:'M8 12L14 6H86L92 12V112L82 124L66 114L50 134L34 114L18 124L8 112Z'}
};
const polyD = (r, n, k=1, rot=-Math.PI/2) => { let d = ''; for(let i=0;i<=n;i++){ const a = rot + i*k*2*Math.PI/n; d += (i?'L':'M') + (50+Math.cos(a)*r).toFixed(1) + ' ' + (50+Math.sin(a)*r).toFixed(1); } return d + 'Z'; };
const spark = (x, y, s=4) => `<path class="e3" d="M${x} ${y-s}L${x+s*.35} ${y-s*.35}L${x+s} ${y}L${x+s*.35} ${y+s*.35}L${x} ${y+s}L${x-s*.35} ${y+s*.35}L${x-s} ${y}L${x-s*.35} ${y-s*.35}Z"/>`;
const EMBS = [
  /* 1 луна-диск */ () => `<path class="e1" d="M50 14A30 30 0 0 0 50 74Z"/><path class="e2" d="M50 14A30 30 0 0 1 50 74Z"/><circle class="el" cx="50" cy="44" r="30"/><circle class="el" cx="50" cy="44" r="36" stroke-dasharray="2 5"/><circle class="e3" cx="50" cy="44" r="9"/><path class="el" d="M50 74V94M40 84H60"/><circle class="e3" cx="34" cy="92" r="3.5"/><circle class="e3" cx="66" cy="92" r="3.5"/>`,
  /* 2 глаз в ромбе */ () => `<path class="e1" d="M50 6L94 50L50 94L6 50Z"/><path class="e2" d="M50 22L78 50L50 78L22 50Z"/><path class="el" d="M30 50Q50 32 70 50Q50 68 30 50Z"/><circle class="e3" cx="50" cy="50" r="7"/><path class="e3" d="M84 62L90 72L84 88L78 72Z"/>`,
  /* 3 ключ в окне */ () => `<path class="e1" d="M22 94V42Q22 12 50 6Q78 12 78 42V94Z"/><path class="el" d="M30 90V44Q30 22 50 16Q70 22 70 44V90" opacity=".7"/><circle class="e2" cx="50" cy="38" r="9"/><path class="el" d="M50 47V84M50 66H61M50 76H58"/>${spark(36,26)}${spark(66,60,3)}`,
  /* 4 планета */ () => `<circle class="e1" cx="50" cy="50" r="42"/><ellipse class="el" cx="50" cy="56" rx="46" ry="11" transform="rotate(-20 50 56)"/><circle class="e2" cx="50" cy="48" r="17"/><ellipse class="e3" cx="50" cy="56" rx="46" ry="11" transform="rotate(-20 50 56)" fill-opacity=".0" stroke-width="3"/><path class="e3" d="M72 18A14 14 0 1 0 84 36A11 11 0 1 1 72 18Z"/><path class="e2" d="M18 70L30 82L18 94L6 82Z"/><text x="18" y="87" text-anchor="middle" font-size="12" fill="var(--e-l)" style="font-family:var(--disp)">V</text>`,
  /* 5 капля */ () => `<path class="e1" d="M50 6L94 50L50 94L6 50Z"/><path class="e3" d="M50 20C50 20 68 42 68 54A18 18 0 0 1 32 54C32 42 50 20 50 20Z"/><path class="e2" d="M14 58Q30 48 50 60T86 56V70Q50 86 14 70Z"/>${spark(26,30,3)}${spark(76,34,3)}`,
  /* 6 полосы-щит */ () => `<path class="e1" d="M18 12H82V68L50 94L18 68Z"/><path class="e2" d="M28 18H36V64L28 58ZM44 18H52V76L44 70ZM60 18H68V70L60 76ZM74 18H78V58L74 62Z" fill-opacity=".9"/><circle class="e3" cx="36" cy="30" r="7"/><circle class="e3" cx="64" cy="44" r="7"/><path class="el" d="M42 8L50 2L58 8"/>`,
  /* 7 мандала: звезда из квадратов */ () => `<path class="el" d="${polyD(42,4,1,0)}"/><path class="el" d="${polyD(42,4,1,Math.PI/4)}"/><path class="e1" d="${polyD(26,8,1,Math.PI/8)}"/><circle class="e2" cx="50" cy="50" r="11"/>`,
  /* 8 мандала: звезда {8/3} */ () => `<path class="e1" d="${polyD(43,8,3)}"/><path class="el" d="${polyD(24,8,1,Math.PI/8)}"/><circle class="e2" cx="50" cy="50" r="10"/>`,
  /* 9 мандала: 12 лучей */ () => `<path class="el" d="${polyD(40,4,1,0)}"/><path class="el" d="${polyD(40,4,1,Math.PI/6)}"/><path class="el" d="${polyD(40,4,1,Math.PI/3)}"/><circle class="e1" cx="50" cy="50" r="22"/><circle class="e2" cx="50" cy="50" r="9"/>`,
  /* 10 мандала: звезда {9/4} */ () => `<path class="e1" d="${polyD(44,9,4)}"/><circle class="el" cx="50" cy="50" r="22"/><circle class="e2" cx="50" cy="50" r="9"/>`,
  /* 11 мандала: 16 лучей */ () => `<path class="el" d="${polyD(36,4,1,0)}"/><path class="el" d="${polyD(36,4,1,Math.PI/8)}"/><path class="el" d="${polyD(36,4,1,Math.PI/4)}"/><path class="el" d="${polyD(36,4,1,3*Math.PI/8)}"/><circle class="e1" cx="50" cy="50" r="15"/><circle class="e3" cx="50" cy="50" r="5"/>`,
  /* 12 класс: гексагон */ () => `<path class="el" d="${polyD(44,6,1,0)}"/><path class="el" d="${polyD(44,6,1,Math.PI/6)}" opacity=".6"/><path class="e1" d="${polyD(32,6,1,0)}"/><path class="e2" d="${polyD(18,6,1,Math.PI/6)}"/><path class="e3" d="${polyD(8,6,1,0)}"/>`,
  /* 13 класс: гексаграмма */ () => `<path class="el" d="${polyD(44,3,1)}"/><path class="el" d="${polyD(44,3,1,Math.PI/2)}"/><path class="e1" d="${polyD(24,3,1)}"/><path class="e2" d="${polyD(24,3,1,Math.PI/2)}"/><path class="e3" d="${polyD(9,3,1)}"/>`,
  /* 14 класс: ромб-щит */ () => `<path class="el" d="${polyD(46,4,1,Math.PI/4)}"/><path class="el" d="${polyD(40,4,1,0)}" opacity=".6"/><path class="e1" d="M50 20L62 32L50 44L38 32ZM50 56L62 68L50 80L38 68ZM20 50L32 38L44 50L32 62ZM56 50L68 38L80 50L68 62Z"/><path class="e3" d="M50 40L60 50L50 60L40 50Z"/>`
];
const EMBT = {
  rug:    {l:'#BB7935', sw:2,   f:['#59150E','#F1E3C4','#6A7568']},
  bauhaus:{l:'#141414', sw:4,   f:['#E5432B','#F4EEDF','#141414']},
  royal:  {l:'#C7940E', sw:2,   f:['#5A0060','#F3D77A','#1F0035']},
  gold:   {l:'#D29F22', sw:2,   f:['#5D0018','#F0D98A','#252628']},
  chevron:{l:'#3b2a22', sw:3,   f:['#D15A30','#F1B255','#56656C']},
  crimson:{l:'#FF9AAD', sw:1.8, f:['#6D0122','#EC0123','#2B0128'], glow:1},
  splat:  {l:'#000000', sw:5,   f:['#FF2E93','#B7FF1A','#6C2BFF']},
  banner: {l:'#1B1B1F', sw:4,   f:['#FFD60A','#12C28D','#FF2D6B']}
};
function embSvg(id, shift=0, cls=''){
  const T = EMBT[set.theme] || EMBT.rug, f = T.f, r = shift % 3;
  const st = `--e-l:${T.l};--e-sw:${T.sw};--e1:${f[r]};--e2:${f[(r+1)%3]};--e3:${f[(r+2)%3]}`;
  return `<svg class="emb ${T.glow?'glow':''} ${cls}" viewBox="0 0 100 100" style="${st}">${EMBS[id]()}</svg>`;
}
function embFor(k, m){
  const me = (m.emb || {})[k], v = (me && me !== 'auto') ? me : ((set.emb || {})[k] || 'auto');
  if(v === '0') return '';
  const h = hashStr(m.id);
  return embSvg(v === 'auto' ? h % EMBS.length : Math.min(EMBS.length, Math.max(1, +v)) - 1, h >> 3);
}
const picEl = (c, extra='') => `<div class="pic" ${extra}>${c ? `<img src="${c}" alt="" decoding="async" onload="fitPic(this)">` : esc(t('noPic'))}</div>`;
function fitPic(i){ if(i.naturalWidth && i.naturalHeight && i.parentNode) i.parentNode.style.aspectRatio = Math.min(1.9, Math.max(.7, i.naturalWidth/i.naturalHeight)); }
function frameBox(k, inner, m, cls='', attrs=''){
  const F = FRAMES[k];
  return `<div class="fr f${k} ${cls}" style="--pt:${F.pt};--pb:${F.pb}" ${attrs}>
    <svg class="frbg" viewBox="0 0 100 140" preserveAspectRatio="none"><path class="ff" d="${F.d}"/><path class="fl" d="${F.d}"/><path class="fl2" d="${F.d}" transform="translate(50 70) scale(.89 .92) translate(-50 -70)"/></svg>
    ${embFor(k, m)}<div class="frin">${inner}</div></div>`;
}
function setDraftEmb(k, v){ editor.draft.emb = {...(editor.draft.emb || {}), [k]: v}; render(); }
function setEmb(v){ set.emb = {...(set.emb || {}), [set.frame]: v}; try{ localStorage.setItem(KEY_SET, JSON.stringify(set)); }catch{} render(); }

/* ---------- Панель управления ---------- */
function adminView(){
  let html = '';
  if(isAdmin(me)){
    html += win('ochre', `<h2 class="hd">${t('siteName')}</h2>
      <label>${t('nameRu')}</label><input id="nRu" value="${esc(siteSettings.ru)}" maxlength="40">
      <label>${t('nameEn')}</label><input id="nEn" value="${esc(siteSettings.en)}" maxlength="40">
      <button class="btn" style="margin-top:.7rem" onclick="saveName()">${t('save')}</button>`);
  }
  const rows = usersList.map((u,i)=>{
    const canTouch = u.name!==me.name && u.role!=='owner' && rank[me.role] > rank[u.role];
    let ctl = '';
    if(canTouch){
      if(isAdmin(me)){
        const opts = ['user','moder','admin'].filter(r=>rank[r] < rank[me.role] || me.role==='owner');
        ctl += `<select style="width:auto;margin:0" onchange="setRole(${i},this.value)">${
          opts.map(r=>`<option value="${r}" ${u.role===r?'selected':''}>${esc(T[lang].roles[r])}</option>`).join('')}</select> `;
      }
      ctl += `<button class="btn sm ${u.banned?'outline':'danger'}" onclick="toggleBan(${i})">${u.banned?t('unban'):t('ban')}</button> `;
      if(isAdmin(me)) ctl += `<button class="btn sm outline" onclick="delUser(${i})">${t('del')}</button>`;
    }
    return `<tr class="${u.banned?'banned':''}"><td>${esc(u.name)}${u.displayName?` <span class="muted">(${esc(u.displayName)})</span>`:''}</td><td>${badge(u.role)}</td>
      <td>${new Date(u.created).toLocaleDateString(lang==='ru'?'ru-RU':'en-GB')}</td><td><div class="row">${ctl}</div></td></tr>`;
  }).join('');
  html += win('night', `<h2 class="hd">${t('users')} (${usersList.length})</h2><div style="overflow-x:auto">
    <table><tr><th>${t('username')}</th><th>${t('role')}</th><th>${t('created')}</th><th>${t('actions')}</th></tr>${rows}</table></div>`);
  return html;
}

/* ============ Действия ============ */
function go(x){ if(me && me.guest && (x==='profile'||x==='admin')) x='home'; view = {name:x, id:null}; editor = null; profDraft = null; render(); }
function openMode(id){ view = {name:'mode', id}; editor = null; render(); }

function authErr(err){
  const m = (err && (err.message || err.error_description)) || '';
  let msg;
  if(/not confirmed/i.test(m)) msg = t('needConfirm');
  else if(/already|registered/i.test(m)) msg = t('taken');
  else if(/invalid login/i.test(m)) msg = t('bad');
  else if(/rate limit|security purposes|too many/i.test(m)) msg = t('rateLimit');
  else if(/disabled|not allowed/i.test(m)) msg = t('signupOff');
  else msg = m || t('bad');
  return msg === m || !m ? msg : `${msg}  [${m}]`;     // в скобках — исходный ответ Supabase для диагностики
}
async function submitAuth(e){
  e.preventDefault();
  if(authBusy) return;
  const name = document.getElementById('u').value.trim();
  const pass = document.getElementById('p').value;
  authBusy = true;
  try{
    const email = await usernameToEmail(name);
    if(authMode==='register'){
      if(name.length<3 || pass.length<6){ flash={type:'err',text:t('short')}; return; }
      if(name.toLowerCase()===GUEST_ID){ flash={type:'err',text:t('taken')}; return; }
      const {data, error} = await sb.auth.signUp({email, password:pass, options:{data:{username:name}}});
      if(error){ flash={type:'err',text:authErr(error)}; return; }
      if(!data.session){                       // если сессии нет — пробуем сразу войти
        const r = await sb.auth.signInWithPassword({email, password:pass});
        if(r.error){ flash={type:'err',text:authErr(r.error)}; return; }
      }
    } else {
      const {error} = await sb.auth.signInWithPassword({email, password:pass});
      if(error){ flash={type:'err',text:authErr(error)}; return; }
    }
    await fetchMyProfile();
    await fetchUsersList();
    if(!me){ if(!flash) flash = {type:'err', text:t('noProfile')}; return; }
    view = {name:'home', id:null}; homeFilter = 'all';
  } catch(err){
    flash = {type:'err', text:String(err && err.message || err)};
  } finally { authBusy = false; render(); }
}
const GUEST_ID = '__guest__';
const guestUser = () => ({name:GUEST_ID, role:'user', guest:true, displayName:'Гость', bio:'', avatar:''});
function enterGuest(){ me = guestUser(); localStorage.setItem(KEY_GUEST, '1'); view = {name:'home', id:null}; homeFilter='all'; render(); }
async function logout(){
  if(me && me.guest){ localStorage.removeItem(KEY_GUEST); }
  else { await sb.auth.signOut(); }
  me=null; editor=null; profDraft=null; authMode='login'; view={name:'home', id:null}; render();
}

/* --- режимы --- */
function newMode(){ if(!canCreate()) return; editor = {id:null, draft:{title:'',desc:'',cover:'',examples:[],emb:{}}}; render(); }
async function editMode(id){
  let m = modesList.find(m=>m.id===id); if(!m || !canEdit(m)) return;
  if(!m.full && modesFullP){ await modesFullP; m = modesList.find(m=>m.id===id); if(!m || !m.full) return; }
  editor = {id, draft: JSON.parse(JSON.stringify({title:m.title, desc:m.desc||'', cover:m.cover||'', examples:m.examples||[], emb:m.emb||{}}))};
  render();
}
async function delMode(id){
  const m = modesList.find(m=>m.id===id); if(!m || !canEdit(m) || !confirm(t('confirm'))) return;
  const {error} = await sb.from('modes').delete().eq('id', id);
  if(error){ flash={type:'err',text:error.message}; } else { await fetchModes(); }
  if(view.id===id) view = {name:'home', id:null};
  render();
}
async function pickCover(inp){
  try{ editor.draft.cover = await readImage(inp.files[0], 800); } catch { flash={type:'err',text:t('imgErr')}; }
  render();
}
async function addExamples(inp){
  for(const f of inp.files){
    try{ editor.draft.examples.push({img: await readImage(f, 1100), cap:''}); } catch { flash={type:'err',text:t('imgErr')}; }
  }
  render();
}
function rmExample(i){ editor.draft.examples.splice(i,1); render(); }

async function saveEditor(){
  if(!editor || !canCreate()) return;
  const d = editor.draft, title = d.title.trim();
  if(!title){ flash={type:'err',text:t('needTitle')}; return render(); }
  const payload = {title, description:d.desc, cover:d.cover, examples:d.examples.concat(Object.values(d.emb||{}).some(v => v && v !== 'auto') ? [{_emb:d.emb}] : [])};
  let error;
  if(editor.id){
    ({error} = await sb.from('modes').update(payload).eq('id', editor.id));
  } else {
    ({error} = await sb.from('modes').insert(payload));
  }
  if(error){ flash={type:'err',text:error.message}; return render(); }
  await fetchModes();
  const toReview = !isAdmin(me);
  editor = null;
  if(toReview) homeFilter = 'mine';
  flash = {type:'ok', text: toReview ? t('sentReview') : t('saved')}; render();
}
async function approveMode(id){
  const m = modesList.find(m=>m.id===id); if(!m || !canReview(m)) return;
  const {error} = await sb.from('modes').update({status:'approved', reason:''}).eq('id', id);
  if(error){ flash={type:'err',text:error.message}; } else { await fetchModes(); flash = {type:'ok', text:t('approvedMsg')}; }
  render();
}
async function rejectMode(id){
  const m = modesList.find(m=>m.id===id); if(!m || !canReview(m)) return;
  const reason = prompt(t('reasonAsk'), '');
  if(reason === null) return;
  const {error} = await sb.from('modes').update({status:'rejected', reason:reason.trim()}).eq('id', id);
  if(error){ flash={type:'err',text:error.message}; } else { await fetchModes(); flash = {type:'ok', text:t('rejectedMsg')}; }
  render();
}

/* --- профиль --- */
async function pickAvatar(inp){
  try{ profDraft.avatar = await readImage(inp.files[0], 220); } catch { flash={type:'err',text:t('imgErr')}; }
  render();
}
async function saveProfile(){
  const {error} = await sb.from('profiles').update({
    display_name: profDraft.displayName.trim(), bio: profDraft.bio, avatar: profDraft.avatar
  }).eq('id', me.id);
  profDraft = null;
  if(error){ flash={type:'err',text:error.message}; return render(); }
  await fetchMyProfile(); await fetchUsersList();
  flash = {type:'ok', text:t('saved')}; render();
}
async function changePass(e){
  e.preventDefault();
  const cur = document.getElementById('pc').value, n1 = document.getElementById('pn').value, n2 = document.getElementById('pn2').value;
  if(n1.length < 6){ flash={type:'err',text:t('passShort')}; return render(); }
  if(n1 !== n2){ flash={type:'err',text:t('noMatch')}; return render(); }
  const {error:verifyErr} = await sb.auth.signInWithPassword({email: await usernameToEmail(me.name), password:cur});
  if(verifyErr){ flash={type:'err',text:t('wrongCur')}; return render(); }
  const {error} = await sb.auth.updateUser({password:n1});
  if(error){ flash={type:'err',text:error.message}; } else { flash = {type:'ok', text:t('passChanged')}; }
  render();
}

/* --- панель --- */
async function saveName(){
  const ru = document.getElementById('nRu').value.trim(), en = document.getElementById('nEn').value.trim();
  if(!ru || !en) return;
  const {error} = await sb.from('site_settings').update({name_ru:ru, name_en:en}).eq('id',1);
  if(error){ flash={type:'err',text:error.message}; } else { await fetchSiteSettings(); flash={type:'ok',text:t('saved')}; }
  render();
}
async function setRole(i, role){
  const u = usersList[i];
  if(!u || u.role==='owner' || rank[me.role] <= rank[u.role]) return;
  if(role==='admin' && me.role!=='owner') return;
  const {error} = await sb.from('profiles').update({role}).eq('id', u.id);
  if(error){ flash={type:'err',text:error.message}; } else { await fetchUsersList(); }
  render();
}
async function toggleBan(i){
  const u = usersList[i];
  if(!u || u.role==='owner' || rank[me.role] <= rank[u.role]) return;
  const {error} = await sb.from('profiles').update({banned: !u.banned}).eq('id', u.id);
  if(error){ flash={type:'err',text:error.message}; } else { await fetchUsersList(); }
  render();
}
async function delUser(i){
  const u = usersList[i];
  if(!isAdmin(me) || !u || u.role==='owner' || rank[me.role] <= rank[u.role]) return;
  if(!confirm(t('confirm'))) return;
  // Настоящий аккаунт входа нельзя удалить из браузера (нужен сервисный ключ Supabase),
  // поэтому "удаление" — это бан + очистка профиля.
  const {error} = await sb.from('profiles').update({banned:true, display_name:'', bio:'', avatar:''}).eq('id', u.id);
  if(error){ flash={type:'err',text:error.message}; } else { await fetchUsersList(); }
  render();
}

document.getElementById('langBtn').onclick = ()=> setLang(lang==='ru'?'en':'ru');
document.getElementById('logoutBtn').onclick = logout;

/* ============ Старт ============ */
(async function init(){
  applySettings();
  render(); // покажет либо экран настройки, либо "Загрузка…"
  if(!CONFIGURED) return;
  if(localStorage.getItem(KEY_GUEST)) me = guestUser();
  await loadAll();
  booting = false;
  subscribeRealtime();
  try{ document.fonts.ready.then(()=>drawWheel()); }catch{}
  if(usersList.length===0) authMode='register';
  render();
})();
