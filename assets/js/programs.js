document.addEventListener('DOMContentLoaded', () => {
  const app = window.Trajectory; if (!app) return;
  const grid = document.getElementById('programGrid');
  const search = document.getElementById('programSearch');
  const cluster = document.getElementById('filterCluster');
  const university = document.getElementById('filterUni');
  const sort = document.getElementById('sortPrograms');
  const compareBar = document.getElementById('compareBar');
  const compareModal = document.getElementById('compareModal');
  const universities = [...new Set(app.programs().map(program => program.uni))].sort((a,b) => a.localeCompare(b, 'ru'));
  university.innerHTML += universities.map(name => `<option value="${app.escapeHTML(name)}">${app.escapeHTML(name)}</option>`).join('');

  function filteredPrograms() {
    const query = search.value.trim().toLocaleLowerCase('ru');
    const values = app.programs().filter(program => {
      const text = [program.name, program.uni, program.city, program.who, program.what, program.code].join(' ').toLocaleLowerCase('ru');
      return (!query || text.includes(query)) && (!cluster.value || program.cluster === cluster.value) && (!university.value || program.uni === university.value);
    });
    if (sort.value === 'score') values.sort((a,b) => a.score2025 - b.score2025);
    else if (sort.value === 'places') values.sort((a,b) => b.places - a.places);
    else values.sort((a,b) => a.name.localeCompare(b.name, 'ru'));
    return values;
  }
  function render() {
    const values = filteredPrograms();
    document.getElementById('resultsHeading').textContent = `Программы · ${values.length}`;
    document.getElementById('resultsMeta').textContent = `В демонстрационной базе ${app.programs().length} записей. Сведения нужно проверить на сайтах учебных заведений.`;
    grid.innerHTML = values.length ? values.map(program => app.renderProgramCard(program)).join('') : `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">⌕</div><h3>Ничего не найдено</h3><p>Измените запрос или сбросьте фильтры.</p></div>`;
    renderCompareBar();
  }
  function renderCompareBar() {
    const items = app.state.compare.map(app.getProgram).filter(Boolean);
    compareBar.classList.toggle('hidden', !items.length);
    document.getElementById('compareNames').innerHTML = items.map(p => `<span class="compare-item">${app.escapeHTML(p.uni)} · ${app.escapeHTML(p.name)}</span>`).join('');
    document.getElementById('showCompare').disabled = items.length < 2;
  }
  function showCompare() {
    const items = app.state.compare.map(app.getProgram).filter(Boolean);
    if (items.length < 2) { app.notify('Выберите минимум две программы.'); return; }
    const rows = [
      ['Учебное заведение', p => `${p.uni} · ${p.city}`], ['Уровень', p => p.level],
      ['Код и направление', p => `${p.code} · ${p.name}`], ['Предметы', p => (p.subjects || []).join(', ') || 'Уточнить'],
      ['Проходной балл 2025', p => p.score2025], ['Бюджетных мест', p => p.places],
      ['Общежитие', p => p.dorm || 'Уточнить'], ['Профиль выпускника', p => p.who || 'Уточнить']
    ];
    document.getElementById('compareContent').innerHTML = `<div style="overflow:auto"><table class="compare-table"><tbody>${rows.map(([label, renderValue]) => `<tr><th scope="row">${label}</th>${items.map(p => `<td>${app.escapeHTML(renderValue(p))}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="small muted" style="margin-top:12px">Проходные баллы — исторические данные 2025 года из прототипа. Они не показывают вероятность поступления.</p>`;
    compareModal.classList.add('show');
  }
  grid.addEventListener('click', event => {
    const favorite = event.target.closest('[data-favorite]');
    const compare = event.target.closest('[data-compare]');
    if (favorite) { app.toggleFavorite(favorite.dataset.favorite); app.notify('План обновлён.'); render(); }
    if (compare) { app.toggleCompare(compare.dataset.compare); render(); }
  });
  [search, cluster, university, sort].forEach(control => control.addEventListener(control === search ? 'input' : 'change', render));
  document.getElementById('clearFilters').addEventListener('click', () => { search.value=''; cluster.value=''; university.value=''; sort.value='name'; render(); });
  document.getElementById('clearCompare').addEventListener('click', () => { app.state.compare=[]; app.saveState(); render(); });
  document.getElementById('showCompare').addEventListener('click', showCompare);
  document.querySelector('[data-close-compare]').addEventListener('click', () => compareModal.classList.remove('show'));
  compareModal.addEventListener('click', event => { if (event.target === compareModal) compareModal.classList.remove('show'); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') compareModal.classList.remove('show'); });
  render();
});
