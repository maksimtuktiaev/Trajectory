document.addEventListener('DOMContentLoaded', () => {
  const app = window.Trajectory; if (!app) return;
  const state = app.state;
  const title = document.getElementById('welcomeTitle');
  if (title && state.profile.name.trim()) title.textContent = `Хорошо, ${state.profile.name.trim()} — продолжим ваш путь?`;
  document.getElementById('homeTestStatus').textContent = state.testResult ? 'Готов' : 'Не заполнен';
  document.getElementById('homeFavoriteCount').textContent = state.favorites.length;
  const done = Object.values(state.plan).flat().filter(Boolean).length;
  document.getElementById('homePlanStatus').textContent = done ? `${done} выполнено` : 'Начните с теста';
  const recommended = state.testResult?.clusters?.length
    ? app.programs().filter(program => state.testResult.clusters.includes(program.cluster)).slice(0, 3)
    : app.programs().slice(0, 3);
  document.getElementById('homeProgramsTitle').textContent = state.testResult ? 'Варианты по вашим интересам' : 'Примеры направлений';
  document.getElementById('homePrograms').innerHTML = recommended.map(program => app.renderProgramCard(program, { hideCompare: true })).join('');
  document.addEventListener('trajectory:state-change', () => {
    document.getElementById('homeFavoriteCount').textContent = app.state.favorites.length;
    document.getElementById('homePrograms').innerHTML = recommended.map(program => app.renderProgramCard(program, { hideCompare: true })).join('');
  });
  document.getElementById('homePrograms').addEventListener('click', event => {
    const fav = event.target.closest('[data-favorite]');
    if (fav) { app.toggleFavorite(fav.dataset.favorite); app.notify('План обновлён.'); }
  });
});
