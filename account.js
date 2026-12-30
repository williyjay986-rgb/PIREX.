let signup = false;
const $ = selector => document.querySelector(selector);
async function api(url, options = {}) {
  const response = await fetch(url, { method: options.method || 'GET', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: options.body });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Une erreur est survenue.');
  return data;
}
$('#toggleMode').addEventListener('click', () => {
  signup = !signup; $('#nameWrap').hidden = !signup;
  $('#formTitle').textContent = signup ? 'Créer ton compte PIREX' : 'Bienvenue sur PIREX';
  $('#formSubtitle').textContent = signup ? 'Crée un compte pour retrouver tes informations.' : 'Connecte-toi à ton compte PIREX.';
  $('#submitButton').textContent = signup ? 'Créer mon compte' : 'Se connecter';
  $('#toggleMode').textContent = signup ? 'J’ai déjà un compte' : 'Créer un compte';
  $('#password').autocomplete = signup ? 'new-password' : 'current-password';
});
$('#accountForm').addEventListener('submit', async event => {
  event.preventDefault(); const button = $('#submitButton'); button.disabled = true; $('#status').textContent = 'Connexion au serveur…';
  try {
    const body = { email: $('#email').value.trim(), password: $('#password').value };
    if (signup) body.name = $('#displayName').value.trim();
    await api(signup ? '/api/auth/register' : '/api/auth/login', { method: 'POST', body: JSON.stringify(body) });
    location.href = 'profile.html';
  } catch (error) { $('#status').textContent = error.message; }
  finally { button.disabled = false; }
});
