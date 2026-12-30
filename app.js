/* ==========================================================================
   TEWANAY ZEWUDU — Dual Adaptive Portfolio JS
   Real Tech Logos, Multi-View Blogs, Love Yourz Player, 3D Tilt & Modals
   ========================================================================== */

const TOOLS_DIR = 'assets/logos/tools';

/* Real Brand Logos saved locally in assets/logos/tools/ */
const TECH_LOGOS = {
  kotlin: { name: 'Kotlin', src: `${TOOLS_DIR}/kotlin.svg` },
  android: { name: 'Android', src: `${TOOLS_DIR}/android.svg` },
  java: { name: 'Java', src: `${TOOLS_DIR}/java.svg` },
  typescript: { name: 'TypeScript', src: `${TOOLS_DIR}/typescript.svg` },
  javascript: { name: 'JavaScript', src: `${TOOLS_DIR}/javascript.svg` },
  python: { name: 'Python', src: `${TOOLS_DIR}/python.svg` },
  react: { name: 'React', src: `${TOOLS_DIR}/react.svg` },
  nextjs: { name: 'Next.js', src: `${TOOLS_DIR}/nextjs.svg`, invertDark: true },
  redux: { name: 'Redux', src: `${TOOLS_DIR}/redux.svg` },
  html5: { name: 'HTML5', src: `${TOOLS_DIR}/html5.svg` },
  css3: { name: 'CSS3', src: `${TOOLS_DIR}/css3.svg` },
  tailwindcss: { name: 'Tailwind CSS', src: `${TOOLS_DIR}/tailwindcss.svg` },
  nodejs: { name: 'Node.js', src: `${TOOLS_DIR}/nodejs.svg` },
  express: { name: 'Express', src: `${TOOLS_DIR}/express.svg`, invertDark: true },
  postgresql: { name: 'PostgreSQL', src: `${TOOLS_DIR}/postgresql.svg` },
  mongodb: { name: 'MongoDB', src: `${TOOLS_DIR}/mongodb.svg` },
  mysql: { name: 'MySQL', src: `${TOOLS_DIR}/mysql.svg` },
  redis: { name: 'Redis', src: `${TOOLS_DIR}/redis.svg` },
  graphql: { name: 'GraphQL', src: `${TOOLS_DIR}/graphql.svg` },
  jest: { name: 'Jest', src: `${TOOLS_DIR}/jest.svg` },
  cypress: { name: 'Cypress', src: `${TOOLS_DIR}/cypress.svg`, invertDark: true },
  postman: { name: 'Postman', src: `${TOOLS_DIR}/postman.svg` },
  docker: { name: 'Docker', src: `${TOOLS_DIR}/docker.svg` },
  linux: { name: 'Linux', src: `${TOOLS_DIR}/linux.svg` },
  vercel: { name: 'Vercel', src: `${TOOLS_DIR}/vercel.svg`, invertDark: true },
  git: { name: 'Git', src: `${TOOLS_DIR}/git.svg` },
  github: { name: 'GitHub', src: `${TOOLS_DIR}/github.svg`, invertDark: true },
  nginx: { name: 'Nginx', src: `${TOOLS_DIR}/nginx.svg` },
  prisma: { name: 'Prisma', src: `${TOOLS_DIR}/prisma.svg`, invertDark: true },
  dotnet: { name: '.NET', src: `${TOOLS_DIR}/dotnet.svg` },
  spring: { name: 'Spring', src: `${TOOLS_DIR}/spring.svg` },
  restapi: { name: 'REST API', svg: `<svg class="t-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="12" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8.5 7l7 4M8.5 17l7-4"/></svg>` }
};

function renderTechChip(key) {
  const t = TECH_LOGOS[key];
  if (!t) return '';
  const icon = t.svg
    ? t.svg
    : `<img class="t-logo ${t.invertDark ? 'invert-dark' : ''}" src="${t.src}" alt="${t.name} logo" loading="lazy" />`;
  return `<span class="tech-chip">${icon}<span>${t.name}</span></span>`;
}

/* Editable Blog Articles (5-min reading format with real cover image & diagrams!) */
const BLOG_POSTS = [
  {
    id: 'multiplayer-ai-workspace',
    num: '01',
    slug: 'building-a-multiplayer-ai-workspace',
    category: 'AI & Systems',
    date: 'Dec 2026',
    readTime: '5 min read',
    title: 'Building a Multiplayer AI Workspace for Shared Prompting',
    excerpt: 'AI prompting shouldn’t happen in isolated chat tabs. Here is how I am designing a shared workspace where multiple people prompt, review updates, and iterate together.',
    cover: 'assets/blog_multiplayer_ai.jpg',
    content: `
      <p>Right now, most teams use AI the same way: one developer opens a private chat window, experiments with a prompt, gets an answer, and copies a screenshot into Slack or Telegram. The moment someone else wants to refine that prompt, the entire context is lost.</p>
      <p>That is why I started building my <span class="hl-underline">Multiplayer AI Workspace</span> — a real-time environment where multiple people work inside one shared prompt room, see who updated what, and edit prompts collaboratively before sending them forward.</p>
      <h2>From solo prompting to shared systems</h2>
      <p>In the AI era, the biggest bottleneck is rarely typing speed. The real advantage is <span class="hl-underline">shared understanding of the prompt, the context, and the output</span>. When teammates can watch updates arrive live and polish instructions together, quality jumps immediately.</p>
      <div class="diagram-box">
        <div class="diagram-kicker">FIG. 01 — MULTIPLAYER AI WORKSPACE ARCHITECTURE</div>
        <div class="diagram-title">The path of a collaborative prompt</div>
        <div class="diagram-sub">Multiple teammates edit one shared context before the AI engine executes it.</div>
        <div class="diagram-flow">
          <div class="diag-node"><strong>01. Shared Room</strong><span>Multiple users join &amp; propose prompt edits in real time.</span></div>
          <div class="diag-node"><strong>02. Live Diff Sync</strong><span>Every change is tracked so teammates see exactly what updated.</span></div>
          <div class="diag-node"><strong>03. AI Execution</strong><span>Approved prompt runs once and broadcasts results to everyone.</span></div>
        </div>
      </div>
      <h2>What matters most when building it</h2>
      <p>Keeping state predictable is harder than hooking up an API key. Clear version diffs, lightweight permissions, and instant visual feedback matter more than flashy animations. You can edit this draft anytime in <code>app.js</code> as the project evolves.</p>
    `
  },
  {
    id: 'qeto-escrow-ecommerce',
    num: '02',
    slug: 'why-i-built-escrow-in-qeto-ecommerce',
    category: 'Tech',
    date: 'Nov 2026',
    readTime: '5 min read',
    title: 'Why I Built an Escrow Flow Inside QETO E-Commerce',
    excerpt: 'Online buying breaks down without trust. Holding buyer funds safely until delivery is confirmed solves the hardest problem in local e-commerce.',
    cover: 'assets/blog_multiplayer_ai.jpg',
    content: `
      <p>In many emerging e-commerce markets, buyers hesitate to pay upfront because they worry about receiving the wrong item — or nothing at all. Sellers hesitate to ship before getting paid because of cancellations.</p>
      <p>While building <span class="hl-underline">QETO E-Commerce</span>, I decided the core feature shouldn’t just be a shopping cart. It needed a built-in <span class="hl-underline">escrow payment system</span> that protects both sides of every transaction.</p>
      <h2>How the escrow state machine works</h2>
      <p>Instead of moving money straight from buyer to seller on checkout, QETO tracks the order through clear, auditable states: <strong>Paid &amp; Held</strong> → <strong>Shipped</strong> → <strong>Confirmed &amp; Released</strong> (or <strong>Disputed / Refunded</strong>).</p>
      <div class="diagram-box">
        <div class="diagram-kicker">FIG. 01 — QETO ESCROW LIFECYCLE</div>
        <div class="diagram-title">Holding money safely until delivery</div>
        <div class="diagram-sub">Every payout requires confirmation so trust is enforced by software.</div>
        <div class="diagram-flow">
          <div class="diag-node"><strong>01. Buyer Pays</strong><span>Funds enter escrow hold instead of going straight to seller.</span></div>
          <div class="diag-node"><strong>02. Order Shipped</strong><span>Seller dispatches the item with tracked order status.</span></div>
          <div class="diag-node"><strong>03. Funds Released</strong><span>Buyer confirms receipt and the payout completes cleanly.</span></div>
        </div>
      </div>
      <p>My internship at NIB International Bank sharpened my respect for financial accuracy and state consistency. Escrow isn’t complicated conceptually — making it reliable, transparent, and impossible to double-release is where real engineering lives.</p>
    `
  },
  {
    id: 'kotlin-sms-finance-tracker',
    num: '03',
    slug: 'tracking-expenses-automatically-with-kotlin-sms',
    category: 'Tech',
    date: 'Oct 2026',
    readTime: '5 min read',
    title: 'Automating Personal Finance on Android with Kotlin & SMS',
    excerpt: 'Nobody wants to manually type every coffee or transfer. Reading payment SMS directly on-device turned tracking into a zero-effort habit.',
    cover: 'assets/blog_multiplayer_ai.jpg',
    content: `
      <p>Every budget app fails for the same reason: people forget to log their expenses by day four. Yet every time you pay for something through a bank or mobile wallet in Ethiopia, your phone already receives an instant SMS receipt.</p>
      <p>I built my native <span class="hl-underline">Kotlin Financial Tracker</span> app to connect those dots automatically — listening for payment SMS alerts, extracting amounts, categorizing transactions, and updating budgets directly on the device.</p>
      <h2>Privacy first, zero manual entry</h2>
      <p>Because financial SMS messages are sensitive, keeping parsing <span class="hl-underline">100% on-device</span> was a non-negotiable decision. No external server needs to read your bank messages just to tell you how much you spent on food this month.</p>
      <div class="diagram-box">
        <div class="diagram-kicker">FIG. 01 — ON-DEVICE SMS PIPELINE</div>
        <div class="diagram-title">From payment alert to monthly budget</div>
        <div class="diagram-sub">Runs quietly on Android with Kotlin BroadcastReceiver logic.</div>
        <div class="diagram-flow">
          <div class="diag-node"><strong>01. Detect SMS</strong><span>Filters incoming bank &amp; mobile money payment notifications.</span></div>
          <div class="diag-node"><strong>02. Parse &amp; Tag</strong><span>Extracts amount, type (paid/received) &amp; expense category.</span></div>
          <div class="diag-node"><strong>03. Update Budget</strong><span>Recomputes remaining category limits in real time.</span></div>
        </div>
      </div>
      <p>This article is a ready-to-edit draft — feel free to expand it with screenshots, APK release notes, or code snippets whenever you’re ready.</p>
    `
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initSkyCloudsCanvas();
  initRoleTypewriter();
  initGitHubProfilePreview();
  initTechLogos();
  initBlogsUI();
  initViewSwitching();
  initTocRailHighlight();
  initAmbient3DCanvas();
  init3DTiltCards();
  initExperienceAccordions();
  initContributionHeatmap();
  initScrollToTop();
  initLoveYourzPlayer();
  initPronounceButton();
  initViewCounter();
  initProjectModals();
});

/* 0a. Real-Time Volumetric Moving Sky Clouds Canvas */
function initSkyCloudsCanvas() {
  const canvas = document.getElementById('sky-clouds-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  let w = 0;
  let h = 0;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = Math.max(300, rect.width);
    h = Math.max(150, rect.height);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // Build layered puffy cumulus clouds with random lobes
  function makeCloud(x, y, scale, speed, alpha) {
    const puffs = [
      { ox: -46, oy: 8, r: 24 },
      { ox: -22, oy: -4, r: 30 },
      { ox: 6, oy: -12, r: 36 },
      { ox: 34, oy: -2, r: 28 },
      { ox: 58, oy: 10, r: 22 },
      { ox: -4, oy: 12, r: 28 },
      { ox: 20, oy: 12, r: 26 }
    ];
    return { x, y, scale, speed, alpha, puffs };
  }

  const clouds = [
    makeCloud(60, 46, 1.05, 11, 0.72),
    makeCloud(290, 82, 0.9, 9, 0.65),
    makeCloud(540, 40, 1.15, 12, 0.74),
    makeCloud(760, 118, 0.95, 15, 0.8),
    makeCloud(160, 132, 1.1, 18, 0.86),
    makeCloud(420, 126, 1.25, 22, 0.9),
    makeCloud(680, 66, 0.85, 16, 0.76),
    makeCloud(30, 110, 0.95, 24, 0.88)
  ];

  function drawCloud(c) {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(c.scale, c.scale);

    // Subtle soft sky-blue underside shadow for 3D cumulus volume
    ctx.globalAlpha = c.alpha * 0.35;
    c.puffs.forEach((p) => {
      const g = ctx.createRadialGradient(p.ox, p.oy + 5, p.r * 0.1, p.ox, p.oy + 5, p.r * 1.15);
      g.addColorStop(0, 'rgba(130, 190, 232, 0.9)');
      g.addColorStop(1, 'rgba(130, 190, 232, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.ox, p.oy + 5, p.r * 1.15, 0, Math.PI * 2);
      ctx.fill();
    });

    // Bright fluffy white sunlit cloud puffs
    ctx.globalAlpha = c.alpha;
    c.puffs.forEach((p) => {
      const g = ctx.createRadialGradient(p.ox - p.r * 0.18, p.oy - p.r * 0.22, p.r * 0.08, p.ox, p.oy, p.r * 1.22);
      g.addColorStop(0, 'rgba(255, 255, 255, 1)');
      g.addColorStop(0.55, 'rgba(255, 255, 255, 0.85)');
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.ox, p.oy, p.r * 1.22, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    // Fresh azure sky base
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#4bb4ef');
    sky.addColorStop(0.55, '#82d1fa');
    sky.addColorStop(1, '#cbeeff');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    clouds.forEach((c) => {
      c.x += c.speed * dt;
      if (c.x - 130 * c.scale > w) {
        c.x = -130 * c.scale;
      }
      drawCloud(c);
    });

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* 0b. Typewriter Self-Writing Role Title (rotates every ~5 seconds) */
function initRoleTypewriter() {
  const el = document.getElementById('role-typed');
  if (!el) return;

  const roles = [
    'ML ENGINEER',
    'RAG SYSTEMS',
    'KOTLIN & ANDROID',
    'NEXT.JS & NODE.JS',
    'BACKEND & APIS'
  ];

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = false;

  function tick() {
    const current = roles[roleIdx];
    if (!deleting) {
      el.textContent = current.slice(0, charIdx);
      if (charIdx < current.length) {
        charIdx++;
        setTimeout(tick, 75);
      } else {
        deleting = true;
        setTimeout(tick, 5000); // hold 5 seconds before rewriting
      }
    } else {
      el.textContent = current.slice(0, charIdx);
      if (charIdx > 0) {
        charIdx--;
        setTimeout(tick, 40);
      } else {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 280);
      }
    }
  }

  setTimeout(() => {
    deleting = true;
    tick();
  }, 4500);
}

/* 0c. Real GitHub Profile Preview Card (avatar, name, bio, repos) */
function initGitHubProfilePreview() {
  const avatar = document.getElementById('gh-preview-avatar');
  const nameEl = document.getElementById('gh-preview-name');
  const bioEl = document.getElementById('gh-preview-bio');
  if (!nameEl || !bioEl) return;

  const USERNAME = 'babam49-dot';
  const CACHE_KEY = `gh_profile_${USERNAME}`;

  function apply(u) {
    if (avatar && u.avatar_url) avatar.src = u.avatar_url;
    nameEl.textContent = `${u.name || u.login} | GitHub`;
    const stats = `${u.public_repos ?? 0} repos • ${u.followers ?? 0} followers`;
    bioEl.textContent = u.bio ? `${u.bio} (${stats})` : `@${u.login} • ${stats}`;
  }

  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (cached?.login) apply(cached);
  } catch { /* ignore */ }

  fetch(`https://api.github.com/users/${USERNAME}`)
    .then((r) => (r.ok ? r.json() : null))
    .then((u) => {
      if (!u?.login) return;
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(u)); } catch { /* ignore */ }
      apply(u);
    })
    .catch(() => {
      if (bioEl.textContent.includes('Loading')) {
        bioEl.textContent = `@${USERNAME} • GitHub profile`;
      }
    });
}

/* 1. Populate Real Tech Stack Brand Logos */
function initTechLogos() {
  // Inline lists on Experience & Project cards
  document.querySelectorAll('[data-tech-list]').forEach((el) => {
    const keys = el.dataset.techList.split(',').map((s) => s.trim());
    el.innerHTML = keys.map(renderTechChip).join('');
  });

  // Main Tech Stack Grid
  const stackGrid = document.getElementById('tech-stack-grid');
  if (!stackGrid) return;
  const fullStack = [
    'kotlin', 'android', 'java', 'spring', 'dotnet', 'typescript', 'javascript', 'python',
    'react', 'nextjs', 'redux', 'html5', 'css3', 'tailwindcss',
    'nodejs', 'express', 'restapi', 'graphql', 'prisma',
    'postgresql', 'mongodb', 'mysql', 'redis',
    'jest', 'cypress', 'postman',
    'docker', 'linux', 'vercel', 'git', 'github', 'nginx'
  ];
  stackGrid.innerHTML = fullStack.map(renderTechChip).join('');
}

/* 2. Multi-View Blog Rendering (Home Featured + All Blogs + Article View) */
let currentBlogFilter = 'All';

function renderBlogRow(post) {
  return `
    <button type="button" class="editorial-item" data-open-article="${post.id}">
      <span class="editorial-num">${post.num}</span>
      <div class="editorial-body">
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <div class="editorial-meta">${post.category} &bull; ${post.date} &bull; ${post.readTime}</div>
      </div>
      <span class="circle-arrow" aria-hidden="true">↗</span>
    </button>
  `;
}

function initBlogsUI() {
  const featured = document.getElementById('featured-blogs-list');
  const allList = document.getElementById('all-blogs-list');

  if (featured) {
    featured.innerHTML = BLOG_POSTS.map(renderBlogRow).join('');
  }

  function renderAllFiltered() {
    if (!allList) return;
    const filtered = currentBlogFilter === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === currentBlogFilter);
    allList.innerHTML = filtered.length
      ? filtered.map(renderBlogRow).join('')
      : `<p class="blogs-hero-sub" style="padding:20px 0;">More posts in <strong>${currentBlogFilter}</strong> coming soon.</p>`;
  }

  renderAllFiltered();

  // Filter buttons
  document.querySelectorAll('#blog-filters .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#blog-filters .filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentBlogFilter = btn.dataset.filter;
      renderAllFiltered();
    });
  });

  // Delegate article open clicks
  document.body.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-article]');
    if (!trigger) return;
    openArticle(trigger.dataset.openArticle);
  });

  // View all blogs shortcut on Home
  document.getElementById('open-all-blogs')?.addEventListener('click', () => switchView('blogs'));

  // Copy link button on article page
  document.getElementById('copy-article-link')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    navigator.clipboard?.writeText(window.location.href).catch(() => { });
    btn.title = 'Copied!';
    btn.style.borderColor = 'var(--blue)';
    setTimeout(() => {
      btn.title = 'Copy article link';
      btn.style.borderColor = '';
    }, 1500);
  });
}

function openArticle(id) {
  const post = BLOG_POSTS.find((p) => p.id === id);
  if (!post) return;

  const slugEl = document.getElementById('article-bc-slug');
  const bodyEl = document.getElementById('article-body');
  if (slugEl) slugEl.textContent = post.slug;
  if (bodyEl) {
    bodyEl.innerHTML = `
      <div class="article-meta-line">${post.category} &bull; ${post.date} &bull; ${post.readTime}</div>
      <h1 class="article-title">${post.title}</h1>
      <p class="article-lead">${post.excerpt}</p>
      <img class="article-cover" src="${post.cover}" alt="${post.title}" />
      <div class="article-prose">${post.content}</div>
    `;
  }
  switchView('article');
}

/* 3. View Switching (Home / Projects scroll / All Blogs / Article) */
function switchView(target) {
  const homeView = document.getElementById('view-home');
  const blogsView = document.getElementById('view-blogs');
  const articleView = document.getElementById('view-article');
  const tocRail = document.getElementById('toc-rail');

  homeView.hidden = true;
  blogsView.hidden = true;
  articleView.hidden = true;

  if (target === 'home' || target === 'projects') {
    homeView.hidden = false;
    if (tocRail) tocRail.style.display = '';
    if (target === 'projects') {
      setTimeout(() => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  } else if (target === 'blogs') {
    blogsView.hidden = false;
    if (tocRail) tocRail.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (target === 'article') {
    articleView.hidden = false;
    if (tocRail) tocRail.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('.notch-link').forEach((btn) => {
    const t = btn.dataset.viewTarget;
    const isActive = (target === 'article' && t === 'blogs') || t === target;
    btn.classList.toggle('active', isActive);
  });
}

function initViewSwitching() {
  document.body.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-view-target]');
    if (!trigger) return;
    switchView(trigger.dataset.viewTarget);
  });
}

/* 4. Desktop Left Table-of-Contents Active Tracking */
function initTocRailHighlight() {
  const items = document.querySelectorAll('.toc-item');
  const ids = ['about', 'activity', 'experience', 'stack', 'projects', 'blogs'];

  function onScroll() {
    const homeView = document.getElementById('view-home');
    if (homeView?.hidden) return;
    const y = window.scrollY + 260;
    let active = 'about';
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el && y >= el.offsetTop) active = id;
    });
    items.forEach((item) => {
      item.classList.toggle('active', item.dataset.toc === active);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* 5. Subtle 3D Geometric Ambient Canvas */
function initAmbient3DCanvas() {
  const canvas = document.getElementById('ambient-3d-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    w = canvas.width = window.innerWidth * dpr;
    h = canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
  }
  resize();
  window.addEventListener('resize', resize);

  const vertices = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const edges = [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [4, 3], [3, 5], [5, 2]];
  let mx = 0, my = 0, t = 0;

  window.addEventListener('mousemove', (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 0.4;
    my = (e.clientY / window.innerHeight - 0.5) * 0.4;
  });

  function rot([x, y, z], ax, ay) {
    const cy = Math.cos(ay), sy = Math.sin(ay);
    const x1 = x * cy - z * sy, z1 = z * cy + x * sy;
    const cx = Math.cos(ax), sx = Math.sin(ax);
    return [x1, y * cx - z1 * sx, z1 * cx + y * sx];
  }

  function drawShape(cx, cy, size, ax, ay, color) {
    const pts = vertices.map((v) => {
      const [rx, ry, rz] = rot(v, ax, ay);
      const s = 2.6 / (3.4 + rz);
      return [cx + rx * size * s, cy + ry * size * s];
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.1 * dpr;
    ctx.beginPath();
    edges.forEach(([a, b]) => {
      ctx.moveTo(pts[a][0], pts[a][1]);
      ctx.lineTo(pts[b][0], pts[b][1]);
    });
    ctx.stroke();
  }

  function render() {
    t += 0.004;
    ctx.clearRect(0, 0, w, h);
    if (window.innerWidth > 1020) {
      drawShape(w * 0.9, h * 0.62, 62 * dpr, t + my, t * 1.1 + mx, 'rgba(59, 130, 246, 0.2)');
      drawShape(w * 0.87, h * 0.3, 38 * dpr, -t * 0.8 - my, t * 0.9 + mx, 'rgba(99, 102, 241, 0.16)');
    }
    requestAnimationFrame(render);
  }
  render();
}

/* 6. 3D Mouse Tilt Cards */
function init3DTiltCards() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.tilt-card').forEach((card) => {
    const max = Number(card.dataset.tiltMax || 5);
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.transform = `perspective(1000px) rotateX(${((0.5 - py) * max * 1.5).toFixed(2)}deg) rotateY(${((px - 0.5) * max * 2).toFixed(2)}deg)`;
      card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  });
}

/* 7. Experience Accordions */
function initExperienceAccordions() {
  document.querySelectorAll('.exp-card').forEach((card) => {
    const btn = card.querySelector('.exp-header');
    btn?.addEventListener('click', () => {
      const open = card.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
}

/* 8. Real Live GitHub Contributions Heatmap (babam49-dot — zero fake data!) */
function initContributionHeatmap() {
  const grid = document.getElementById('contrib-grid');
  const monthsEl = document.querySelector('.contrib-months');
  const summary = document.getElementById('contrib-summary');
  const tooltip = document.getElementById('contrib-tooltip');
  if (!grid) return;

  const USERNAME = 'babam49-dot';
  const CACHE_KEY = `gh_real_contribs_${USERNAME}`;

  function renderRealData(data, isCached) {
    const days = data.contributions || [];
    if (!days.length) return;

    grid.innerHTML = '';

    // Align first column to Sunday so weekdays line up just like GitHub
    const firstDate = new Date(`${days[0].date}T00:00:00`);
    const padStart = firstDate.getDay();
    for (let p = 0; p < padStart; p++) {
      const spacer = document.createElement('div');
      spacer.className = 'contrib-cell';
      spacer.style.visibility = 'hidden';
      grid.appendChild(spacer);
    }

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const totalWeeks = Math.ceil((padStart + days.length) / 7);
    const seenMonths = new Set();

    days.forEach((d) => {
      const c = document.createElement('div');
      const level = Math.min(4, Math.max(0, Number(d.level) || 0));
      c.className = `contrib-cell lvl-${level}`;
      const info = `${d.count} contribution${d.count === 1 ? '' : 's'} on ${d.date}`;
      c.setAttribute('aria-label', info);

      c.addEventListener('mouseenter', (e) => {
        if (!tooltip) return;
        tooltip.textContent = info;
        tooltip.style.opacity = '1';
        tooltip.style.left = `${e.clientX}px`;
        tooltip.style.top = `${e.clientY}px`;
      });
      c.addEventListener('mousemove', (e) => {
        if (!tooltip) return;
        tooltip.style.left = `${e.clientX}px`;
        tooltip.style.top = `${e.clientY}px`;
      });
      c.addEventListener('mouseleave', () => {
        if (tooltip) tooltip.style.opacity = '0';
      });
      grid.appendChild(c);
    });

    // Build accurate month labels from the actual dates
    if (monthsEl) {
      monthsEl.innerHTML = '';
      monthsEl.style.gridTemplateColumns = `repeat(${totalWeeks}, 1fr)`;
      let lastMonth = -1;
      for (let w = 0; w < totalWeeks; w++) {
        const dayIndex = w * 7 - padStart;
        const span = document.createElement('span');
        if (dayIndex >= 0 && dayIndex < days.length) {
          const dt = new Date(`${days[dayIndex].date}T00:00:00`);
          const m = dt.getMonth();
          if (m !== lastMonth && !seenMonths.has(`${dt.getFullYear()}-${m}`)) {
            span.textContent = monthNames[m];
            seenMonths.add(`${dt.getFullYear()}-${m}`);
            lastMonth = m;
          }
        }
        monthsEl.appendChild(span);
      }
    }

    const total = data.total?.lastYear ?? days.reduce((a, d) => a + (d.count || 0), 0);
    if (summary) {
      summary.innerHTML = `${total.toLocaleString()} real GitHub contributions in the last year${isCached ? ' (cached)' : ''} &bull; <a href="https://github.com/${USERNAME}" target="_blank" rel="noopener noreferrer">@${USERNAME}</a>`;
    }
  }

  // Show cached real data immediately if available while refreshing live
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (cached?.contributions?.length) renderRealData(cached, true);
  } catch { /* ignore */ }

  fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .then((data) => {
      if (!data?.contributions?.length) return;
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch { /* ignore */ }
      renderRealData(data, false);
    })
    .catch(() => {
      if (!grid.children.length && summary) {
        summary.innerHTML = `Could not reach GitHub right now &bull; <a href="https://github.com/${USERNAME}" target="_blank" rel="noopener noreferrer">@${USERNAME}</a>`;
      }
    });
}

/* 9. Scroll to Top */
function initScrollToTop() {
  const btn = document.getElementById('scroll-top-btn');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 380), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* 10. J. Cole "Love Yourz" Player (uses assets/love-yourz.mp3 if added, else soulful chord loop!) */
function initLoveYourzPlayer() {
  const playBtn = document.getElementById('audio-toggle-btn');
  const vinylBtn = document.getElementById('audio-toggle-vinyl');
  const disc = document.getElementById('vinyl-disc');
  const iconPlay = playBtn?.querySelector('.icon-play');
  const iconPause = playBtn?.querySelector('.icon-pause');
  const fill = document.getElementById('player-progress-fill');
  const timeEl = document.getElementById('player-time-current');
  const audioEl = document.getElementById('local-track-audio');
  if (!playBtn) return;

  let playing = false;
  let useLocalMp3 = false;
  let audioCtx = null;
  let chordTimer = null;
  let tickTimer = null;
  let sec = 0;

  // Classical piano-style arpeggio inspired by Love Yourz's gentle warm chords
  const progressions = [
    { bass: 110.0, notes: [220.0, 261.63, 329.63, 392.0, 329.63, 261.63] }, // Am7
    { bass: 98.0,  notes: [196.0, 246.94, 293.66, 392.0, 293.66, 246.94] }, // G
    { bass: 87.31, notes: [174.61, 220.0, 261.63, 329.63, 261.63, 220.0] }, // Fmaj7
    { bass: 82.41, notes: [164.81, 196.0, 246.94, 329.63, 246.94, 196.0] }  // Em7
  ];
  let idx = 0;

  function fmt(s) {
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  }

  function updateUI() {
    disc?.classList.toggle('playing', playing);
    if (iconPlay) iconPlay.style.display = playing ? 'none' : 'block';
    if (iconPause) iconPause.style.display = playing ? 'block' : 'none';
    playBtn.setAttribute('aria-pressed', String(playing));
  }

  function triggerPianoNote(freq, startTime, duration, volume) {
    const osc = audioCtx.createOscillator();
    const harm = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);
    harm.type = 'sine';
    harm.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, startTime);
    filter.frequency.exponentialRampToValueAtTime(420, startTime + duration);

    const hGain = audioCtx.createGain();
    hGain.gain.setValueAtTime(0.16, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    harm.connect(hGain);
    hGain.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(startTime);
    harm.start(startTime);
    osc.stop(startTime + duration + 0.05);
    harm.stop(startTime + duration + 0.05);
  }

  function playChord() {
    if (!audioCtx || !playing) return;
    const now = audioCtx.currentTime;
    const bar = progressions[idx++ % progressions.length];
    triggerPianoNote(bar.bass, now, 2.8, 0.04);
    bar.notes.forEach((f, i) => {
      triggerPianoNote(f, now + i * 0.42, 1.9, 0.026);
    });
  }

  function startFallback() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    playChord();
    chordTimer = setInterval(playChord, 2600);
    tickTimer = setInterval(() => {
      sec = (sec + 1) % 211;
      if (fill) fill.style.width = `${(sec / 211) * 100}%`;
      if (timeEl) timeEl.textContent = fmt(sec);
    }, 1000);
  }

  function stopFallback() {
    clearInterval(chordTimer);
    clearInterval(tickTimer);
  }

  audioEl?.addEventListener('timeupdate', () => {
    if (!useLocalMp3 || !audioEl.duration) return;
    if (fill) fill.style.width = `${(audioEl.currentTime / audioEl.duration) * 100}%`;
    if (timeEl) timeEl.textContent = fmt(audioEl.currentTime);
  });

  function toggle() {
    if (!playing) {
      playing = true;
      if (audioEl) {
        audioEl.play()
          .then(() => { useLocalMp3 = true; })
          .catch(() => { useLocalMp3 = false; startFallback(); });
      } else {
        startFallback();
      }
    } else {
      playing = false;
      if (useLocalMp3) audioEl?.pause();
      stopFallback();
    }
    updateUI();
  }

  playBtn.addEventListener('click', toggle);
  vinylBtn?.addEventListener('click', toggle);
}

/* 11. Pronunciation & Visit Counter */
function initPronounceButton() {
  document.getElementById('pronounce-btn')?.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance('Tewanay Zewudu');
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  });
}

function initViewCounter() {
  const el = document.getElementById('view-count');
  if (!el) return;
  const k = 'tewanay_portfolio_views_v2';
  const n = Number(localStorage.getItem(k) || 247) + 1;
  localStorage.setItem(k, String(n));
  el.textContent = String(n);
}

/* 12. Project Details Modals */
function initProjectModals() {
  const backdrop = document.getElementById('project-modal');
  const content = document.getElementById('modal-content');
  const closeBtn = document.getElementById('modal-close');
  if (!backdrop || !content) return;

  const data = {
    multiplayer: {
      badge: 'Building • Collaborative AI',
      title: 'Multiplayer AI Workspace',
      desc: 'A shared AI workspace where multiple people collaborate in the same prompt room, watch live updates from teammates, and refine prompts together for better outputs.',
      features: [
        'Shared multi-user workspace for collaborative AI prompting',
        'Live visibility into edits and prompt updates from teammates',
        'Designed for teams iterating together in the AI era',
        'Clean version history and prompt refinement workflow'
      ],
      cta: { label: 'Follow progress on GitHub ↗', href: 'https://github.com/babam49-dot' }
    },
    qeto: {
      badge: 'Full-Stack • Escrow Commerce',
      title: 'QETO E-Commerce (Escrow System)',
      desc: 'An online marketplace engineered around buyer and seller trust — featuring an escrow mechanism that holds payment safely until the buyer confirms delivery.',
      features: [
        'Escrow money-hold workflow preventing premature payouts',
        'Clear order states: Paid & Held → Shipped → Confirmed & Released',
        'Full-stack Next.js, Node.js, Express & PostgreSQL architecture',
        'Built for safer local e-commerce transactions'
      ],
      cta: { label: 'View GitHub ↗', href: 'https://github.com/babam49-dot' }
    },
    dinkenesh: {
      badge: 'Live Web App • Vercel',
      title: 'Dinkenesh Event Management System',
      desc: 'Full-featured event scheduling and booking portal where organizers publish events and attendees reserve seats with real-time availability.',
      features: [
        'Event creation, publishing & organizer dashboard',
        'Real-time seat availability & attendee bookings',
        'User authentication & smooth responsive UI',
        'Deployed live on Vercel'
      ],
      cta: { label: 'Open Live Website ↗', href: 'https://dinkenesh-event-management-system.vercel.app/' }
    },
    geminicommit: {
      badge: 'Developer Tool • Gemini AI',
      title: 'Gemini Git Commit',
      desc: 'An AI-powered developer tool that inspects your staged git diff, generates meaningful commit messages with Gemini, and commits & pushes packages cleanly to GitHub.',
      features: [
        'Automatically reads and analyzes git diff changes',
        'Generates clean, descriptive semantic commit messages',
        'Streamlines committing and pushing packages directly to GitHub',
        'Saves time while keeping git history readable'
      ],
      cta: { label: 'View GitHub ↗', href: 'https://github.com/babam49-dot' }
    },
    fintrack: {
      badge: 'Native Android App • Kotlin',
      title: 'Financial Tracker App (SMS Auto-Track)',
      desc: 'Native Kotlin Android app that automatically detects bank and payment SMS messages, categorizes every paid/received transaction, and updates monthly budgets on-device.',
      features: [
        'Automatic SMS payment detection with zero manual typing',
        'Smart categorization (Food, Transport, Bills, Income)',
        'Budget limits & live monthly spending progress',
        'Privacy-first on-device storage'
      ],
      smsDemo: [
        { title: 'Bank / Payment SMS', sub: 'Auto-categorized: Food & Dining', amt: '-450 ETB', type: 'out' },
        { title: 'Transport SMS', sub: 'Auto-categorized: Commute', amt: '-120 ETB', type: 'out' },
        { title: 'Incoming Transfer SMS', sub: 'Auto-categorized: Income', amt: '+8,500 ETB', type: 'in' }
      ],
      note: 'Because this is an on-device Android APK using SMS permissions, the source code is on GitHub and runs directly on Android devices.',
      cta: { label: 'View Repo on GitHub ↗', href: 'https://github.com/babam49-dot/Finance-Tracker-app' }
    }
  };

  function open(id) {
    const p = data[id];
    if (!p) return;
    const demo = p.smsDemo ? `
      <div class="sms-demo-box">
        <h4>// Sample On-Device SMS → Budget Flow</h4>
        ${p.smsDemo.map((r) => `<div class="sms-row"><div><strong>${r.title}</strong><small>${r.sub}</small></div><span class="sms-amount ${r.type}">${r.amt}</span></div>`).join('')}
      </div>` : '';
    const note = p.note ? `<div class="modal-note">${p.note}</div>` : '';

    content.innerHTML = `
      <span class="modal-badge">${p.badge}</span>
      <h3 class="modal-title" id="modal-title">${p.title}</h3>
      <p class="modal-desc">${p.desc}</p>
      <ul class="modal-features">${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
      ${demo}${note}
      <a class="modal-cta" href="${p.cta.href}" target="_blank" rel="noopener noreferrer">${p.cta.label}</a>
    `;
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function close() {
    backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.details-btn').forEach((b) => b.addEventListener('click', () => open(b.dataset.project)));
  closeBtn?.addEventListener('click', close);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !backdrop.hidden) close(); });
}
