document.addEventListener('DOMContentLoaded',()=>{
  const app=window.Trajectory;if(!app)return;
  const examples=[
    {icon:'Ц',title:'Цифровые продукты',text:'Разработка, тестирование, анализ данных, поддержка цифровых сервисов.',skills:['Практика','Командная работа']},
    {icon:'А',title:'Аналитика и бизнес',text:'Исследование задач, работа с данными, клиентский опыт и проектные решения.',skills:['Аналитика','Коммуникация']},
    {icon:'И',title:'Инженерные решения',text:'Проектирование, моделирование, производство и улучшение технических систем.',skills:['Моделирование','Точность']},
    {icon:'О',title:'Образование и работа с людьми',text:'Обучение, наставничество, сопровождение и создание образовательной среды.',skills:['Объяснение','Поддержка']},
    {icon:'Д',title:'Дизайн и коммуникации',text:'Визуальные решения, контент, исследования аудитории и коммуникационные проекты.',skills:['Креативность','Портфолио']},
    {icon:'Н',title:'Наука и лабораторная практика',text:'Исследования, наблюдения, работа с экспериментом и анализ результатов.',skills:['Исследования','Методичность']}
  ];
  document.getElementById('careerExamples').innerHTML=examples.map(item=>`<article class="card opportunity-card"><div class="opportunity-head"><div class="opportunity-logo">${item.icon}</div><div><h3>${item.title}</h3><p>${item.text}</p></div></div><div class="field-tags">${item.skills.map(skill=>`<span class="tag">${skill}</span>`).join('')}</div><div class="card-footer"><span class="badge">Направление для изучения</span></div></article>`).join('');
  const form=document.getElementById('resumeForm'); const output=document.getElementById('resumeOutput');
  function makeResume(){
    const values={name:document.getElementById('resumeName').value.trim()||'Имя Фамилия',role:document.getElementById('resumeRole').value.trim()||'Начинающий специалист',education:document.getElementById('resumeEducation').value.trim()||'Учебное заведение и программа',contact:document.getElementById('resumeContact').value.trim()||'Добавьте контакт',skills:document.getElementById('resumeSkills').value.trim()||'Добавьте ключевые навыки',projects:document.getElementById('resumeProjects').value.trim()||'Добавьте учебные проекты или практику'};
    output.textContent=`${values.name}\n${values.role}\n${values.contact}\n\nОБРАЗОВАНИЕ\n${values.education}\n\nНАВЫКИ\n${values.skills}\n\nПРОЕКТЫ И ОПЫТ\n${values.projects}`;
  }
  form.addEventListener('submit',event=>{event.preventDefault();makeResume();app.notify('Черновик резюме обновлён.');});
  document.getElementById('copyResume').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(output.textContent);app.notify('Черновик скопирован.');}catch{app.notify('Не удалось скопировать. Выделите текст вручную.');}});
  document.getElementById('downloadResume').addEventListener('click',()=>{const blob=new Blob([output.textContent],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='trajectory-resume.txt';link.click();URL.revokeObjectURL(url);});
});
