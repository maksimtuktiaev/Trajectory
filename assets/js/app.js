(() => {
  const STORAGE_KEY = 'trajectory.prototyp.v1';
  const defaults = {
    profile: { name: '', region: 'Свердловская область', role: 'Абитуриент', updatedAt: null },
    favorites: [], compare: [], testResult: null, testAnswers: [], plan: {}, notes: {},
    studentChecklist: {}, studentCriteria: [], reminders: [], schedule: [], internshipStatuses: [], chatHistory: []
  };

  function readState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return { ...defaults, ...saved, profile: { ...defaults.profile, ...(saved.profile || {}) } };
    } catch { return structuredClone(defaults); }
  }
  let state = readState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); return true; }
    catch { notify('Не удалось сохранить данные в этом браузере.'); return false; }
  }
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
  }
  function notify(message) {
    const region = document.querySelector('.toast-region');
    if (!region) return;
    const toast = document.createElement('div'); toast.className = 'toast'; toast.textContent = message;
    region.append(toast); setTimeout(() => toast.remove(), 2800);
  }
  const programs = () => window.TRAJECTORY_PROGRAMS || [];
  const getProgram = id => programs().find(item => String(item.id) === String(id));
  function initials(name) { return name.trim().split(/\s+/).slice(0, 2).map(part => part[0] || '').join('').toUpperCase() || 'Т'; }

  const nav = [
    ['home', 'Обзор', '⌂', 'index.html'],
    ['orientation', 'Профориентация', '◎', 'pages/orientation.html'],
    ['programs', 'Каталог программ', '▤', 'pages/programs.html'],
    ['plan', 'Мой план', '✓', 'pages/plan.html'],
  ];
  const futureNav = [
    ['student', 'Возможности студента', '✦', 'pages/student.html'],
    ['career', 'Старт карьеры', '↗', 'pages/career.html'],
  ];

  function initShell() {
    const root = document.querySelector('.app-shell');
    if (!root) return;
    const page = root.dataset.page || 'home';
    const template = document.querySelector('#page-content');
    const content = template ? template.innerHTML : '';
    const prefix = page === 'home' ? '' : '../';
    const makeLinks = items => items.map(([id, label, icon, path]) => {
      const target = page === 'home' ? path : (path === 'index.html' ? '../index.html' : path.replace(/^pages\//, ''));
      return `<a class="nav-link ${page === id ? 'active' : ''}" ${page === id ? 'aria-current="page"' : ''} href="${target}"><span class="nav-icon" aria-hidden="true">${icon}</span><span>${label}</span></a>`;
    }).join('');
    root.innerHTML = `
      <div class="mobile-scrim" data-scrim></div>
      <aside class="sidebar" id="sidebar">
        <a class="brand" href="${prefix}index.html"><span class="brand-mark">Т</span><span class="brand-name">Траектория<small>образование · выбор · рост</small></span></a>
        <div class="nav-label">Ваш маршрут</div><nav class="side-nav" aria-label="Основная навигация">${makeLinks(nav)}</nav>
        <div class="nav-label" style="margin-top:17px">Дальше по пути</div><nav class="side-nav" aria-label="Дополнительные разделы">${makeLinks(futureNav)}</nav>
        <div class="sidebar-spacer"></div>
        <div class="sidebar-note"><strong>Персональный навигатор</strong><p>Соберите интересы, варианты обучения и следующие шаги в одном месте.</p></div>
        <div class="sidebar-bottom">Демонстрационный прототип · данные требуют проверки</div>
      </aside>
      <div class="main-wrap">
        <header class="topbar"><div class="topbar-left"><button class="menu-toggle" type="button" aria-label="Открыть меню" data-menu>☰</button><div><span class="eyebrow">Траектория / ${page === 'home' ? 'личный кабинет' : 'раздел проекта'}</span><div class="page-title-top">${({home:'Обзор маршрута',orientation:'Профориентация',programs:'Каталог программ',plan:'Мой план',student:'Возможности студента',career:'Старт карьеры',profile:'Профиль'})[page] || 'Траектория'}</div></div></div>
          <div class="topbar-right"><span class="badge badge-demo">Прототип</span><a class="profile-chip" href="${page === 'home' ? 'pages/profile.html' : 'profile.html'}"><span class="avatar" data-avatar>Т</span><span class="profile-text" data-profile-name>Настроить профиль</span></a></div>
        </header>
        <main class="page-content" id="mainContent">${content}<div class="footer">Траектория — образовательный навигатор. Сведения о программах и возможностях в прототипе носят демонстрационный характер; перед решениями проверяйте официальные источники.</div></main>
      </div>
      <div class="toast-region" aria-live="polite" aria-atomic="true"></div>
      <button class="chat-fab" type="button" data-chat-open aria-label="Открыть помощника">✦ <span>Навигатор</span></button>
      <section class="chat-widget" id="chatWidget" aria-label="Помощник Траектории" aria-hidden="true"><header class="chat-head"><div><strong>Навигатор</strong><small>локальный помощник · прототип</small></div><button class="close-btn" type="button" data-chat-close aria-label="Закрыть помощника">×</button></header>
        <div class="chat-messages" id="chatMessages" role="log" aria-live="polite"></div>
        <div class="chat-quick" id="chatQuick"><button type="button" data-question="Как понять, какие направления мне подходят?">Как выбрать направление?</button><button type="button" data-question="Что означает проходной балл?">Что означает проходной балл?</button></div>
        <form class="chat-form" id="chatForm"><label class="visually-hidden" for="chatInput">Ваш вопрос</label><input id="chatInput" autocomplete="off" placeholder="Задайте вопрос…"><button type="submit" aria-label="Отправить вопрос">↑</button></form>
        <p class="chat-disclaimer">Ответы формируются по демонстрационным данным. Проверяйте условия на официальных сайтах.</p>
      </section>`;
    document.title = `${({home:'Обзор',orientation:'Профориентация',programs:'Каталог программ',plan:'Мой план',student:'Возможности студента',career:'Старт карьеры',profile:'Профиль'})[page] || 'Траектория'} — Траектория`;
    const menuButton = root.querySelector('[data-menu]');
    const sidebar = root.querySelector('#sidebar');
    const scrim = root.querySelector('[data-scrim]');
    const closeMenu = () => { sidebar.classList.remove('open'); scrim.classList.remove('show'); };
    menuButton?.addEventListener('click', () => { sidebar.classList.toggle('open'); scrim.classList.toggle('show'); });
    scrim?.addEventListener('click', closeMenu);
    root.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', closeMenu));
    initAssistant(root, page);
    updateProfileChip();
  }
  function updateProfileChip() {
    const name = state.profile.name.trim();
    const nameNode = document.querySelector('[data-profile-name]');
    const avatar = document.querySelector('[data-avatar]');
    if (nameNode) nameNode.textContent = name || 'Настроить профиль';
    if (avatar) avatar.textContent = initials(name || 'Траектория');
  }

  function renderProgramCard(program, options = {}) {
    const favorite = state.favorites.includes(program.id);
    const compare = state.compare.includes(program.id);
    const subjects = (program.subjects || []).join(' · ') || 'Уточнить на сайте';
    const uniUrl = (window.TRAJECTORY_UNI_LINKS || {})[program.uni] || '';
    return `<article class="card program-card" data-program-card="${program.id}">
      <div class="card-top"><div><div class="program-code">${escapeHTML(program.code || 'Направление')}</div><div class="program-title">${escapeHTML(program.name)}</div><div class="program-university">${escapeHTML(program.uni)} · ${escapeHTML(program.city)}</div></div>
      <button class="favorite-btn ${favorite ? 'on' : ''}" type="button" aria-label="${favorite ? 'Убрать из плана' : 'Добавить в план'}" aria-pressed="${favorite}" data-favorite="${program.id}">${favorite ? '♥' : '♡'}</button></div>
      <div class="meta-row"><span class="meta-pill">Баллы ${escapeHTML(program.score2025)} · 2025</span><span class="meta-pill">Бюджетных мест: ${escapeHTML(program.places)}</span></div>
      <div class="program-subjects">Предметы: ${escapeHTML(subjects)}</div>
      ${program.who ? `<p style="margin-top:9px">Профиль: ${escapeHTML(program.who)}</p>` : ''}
      <div class="card-footer">${options.hideCompare ? '' : `<button class="btn btn-secondary btn-small" type="button" data-compare="${program.id}" aria-pressed="${compare}">${compare ? '✓ В сравнении' : 'Сравнить'}</button>`}${uniUrl ? `<a class="text-link" href="${escapeHTML(uniUrl)}" target="_blank" rel="noopener">Сайт вуза ↗</a>` : '<span class="small muted">Ссылку проверить</span>'}</div>
      ${options.showNote === false ? '' : '<div class="small muted" style="margin-top:9px">Исторические данные прототипа. Проверьте условия текущего года.</div>'}
    </article>`;
  }

  function toggleFavorite(id) {
    const numericId = Number(id);
    if (state.favorites.includes(numericId)) state.favorites = state.favorites.filter(item => item !== numericId);
    else state.favorites = [...state.favorites, numericId];
    saveState(); document.dispatchEvent(new CustomEvent('trajectory:state-change'));
  }
  function toggleCompare(id) {
    const numericId = Number(id);
    if (state.compare.includes(numericId)) state.compare = state.compare.filter(item => item !== numericId);
    else if (state.compare.length >= 3) { notify('Для сравнения выберите не более трёх программ.'); return; }
    else state.compare = [...state.compare, numericId];
    saveState(); document.dispatchEvent(new CustomEvent('trajectory:state-change'));
  }
  function setProfile(patch) { state.profile = { ...state.profile, ...patch, updatedAt: new Date().toISOString() }; saveState(); updateProfileChip(); }
  function clearAllData() { localStorage.removeItem(STORAGE_KEY); state = readState(); }
  function progress(items, completed) { return items.length ? Math.round(completed / items.length * 100) : 0; }

  function initAssistant(root, page) {
    const widget=root.querySelector('#chatWidget'); const messages=root.querySelector('#chatMessages');
    const input=root.querySelector('#chatInput'); const form=root.querySelector('#chatForm');
    const prefix=page==='home'?'':'../';
    const history=state.chatHistory||[];
    function appendMessage(role,text,persist=true){
      const row=document.createElement('div');row.className=`chat-message ${role}`;
      const bubble=document.createElement('div');bubble.className='chat-bubble';bubble.textContent=text;row.append(bubble);messages.append(row);messages.scrollTop=messages.scrollHeight;
      if(persist){state.chatHistory=state.chatHistory||[];state.chatHistory.push({role,text});state.chatHistory=state.chatHistory.slice(-30);saveState();}
    }
    if(history.length)history.forEach(item=>appendMessage(item.role,item.text,false));
    else appendMessage('assistant','Здравствуйте! Я помогу сориентироваться по разделам и демонстрационному каталогу. Ответы помощника пока не являются проверенной консультацией.',true);
    function respond(question){
      const q=question.toLocaleLowerCase('ru');
      if(/балл|шанс|проход/.test(q))return 'В каталоге указаны ориентиры из исходного прототипа за 2025 год. Это исторические данные: они не предсказывают результат конкурса и не заменяют правила приёма текущего года. Откройте карточку программы и проверьте официальный сайт.';
      if(/срок|дата|когда|при[её]м/.test(q))return 'В прототипе нет проверенного календаря текущей кампании. Даты нужно сверить в актуальных правилах приёма выбранного учебного заведения. Откройте «Каталог программ», выберите вариант и перейдите на сайт вуза.';
      if(/общежит|вуз|университет|урфу|ургэу|угму|ургпу/.test(q)){
        const match=programs().filter(item=>[item.uni,item.name].some(value=>String(value).toLocaleLowerCase('ru').includes(q.match(/урфу|ургэу|угму|ургпу/)?.[0]||'__none__'))).slice(0,4);
        if(match.length)return `В каталоге есть примеры программ:\n${match.map(item=>`• ${item.uni} — ${item.name}`).join('\n')}\n\nКарточки показывают демонстрационные сведения. Условия проверьте на сайте учебного заведения.`;
        return 'Сведения об общежитиях и условиях вузов в прототипе не проверены. Откройте каталог и сверьте нужные условия на официальном сайте.';
      }
      if(/интерес|профориент|подход|выбрат|професс/.test(q))return `Начните с раздела «Профориентация» — он поможет собрать первичный профиль интересов. Затем изучите несколько направлений в каталоге и сравните учебные планы.\n\n${prefix}pages/orientation.html`;
      if(/стипенд|грант|конкурс|стажиров|работ/.test(q))return `Для примера будущих возможностей откройте раздел «Возможности студента» или «Старт карьеры». Условия и предложения в этих разделах демонстрационные.\n\n${prefix}pages/student.html`;
      return `Я могу подсказать, как начать профориентацию, как читать проходные баллы и где искать программы.\n\nРазделы: профориентация (${prefix}pages/orientation.html), каталог (${prefix}pages/programs.html), личный план (${prefix}pages/plan.html).`;
    }
    function send(text){const clean=text.trim();if(!clean)return;appendMessage('user',clean);input.value='';setTimeout(()=>appendMessage('assistant',respond(clean)),120);}
    root.querySelector('[data-chat-open]').addEventListener('click',()=>{widget.classList.add('open');widget.setAttribute('aria-hidden','false');input.focus();});
    root.querySelector('[data-chat-close]').addEventListener('click',()=>{widget.classList.remove('open');widget.setAttribute('aria-hidden','true');});
    form.addEventListener('submit',event=>{event.preventDefault();send(input.value);});
    root.querySelector('#chatQuick').addEventListener('click',event=>{const button=event.target.closest('[data-question]');if(button)send(button.dataset.question);});
    document.addEventListener('keydown',event=>{if(event.key==='Escape'){widget.classList.remove('open');widget.setAttribute('aria-hidden','true');}});
  }

  window.Trajectory = { get state(){ return state; }, saveState, notify, escapeHTML, programs, getProgram, renderProgramCard, toggleFavorite, toggleCompare, setProfile, clearAllData, progress, updateProfileChip };
  document.addEventListener('DOMContentLoaded', initShell);
})();
