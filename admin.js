const $ = s => document.querySelector(s);
const TYPES = { film: 'Film', series: 'Série', anime: 'Anime', cartoon: 'Dessin animé', tv: 'TV' };
let items = [];
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function api(url, options = {}) {
  const response = await fetch(url, { credentials: 'same-origin', headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }, ...options });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Erreur ${response.status}`);
  return data;
}
function setStatus(message, error = false) { $('#adminStatus').textContent = message; $('#adminStatus').classList.toggle('error', error); }
function render() {
  $('#statTitles').textContent = items.length;
  $('#countLabel').textContent = `${items.length} titre${items.length > 1 ? 's' : ''}`;
  $('#titleRows').innerHTML = items.map(item => `<tr><td>${esc(item.title)}</td><td>${esc(TYPES[item.type] || item.type)}</td><td>${esc(item.year || '—')}</td><td><span class="tag ${item.licensed ? '' : 'pending'}">${item.licensed ? 'Droits confirmés' : 'À vérifier'}</span></td><td><label class="upload-label">${item.mediaUrl ? 'Vidéo ajoutée' : 'Ajouter vidéo'}<input type="file" accept="video/mp4,video/webm,video/ogg" data-upload="${esc(item.id)}" hidden></label>${item.mediaUrl ? ` <button type="button" data-unupload="${esc(item.id)}">Retirer</button>` : ''}</td><td><button type="button" data-edit="${esc(item.id)}">Modifier</button> ${['series','anime','cartoon'].includes(item.type) ? `<button type="button" data-episodes="${esc(item.id)}">Saisons/épisodes</button>` : ''} <button type="button" data-remove="${esc(item.id)}">Supprimer</button></td></tr>`).join('') || '<tr><td colspan="6">Aucun contenu dans le catalogue.</td></tr>';
}
async function loadCatalog() { const data = await api('/api/catalog'); items = data.catalog || []; render(); }
async function boot() {
  try {
    const { user } = await api('/api/me');
    if (user.role !== 'admin') throw new Error('Ce compte ne possède pas les droits administrateur.');
    $('#adminIdentity').textContent = `Connecté : ${user.name} (${user.email})`;
    await loadCatalog();
    setStatus('Connecté au serveur : les changements sont enregistrés dans le catalogue partagé.');
  } catch (error) {
    setStatus(`${error.message} Connecte-toi avec un compte administrateur.`, true);
    $('#addForm').querySelector('button[type="submit"]').disabled = true;
    $('#titleRows').innerHTML = '<tr><td colspan="6">Connexion administrateur requise.</td></tr>';
  }
}
$('#addForm').addEventListener('submit', async event => {
  event.preventDefault();
  const button = event.currentTarget.querySelector('button[type="submit"]'); button.disabled = true;
  try {
    const item = { title: $('#newTitle').value.trim(), type: $('#newType').value, year: Number($('#newYear').value), description: $('#newDesc').value.trim(), poster: $('#newPoster').value.trim(), licensed: $('#newLicensed').checked };
    await api('/api/admin/catalog', { method: 'POST', body: JSON.stringify(item) });
    event.currentTarget.reset(); $('#newYear').value = 2026;
    await loadCatalog(); setStatus('Contenu ajouté au catalogue du serveur.');
  } catch (error) { setStatus(error.message, true); }
  finally { button.disabled = false; }
});
$('#titleRows').addEventListener('change', async event => {
  const input = event.target.closest('[data-upload]'); if (!input || !input.files[0]) return;
  const file = input.files[0]; if (file.size > 500 * 1024 * 1024) { setStatus('Vidéo trop volumineuse : maximum 500 Mo.', true); input.value = ''; return; }
  const form = new FormData(); form.append('video', file); setStatus('Téléversement en cours…');
  try { const response = await fetch(`/api/admin/media/${encodeURIComponent(input.dataset.upload)}`, { method: 'POST', body: form, credentials: 'same-origin' }); const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data.error || 'Échec du téléversement.'); await loadCatalog(); setStatus('Vidéo enregistrée sur le serveur.'); } catch (error) { setStatus(error.message, true); }
});
$('#titleRows').addEventListener('click', async event => {
  const unupload = event.target.closest('[data-unupload]'); if (unupload) { if (!confirm('Retirer la vidéo associée à ce contenu ?')) return; try { await api(`/api/admin/media/${encodeURIComponent(unupload.dataset.unupload)}`, { method: 'DELETE' }); await loadCatalog(); setStatus('Vidéo retirée du serveur.'); } catch (error) { setStatus(error.message, true); } return; }
  const manage = event.target.closest('[data-episodes]');
  if (manage) {
    const item = items.find(x => x.id === manage.dataset.episodes); if (!item) return;
    const number = Number(prompt('Numéro de la saison à créer :', String((item.seasons?.length || 0) + 1))); if (!number) return;
    const seasonTitle = prompt('Nom de la saison :', `Saison ${number}`); if (seasonTitle === null) return;
    try {
      const created = await api(`/api/admin/catalog/${encodeURIComponent(item.id)}/seasons`, { method: 'POST', body: JSON.stringify({ number, title: seasonTitle }) });
      let more = true;
      while (more) {
        const epNumber = Number(prompt('Numéro du prochain épisode (Annuler pour terminer) :', String((created.season.episodes.length || 0) + 1)));
        if (!epNumber) break;
        const epTitle = prompt(`Titre de l’épisode ${epNumber} :`, `Épisode ${epNumber}`); if (epTitle === null) break;
        const description = prompt('Résumé facultatif :', '') || '';
        await api(`/api/admin/catalog/${encodeURIComponent(item.id)}/seasons/${encodeURIComponent(created.season.id)}/episodes`, { method: 'POST', body: JSON.stringify({ number: epNumber, title: epTitle, description }) });
        more = confirm('Ajouter un autre épisode à cette saison ?');
      }
      await loadCatalog(); setStatus('Saison et épisodes enregistrés sur le serveur.');
    } catch (error) { setStatus(error.message, true); }
    return;
  }
  const edit = event.target.closest('[data-edit]');
  if (edit) {
    const item = items.find(x => x.id === edit.dataset.edit); if (!item) return;
    const title = prompt('Titre :', item.title); if (title === null) return;
    const description = prompt('Résumé :', item.description || ''); if (description === null) return;
    const poster = prompt('Adresse HTTPS de l’affiche (laisser vide pour aucune) :', item.poster || ''); if (poster === null) return;
    try {
      await api(`/api/admin/catalog/${encodeURIComponent(item.id)}`, { method: 'PATCH', body: JSON.stringify({ title, type: item.type, year: item.year, description, poster, licensed: item.licensed }) });
      await loadCatalog(); setStatus('Contenu modifié.');
    } catch (error) { setStatus(error.message, true); }
    return;
  }
  const button = event.target.closest('[data-remove]'); if (!button) return;
  if (!confirm('Supprimer ce contenu du catalogue partagé ?')) return;
  try { await api(`/api/admin/catalog/${encodeURIComponent(button.dataset.remove)}`, { method: 'DELETE' }); await loadCatalog(); setStatus('Contenu supprimé.'); }
  catch (error) { setStatus(error.message, true); }
});
$('#adminLogout').addEventListener('click', async () => { try { await api('/api/auth/logout', { method: 'POST' }); } finally { location.href = 'account.html'; } });
boot();

// V12: gestion des annonces et statistiques locales au serveur.
async function loadAds(){try{const {ads=[]}=await api('/api/admin/ads');$('#adRows').innerHTML=ads.map(a=>`<div class="manage-item"><span><b>${esc(a.title)}</b><small>${esc(a.placement)} · ${a.impressions||0} impressions · ${a.clicks||0} clics</small></span><span><button type="button" data-ad-toggle="${esc(a.id)}" data-active="${a.active}">${a.active?'Désactiver':'Activer'}</button> <button type="button" data-ad-delete="${esc(a.id)}">Supprimer</button></span></div>`).join('')||'<p>Aucune annonce créée.</p>';}catch(e){$('#adStatus').textContent=e.message;}}
if($('#adForm')){
 $('#adForm').addEventListener('submit',async e=>{e.preventDefault();try{await api('/api/admin/ads',{method:'POST',body:JSON.stringify({title:$('#adTitle').value,body:$('#adBody').value,placement:$('#adPlacement').value,imageUrl:$('#adImage').value,targetUrl:$('#adTarget').value})});e.currentTarget.reset();$('#adStatus').textContent='Annonce créée.';await loadAds();}catch(err){$('#adStatus').textContent=err.message;}});
 $('#adRows').addEventListener('click',async e=>{const t=e.target.closest('[data-ad-toggle]'),d=e.target.closest('[data-ad-delete]');try{if(t){await api(`/api/admin/ads/${encodeURIComponent(t.dataset.adToggle)}`,{method:'PATCH',body:JSON.stringify({active:t.dataset.active!=='true'})});}else if(d){if(!confirm('Supprimer cette annonce ?'))return;await api(`/api/admin/ads/${encodeURIComponent(d.dataset.adDelete)}`,{method:'DELETE'});}else return;await loadAds();}catch(err){$('#adStatus').textContent=err.message;}});
}
const originalBoot=boot; // Initialiser les annonces après la vérification de session.
const waitAds=setInterval(()=>{if($('#adminIdentity')?.textContent.startsWith('Connecté :')){clearInterval(waitAds);loadAds();}},250);

// V17: gestion des comptes et attribution contrôlée des rôles.
async function loadUsers(){
  try {
    const {users=[]}=await api('/api/admin/users');
    $('#userRows').innerHTML=users.map(u=>`<div class="manage-item"><span><b>${esc(u.name)}</b><small>${esc(u.email)} · ${u.role==='admin'?'Administrateur':'Utilisateur'}</small></span><span>${u.role==='admin'?'<span class="tag">Admin</span>':`<button type="button" data-promote="${esc(u.id)}">Promouvoir admin</button>`}</span></div>`).join('')||'<p>Aucun compte.</p>';
    $('#userStatus').textContent=`${users.length} compte${users.length>1?'s':''} enregistré${users.length>1?'s':''}.`;
  } catch(e) { $('#userStatus').textContent=e.message; }
}
if($('#userRows')){
 $('#userRows').addEventListener('click',async e=>{
  const b=e.target.closest('[data-promote]'); if(!b)return;
  if(!confirm('Donner les droits administrateur à ce compte ?'))return;
  try{await api(`/api/admin/users/${encodeURIComponent(b.dataset.promote)}/role`,{method:'PATCH',body:JSON.stringify({role:'admin'})});await loadUsers();}
  catch(err){$('#userStatus').textContent=err.message;}
 });
 const waitUsers=setInterval(()=>{if($('#adminIdentity')?.textContent.startsWith('Connecté :')){clearInterval(waitUsers);loadUsers();}},250);
}


// V18: paramètres généraux, notifications et modération.
async function loadV18Admin(){
  try { const {settings}=await api('/api/admin/settings'); $('#settingName').value=settings.siteName; $('#settingTagline').value=settings.tagline; $('#settingAnnouncement').value=settings.announcement; $('#settingMaintenance').checked=settings.maintenance==='true'; }
  catch(e){ $('#settingsStatus').textContent=e.message; }
  try { const {reports=[]}=await api('/api/admin/reports'); $('#reportRows').innerHTML=reports.map(r=>`<div class="manage-item"><span><b>${esc(r.contentTitle||'Contenu supprimé')}</b><small>${esc(r.reason)} · ${esc(r.reporterName)} · ${esc(r.status)}</small><small>${esc(r.details||'Sans précision')}</small></span><span><select data-report-status="${esc(r.id)}"><option value="open" ${r.status==='open'?'selected':''}>Ouvert</option><option value="reviewing" ${r.status==='reviewing'?'selected':''}>En cours</option><option value="resolved" ${r.status==='resolved'?'selected':''}>Résolu</option><option value="rejected" ${r.status==='rejected'?'selected':''}>Rejeté</option></select></span></div>`).join('')||'<p>Aucun signalement.</p>'; $('#reportStatus').textContent=`${reports.length} signalement(s).`; }
  catch(e){ $('#reportStatus').textContent=e.message; }
}
if($('#settingsForm')){
 $('#settingsForm').addEventListener('submit',async e=>{e.preventDefault();try{await api('/api/admin/settings',{method:'PUT',body:JSON.stringify({siteName:$('#settingName').value,tagline:$('#settingTagline').value,announcement:$('#settingAnnouncement').value,maintenance:$('#settingMaintenance').checked})});$('#settingsStatus').textContent='Paramètres enregistrés.';}catch(err){$('#settingsStatus').textContent=err.message;}});
 $('#notifyForm').addEventListener('submit',async e=>{e.preventDefault();try{const result=await api('/api/admin/notifications',{method:'POST',body:JSON.stringify({title:$('#notifyTitle').value,body:$('#notifyBody').value})});$('#notifyStatus').textContent=`Notification envoyée à ${result.sent} compte(s) utilisateur(s).`;e.currentTarget.reset();}catch(err){$('#notifyStatus').textContent=err.message;}});
 $('#reportRows').addEventListener('change',async e=>{const select=e.target.closest('[data-report-status]');if(!select)return;try{await api(`/api/admin/reports/${encodeURIComponent(select.dataset.reportStatus)}`,{method:'PATCH',body:JSON.stringify({status:select.value})});$('#reportStatus').textContent='Statut du signalement mis à jour.';}catch(err){$('#reportStatus').textContent=err.message;}});
 const waitV18=setInterval(()=>{if($('#adminIdentity')?.textContent.startsWith('Connecté :')){clearInterval(waitV18);loadV18Admin();}},250);
}
