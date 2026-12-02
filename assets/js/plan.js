document.addEventListener('DOMContentLoaded', () => {
  const app = window.Trajectory; if (!app) return;
  const checklist = [
    ['Сверить предметы и вступительные испытания', 'Проверьте правила конкретной программы на текущий год.'],
    ['Открыть официальный сайт и правила приёма', 'Сохраните ссылку и дату, когда проверили сведения.'],
    ['Уточнить стоимость и финансовые условия', 'Проверьте актуальную стоимость и варианты поддержки.'],
    ['Посмотреть учебный план и практику', 'Узнайте, какие дисциплины, проекты и практики входят в программу.'],
    ['Подготовить вопросы для приёмной комиссии', 'Запишите то, что не удалось найти в официальных материалах.']
  ];
  const list = document.getElementById('planList');
  function render() {
    const items = app.state.favorites.map(app.getProgram).filter(Boolean);
    let taskCount=0, doneCount=0;
    document.getElementById('planProgramCount').textContent = items.length;
    if (!items.length) {
      list.innerHTML = `<div class="panel empty-state"><div class="empty-icon">✓</div><h3>План пока пуст</h3><p>Добавьте программы из каталога, чтобы записать вопросы и отмечать следующие шаги.</p><a class="btn btn-small" href="programs.html">Открыть каталог</a></div>`;
      document.getElementById('planDoneCount').textContent='0'; document.getElementById('planProgressValue').textContent='0%'; return;
    }
    list.innerHTML = items.map(program => {
      const id=String(program.id); const checked=app.state.plan[id] || [];
      taskCount+=checklist.length; doneCount+=checked.filter(Boolean).length;
      return `<article class="panel" style="margin-bottom:14px"><div class="card-top"><div><span class="program-code">${app.escapeHTML(program.code)} · ${app.escapeHTML(program.uni)}</span><h2 style="margin:4px 0;font:750 18px Manrope,sans-serif">${app.escapeHTML(program.name)}</h2><p class="muted small">${app.escapeHTML(program.city)} · ${app.escapeHTML(program.level)}</p></div><button class="btn btn-danger btn-small" type="button" data-remove="${id}">Убрать</button></div><div class="progress-line"><div class="progress-track"><span style="width:${app.progress(checklist, checked.filter(Boolean).length)}%"></span></div><span class="progress-count">${checked.filter(Boolean).length} / ${checklist.length}</span></div><div class="steps">${checklist.map(([title, detail], index) => `<label class="step-item ${checked[index] ? 'done' : ''}"><input class="step-check" type="checkbox" data-step="${id}" data-index="${index}" ${checked[index] ? 'checked' : ''}><span class="step-copy"><strong>${title}</strong><span>${detail}</span></span></label>`).join('')}</div><div class="field" style="margin-top:14px"><label for="note-${id}">Мои заметки</label><textarea id="note-${id}" data-note="${id}" placeholder="Что важно узнать по этой программе?">${app.escapeHTML(app.state.notes[id] || '')}</textarea></div></article>`;
    }).join('');
    document.getElementById('planDoneCount').textContent=doneCount;
    document.getElementById('planProgressValue').textContent=`${taskCount ? Math.round(doneCount/taskCount*100) : 0}%`;
  }
  list.addEventListener('change', event => {
    const box=event.target.closest('[data-step]'); if (!box) return;
    const id=box.dataset.step, index=Number(box.dataset.index);
    const current=app.state.plan[id] || Array(checklist.length).fill(false); current[index]=box.checked; app.state.plan[id]=current; app.saveState(); render();
  });
  list.addEventListener('click', event => {
    const remove=event.target.closest('[data-remove]'); if (!remove) return;
    const id=Number(remove.dataset.remove); app.state.favorites=app.state.favorites.filter(item=>item!==id); app.saveState(); app.notify('Программа удалена из плана.'); render();
  });
  list.addEventListener('input', event => {
    const field=event.target.closest('[data-note]'); if (!field) return;
    app.state.notes[field.dataset.note]=field.value; app.saveState();
  });
  render();
});
