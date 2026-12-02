document.addEventListener('DOMContentLoaded',()=>{
  const app=window.Trajectory;if(!app)return;
  const form=document.getElementById('profileForm');
  const profile=app.state.profile;
  document.getElementById('profileName').value=profile.name||'';
  document.getElementById('profileRegion').value=profile.region||'Свердловская область';
  document.getElementById('profileRole').value=profile.role||'Абитуриент';
  form.addEventListener('submit',event=>{event.preventDefault();app.setProfile({name:document.getElementById('profileName').value.trim(),region:document.getElementById('profileRegion').value.trim(),role:document.getElementById('profileRole').value});app.notify('Профиль сохранён в этом браузере.');});
  document.getElementById('exportData').addEventListener('click',()=>{const blob=new Blob([JSON.stringify(app.state,null,2)],{type:'application/json;charset=utf-8'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='trajectory-profile.json';link.click();URL.revokeObjectURL(url);app.notify('Копия данных подготовлена.');});
  document.getElementById('clearData').addEventListener('click',()=>{if(!window.confirm('Удалить профиль, ответы теста, избранное и план из этого браузера?'))return;app.clearAllData();window.location.href='../index.html';});
});
