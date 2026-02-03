/**
 * Pblog - Script commun à toutes les pages
 * Gère la navigation (connecté / déconnecté)
 */
(function() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const session = localStorage.getItem('pblog_session');

  if (session) {
    nav.innerHTML =
      '<span class="user-greeting">Bonjour ' + escapeHtml(session) + '</span>' +
      ' <a href="#" id="logout-link">Déconnexion</a>';

    document.getElementById('logout-link').addEventListener('click', function(e) {
      e.preventDefault();
      localStorage.removeItem('pblog_session');
      window.location.href = 'index.html';
    });
  } else {
    nav.innerHTML =
      '<a href="inscription.html">Inscription</a>' +
      ' <a href="connexion.html">Connexion</a>';
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
})();
