const ALL_CLIPS = [
  { id: 0, sec: 'hosp', tag: 'CULINARY', title: 'Gourmet Prep & Cuts', sub: 'Precision kitchen close-ups', src: './assets/clip-h1.mp4', poster: './assets/poster-h1.jpg' },
  { id: 1, sec: 'hosp', tag: 'CHEF ACTION', title: 'Flames & Plating Rhythm', sub: 'Fast-paced culinary storytelling', src: './assets/clip-h2.mp4', poster: './assets/poster-h2.jpg' },
  { id: 2, sec: 'hosp', tag: 'AMBIENCE', title: 'Candlelit Dining & Wine', sub: 'Warm editorial mood grade', src: './assets/clip-h3.mp4', poster: './assets/poster-h3.jpg' },
  { id: 3, sec: 'hosp', tag: 'MIXOLOGY', title: 'Champagne Tower Pour', sub: 'Beat-synced sparkle & SFX', src: './assets/clip-h4.mp4', poster: './assets/poster-h4.jpg' },

  { id: 4, sec: 'comm', tag: 'SKINCARE AD', title: 'Clean Product Commercial', sub: 'Kinetic ad typography & polish', src: './assets/clip-c1.mp4', poster: './assets/poster-c1.jpg' },
  { id: 5, sec: 'comm', tag: 'SALON CRAFT', title: 'Hair, Nails & Glam', sub: 'Smooth beauty service flow', src: './assets/clip-c2.mp4', poster: './assets/poster-c2.jpg' },
  { id: 6, sec: 'comm', tag: 'COUTURE', title: 'Bridal Lookbook Reel', sub: 'Rich crimson & natural skin tones', src: './assets/clip-c3.mp4', poster: './assets/poster-c3.jpg' },
  { id: 7, sec: 'comm', tag: 'LIFESTYLE', title: 'Evening Editorial Story', sub: 'Warm natural colour balance', src: './assets/clip-c4.mp4', poster: './assets/poster-c4.jpg' },

  { id: 8, sec: 'mv', tag: 'STREET RAP', title: 'Crew Cypher & Cuts', sub: 'High-contrast cuts, whip pans & beat drops', src: './assets/clip-m1.mp4', poster: './assets/poster-m1.jpg' },
  { id: 9, sec: 'mv', tag: 'MOOD / NIGHT', title: 'Toxic Night & Speed Ramps', sub: 'Monochrome emerald look & dynamic tracking', src: './assets/clip-m2.mp4', poster: './assets/poster-m2.jpg' },
  { id: 10, sec: 'mv', tag: 'VFX / PORTAL', title: 'Glowing Portal & Clone VFX', sub: 'After Effects rotoscope, multi-clones & energy', src: './assets/clip-m3.mp4', poster: './assets/poster-m3.jpg' },
  { id: 11, sec: 'mv', tag: 'SKYLINE RAP', title: 'Rooftop Night Cinematic', sub: 'Halftone grit overlays & smooth speed transitions', src: './assets/clip-m4.mp4', poster: './assets/poster-m4.jpg' }
];

const LOOKS = {
  look1: {
    before: './assets/ba-look1-before.jpg',
    after: './assets/ba-look1-after.jpg',
    left: 'RAW LOG',
    right: 'STEEL GRADE',
    scopeName: 'REC.709 STEEL',
    curve: 'M0,38 Q45,36 85,24 T175,16 T280,8',
    caption: 'Flat log highlights balanced into crisp metallic whites, deep shadows, and natural skin tones.'
  },
  look2: {
    before: './assets/ba-look2-before.jpg',
    after: './assets/ba-look2-after.jpg',
    left: 'FLAT NIGHT',
    right: 'NEON SPLIT-TONE',
    scopeName: 'CYAN / AMBER SPLIT',
    curve: 'M0,40 Q55,22 120,28 T210,12 T280,14',
    caption: 'Flat low-light night footage sculpted with electric cyan shadows and warm amber highlights.'
  },
  look3: {
    before: './assets/ba-look3-before.jpg',
    after: './assets/ba-look3-after.jpg',
    left: 'FLAT PLATE',
    right: 'STREET PUNCH',
    scopeName: 'HIGH-CONTRAST RAP',
    curve: 'M0,42 Q65,40 130,20 T225,10 T280,6',
    caption: 'Daylight street raw plate finished with deep contrast, clean reds, and punchy film separation.'
  }
};

let workMode = true;
let currentClipIdx = -1;
let frameCounter = 0;

function renderCategory(containerId, secKey, aspect) {
  const items = ALL_CLIPS.filter(c => c.sec === secKey);
  document.getElementById(containerId).innerHTML = items.map((v, i) => `
    <article class="vid-card" style="transition-delay:${i * 80}ms" onclick="openClipByIndex(${v.id})">
      <div class="vid-box ${aspect}">
        <span class="vid-tag mono">${v.tag}</span>
        <video class="auto-vis" src="${v.src}" poster="${v.poster}" muted loop playsinline webkit-playsinline preload="metadata"></video>
        <div class="vid-play">▶</div>
      </div>
      <div class="vid-meta">
        <h4>${v.title}</h4>
        <p>${v.sub}</p>
      </div>
    </article>
  `).join('');
}

function toggleStudioMode() {
  workMode = !workMode;
  document.body.classList.toggle('sleep-mode', !workMode);
  document.getElementById('swTrack').classList.toggle('on', workMode);
  document.getElementById('swText').textContent = workMode ? 'WORK' : 'SLEEP';
  if (!workMode) {
    document.getElementById('consoleTimecode').textContent = 'STANDBY • SLEEP MODE';
  }
}

function openShowreel() {
  currentClipIdx = -1;
  playModalMedia('./assets/showreel-master.mp4', 'Anuj Marchande (hellrexx.inc) — 2:51 Master Showreel', false);
}

function openClipByIndex(idx, dir) {
  currentClipIdx = (idx + ALL_CLIPS.length) % ALL_CLIPS.length;
  const clip = ALL_CLIPS[currentClipIdx];
  playModalMedia(clip.src, `${String(currentClipIdx + 1).padStart(2, '0')} / 12 • ${clip.title}`, true, dir || 0);
}

function stepVideo(dir) {
  if (currentClipIdx === -1) {
    openClipByIndex(dir > 0 ? 0 : ALL_CLIPS.length - 1, dir);
    return;
  }
  openClipByIndex(currentClipIdx + dir, dir);
}

function playModalMedia(src, title, showNav, dir) {
  const modal = document.getElementById('videoModal');
  const player = document.getElementById('modalPlayer');
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('prevClipBtn').style.display = showNav ? '' : 'none';
  document.getElementById('nextClipBtn').style.display = showNav ? '' : 'none';
  player.src = src;
  modal.classList.add('open');
  if (dir) {
    player.classList.remove('whip-next', 'whip-prev');
    void player.offsetWidth;
    player.classList.add(dir > 0 ? 'whip-next' : 'whip-prev');
  }
  player.play().catch(() => {});
}

function closeModal() {
  const player = document.getElementById('modalPlayer');
  player.pause();
  player.removeAttribute('src');
  document.getElementById('videoModal').classList.remove('open');
}

function bookSimilar() {
  const title = document.getElementById('modalTitle').textContent;
  closeModal();
  const notesEl = document.getElementById('qNotes');
  if (notesEl) notesEl.value = `Edit style reference: ${title}`;
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  showToast('Added edit style to brief!');
}

/* Smooth rAF Pointer Drag for Colourist Lab */
let pendingPct = null;
let baSweepCancelled = false;
function setSplit(pct) {
  const val = Math.max(4, Math.min(96, pct));
  document.getElementById('baAfter').style.clipPath = `inset(0 0 0 ${val}%)`;
  document.getElementById('baLine').style.left = `${val}%`;
  document.getElementById('baKnob').style.left = `${val}%`;
  document.getElementById('baPct').textContent = `${Math.round(val)}%`;
}

(function initBeforeAfterDrag() {
  const stage = document.getElementById('baStage');
  let active = false;
  function queueMove(clientX) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    if (pendingPct === null) {
      pendingPct = pct;
      requestAnimationFrame(() => {
        if (pendingPct !== null) setSplit(pendingPct);
        pendingPct = null;
      });
    } else {
      pendingPct = pct;
    }
  }
  stage.addEventListener('pointerdown', (e) => { active = true; baSweepCancelled = true; stage.setPointerCapture(e.pointerId); queueMove(e.clientX); });
  stage.addEventListener('pointermove', (e) => { if (active) queueMove(e.clientX); });
  stage.addEventListener('pointerup', () => { active = false; });
  stage.addEventListener('pointercancel', () => { active = false; });
})();

/* Interactive NLE Timeline Layer Click */
document.querySelectorAll('.nle-clip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nle-clip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('nleDetail').textContent = btn.dataset.info;
  });
});

/* Desktop Cursor Spotlight on Bento Cards */
document.querySelectorAll('.bento-card').forEach(card => {
  card.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

document.getElementById('baTabs').addEventListener('click', (e) => {
  if (!e.target.matches('.ba-tab')) return;
  document.querySelectorAll('#baTabs .ba-tab').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  const cfg = LOOKS[e.target.dataset.ba];
  if (!cfg) return;
  document.getElementById('baBefore').src = cfg.before;
  document.getElementById('baAfterImg').src = cfg.after;
  document.getElementById('baLeftLbl').textContent = cfg.left;
  document.getElementById('baRightLbl').textContent = cfg.right;
  document.getElementById('baCaption').textContent = cfg.caption;
  document.getElementById('scopeName').textContent = cfg.scopeName;
  document.getElementById('scopeWave').setAttribute('d', cfg.curve);
  setSplit(50);
});

document.getElementById('catTabs').addEventListener('click', (e) => {
  if (!e.target.matches('.cat-tab')) return;
  document.querySelectorAll('#catTabs .cat-tab').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  const c = e.target.dataset.cat;
  document.getElementById('secHosp').style.display = (c === 'all' || c === 'hosp') ? '' : 'none';
  document.getElementById('secComm').style.display = (c === 'all' || c === 'comm') ? '' : 'none';
  document.getElementById('secMv').style.display = (c === 'all' || c === 'mv') ? '' : 'none';
  /* Re-play the entry wipe for the now-visible category cards */
  document.querySelectorAll('.vid-card').forEach((card) => {
    const block = card.closest('.work-block');
    if (!block || block.style.display === 'none') return;
    card.classList.remove('in');
    const sibs = Array.prototype.indexOf.call(card.parentNode.children, card);
    card.style.transitionDelay = (sibs * 70) + 'ms';
    requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('in')));
    setTimeout(() => { card.style.transitionDelay = '0ms'; }, 1000);
  });
});

document.getElementById('briefForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const val = (id) => {
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
  };
  const name = val('qName');
  const phone = val('qPhone');
  const type = val('qType');
  const qty = val('qQty');
  const deadline = val('qDeadline');
  const budget = val('qBudget');
  const footage = val('qFootage');
  const reference = val('qReference');
  const notes = val('qNotes');

  const lines = [
    'Hi Anuj (hellrexx.inc)! Mujhe ek project ke liye quote chahiye.',
    `Name: ${name}`,
    `WhatsApp: ${phone}`,
    `Project Type: ${type}`
  ];
  if (qty) lines.push(`Videos Kitni: ${qty}`);
  if (deadline) lines.push(`Deadline: ${deadline}`);
  if (budget) lines.push(`Budget Range: ${budget}`);
  if (footage) lines.push(`Raw Footage Link: ${footage}`);
  if (reference) lines.push(`Reference Video: ${reference}`);
  if (notes) lines.push(`Detail: ${notes}`);
  lines.push('Footage aur brief dekh kar quote bata dena. Thank you!');

  const text = lines.join('\n');
  const encoded = encodeURIComponent(text);
  const brand = type || 'New Project';

  const out = document.getElementById('briefOut');
  out.style.display = 'block';
  out.textContent = '';

  const title = document.createElement('strong');
  title.className = 'accent';
  title.textContent = `Brief Ready for ${brand}`;

  const msg = document.createElement('p');
  msg.style.cssText = 'margin:8px 0; color:var(--text);';
  msg.textContent = text;

  const actions = document.createElement('div');
  actions.className = 'brief-actions';

  const waLink = document.createElement('a');
  waLink.className = 'btn btn-accent btn-sm';
  waLink.href = `https://wa.me/919702143284?text=${encoded}`;
  waLink.textContent = 'Send on WhatsApp';

  const mailLink = document.createElement('a');
  mailLink.className = 'btn btn-outline btn-sm';
  mailLink.href = `mailto:hellrexxstore@gmail.com?subject=${encodeURIComponent('Project Inquiry - ' + brand)}&body=${encoded}`;
  mailLink.textContent = 'Send via Email';

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'btn btn-outline btn-sm';
  copyBtn.textContent = 'Copy Brief';
  copyBtn.onclick = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast('Brief copied!')).catch(() => showToast('Copy text above.'));
    } else {
      showToast('Copy text above.');
    }
  };

  actions.append(waLink, mailLink, copyBtn);
  out.append(title, msg, actions);
  showToast('Project brief ready to send!');
  e.target.reset();
});

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._tTimer);
  window._tTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

/* Live 24FPS Director Timecode Ticker — elapsed time since page load */
const bootTime = Date.now();
setInterval(() => {
  if (!workMode) return;
  frameCounter++;
  const elapsed = Math.floor((Date.now() - bootTime) / 1000);
  const h = String(Math.floor(elapsed / 3600)).padStart(2, '0');
  const m = String(Math.floor(elapsed / 60) % 60).padStart(2, '0');
  const s = String(elapsed % 60).padStart(2, '0');
  const f = String(frameCounter % 24).padStart(2, '0');
  document.getElementById('consoleTimecode').textContent = `TC ${h}:${m}:${s}:${f} • WORK`;
}, 125);

/* ---- Opening HELLREXX intro: tap/click to skip, auto-remove after lift ---- */
(function initIntro() {
  const intro = document.getElementById('hrxIntro');
  if (!intro) return;
  let skipped = false;
  function skip() {
    if (skipped) return;
    skipped = true;
    intro.classList.add('skip');
    setTimeout(() => intro.classList.add('gone'), 520);
  }
  intro.addEventListener('click', skip);
  setTimeout(() => intro.classList.add('gone'), 2050);
})();

/* ---- Scroll playhead progress bar (rAF throttled) ---- */
(function initPlayhead() {
  const bar = document.getElementById('playheadBar');
  if (!bar) return;
  let ticking = false;
  function upd() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = pct.toFixed(2) + '%';
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(upd); }
  }, { passive: true });
  upd();
})();

/* ---- Before/After auto sweep once when the Colour Lab is seen ---- */
(function initBASweep() {
  const lab = document.getElementById('lab');
  if (!lab || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      function step(ts) {
        if (baSweepCancelled) return;
        const p = (ts - t0) / 1700;
        if (p >= 1) { setSplit(50); return; }
        let v;
        if (p < 0.55) { v = 15 + 70 * (p / 0.55); } else { v = 85 - 35 * ((p - 0.55) / 0.45); }
        setSplit(v);
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.35 });
  io.observe(lab);
})();

/* ---- Skill meters count-up + fill when seen ---- */
(function initSkills() {
  const boxes = document.querySelectorAll('.tool-box');
  if (!boxes.length || !('IntersectionObserver' in window)) return;
  boxes.forEach((b) => {
    const f = b.querySelector('.meter-fill');
    const lbl = b.querySelector('.accent');
    if (f) f.style.width = '0%';
    if (lbl) lbl.textContent = '0%';
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const box = en.target;
      io.unobserve(box);
      const fill = box.querySelector('.meter-fill');
      const lbl = box.querySelector('.accent');
      if (fill) fill.style.width = '100%';
      if (!lbl) return;
      const t0 = performance.now();
      (function step(ts) {
        const p = Math.min(((ts || t0) - t0) / 1000, 1);
        lbl.textContent = Math.round(100 * (1 - Math.pow(1 - p, 3))) + '%';
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: 0.4 });
  boxes.forEach((b) => io.observe(b));
})();

/* ---- Magnetic hero/nav buttons (mouse devices only) ---- */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.hero .btn, .pill-nav .btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.16;
      const y = (e.clientY - r.top - r.height / 2) * 0.26;
      btn.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}

renderCategory('hospGrid', 'hosp', 'vert');
renderCategory('commGrid', 'comm', 'vert');
renderCategory('mvGrid', 'mv', 'wide');
setSplit(50);

if ('IntersectionObserver' in window) {
  const vidObs = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) entry.target.play().catch(() => {});
      else entry.target.pause();
    }
  }, { threshold: 0.25 });
  document.querySelectorAll('video.auto-vis').forEach(v => vidObs.observe(v));

  const revObs = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        if (entry.target.classList.contains('vid-card')) {
          const el = entry.target;
          setTimeout(() => { el.style.transitionDelay = '0ms'; }, 1000);
        }
        revObs.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));
  document.querySelectorAll('.vid-card').forEach(el => revObs.observe(el));

  const dockLinks = document.querySelectorAll('.dock-link');
  const secObs = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        dockLinks.forEach(a => a.classList.toggle('active', a.dataset.sec === entry.target.id));
      }
    }
  }, { rootMargin: '-40% 0px -50% 0px' });
  ['studio', 'showreel', 'work', 'packages', 'contact'].forEach(id => {
    const el = document.getElementById(id);
    if (el) secObs.observe(el);
  });
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  document.querySelectorAll('.vid-card').forEach(el => {
    el.classList.add('in');
    setTimeout(() => { el.style.transitionDelay = '0ms'; }, 1000);
  });
}
