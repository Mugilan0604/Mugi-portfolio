(function () {
  'use strict';

  /* ---------- Content (from Mugilan's resume) ---------- */
  var SKILLS = [
    { id: 'testing', name: 'Testing', tag: 'Check every flow, every release', intro: 'Core testing types used daily across web and mobile releases.', items: [
      ['Manual Testing', 'Hands-on execution of test cases against requirements and user stories.'],
      ['Functional Testing', 'Structured checks that each feature behaves as specified.'],
      ['Regression Testing', 'Regression cycles for 2 sprint releases a month to keep existing features stable.'],
      ['Smoke & Sanity', 'Quick build checks and focused re-checks after fixes.'],
      ['Black Box Testing', 'Testing from the user’s view, without reading the code.'],
      ['UI Testing', 'Form fields, buttons, search filters and validation rules.'],
      ['End-to-End Testing', 'Full workflows across modules, from first screen to final result.']
    ]},
    { id: 'api', name: 'API Testing', tag: 'Verify what the screen can’t show', intro: '60+ REST APIs verified in Postman and Swagger.', items: [
      ['REST APIs', 'Request and response checks across 60+ endpoints.'],
      ['Postman', 'Building and running API requests and collections.'],
      ['Swagger', 'Exploring and validating endpoints from API documentation.'],
      ['HTTP Status Codes', 'Confirming the right status code for each scenario.'],
      ['JSON Validation', 'Checking response data and JSON fields for accuracy.']
    ]},
    { id: 'automation', name: 'Automation', tag: 'Let the repeat work run itself', intro: 'UI automation with Python and Playwright (ongoing).', items: [
      ['Python', 'Scripting language used for the automation work.'],
      ['Playwright', 'Browser automation for repetitive regression workflows.'],
      ['Web UI Automation', 'Automating the web application’s user flows.'],
      ['Locators', 'Reliable element locators that survive UI changes.'],
      ['Assertions', 'Clear pass/fail checks inside each automated test.']
    ]},
    { id: 'ai', name: 'AI in QA', tag: 'Tests from plain-language prompts', intro: 'Generating and running browser tests from natural-language prompts.', items: [
      ['AI-Powered Testing', 'Using AI to speed up test creation and reduce manual scripting.'],
      ['Playwright MCP', 'Letting an AI assistant drive a real browser through Playwright.'],
      ['Claude API', 'The model behind the prompt-driven test scenarios.'],
      ['Prompt-Driven Test Generation', 'Browser test scenarios generated and executed from plain-language prompts.']
    ]},
    { id: 'platforms', name: 'Platforms', tag: 'Web and mobile, one truth', intro: 'Web and mobile applications, checked against the backend.', items: [
      ['Web Applications', 'Functional and UI testing of the web application.'],
      ['Mobile Applications', 'User workflows, navigation, form validations and UI consistency across devices.'],
      ['Cross-Platform Data Validation', 'Mobile and web data compared with backend API responses.']
    ]},
    { id: 'design', name: 'Scenario Design', tag: 'Cases that catch real bugs', intro: 'Turning requirements into test cases that catch real problems.', items: [
      ['Test Cases & Scenarios', '1,500+ test cases designed and executed.'],
      ['Positive & Negative Cases', 'Checking both the happy path and invalid input.'],
      ['Edge Cases', 'Boundaries and unusual inputs that often hide bugs.'],
      ['Requirement Analysis', 'Reading requirements closely before writing tests.']
    ]},
    { id: 'defects', name: 'Defect Management', tag: 'Find it, log it, close it', intro: '430+ defects reported and tracked through the life cycle.', items: [
      ['Bug Reporting', 'Clear reports developers can reproduce quickly.'],
      ['Bug Tracking', 'Following each defect until it is resolved.'],
      ['Defect Life Cycle', 'From new, to fixed, to verified and closed.'],
      ['Retesting', 'Confirming fixes and checking nothing else broke.']
    ]},
    { id: 'process', name: 'QA Process', tag: 'Quality built into the process', intro: 'Working within a structured delivery process.', items: [
      ['SDLC', 'Software development life cycle.'],
      ['STLC', 'Software testing life cycle.'],
      ['Quality Assurance', 'Coordinating validation across development, QA and staging environments.']
    ]}
  ];

  var PROJECTS = [
    { id: 'facility', name: 'Facility Management QA', tag: 'Four modules, one QA owner', intro: 'QA ownership for four modules at Property Automate (Sep 2025 – present).', items: [
      ['Visitor Management', 'Functional, UI and API testing of the module.'],
      ['Parking Management', 'Functional, UI and API testing of the module.'],
      ['Contact Management', 'Functional, UI and API testing of the module.'],
      ['Facility Operations', 'Functional, UI and API testing of the module.'],
      ['Mobile App QA', 'Workflows, navigation, form validations and UI consistency across devices.'],
      ['Environments', 'Validation across development, QA and staging.']
    ]},
    { id: 'playwright', name: 'Playwright Automation', tag: 'Regression on autopilot', intro: 'Ongoing UI automation with Python and Playwright for repetitive regression workflows of the web application.', items: [
      ['Playwright scripts', 'Scripts in Python that automate regression workflows.'],
      ['Reliable locators', 'Locators built to stay stable.'],
      ['Assertions', 'Clear checks for expected results.'],
      ['Reusable functions', 'Shared helpers for maintainable tests that reduce manual effort.']
    ]},
    { id: 'ai', name: 'AI-Powered Testing', tag: 'Prompt it, run it', intro: 'Playwright MCP with the Claude API (current work).', items: [
      ['Natural-language prompts', 'Describe a scenario in plain words.'],
      ['Generated scenarios', 'Browser test scenarios generated from the prompt.'],
      ['Executed in a browser', 'Scenarios run through Playwright MCP.'],
      ['Faster creation', 'Speeds up test creation and reduces manual scripting.']
    ]}
  ];

  var TITLES = {
    main: ['One Trusted Tester', 'All your quality'],
    skills: ['Explore The Skills', 'Eight toolkits'],
    skill_selected: ['Skill Online', 'Live diagnostics'],
    skill_details: ['Skill Details', 'Full breakdown'],
    projects: ['Project Files', 'Three builds'],
    project_selected: ['Project Online', 'Live diagnostics'],
    project_details: ['Project Details', 'Full breakdown'],
    experience: ['Experience', ''],
    about: ['About Me', 'Built different'],
    contact: ['Contact Me', '']
  };

  /* Worlds sit far apart in 3D space; the camera flies between them. */
  var WORLD = { city: [0, 0, 0], chips: [260, 0, 0], tower: [0, 0, 260] };
  var CITY_R = 22;
  function districtPos(i) {
    var a = (i / 8) * Math.PI * 2 + 0.4;
    return [Math.cos(a) * CITY_R, 0, Math.sin(a) * CITY_R];
  }
  function chipPos(i) { return [WORLD.chips[0] + (i - 1) * 16, 0, WORLD.chips[2] + (i % 2 ? 6 : -4)]; }

  function cameraFor(state, item) {
    var W = WORLD;
    switch (state) {
      case 'main': return { p: [0, 26, 62], l: [0, 4, 0] };
      case 'skills': return { p: [0, 20, 52], l: [0, 3, 0] };
      case 'skill_selected':
      case 'skill_details': {
        var i = Math.max(0, SKILLS.indexOf(item));
        var d = districtPos(i);
        var len = Math.sqrt(d[0] * d[0] + d[2] * d[2]);
        var ox = d[0] / len, oz = d[2] / len;
        return { p: [d[0] + ox * 15 + oz * 4, 8, d[2] + oz * 15 - ox * 4], l: [d[0], 5, d[2]] };
      }
      case 'projects': return { p: [W.chips[0], 22, W.chips[2] + 30], l: [W.chips[0], 0, W.chips[2]] };
      case 'project_selected':
      case 'project_details': {
        var j = Math.max(0, PROJECTS.indexOf(item));
        var c = chipPos(j);
        return { p: [c[0] + 6, 9, c[2] + 13], l: [c[0], 1, c[2]] };
      }
      case 'experience': return { p: [W.tower[0] + 20, 11, W.tower[2] + 24], l: [W.tower[0] + 2, 12, W.tower[2]] };
      case 'about': return { p: [W.tower[0] - 18, 8, W.tower[2] + 20], l: [W.tower[0], 14, W.tower[2]] };
      case 'contact': return { p: [W.tower[0] + 2, 4, W.tower[2] + 26], l: [W.tower[0], 16, W.tower[2]] };
    }
    return { p: [0, 26, 62], l: [0, 4, 0] };
  }

  /* ---------- Helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var hud = $('hud');
  var state = 'preloading';
  var current = null;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Text scramble ---------- */
  var GLYPHS = '01<>/\\_[]{}#$%&*+=';
  var timers = new WeakMap();
  function scramble(node, text) {
    clearInterval(timers.get(node));
    if (reduce || !text) { node.textContent = text; return; }
    var frame = 0, total = 14;
    var t = setInterval(function () {
      frame++;
      var reveal = Math.floor((frame / total) * text.length), out = '';
      for (var i = 0; i < text.length; i++) out += (i < reveal || text[i] === ' ') ? text[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      node.textContent = out;
      if (frame >= total) { clearInterval(t); node.textContent = text; }
    }, 32);
    timers.set(node, t);
  }

  /* ---------- Status window ---------- */
  var bars = $('bars');
  for (var b = 0; b < 20; b++) bars.appendChild(document.createElement('i'));
  function setProbe(t) { $('st-probe').textContent = t; }
  function lightBars(f) {
    var k = bars.children, on = Math.round(k.length * f);
    for (var i = 0; i < k.length; i++) k[i].classList.toggle('on', i < on);
  }
  function boot(done) {
    var pct = 0;
    var t = setInterval(function () {
      pct = Math.min(100, pct + 2 + Math.floor(Math.random() * 6));
      $('boot-pct').textContent = (pct < 10 ? '00' : pct < 100 ? '0' : '') + pct + '%';
      lightBars(pct / 100);
      if (pct >= 100) {
        clearInterval(t);
        scramble($('st-user'), 'connected');
        scramble($('st-sys'), 'online');
        setTimeout(done, 450);
      }
    }, 40);
  }

  /* ---------- URL state ---------- */
  function syncURL() {
    var q = '';
    var map = { skills: 'skills', skill_selected: 'skills', skill_details: 'skills', projects: 'projects', project_selected: 'projects', project_details: 'projects', experience: 'experience', about: 'about', contact: 'contact' };
    if (map[state]) {
      q = '?view=' + map[state];
      if (current && /_(selected|details)$/.test(state)) q += '&item=' + current.id;
      if (/_details$/.test(state)) q += '&level=details';
    }
    try { history.replaceState(null, '', location.pathname + q); } catch (e) { /* file:// etc. */ }
  }
  function stateFromURL() {
    var p = new URLSearchParams(location.search), v = p.get('view'), it = p.get('item'), lv = p.get('level');
    if (v === 'skills' || v === 'projects') {
      var data = v === 'skills' ? SKILLS : PROJECTS, key = v === 'skills' ? 'skill' : 'project';
      var found = data.filter(function (d) { return d.id === it; })[0];
      if (found) return [key + (lv === 'details' ? '_details' : '_selected'), found];
      return [v];
    }
    if (v === 'experience' || v === 'about' || v === 'contact') return [v];
    return ['main'];
  }

  /* ---------- Views ---------- */
  var panels = { main: $('main-panel'), list: $('list-panel'), summary: $('summary-panel'), details: $('details-panel'), info: $('info-panel') };
  function hideAll() { for (var k in panels) panels[k].hidden = true; }

  function go(next, payload) {
    if (state === 'preloading') return;
    state = next;
    current = payload || null;
    hud.dataset.state = next;
    hideAll();
    $('menu').hidden = true;
    $('menu-toggle').setAttribute('aria-expanded', 'false');
    var t = TITLES[next] || TITLES.main;
    scramble($('title-line'), t[0]);
    scramble($('title-sub'), t[1]);
    $('title-sub').hidden = !t[1];
    flyTo(cameraFor(next, current));

    var kind = /^skill/.test(next) || next === 'skills' ? 'skills' : /^project/.test(next) ? 'projects' : '';
    if (next === 'skills' || next === 'skill_selected') renderList('skills_list.exe', SKILLS, 'skill_selected', current);
    if (next === 'projects' || next === 'project_selected') renderList('project_list.exe', PROJECTS, 'project_selected', current);
    if (next === 'skill_selected') renderSummary('skills_list', current, 'skill_details');
    if (next === 'project_selected') renderSummary('project_list', current, 'project_details');
    if (next === 'skill_details') renderDetails('skills_list', current, 'skill_selected');
    if (next === 'project_details') renderDetails('project_list', current, 'project_selected');
    if (next === 'experience') renderExperience();
    if (next === 'about') renderAbout();
    if (next === 'contact') renderContact();
    if (next === 'main') { setProbe('idle'); lightBars(1); renderMain(); $('status-win').parentNode.hidden = false; }
    syncURL();
    return kind;
  }

  function back() {
    var up = { skill_details: ['skill_selected', true], skill_selected: ['skills'], project_details: ['project_selected', true], project_selected: ['projects'] };
    if (up[state]) go(up[state][0], up[state][1] ? current : undefined);
    else if (state !== 'main' && state !== 'preloading') go('main');
  }

  function renderList(title, data, selState, cur) {
    $('list-title').textContent = title;
    var ul = $('list');
    ul.textContent = '';
    data.forEach(function (d) {
      var li = el('li'), btn = el('button', 'list__btn');
      btn.type = 'button';
      btn.appendChild(el('span', 'list__mark'));
      btn.appendChild(el('span', 'list__name', d.name));
      if (cur && cur.id === d.id) btn.setAttribute('aria-current', 'true');
      btn.addEventListener('click', function () { go(selState, d); });
      btn.addEventListener('mouseenter', function () { setProbe('probing ' + d.id + '...'); });
      btn.addEventListener('mouseleave', function () { setProbe('idle'); });
      li.appendChild(btn);
      ul.appendChild(li);
    });
    panels.list.hidden = false;
    var active = ul.querySelector('[aria-current="true"]');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
  }

  function renderSummary(root, d, detailState) {
    $('summary-title').textContent = root + '/' + d.name;
    var body = $('summary-body');
    body.textContent = '';
    body.appendChild(el('p', 'sum__name', d.name + ':'));
    body.appendChild(el('p', 'sum__tag', d.tag));
    var ul = el('ul', 'sum__list');
    d.items.slice(0, 7).forEach(function (it) { ul.appendChild(el('li', null, '// ' + it[0])); });
    body.appendChild(ul);
    $('summary-close').onclick = back;
    $('summary-more').onclick = function () { go(detailState, d); };
    setProbe(d.id + ' online');
    panels.summary.hidden = false;
  }

  function renderDetails(root, d, selState) {
    $('details-title').textContent = root + '/' + d.name + '/details';
    $('details-intro').textContent = d.intro;
    var wrap = $('cards');
    wrap.textContent = '';
    d.items.forEach(function (it, i) {
      var c = el('div', 'row');
      c.style.animationDelay = (i * 45) + 'ms';
      c.appendChild(el('div', 'row__num', pad(i + 1)));
      c.appendChild(el('h3', 'row__title', it[0]));
      c.appendChild(el('p', 'row__text', it[1]));
      wrap.appendChild(c);
    });
    $('details-back').onclick = back;
    $('details-contact').onclick = function () { go('contact'); };
    $('details-body').scrollTop = 0;
    panels.details.hidden = false;
  }

  function infoOpen(title) {
    $('info-title').textContent = title;
    var body = $('info-body');
    body.textContent = '';
    body.scrollTop = 0;
    panels.info.hidden = false;
    return body;
  }
  function row(num, title, text) {
    var c = el('div', 'row');
    c.appendChild(el('div', 'row__num', num));
    c.appendChild(el('h3', 'row__title', title));
    c.appendChild(el('p', 'row__text', text));
    return c;
  }

  function profileBlock() {
    var box = el('div', 'profile');
    var frame = el('div', 'profile__frame');
    var img = el('img', 'profile__img');
    img.src = 'profile.jpg';
    img.alt = 'Portrait of Mugilan M';
    img.width = 300; img.height = 416;
    img.decoding = 'async';
    frame.appendChild(img);
    frame.appendChild(el('span', 'profile__tag', 'profile.jpg'));
    box.appendChild(frame);
    var info = el('div', 'profile__info');
    info.appendChild(el('p', 'profile__name', 'Mugilan M'));
    info.appendChild(el('p', 'profile__role', 'Software Test Engineer'));
    info.appendChild(el('p', 'profile__meta', '// Chennai, India'));
    info.appendChild(el('p', 'profile__meta', '// QA \u00B7 API \u00B7 Automation \u00B7 AI'));
    box.appendChild(info);
    return box;
  }

  function renderExperience() {
    var body = infoOpen('experience');
    body.appendChild(row('Sep 2025 – Now', 'Associate QA · Property Automate', 'Managed QA for 4 facility management modules: Visitor, Parking, Contact Management and Facility Operations.'));
    [
      ['01', 'Test design', 'Designed and executed 1,500+ test cases covering end-to-end workflows, including positive, negative and edge cases.'],
      ['02', 'API verification', 'Verified 60+ REST APIs in Postman and Swagger for status codes, response data and JSON fields.'],
      ['03', 'Mobile & data', 'Executed mobile app QA and checked mobile and web data against backend API responses.'],
      ['04', 'Regression', 'Ran regression cycles for 2 sprint releases per month across development, QA and staging.'],
      ['05', 'Defects', 'Reported and tracked 430+ defects through the defect life cycle, working with developers to resolve them.'],
      ['06', 'AI-powered testing', 'Generating and executing browser test scenarios from natural-language prompts with Playwright MCP and the Claude API.']
    ].forEach(function (r) { body.appendChild(row(r[0], r[1], r[2])); });
    body.appendChild(row('2020 – 2025', 'MSc in Software Engineering', 'Annamalai University.'));
  }

  function renderAbout() {
    var body = infoOpen('about_me');
    body.appendChild(profileBlock());
    body.appendChild(row('01', 'Who I am', 'Software Test Engineer with 1+ year of experience in quality assurance across manual, functional, API, regression and mobile application testing.'));
    body.appendChild(row('02', 'What I do', 'Test case design, requirement analysis, defect tracking and UI validation across development, QA and staging environments.'));
    body.appendChild(row('03', 'Automation', 'Validates REST APIs with Postman and Swagger, and builds UI automation with Python and Playwright.'));
    body.appendChild(row('04', 'AI in QA', 'Performs AI-powered testing using Playwright MCP with the Claude API.'));
    body.appendChild(row('05', 'By the numbers', '1,500+ test cases · 430+ defects · 60+ REST APIs · 4 modules.'));
    body.appendChild(row('06', 'Strengths', 'Attention to detail, analytical thinking, problem-solving, teamwork, communication.'));
  }

  function renderContact() {
    var body = infoOpen('contact');
    body.appendChild(profileBlock());
    function line(num, label, value, href) {
      var c = el('div', 'row'), v;
      c.appendChild(el('div', 'row__num', num));
      c.appendChild(el('h3', 'row__title', label));
      if (href) { v = el('a', 'row__text row__link', value); v.href = href; if (href.indexOf('http') === 0) { v.target = '_blank'; v.rel = 'noopener'; } }
      else v = el('p', 'row__text', value);
      c.appendChild(v);
      body.appendChild(c);
    }
    line('01', 'Email', 'Mugilanmugilan636@gmail.com', 'mailto:Mugilanmugilan636@gmail.com');
    line('02', 'Phone', '+91 9042290979', 'tel:+919042290979');
    line('03', 'LinkedIn', 'linkedin.com/in/mugilan-m-4b953527b', 'https://linkedin.com/in/mugilan-m-4b953527b');
    line('04', 'Location', 'Chennai, India');
    var dl = el('a', 'btn btn--primary', 'Download résumé');
    dl.href = 'Mugilan_Software_Tester.pdf';
    dl.download = 'Mugilan_Software_Tester.pdf';
    body.appendChild(dl);
  }

  var MENU = [
    ['skills', 'Skills', 'Eight toolkits'],
    ['projects', 'Projects', 'Three builds'],
    ['experience', 'Experience', 'Property Automate'],
    ['about', 'About Me', 'Built different'],
    ['contact', 'Contact', 'Open to QA roles']
  ];
  function renderMain() {
    var ul = $('main-list');
    ul.textContent = '';
    MENU.forEach(function (m, i) {
      var li = el('li'), btn = el('button', 'menu__btn');
      btn.type = 'button';
      btn.appendChild(el('span', 'menu__num', pad(i + 1)));
      var txt = el('span', 'menu__txt');
      txt.appendChild(el('span', 'menu__name', m[1]));
      txt.appendChild(el('span', 'menu__sub', m[2]));
      btn.appendChild(txt);
      btn.addEventListener('click', function () { go(m[0]); });
      btn.addEventListener('mouseenter', function () { setProbe('probing ' + m[0] + '...'); if (state === 'main') flyTo(cameraFor(m[0])); });
      btn.addEventListener('focus', function () { if (state === 'main') flyTo(cameraFor(m[0])); });
      btn.addEventListener('mouseleave', function () { setProbe('idle'); });
      li.appendChild(btn);
      ul.appendChild(li);
    });
    $('main-list').onmouseleave = function () { if (state === 'main') flyTo(cameraFor('main')); };
    $('main-panel').hidden = false;
  }

  /* ---------- Events ---------- */
  document.addEventListener('click', function (e) {
    var v = e.target.closest && e.target.closest('[data-view]');
    if (v) go(v.getAttribute('data-view'));
  });
  $('logo').addEventListener('click', function () { go('main'); });
  $('list-close').addEventListener('click', function () { go('main'); });
  $('summary-x').addEventListener('click', back);
  $('details-x').addEventListener('click', back);
  $('info-close').addEventListener('click', function () { go('main'); });
  $('status-x').addEventListener('click', function () { $('status-win').parentNode.hidden = true; });
  $('main-x').addEventListener('click', function () { $('main-panel').hidden = true; flyTo(cameraFor('main')); });
  $('menu-toggle').addEventListener('click', function () {
    if (state === 'main' && $('main-panel').hidden) { renderMain(); return; }
    var open = $('menu').hidden;
    $('menu').hidden = !open;
    this.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!$('menu').hidden) { $('menu').hidden = true; $('menu-toggle').setAttribute('aria-expanded', 'false'); return; }
    back();
  });
  document.querySelectorAll('[data-scramble]').forEach(function (n) {
    var text = n.textContent;
    n.parentNode.addEventListener('mouseenter', function () { scramble(n, text); });
  });

  /* ---------- 3D scene (own design) ---------- */
  var camTarget = { p: [0, 26, 62], l: [0, 4, 0] };
  var camCur = { p: [0, 40, 120], l: [0, 4, 0] };
  function flyTo(c) { camTarget = c; }

  function startScene() {
    if (!window.THREE) { document.body.style.background = 'radial-gradient(circle at 50% 70%, #1a1500, #090909 70%)'; return; }
    var T = window.THREE, host = $('scene'), renderer;
    try { renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' }); } catch (err) { return; }
    var small = window.innerWidth < 900 || /Mobi|Android/i.test(navigator.userAgent);
    var useBloom = !small && !!(T.EffectComposer && T.UnrealBloomPass && T.RenderPass);
    renderer.setPixelRatio(small ? 1 : Math.min(window.devicePixelRatio || 1, useBloom ? 1.25 : 2));
    renderer.setClearColor(0x03060b, 1);
    host.appendChild(renderer.domElement);
    var scene = new T.Scene();
    scene.fog = new T.Fog(0x03060b, 28, 135);
    var camera = new T.PerspectiveCamera(52, 1, 0.1, 400);

    var seed = 11;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
    function tex(c, rep) { var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; if (rep) t.repeat.set(rep, rep); t.anisotropy = 4; return t; }

    /* ---- lighting: dim ambient, a cool key light, and a pale pool on the street ---- */
    scene.add(new T.AmbientLight(0x2a2a2a, 1.0));
    var key = new T.DirectionalLight(0x6d95d8, 0.5); key.position.set(-30, 60, 20); scene.add(key);
    var pool = new T.SpotLight(0xfff0c8, 2.4, 190, 0.5, 0.65, 1);
    pool.position.set(0, 70, 34); pool.target.position.set(0, 0, 18); scene.add(pool); scene.add(pool.target);
    var chipLight = new T.PointLight(0x2d8cff, 2.0, 90); chipLight.position.set(WORLD.chips[0], 18, WORLD.chips[2]); scene.add(chipLight);
    var towerLight = new T.PointLight(0xffd116, 1.8, 80); towerLight.position.set(WORLD.tower[0] + 4, 22, WORLD.tower[2] + 6); scene.add(towerLight);

    /* ---- textures (all generated) ---- */
    function windowPair(density) {
      var base = cv(128, 128), glow = cv(128, 128), b = base.getContext('2d'), g = glow.getContext('2d');
      b.fillStyle = '#15171a'; b.fillRect(0, 0, 128, 128);
      g.fillStyle = '#000'; g.fillRect(0, 0, 128, 128);
      for (var wy = 4; wy < 128; wy += 12) for (var wx = 6; wx < 128; wx += 16) {
        b.fillStyle = '#23272c'; b.fillRect(wx, wy, 8, 5);
        var r = rnd();
        if (r < density) { var pick = rnd(); g.fillStyle = pick < 0.24 ? '#f2f7ff' : pick < 0.6 ? '#ffd116' : '#2d8cff'; g.fillRect(wx, wy, 8, 5); }
        else if (r < density + 0.08) { g.fillStyle = rnd() < 0.5 ? '#2d2400' : '#0a2347'; g.fillRect(wx, wy, 8, 5); }
      }
      for (var v = 0; v < 128; v += 32) { b.fillStyle = '#0c0d0f'; b.fillRect(v, 0, 2, 128); }
      var tb = tex(base), tg = tex(glow);
      tb.magFilter = tg.magFilter = T.NearestFilter;
      return [tb, tg];
    }
    var litPair = windowPair(0.5), dimPair = windowPair(0.025);
    function wallMat(pair, boost) { return new T.MeshLambertMaterial({ map: pair[0], emissive: 0xffffff, emissiveMap: pair[1], emissiveIntensity: boost }); }
    var litMat = wallMat(litPair, 1.7), dimMat = wallMat(dimPair, 1.2);
    var roofMat = new T.MeshLambertMaterial({ color: 0x0a0a0a });
    var glowBox = new T.MeshBasicMaterial({ color: 0xffd116 });
    var glowBlue = new T.MeshBasicMaterial({ color: 0x2d8cff });
    var stripMat = new T.MeshBasicMaterial({ color: 0x7a6200 });

    /* circuit streets: dark base with grey traces, plus an emissive yellow-trace map */
    function circuitPair(hotRatio, count) {
      var base = cv(1024, 1024), glow = cv(1024, 1024), b = base.getContext('2d'), g = glow.getContext('2d');
      b.fillStyle = '#101112'; b.fillRect(0, 0, 1024, 1024);
      g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024);
      for (var n = 0; n < count; n++) {
        var px = Math.floor(rnd() * 32) * 32, py = Math.floor(rnd() * 32) * 32, hot = rnd() < hotRatio, pts = [[px, py]];
        for (var s = 0; s < 4; s++) {
          if (s % 2 === 0) px += (rnd() < 0.5 ? -1 : 1) * Math.floor(1 + rnd() * 6) * 32;
          else py += (rnd() < 0.5 ? -1 : 1) * Math.floor(1 + rnd() * 6) * 32;
          pts.push([px, py]);
        }
        var wd = rnd() < 0.3 ? 6 : 2, blue = rnd() < 0.45, white = hot && rnd() < 0.2;
        var layers = [[b, hot ? (white ? '#59616d' : blue ? '#0b2a55' : '#3d3200') : '#34373b', wd + (hot ? 2 : 0)]];
        if (hot) layers.push([g, white ? '#eef4ff' : blue ? '#2d8cff' : '#ffd116', wd]);
        layers.forEach(function (cfg) {
          cfg[0].strokeStyle = cfg[1]; cfg[0].lineWidth = cfg[2]; cfg[0].lineJoin = 'round';
          cfg[0].beginPath(); cfg[0].moveTo(pts[0][0], pts[0][1]);
          for (var q = 1; q < pts.length; q++) cfg[0].lineTo(pts[q][0], pts[q][1]);
          cfg[0].stroke();
        });
        b.fillStyle = '#4a4d52'; b.fillRect(pts[0][0] - 5, pts[0][1] - 5, 10, 10);
        if (hot) { g.fillStyle = white ? '#ffffff' : blue ? '#2d8cff' : '#ffd116'; g.fillRect(pts[pts.length - 1][0] - 4, pts[pts.length - 1][1] - 4, 8, 8); }
      }
      return [tex(base, 12), tex(glow, 12)];
    }
    function floorMat(pair, boost) { return new T.MeshLambertMaterial({ map: pair[0], emissive: 0xffffff, emissiveMap: pair[1], emissiveIntensity: boost }); }
    function haloTex(rgb) {
      var c = cv(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, 'rgba(' + rgb + ',0.9)'); g.addColorStop(0.35, 'rgba(' + rgb + ',0.25)'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c);
    }
    var haloY = haloTex('255,209,22'), haloB = haloTex('45,140,255'), halos = [];
    function addHalo(parent, x, y, z, size, op, blue) {
      var sp = new T.Sprite(new T.SpriteMaterial({ map: blue ? haloB : haloY, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: op }));
      sp.position.set(x, y, z); sp.scale.set(size, size, 1); parent.add(sp); halos.push({ s: sp, base: op }); return sp;
    }

    /* ---- buildings: setbacks, rooftop strips, antennas with blinking tips ---- */
    var blinkers = [];
    function scaledBox(w, h, d) {
      var g = new T.BoxGeometry(w, h, d), uv = g.attributes.uv;
      for (var u = 0; u < uv.count; u++) uv.setXY(u, uv.getX(u) * w * 0.7, uv.getY(u) * h * 0.55);
      return g;
    }
    function tower(parent, x, z, w, h, lit) {
      var mat = lit ? litMat : dimMat, mats = [mat, mat, roofMat, roofMat, mat, mat];
      var m = new T.Mesh(scaledBox(w, h, w), mats); m.position.set(x, h / 2, z); parent.add(m);
      var top = h;
      if (h > 7 && rnd() < 0.6) {
        var w2 = w * 0.62, h2 = h * (0.25 + rnd() * 0.25);
        var m2 = new T.Mesh(scaledBox(w2, h2, w2), mats); m2.position.set(x, h + h2 / 2, z); parent.add(m2); top = h + h2;
      }
      if (lit) {
        var strip = new T.Mesh(new T.BoxGeometry(w * 1.01, 0.06, w * 1.01), stripMat);
        strip.position.set(x, top + 0.05, z); parent.add(strip);
      }
      if (h > 9 && rnd() < 0.5) {
        var ant = new T.Mesh(new T.BoxGeometry(0.08, 2.6, 0.08), roofMat); ant.position.set(x, top + 1.3, z); parent.add(ant);
        var tip = new T.Mesh(new T.BoxGeometry(0.22, 0.22, 0.22), glowBox); tip.position.set(x, top + 2.7, z); parent.add(tip); blinkers.push(tip);
      }
      return m;
    }

    /* ---- hologram icon: spinning wireframe on a glowing pad with a light column ---- */
    var holoGeoms = [
      function () { return new T.OctahedronGeometry(3.2); },
      function () { return new T.TorusKnotGeometry(2.2, 0.6, 80, 10); },
      function () { return new T.IcosahedronGeometry(3); },
      function () { return new T.TorusGeometry(2.8, 0.7, 10, 28); },
      function () { return new T.BoxGeometry(4, 4, 4); },
      function () { return new T.ConeGeometry(2.6, 5, 6); },
      function () { return new T.DodecahedronGeometry(3); },
      function () { return new T.CylinderGeometry(2.2, 2.2, 4.6, 8); }
    ];
    var holos = [];
    function addHolo(parent, idx, y, scale) {
      var hc = idx % 4 === 3 ? 0xf2f7ff : idx % 2 ? 0x2d8cff : 0xffd116;
      var h = new T.Mesh(holoGeoms[idx % holoGeoms.length](), new T.MeshBasicMaterial({ color: hc, wireframe: true, transparent: true, opacity: 0.95, blending: T.AdditiveBlending, depthWrite: false }));
      h.position.set(0, y, 0); h.scale.setScalar(scale || 1); parent.add(h); holos.push({ m: h, y: y });
      var col = new T.Mesh(new T.CylinderGeometry(0.15, 1.6, y, 16, 1, true), new T.MeshBasicMaterial({ color: hc, transparent: true, opacity: 0.16, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
      col.position.set(0, y / 2, 0); parent.add(col);
      var pad = new T.Mesh(new T.CylinderGeometry(2.6, 2.6, 0.2, 24), idx % 2 ? glowBlue : glowBox); pad.position.set(0, 0.1, 0); parent.add(pad);
    }

    /* ---- world 1: city of eight glowing districts ---- */
    var city = new T.Group(); city.position.set(WORLD.city[0], 0, WORLD.city[2]); scene.add(city);
    var cityFloor = new T.Mesh(new T.PlaneGeometry(300, 300), floorMat(circuitPair(0.1, 150), 1.0));
    cityFloor.rotation.x = -Math.PI / 2; city.add(cityFloor);
    var districts = [];
    for (var i = 0; i < 8; i++) {
      var dp = districtPos(i), grp = new T.Group();
      grp.position.set(dp[0], 0, dp[2]);
      var cnt = 12 + Math.floor(rnd() * 6);
      for (var k = 0; k < cnt; k++) {
        var rr = 1.2 + rnd() * 6.2, an = rnd() * 6.283;
        tower(grp, Math.cos(an) * rr, Math.sin(an) * rr, 0.9 + rnd() * 1.4, 2.5 + rnd() * rnd() * 14, true);
      }
      var plaza = new T.Mesh(new T.CylinderGeometry(8.5, 8.5, 0.15, 36), new T.MeshBasicMaterial({ color: i % 2 ? 0x081a33 : 0x241d00 }));
      plaza.position.y = 0.05; grp.add(plaza);
      var ring = new T.Mesh(new T.RingGeometry(8.4, 8.9, 48), new T.MeshBasicMaterial({ color: i % 2 ? 0x2d8cff : 0xffd116, side: T.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.12; grp.add(ring);
      addHalo(grp, 0, 7, 0, 26, 0.32, i % 2 === 1);
      addHolo(grp, i, 24, 1.0);
      city.add(grp); districts.push(grp);
    }
    for (var f = 0; f < (small ? 50 : 120); f++) {
      var fa = rnd() * 6.283, fr = 12 + rnd() * 105, fx = Math.cos(fa) * fr, fz = Math.sin(fa) * fr, near = false;
      for (var q = 0; q < 8; q++) { var d2 = districtPos(q); if (Math.hypot(fx - d2[0], fz - d2[2]) < 10) near = true; }
      if (near) continue;
      tower(city, fx, fz, 1.2 + rnd() * 2.2, 3 + rnd() * 18, rnd() < 0.12);
    }
    /* traffic: small light-trails moving along the street grid */
    var cars = [];
    var carMat = new T.MeshBasicMaterial({ color: 0xfff4c2 });
    for (var c = 0; c < (small ? 20 : 60); c++) {
      var along = rnd() < 0.5, lane = (Math.floor(rnd() * 14) - 7) * 12 + 6;
      var cm = new T.Mesh(new T.BoxGeometry(along ? 1.6 : 0.3, 0.2, along ? 0.3 : 1.6), carMat);
      cm.position.y = 0.25; city.add(cm);
      cars.push({ m: cm, along: along, lane: lane, pos: (rnd() - 0.5) * 160, speed: (0.15 + rnd() * 0.35) * (rnd() < 0.5 ? -1 : 1) });
    }

    /* ---- world 2: circuit board with glowing chips ---- */
    var chips = new T.Group(); chips.position.set(WORLD.chips[0], 0, WORLD.chips[2]); scene.add(chips);
    var chipFloor = new T.Mesh(new T.PlaneGeometry(260, 260), floorMat(circuitPair(0.75, 90), 2.2));
    chipFloor.rotation.x = -Math.PI / 2; chips.add(chipFloor);
    function dieTex() {
      var c = cv(256, 256), x = c.getContext('2d');
      x.fillStyle = '#3a3000'; x.fillRect(0, 0, 256, 256);
      x.fillStyle = '#d9b414'; x.fillRect(14, 14, 228, 228);
      x.fillStyle = '#fff1a0'; for (var a = 0; a < 20; a++) for (var b2 = 0; b2 < 20; b2++) if (rnd() < 0.62) x.fillRect(24 + a * 10, 24 + b2 * 10, 6, 6);
      x.fillStyle = '#fffbe0'; x.fillRect(88, 88, 80, 80); x.fillStyle = '#c9a40f'; x.fillRect(100, 100, 56, 56);
      return new T.CanvasTexture(c);
    }
    var chipSide = new T.MeshLambertMaterial({ color: 0x3a3a3c });
    var pinMat = new T.MeshBasicMaterial({ color: 0x5f8fd6 });
    function makeChip(parent, x, z, s, h) {
      var top = new T.MeshBasicMaterial({ map: dieTex() });
      var m = new T.Mesh(new T.BoxGeometry(s, h, s), [chipSide, chipSide, top, chipSide, chipSide, chipSide]);
      m.position.set(x, h / 2, z); parent.add(m);
      var n = Math.floor(s * 1.1), edge = s / 2 + 0.35;
      for (var p = 0; p < n; p++) {
        var o = -s / 2 + (p + 0.5) * (s / n);
        var pa = new T.Mesh(new T.BoxGeometry(0.18, 0.12, 0.7), pinMat); pa.position.set(x + o, 0.1, z - edge); parent.add(pa);
        var pb = new T.Mesh(new T.BoxGeometry(0.18, 0.12, 0.7), pinMat); pb.position.set(x + o, 0.1, z + edge); parent.add(pb);
        var pc2 = new T.Mesh(new T.BoxGeometry(0.7, 0.12, 0.18), pinMat); pc2.position.set(x - edge, 0.1, z + o); parent.add(pc2);
        var pd = new T.Mesh(new T.BoxGeometry(0.7, 0.12, 0.18), pinMat); pd.position.set(x + edge, 0.1, z + o); parent.add(pd);
      }
    }
    [[-2, -1], [3, -2], [-3, 2], [2, 3], [0, -3], [-1, 3], [4, 1]].forEach(function (c2, idx) {
      makeChip(chips, c2[0] * 17, c2[1] * 15, 7 + (idx % 3), 2.4 + (idx % 2));
      addHalo(chips, c2[0] * 17, 3, c2[1] * 15, 13, 0.25, true);
    });
    [0, 1, 2].forEach(function (pi2) {
      var cp = chipPos(pi2), local = new T.Group();
      local.position.set(cp[0] - WORLD.chips[0], 0, cp[2] - WORLD.chips[2]); chips.add(local);
      makeChip(local, 0, 0, 10, 3.6);
      addHalo(local, 0, 4, 0, 22, 0.5, pi2 % 2 === 1);
      addHolo(local, pi2 * 3 + 1, 12, 0.8);
    });

    /* ---- world 3: glowing lattice tower with a light beam and rings ---- */
    var tw = new T.Group(); tw.position.set(WORLD.tower[0], 0, WORLD.tower[2]); scene.add(tw);
    var towerFloor = new T.Mesh(new T.PlaneGeometry(260, 260), floorMat(circuitPair(0.2, 110), 1.8));
    towerFloor.rotation.x = -Math.PI / 2; tw.add(towerFloor);
    var edgeMat = new T.LineBasicMaterial({ color: 0xffd116 });
    var body = new T.MeshLambertMaterial({ color: 0x1b1c1e, emissive: 0x2a2200, emissiveIntensity: 1 });
    for (var sgi = 0; sgi < 12; sgi++) {
      var sh = 3.2, sw = 5.4 - sgi * 0.33, gg = new T.BoxGeometry(sw, sh, sw), mm = new T.Mesh(gg, body);
      mm.position.set(sgi * 0.55, 1.6 + sgi * 3.3, 0); mm.rotation.y = sgi * 0.14;
      var ln = new T.LineSegments(new T.EdgesGeometry(gg), edgeMat); ln.position.copy(mm.position); ln.rotation.copy(mm.rotation);
      tw.add(mm); tw.add(ln);
    }
    var rings = [];
    for (var ri = 0; ri < 4; ri++) {
      var rg = new T.Mesh(new T.TorusGeometry(5 + ri * 1.4, 0.07, 8, 64), new T.MeshBasicMaterial({ color: 0x2d8cff, transparent: true, opacity: 0.8, blending: T.AdditiveBlending, depthWrite: false }));
      rg.position.set(2.6, 10 + ri * 7, 0); rg.rotation.x = Math.PI / 2; tw.add(rg); rings.push(rg);
    }
    var beam = new T.Mesh(new T.CylinderGeometry(0.4, 2.8, 90, 24, 1, true), new T.MeshBasicMaterial({ color: 0xffd116, transparent: true, opacity: 0.2, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
    beam.position.set(6, 46, 0); beam.rotation.z = -0.08; tw.add(beam);
    addHalo(tw, 4, 18, 0, 46, 0.35);
    addHalo(tw, 4, 6, 0, 40, 0.3, true);
    var basePad = new T.Mesh(new T.CylinderGeometry(9, 9.6, 0.5, 40), new T.MeshBasicMaterial({ color: 0x2a2200 })); basePad.position.y = 0.25; tw.add(basePad);
    var baseRing = new T.Mesh(new T.RingGeometry(8.8, 9.4, 64), new T.MeshBasicMaterial({ color: 0x2d8cff, side: T.DoubleSide })); baseRing.rotation.x = -Math.PI / 2; baseRing.position.y = 0.55; tw.add(baseRing);
    for (var c3 = 0; c3 < (small ? 25 : 70); c3++) tower(tw, (rnd() - 0.5) * 130, (rnd() - 0.5) * 130 - 14, 1.2 + rnd() * 2.2, 2 + rnd() * 13, rnd() < 0.15);

    /* ---- floating data sparks ---- */
    var pcount = small ? 250 : 900, pg = new T.BufferGeometry(), pp2 = new Float32Array(pcount * 3), pcol = new Float32Array(pcount * 3), vel = new Float32Array(pcount);
    for (var pi = 0; pi < pcount; pi++) {
      var wd = pi % 3, bs = wd === 0 ? WORLD.city : wd === 1 ? WORLD.chips : WORLD.tower;
      pp2[pi * 3] = bs[0] + (rnd() - 0.5) * 140; pp2[pi * 3 + 1] = rnd() * 36; pp2[pi * 3 + 2] = bs[2] + (rnd() - 0.5) * 140; vel[pi] = 0.01 + rnd() * 0.04;
      var cr0 = rnd(), isB = cr0 < 0.4, isW = cr0 >= 0.4 && cr0 < 0.6; pcol[pi * 3] = isW ? 1 : isB ? 0.18 : 1; pcol[pi * 3 + 1] = isW ? 1 : isB ? 0.55 : 0.82; pcol[pi * 3 + 2] = isW ? 1 : isB ? 1 : 0.09;
    }
    pg.setAttribute('position', new T.BufferAttribute(pp2, 3));
    pg.setAttribute('color', new T.BufferAttribute(pcol, 3));
    var points = new T.Points(pg, new T.PointsMaterial({ vertexColors: true, size: 0.2, transparent: true, opacity: 0.8, depthWrite: false, blending: T.AdditiveBlending }));
    scene.add(points);

    /* ---- post-processing: bloom makes every lit window and trace glow ---- */
    var composer = null, bloom = null;
    if (useBloom) {
      composer = new T.EffectComposer(renderer);
      composer.addPass(new T.RenderPass(scene, camera));
      bloom = new T.UnrealBloomPass(new T.Vector2(window.innerWidth, window.innerHeight), 0.95, 0.65, 0.22);
      composer.addPass(bloom);
    }

    var mouse = { x: 0, y: 0 };
    window.addEventListener('pointermove', function (e) {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    });
    function resize() {
      var w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h); camera.aspect = w / h; camera.fov = w / h < 1 ? 74 : 52; camera.updateProjectionMatrix();
      if (composer) { composer.setSize(w, h); }
    }
    window.addEventListener('resize', resize); resize();

    var clock = new T.Clock(), running = true;
    document.addEventListener('visibilitychange', function () { running = !document.hidden; if (running) loop(); });
    function loop() {
      if (!running) return;
      requestAnimationFrame(loop);
      var t = clock.getElapsedTime(), k = reduce ? 1 : 0.035, i;
      for (i = 0; i < 3; i++) {
        camCur.p[i] += (camTarget.p[i] - camCur.p[i]) * k;
        camCur.l[i] += (camTarget.l[i] - camCur.l[i]) * k;
      }
      var sway = reduce ? 0 : Math.sin(t * 0.2) * 0.8;
      camera.position.set(camCur.p[0] + mouse.x * 1.4 + sway, camCur.p[1] - mouse.y * 0.9, camCur.p[2]);
      camera.lookAt(camCur.l[0], camCur.l[1], camCur.l[2]);
      if (!reduce) {
        for (i = 0; i < halos.length; i++) halos[i].s.material.opacity = halos[i].base * (0.75 + 0.25 * Math.sin(t * 1.4 + i));
        for (i = 0; i < holos.length; i++) { holos[i].m.rotation.y = t * 0.6 + i; holos[i].m.rotation.x = Math.sin(t * 0.5 + i) * 0.3; holos[i].m.position.y = holos[i].y + Math.sin(t * 1.2 + i) * 0.5; }
        for (i = 0; i < rings.length; i++) { rings[i].rotation.z = t * (0.4 + i * 0.15) * (i % 2 ? -1 : 1); }
        for (i = 0; i < blinkers.length; i++) blinkers[i].visible = Math.sin(t * 3 + i * 2.1) > -0.2;
        for (i = 0; i < cars.length; i++) {
          var cr = cars[i]; cr.pos += cr.speed; if (cr.pos > 90) cr.pos = -90; if (cr.pos < -90) cr.pos = 90;
          if (cr.along) cr.m.position.set(cr.pos, 0.25, cr.lane); else cr.m.position.set(cr.lane, 0.25, cr.pos);
        }
        var arr = pg.attributes.position.array;
        for (i = 0; i < pcount; i++) { arr[i * 3 + 1] += vel[i]; if (arr[i * 3 + 1] > 38) arr[i * 3 + 1] = 0; }
        pg.attributes.position.needsUpdate = true;
        beam.material.opacity = 0.17 + 0.07 * Math.sin(t * 2);
      }
      if (composer) composer.render(); else renderer.render(scene, camera);
    }
    loop();
  }

  /* ---------- Start ---------- */
  startScene();
  boot(function () {
    state = 'main';
    hud.dataset.state = 'main';
    var s = stateFromURL();
    if (s[0] === 'main') {
      scramble($('title-line'), TITLES.main[0]);
      scramble($('title-sub'), TITLES.main[1]);
      flyTo(cameraFor('main'));
      renderMain();
      setProbe('idle');
    } else {
      go(s[0], s[1]);
    }
  });
})();
