(() => {
  // ══ Альфа: настройки ══════════════════════════════════════════
  const CFG = {
    firstDelay: 3500,    // мс до приветствия после загрузки
    hold: 4200,          // сколько висит облачко (+ время на длину текста)
    navGap: 1200,        // антиспам: не чаще раза в N мс для переходов по страницам
    idleMin: 55000, idleMax: 90000,  // как часто болтает сама, когда тихо
    idleLimit: 3,        // сколько раз подряд поболтает сама, потом уснёт
  };
  const LINES = {
 "posts": [
  {"e":"peek","ru":"О, лента постов! Что нового?","en":"Ooh, the post feed! What’s new?"},
  {"e":"peace","ru":"Почитаем, что пишут люди.","en":"Let’s see what people are writing."},
  {"e":"heart","ru":"Здесь можно похвастаться чем-нибудь. Или просто поболтать.","en":"Show off something here. Or just chat."},
  {"e":"shades","ru":"Посты — это стильно. Напишешь что-нибудь?","en":"Posts are stylish. Wanna write one?"}
 ],
 "posted": [
  {"e":"heart","ru":"Пост опубликован! Все увидят.","en":"Post published! Everyone will see it."},
  {"e":"shades","ru":"Красиво написал(а). Лайк от меня.","en":"Nicely written. Like from me."},
  {"e":"peace","ru":"Готово! Теперь ждём реакции.","en":"Done! Now we wait for reactions."}
 ],
 "post_deleted": [
  {"e":"peek","ru":"Был пост — и нет поста. Я ничего не видела.","en":"There was a post, now there isn’t. I saw nothing."},
  {"e":"peace","ru":"Удалила. Чисто.","en":"Deleted. Clean."}
 ],
 "hello": [
  {
   "e": "shades",
   "ru": "Я Альфа, капитан Астры. Добро пожаловать на борт!",
   "en": "I’m Alpha, captain of Astra. Welcome aboard!"
  },
  {
   "e": "heart",
   "ru": "Астра на связи. Капитан на посту, можно рисовать.",
   "en": "Astra online. Captain on deck, you may draw."
  },
  {
   "e": "peace",
   "ru": "Привет. Я Альфа, буду тут рядом.",
   "en": "Hi. I’m Alpha, I’ll be hanging around here."
  },
  {
   "e": "peace",
   "ru": "О, ты пришёл. Располагайся.",
   "en": "Oh, you’re here. Make yourself comfortable."
  }
 ],
 "auth": [
  {
   "e": "peek",
   "ru": "Сначала войди, а там посмотрим.",
   "en": "Log in first, then we’ll see."
  }
 ],
 "login": [
  {
   "e": "heart",
   "ru": "Добро пожаловать. Хорошо, что ты с нами.",
   "en": "Welcome. Glad to have you."
  }
 ],
 "guest": [
  {
   "e": "peace",
   "ru": "Гостем тоже можно. Я не против.",
   "en": "Guest is fine too. I don’t mind."
  }
 ],
 "logout": [
  {
   "e": "peace",
   "ru": "Пока. Приходи ещё.",
   "en": "Bye. Come back soon."
  }
 ],
 "home": [
  {
   "e": "peace",
   "ru": "Тут все режимы. Выбирай, что нравится.",
   "en": "All the modes are here. Pick what you like."
  },
  {
   "e": "peek",
   "ru": "Ого, сколько всего. Листай.",
   "en": "Wow, that’s a lot. Scroll away."
  }
 ],
 "mode": [
  {
   "e": "peek",
   "ru": "Ага, этот режим. Интересный.",
   "en": "Ah, this one. Looks interesting."
  },
  {
   "e": "peace",
   "ru": "Посмотри примеры, они где-то рядом.",
   "en": "Check out the examples, they’re nearby."
  }
 ],
 "pick": [
  {
   "e": "heart",
   "ru": "Давай крути крути",
   "en": "Go on, spin it, spin it!"
  },
  {
   "e": "shades",
   "ru": "Не можешь выбрать? Пусть решит случай.",
   "en": "Can’t decide? Let chance do it."
  },
  {
   "e": "peace",
   "ru": "Тут всё решает удача. Я не виновата.",
   "en": "Luck decides everything here. Not my fault."
  }
 ],
 "pm_wheel": [
  {
   "e": "peace",
   "ru": "Колесо. Классика.",
   "en": "The wheel. A classic."
  }
 ],
 "pm_tarot": [
  {
   "e": "peek",
   "ru": "Таро. Тяни карту, не бойся.",
   "en": "Tarot. Draw a card, don’t be shy."
  }
 ],
 "pm_splat": [
  {
   "e": "peek",
   "ru": "Ой, краска. Только не на меня.",
   "en": "Oh, paint. Just not on me, please."
  }
 ],
 "pm_loot": [
  {
   "e": "shades",
   "ru": "Кейс! Надеюсь, выпадет что-то хорошее.",
   "en": "A case! Hope something good drops."
  }
 ],
 "pm_slots": [
  {
   "e": "shades",
   "ru": "Слоты. Ну что, рискнём?",
   "en": "Slots. Shall we risk it?"
  }
 ],
 "spin": [
  {
   "e": "peek",
   "ru": "Крутится, крутится…",
   "en": "Spinning, spinning…"
  },
  {
   "e": "peace",
   "ru": "Я затаила дыхание.",
   "en": "I’m holding my breath."
  }
 ],
 "shoot": [
  {
   "e": "peek",
   "ru": "Ну давай, давай…",
   "en": "Come on, come on…"
  }
 ],
 "win": [
  {
   "e": "heart",
   "ru": "Вот и режим. Играй, не думай.",
   "en": "There’s your mode. Just play, don’t overthink."
  },
  {
   "e": "heart",
   "ru": "Судьба сказала своё слово.",
   "en": "Fate has spoken."
  },
  {
   "e": "shades",
   "ru": "Решено. Обратно не берём.",
   "en": "Decided. No take-backs."
  }
 ],
 "settings": [
  {
   "e": "peace",
   "ru": "Настройки. Подкрути под себя.",
   "en": "Settings. Tweak things your way."
  },
  {
   "e": "peace",
   "ru": "Тут можно сменить тему. Мне нравятся все.",
   "en": "You can change the theme here. I like them all."
  }
 ],
 "theme": [
  {
   "e": "heart",
   "ru": "Красиво. Так даже лучше.",
   "en": "Nice. Even better this way."
  }
 ],
 "lang": [
  {
   "e": "peace",
   "ru": "Я понимаю оба языка. Почти.",
   "en": "I understand both languages. Mostly."
  }
 ],
 "profile": [
  {
   "e": "peek",
   "ru": "Твой профиль. Симпатично.",
   "en": "Your profile. Looks nice."
  }
 ],
 "admin": [
  {
   "e": "shades",
   "ru": "Админка. Тут всё серьёзно.",
   "en": "Admin panel. Serious business."
  }
 ],
 "newMode": [
  {
   "e": "peace",
   "ru": "Новый режим? Давай, я подожду.",
   "en": "A new mode? Go ahead, I’ll wait."
  }
 ],
 "saved": [
  {
   "e": "heart",
   "ru": "Сохранено. Красота.",
   "en": "Saved. Lovely."
  }
 ],
 "approved": [
  {
   "e": "heart",
   "ru": "Одобрено. Пусть играют.",
   "en": "Approved. Let them play."
  }
 ],
 "rejected": [
  {
   "e": "peace",
   "ru": "Отклонено. Бывает.",
   "en": "Rejected. It happens."
  }
 ],
 "deleted": [
  {
   "e": "peace",
   "ru": "Удалено. Тихо и без следов.",
   "en": "Deleted. Quietly, no traces."
  }
 ],
 "poke": [
  {
   "e": "peace",
   "ru": "Эй, щекотно.",
   "en": "Hey, that tickles."
  },
  {
   "e": "peek",
   "ru": "Что? Я тут.",
   "en": "Yes? I’m here."
  },
  {
   "e": "shades",
   "ru": "Не тыкай, я скромная.",
   "en": "Don’t poke me, I’m shy."
  }
 ],
 "idle": [
  {
   "e": "peace",
   "ru": "Всё тихо. Люблю тишину.",
   "en": "Quiet in here. I like quiet."
  },
  {
   "e": "peace",
   "ru": "Если что, я рядом.",
   "en": "I’m right here if you need me."
  },
  {
   "e": "peek",
   "ru": "Может, крутнёшь колесо?",
   "en": "Maybe give the wheel a spin?"
  }
 ],
 "sleep": [
  {
   "e": "sleep",
   "ru": "Zzz… Я вздремну. Тыкни, если что.",
   "en": "Zzz… I’ll nap. Poke me if needed."
  }
 ]
};
  const FACES = {"peace": "assets/mascot/faces/peace.webp", "shades": "assets/mascot/faces/shades.webp", "peek": "assets/mascot/faces/peek.webp", "heart": "assets/mascot/faces/heart.webp", "sleep": "assets/mascot/faces/sleep.webp"};
  // ═══════════════════════════════════════════════════════════════

  const root = document.getElementById('mascot');
  // подгружаем лица заранее, но уже после загрузки страницы
  window.addEventListener('load', () => setTimeout(() => Object.values(FACES).forEach(u => { new Image().src = u; }), 1500));
  const bubble = root.querySelector('.m-bubble');
  const face = root.querySelector('.m-face');
  const text = root.querySelector('.m-text');
  const card = root.querySelector('.m-card');
  const closeBtn = root.querySelector('.m-close');
  const mini = root.querySelector('.m-mini');
  const KEY_MIN = 'inkli_alpha_min';

  let hideTimer = null, idleTimer = null, hovering = false, lastSay = 0, idleCount = 0, asleep = false;
  let minimized = false;
  try { minimized = localStorage.getItem(KEY_MIN) === '1'; } catch {}
  root.dataset.state = minimized ? 'min' : 'open';

  // «мешок»: реплики одного события идут вразнобой и не повторяются подряд
  const bags = {}, lastIdx = {};
  function pick(ev) {
    const pool = LINES[ev]; if (!pool || !pool.length) return null;
    if (pool.length === 1) return pool[0];
    let bag = bags[ev];
    if (!bag || !bag.length) {
      bag = bags[ev] = pool.map((_, i) => i).sort(() => Math.random() - .5);
      if (bag[bag.length - 1] === lastIdx[ev]) bag.unshift(bag.pop());
    }
    lastIdx[ev] = bag.pop();
    return pool[lastIdx[ev]];
  }
  const curLang = () => { try { return lang === 'en' ? 'en' : 'ru'; } catch { return 'ru'; } };

  function scheduleHide() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      if (hovering) return scheduleHide();
      bubble.classList.remove('show');
    }, CFG.hold + text.textContent.length * 40);
  }
  function show(l) {
    face.src = FACES[l.e] || FACES.peace;
    text.textContent = l[curLang()] || l.ru;
    bubble.classList.add('show');
    lastSay = Date.now();
    scheduleHide();
  }

  // say('pick') — сказать случайную реплику события.
  // opts.soft — не перебивать, если облачко уже висит; opts.gap — антиспам в мс.
  function say(ev, opts = {}) {
    if (minimized) return;
    if (opts.gap && Date.now() - lastSay < opts.gap) return;
    if (opts.soft && bubble.classList.contains('show')) return;
    const l = pick(ev); if (!l) return;
    if (!opts.idle) { idleCount = 0; asleep = false; }
    show(l);
    planIdle();
  }

  // сама поболтает, если долго тихо; потом уснёт
  function planIdle() {
    clearTimeout(idleTimer);
    if (minimized || asleep) return;
    const wait = CFG.idleMin + Math.random() * (CFG.idleMax - CFG.idleMin);
    idleTimer = setTimeout(() => {
      if (document.visibilityState !== 'visible') return planIdle();
      if (idleCount >= CFG.idleLimit) { asleep = true; show(pick('sleep')); return; }
      idleCount++;
      say('idle', { soft: true, idle: true });
      if (!bubble.classList.contains('show')) planIdle();
    }, wait);
  }

  // ── клики по самой Альфе ───────────────────────────────────
  card.addEventListener('click', () => {
    if (bubble.classList.contains('show')) { bubble.classList.remove('show'); return; }
    say('poke');
  });
  bubble.addEventListener('click', () => bubble.classList.remove('show'));
  bubble.addEventListener('mouseenter', () => { hovering = true; });
  bubble.addEventListener('mouseleave', () => { hovering = false; });
  closeBtn.addEventListener('click', () => {
    minimized = true; try { localStorage.setItem(KEY_MIN, '1'); } catch {}
    clearTimeout(idleTimer); bubble.classList.remove('show'); root.dataset.state = 'min';
  });
  mini.addEventListener('click', () => {
    minimized = false; try { localStorage.removeItem(KEY_MIN); } catch {}
    root.dataset.state = 'open'; say('poke');
  });

  // ── подключаемся к действиям сайта (его код не трогаем) ───
  // Оборачиваем глобальные функции: сначала выполняется оригинал, потом реплика.
  function hook(name, after) {
    const orig = window[name];
    if (typeof orig !== 'function') { console.warn('Альфа: нет функции', name); return; }
    window[name] = function (...args) {
      const before = after.before ? after.before(args) : undefined;
      const r = orig.apply(this, args);
      const done = () => { try { (after.fn || after)(args, before); } catch (e) { console.warn('Альфа:', e); } };
      if (r && typeof r.then === 'function') {
        if (after.sync) { try { after.sync(args, before); } catch (e) {} }
        return r.then(v => { done(); return v; });
      }
      done(); return r;
    };
  }

  // переходы по страницам
  hook('go', (a) => {
    const v = a[0];
    const map = { home:'home', pick:'pick', posts:'posts', settings:'settings', profile:'profile', admin:'admin' };
    if (map[v]) say(map[v], { gap: CFG.navGap });
  });
  hook('openMode', () => say('mode', { gap: CFG.navGap }));

  // выбор режима «крутилки»
  hook('setPick', (a) => { if (typeof pickMode !== 'undefined' && pickMode === a[0]) say('pm_' + a[0], { gap: 400 }); });

  // крутки: говорим в момент старта (pickBusy стал true), а потом — результат
  const busy = () => { try { return !!pickBusy; } catch { return false; } };
  [['spinWheel','spin'], ['tarotPick','shoot'], ['splatShoot','shoot'], ['lootOpen','shoot'], ['slotsSpin','shoot']].forEach(([fn, ev]) => {
    const orig = window[fn]; if (typeof orig !== 'function') return;
    window[fn] = function (...args) {
      const was = busy();
      const r = orig.apply(this, args);
      if (!was && busy()) say(ev);
      return r;
    };
  });
  hook('showResult', () => say('win'));

  // вход / выход
  hook('submitAuth', () => { try { if (me && !me.guest) say('login'); } catch {} });
  hook('enterGuest', () => say('guest'));
  hook('logout', () => say('logout'));
  // кнопка «выйти» в шапке запомнила старую функцию — перепривязываем
  const lo = document.getElementById('logoutBtn'); if (lo) lo.onclick = window.logout;

  // настройки
  hook('setSet', (a) => { if (a[0] === 'theme') say('theme', { gap: 800 }); });
  hook('setLang', () => say('lang'));

  // режимы
  hook('newMode', () => { try { if (editor) say('newMode'); } catch {} });
  hook('saveEditor', () => { try { if (!editor) say('saved'); } catch {} });
  hook('approveMode', (a) => { try { const m = modesList.find(x => x.id === a[0]); if (m && m.status === 'approved') say('approved'); } catch {} });
  hook('rejectMode', (a) => { try { const m = modesList.find(x => x.id === a[0]); if (m && m.status === 'rejected') say('rejected'); } catch {} });
  hook('delMode', {
    before: (a) => { try { return modesList.some(x => x.id === a[0]); } catch { return false; } },
    fn: (a, had) => { try { if (had && !modesList.some(x => x.id === a[0])) say('deleted'); } catch {} },
  });

  hook('publishPost', () => { try { if (postDraft.body === '' && !postDraft.images.length) say('posted'); } catch {} });
  hook('delPost', {
    before: (a) => { try { return postsList.some(x => x.id === a[0]); } catch { return false; } },
    fn: (a, had) => { try { if (had && !postsList.some(x => x.id === a[0])) say('post_deleted'); } catch {} },
  });
  // ── приветствие при загрузке ────────────────────────────
  function whenVisible(fn) {
    if (document.visibilityState === 'visible') return fn();
    const h = () => { if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', h); setTimeout(fn, 1200); } };
    document.addEventListener('visibilitychange', h);
  }
  setTimeout(() => whenVisible(() => {
    if (bubble.classList.contains('show')) return;
    let logged = false; try { logged = !!me; } catch {}
    say(logged ? 'hello' : 'auth', { soft: true });
  }), CFG.firstDelay);
  planIdle();
})();
