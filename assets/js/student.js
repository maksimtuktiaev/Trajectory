document.addEventListener('DOMContentLoaded', () => {
  const app=window.Trajectory; if(!app)return;
  const checklist=[
    'Найти учебную платформу и расписание вуза',
    'Уточнить, где находятся деканат и студенческие службы',
    'Разобраться с правилами пересдач и академической поддержкой',
    'Познакомиться с библиотекой, лабораторией или учебным сообществом',
    'Узнать о стипендиях, конкурсах и проектной деятельности'
  ];
  const opportunities=[
    {icon:'Г',title:'Региональная поддержка',text:'Проверьте программы поддержки студентов и молодёжи на официальных ресурсах региона.',tags:['Стипендии','Регион']},
    {icon:'Н',title:'Научные и проектные конкурсы',text:'Изучите конкурсы исследовательских работ, технологических проектов и студенческих инициатив.',tags:['Наука','Проекты']},
    {icon:'А',title:'Акселераторы и сообщества',text:'Найдите проектную команду, наставника или программу развития в своём учебном заведении.',tags:['Предпринимательство','Команда']},
    {icon:'В',title:'Волонтёрство и общественная деятельность',text:'Опыт участия в инициативах помогает развивать навыки и расширять круг общения.',tags:['Сообщество','Опыт']},
    {icon:'О',title:'Олимпиады и конференции',text:'Проверьте мероприятия, которые проводят кафедры, вузы и профессиональные сообщества.',tags:['Обучение','Портфолио']},
    {icon:'П',title:'Практики и стажировки',text:'Спросите в карьерном центре и на кафедре о практиках, проектах и партнёрах программы.',tags:['Практика','Работа']}
  ];
  function renderChecklist(){
    const done=app.state.studentChecklist||{}; const list=document.getElementById('studentChecklist');
    list.innerHTML=checklist.map((task,index)=>`<label class="step-item ${done[index]?'done':''}"><input class="step-check" type="checkbox" data-check="${index}" ${done[index]?'checked':''}><span class="step-copy"><strong>${task}</strong><span>Отметка сохраняется в этом браузере.</span></span></label>`).join('');
    document.getElementById('studentProgress').textContent=`${Object.values(done).filter(Boolean).length} / ${checklist.length}`;
  }
  function renderSchedule(){
    const schedule=app.state.schedule||[]; const container=document.getElementById('scheduleList');
    container.innerHTML=schedule.length?schedule.map((item,index)=>`<div class="step-item"><span class="step-copy"><strong>${app.escapeHTML(item.task)}</strong><span>${app.escapeHTML(item.date||'Дата не указана')}</span></span><button class="btn btn-danger btn-small" type="button" data-delete-task="${index}" aria-label="Удалить задачу">Удалить</button></div>`).join(''):`<p class="small muted">Добавьте первое дело для учёбы или развития.</p>`;
  }
  document.getElementById('studentOpportunities').innerHTML=opportunities.map(item=>`<article class="card opportunity-card"><div class="opportunity-head"><div class="opportunity-logo">${item.icon}</div><div><h3>${item.title}</h3><p>${item.text}</p></div></div><div class="field-tags">${item.tags.map(tag=>`<span class="tag">${tag}</span>`).join('')}</div><div class="card-footer"><span class="badge badge-demo">Проверьте условия</span><a class="text-link" href="profile.html">Записать вопрос →</a></div></article>`).join('');
  document.getElementById('studentChecklist').addEventListener('change',event=>{const box=event.target.closest('[data-check]');if(!box)return;app.state.studentChecklist=app.state.studentChecklist||{};app.state.studentChecklist[box.dataset.check]=box.checked;app.saveState();renderChecklist();});
  document.getElementById('addSchedule').addEventListener('click',()=>{const task=document.getElementById('scheduleTask').value.trim();const date=document.getElementById('scheduleDate').value;if(!task){app.notify('Добавьте название задачи.');return;}app.state.schedule=app.state.schedule||[];app.state.schedule.push({task,date});app.saveState();document.getElementById('scheduleTask').value='';document.getElementById('scheduleDate').value='';renderSchedule();});
  document.getElementById('scheduleList').addEventListener('click',event=>{const button=event.target.closest('[data-delete-task]');if(!button)return;app.state.schedule.splice(Number(button.dataset.deleteTask),1);app.saveState();renderSchedule();});
  renderChecklist();renderSchedule();
});
