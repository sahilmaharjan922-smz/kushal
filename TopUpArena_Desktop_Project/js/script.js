
/* ══ SCREEN SWITCHING ══ */
const SCREEN_MAP = {splash:0,login:1,register:2,home:3,games:4,topup:5,packages:6,payment:7,order:8,success:9,history:10,profile:11};

function switchScreen(tab, id) {
  document.querySelectorAll('.screen-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  tab.classList.add('active');
  const screen = document.getElementById('screen-' + id);
  screen.classList.add('active');
  // Re-trigger animations by cloning
  screen.style.animation = 'none';
  screen.offsetHeight;
  screen.style.animation = '';
}

function showScreen(id) {
  const tabs = document.querySelectorAll('.screen-tab');
  const idx = SCREEN_MAP[id];
  if (idx === undefined) return;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  tabs.forEach(t => t.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');
  tabs[idx].classList.add('active');
  tabs[idx].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
}

/* ══ PACKAGE SELECTION ══ */
function selectPkg(card) {
  document.querySelectorAll('.pkg-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');
}

/* ══ PAYMENT SELECTION ══ */
function selectPayment(method) {
  const methods = ['esewa','khalti','card','wallet'];
  methods.forEach(m => {
    const el = document.getElementById('pay-' + m);
    if (!el) return;
    if (m === method) {
      el.style.border = '2px solid var(--green)';
    } else {
      el.style.border = '1px solid var(--border)';
    }
  });
}

/* ══ MOBILE NAV ══ */
function toggleMobileNav() {
  const drawer = document.getElementById('mobileNavDrawer');
  const ham = document.getElementById('hamburger');
  const isOpen = drawer.classList.contains('open');
  drawer.classList.toggle('open', !isOpen);
  ham.classList.toggle('open', !isOpen);
}
function closeMobileNav() {
  document.getElementById('mobileNavDrawer').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

/* ══ KEYBOARD NAV ══ */
document.addEventListener('keydown', e => {
  const ids = ['splash','login','register','home','games','topup','packages','payment','order','success','history','profile'];
  const active = document.querySelector('.screen.active');
  if (!active) return;
  const idx = ids.indexOf(active.id.replace('screen-',''));
  if (e.key === 'ArrowRight' && idx < ids.length - 1) showScreen(ids[idx+1]);
  if (e.key === 'ArrowLeft' && idx > 0) showScreen(ids[idx-1]);
});

/* ══ STAGGERED SPEC LIST ══ */
function animateSpecItems() {
  document.querySelectorAll('.spec-list li').forEach((li, i) => {
    li.style.animationDelay = `${i * 0.06}s`;
  });
}
animateSpecItems();

/* ══ SUCCESS SCREEN RESET ANIMATIONS ══ */
document.querySelectorAll('.screen-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    // Re-trigger success check animation when entering screen 10
    setTimeout(() => {
      const check = document.querySelector('.success-check');
      if (check) {
        check.style.animation = 'none';
        check.offsetHeight;
        check.style.animation = 'checkDraw .6s .4s ease forwards';
      }
    }, 50);
  });
});
