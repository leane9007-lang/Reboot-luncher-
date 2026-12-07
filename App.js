// ---- Horloge ----
function tick() {
  const d = new Date();
  document.getElementById('clock').textContent =
    d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
  document.getElementById('date').textContent =
    d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
}
setInterval(tick,1000); tick();

// ---- Liste d'apps (étends-la librement) ----
const APPS = [
  {name:'Téléphone', icon:'📞', url:'tel:'},
  {name:'Messages', icon:'💬', url:'sms:'},
  {name:'Chrome', icon:'🌐', url:'https://www.google.com'},
  {name:'YouTube', icon:'▶️', url:'https://youtube.com'},
  {name:'WhatsApp', icon:'🟢', url:'https://wa.me'},
  {name:'Instagram', icon:'📸', url:'https://instagram.com'},
  {name:'Spotify', icon:'🎵', url:'https://open.spotify.com'},
  {name:'Maps', icon:'🗺️', url:'https://maps.google.com'},
  {name:'Horloge', icon:'⏰', url:'https://time.is'},
  {name:'Calculatrice', icon:'🧮', url:'calculator.html'},
  {name:'Galerie', icon:'🖼️', url:'#'},
  {name:'Paramètres', icon:'⚙️', url:'#'},
];

// ---- Rendu de la grille ----
const grid = document.getElementById('apps-grid');
const search = document.getElementById('search');

function render(filter='') {
  grid.innerHTML = '';
  APPS
    .filter(a => a.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach((a,i) => {
      const el = document.createElement('div');
      el.className = 'app';
      el.style.animationDelay = (i*0.03)+'s';
      el.innerHTML = `<div class="icon">${a.icon}</div><span>${a.name}</span>`;
      el.onclick = () => openApp(a);
      grid.appendChild(el);
    });
}
render();

search.addEventListener('input', e => render(e.target.value));

function openApp(app) {
  if (app.url.startsWith('http')) {
    window.open(app.url, '_blank');
  } else if (app.url !== '#') {
    window.location.href = app.url;
  } else {
    // Effet "reboot" visuel pour les apps non liées
    document.body.style.filter = 'brightness(0)';
    setTimeout(()=>{ document.body.style.filter=''; }, 350);
  }
}

// ---- Dock ----
document.querySelectorAll('.dock-app').forEach(d => {
  d.onclick = () => {
    const pkg = d.dataset.pkg;
    const map = {phone:'tel:', messages:'sms:', camera:'camera:', browser:'https://www.google.com'};
    const a = APPS.find(x => x.url === map[pkg]) || {name:pkg, icon:d.textContent, url:map[pkg]};
    openApp(a);
  };
});
