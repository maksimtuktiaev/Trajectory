document.addEventListener('DOMContentLoaded', () => {
  const app = window.Trajectory; if (!app) return;
  const questions = [
    { q:'Какая задача кажется вам интереснее?', a:[['Создать сайт или цифровой продукт','it'],['Разобраться в бюджете и цифрах','biz'],['Помочь человеку научиться новому','soc'],['Исследовать здоровье и живые организмы','med'],['Спроектировать механизм или устройство','eng'],['Придумать визуальную концепцию','art']] },
    { q:'Какой результат работы приносит больше удовлетворения?', a:[['Рабочее приложение или сервис','it'],['Понятное решение с измеримым эффектом','biz'],['Когда человеку стало легче или понятнее','soc'],['Новые знания о природе или организме','med'],['Надёжная конструкция, которая работает','eng'],['Красивый образ, текст или пространство','art']] },
    { q:'Что вам обычно проще делать?', a:[['Находить логические связи и закономерности','it'],['Сравнивать варианты и оценивать последствия','biz'],['Слушать, объяснять и договариваться','soc'],['Замечать детали и точно следовать процедуре','med'],['Представлять, как устроена система','eng'],['Замечать стиль, композицию и выразительность','art']] },
    { q:'Какой учебный проект вы бы выбрали?', a:[['Чат-бот, сайт или компьютерная игра','it'],['Исследование рынка или бизнес-план','biz'],['Образовательное событие для людей','soc'],['Лабораторное исследование','med'],['Модель устройства или инженерный расчёт','eng'],['Иллюстрация, дизайн или медиапроект','art']] },
    { q:'Какая среда вам ближе?', a:[['Компьютер, данные и цифровые инструменты','it'],['Команда проекта и обсуждение целей','biz'],['Школа, сообщество или клиентская среда','soc'],['Лаборатория или медицинская практика','med'],['Мастерская, производство или стройка','eng'],['Студия, редакция или творческая команда','art']] },
    { q:'Как вы относитесь к точным правилам и процедурам?', a:[['Люблю ясную логику, но ищу новые решения','it'],['Использую правила, чтобы принимать обоснованные решения','biz'],['Важнее учитывать конкретных людей и ситуацию','soc'],['Точность и соблюдение протокола очень важны','med'],['Надёжность и безопасность конструкции прежде всего','eng'],['Правила полезны, когда помогают донести замысел','art']] },
    { q:'Какой навык вы хотели бы развивать в первую очередь?', a:[['Программирование и анализ данных','it'],['Финансовая грамотность и управление','biz'],['Коммуникацию и наставничество','soc'],['Биологию, химию или медицину','med'],['Физику, моделирование или конструирование','eng'],['Дизайн, письмо или визуальное мышление','art']] },
    { q:'Что для вас важнее при выборе будущего направления?', a:[['Возможность создавать технологии','it'],['Связь задач с экономикой и управлением','biz'],['Польза для людей и общества','soc'],['Вклад в здоровье или научное знание','med'],['Создание и улучшение реальных систем','eng'],['Самовыражение и творческие задачи','art']] }
  ];
  const names = { it:'ИТ и цифровые продукты', biz:'Бизнес и управление', soc:'Люди, образование и общество', med:'Медицина и естественные науки', eng:'Инженерия и технологии', art:'Творчество, дизайн и медиа' };
  const descriptions = { it:'Вам могут быть интересны цифровые системы, программирование и анализ данных.', biz:'Вам могут подойти экономика, аналитика, управление и работа с решениями.', soc:'Обратите внимание на образование, психологию, коммуникации и сервис.', med:'Можно исследовать медицину, химию, биологию и лабораторную работу.', eng:'Возможны направления, где создают, рассчитывают и улучшают реальные системы.', art:'Посмотрите на дизайн, архитектуру, медиа, визуальные и языковые практики.' };
  let answers = [];
  let step = -1;
  const area = document.getElementById('questionArea');
  const progress = document.getElementById('testProgress');
  const label = document.getElementById('testProgressLabel');
  const prev = document.getElementById('prevQuestion');
  const next = document.getElementById('nextQuestion');
  const results = document.getElementById('resultContent');

  function showQuestion() {
    const item = questions[step];
    area.innerHTML = `<div class="question-count">Вопрос ${step + 1} из ${questions.length}</div><h2 class="question-title">${app.escapeHTML(item.q)}</h2><div class="choice-list" role="group" aria-label="Варианты ответа">${item.a.map(([text, cluster], index) => `<button class="choice-btn ${answers[step] === cluster ? 'selected' : ''}" type="button" data-answer="${cluster}" aria-pressed="${answers[step] === cluster}">${index + 1}. ${app.escapeHTML(text)}</button>`).join('')}</div>`;
    area.querySelectorAll('[data-answer]').forEach(button => button.addEventListener('click', () => {
      answers[step] = button.dataset.answer;
      area.querySelectorAll('[data-answer]').forEach(other => { other.classList.toggle('selected', other === button); other.setAttribute('aria-pressed', other === button); });
      next.disabled = false;
    }));
    progress.style.width = `${Math.round((step / questions.length) * 100)}%`;
    label.textContent = `${step + 1} / ${questions.length}`;
    prev.disabled = step === 0;
    next.textContent = step === questions.length - 1 ? 'Показать результат' : 'Продолжить →';
    next.disabled = !answers[step];
  }
  function showResults() {
    const tally = Object.fromEntries(Object.keys(names).map(key => [key, answers.filter(value => value === key).length]));
    const ranked = Object.entries(tally).sort((a, b) => b[1] - a[1]);
    const clusters = ranked.slice(0, 3).filter(([, score]) => score > 0).map(([key]) => key);
    const result = { clusters, scores: tally, completedAt: new Date().toISOString() };
    app.state.testResult = result; app.state.testAnswers = answers; app.saveState();
    progress.style.width = '100%'; label.textContent = 'Готово';
    area.innerHTML = `<div class="callout"><h2>Профиль интересов готов</h2><p>Это отправная точка для самостоятельного исследования. Если результат не кажется точным, попробуйте изучить соседние области и пройти тест ещё раз.</p></div>`;
    results.innerHTML = `${clusters.map((key, index) => `<article class="step-item"><span class="badge badge-${index === 0 ? 'blue' : 'green'}">${index + 1}</span><span class="step-copy"><strong>${names[key]}</strong><span>${descriptions[key]}</span></span></article>`).join('')}<div class="form-actions"><a class="btn btn-small" href="programs.html">Посмотреть программы</a><button type="button" class="btn btn-secondary btn-small" id="restartTest">Пройти заново</button></div>`;
    document.getElementById('restartTest').addEventListener('click', resetTest);
    prev.disabled = true; next.hidden = true;
    document.dispatchEvent(new CustomEvent('trajectory:state-change'));
  }
  function resetTest() { answers = []; step = -1; next.hidden = false; next.disabled = false; next.textContent = 'Начать тест →'; label.textContent = 'Готовы начать?'; progress.style.width = '0%'; area.innerHTML = '<div class="empty-state"><div class="empty-icon">◎</div><h3>Начните с первого вопроса</h3><p>Выбирайте вариант, который ближе всего. Здесь нет правильных и неправильных ответов.</p></div>'; results.innerHTML = ''; prev.disabled = true; }
  next.addEventListener('click', () => { if (step < 0) { step = 0; showQuestion(); return; } if (!answers[step]) return; if (step === questions.length - 1) showResults(); else { step++; showQuestion(); } });
  prev.addEventListener('click', () => { if (step > 0) { step--; showQuestion(); } });
  if (app.state.testResult?.clusters?.length) {
    const saved = app.state.testResult;
    results.innerHTML = `${saved.clusters.map((key, index) => `<article class="step-item"><span class="badge badge-${index === 0 ? 'blue' : 'green'}">${index + 1}</span><span class="step-copy"><strong>${names[key] || key}</strong><span>${descriptions[key] || ''}</span></span></article>`).join('')}<div class="form-actions"><a class="btn btn-small" href="programs.html">Посмотреть программы</a><button type="button" class="btn btn-secondary btn-small" id="restartTest">Пройти заново</button></div>`;
    document.getElementById('restartTest').addEventListener('click', resetTest);
  } else resetTest();
});
