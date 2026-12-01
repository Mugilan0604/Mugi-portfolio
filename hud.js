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
    if (next === 'main') { setProbe('idle'); lightBars(1); renderMain(); }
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
    body.appendChild(row('01', 'Who I am', 'Software Test Engineer with 1+ year of experience in quality assurance across manual, functional, API, regression and mobile application testing.'));
    body.appendChild(row('02', 'What I do', 'Test case design, requirement analysis, defect tracking and UI validation across development, QA and staging environments.'));
    body.appendChild(row('03', 'Automation', 'Validates REST APIs with Postman and Swagger, and builds UI automation with Python and Playwright.'));
    body.appendChild(row('04', 'AI in QA', 'Performs AI-powered testing using Playwright MCP with the Claude API.'));
    body.appendChild(row('05', 'By the numbers', '1,500+ test cases · 430+ defects · 60+ REST APIs · 4 modules.'));
    body.appendChild(row('06', 'Strengths', 'Attention to detail, analytical thinking, problem-solving, teamwork, communication.'));
  }

  function renderContact() {
    var body = infoOpen('contact');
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
  $('menu-toggle').addEventListener('click', function () {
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
    try { renderer = new T.WebGLRenderer({ antialias: true, alpha: false }); } catch (err) { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x050505, 1);
    host.appendChild(renderer.domElement);
    var scene = new T.Scene();
    scene.fog = new T.Fog(0x050505, 30, 120);
    var camera = new T.PerspectiveCamera(52, 1, 0.1, 400);

    var seed = 11;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
    function tex(c, rep) { var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; if (rep) t.repeat.set(rep, rep); return t; }

    /* textures */
    function windowTex(density) {
      var c = cv(128, 128), x = c.getContext('2d');
      x.fillStyle = '#080808'; x.fillRect(0, 0, 128, 128);
      for (var wy = 4; wy < 128; wy += 12) for (var wx = 6; wx < 128; wx += 16) {
        var r = rnd();
        x.fillStyle = r < density ? '#ffd116' : r < density + 0.12 ? '#3a3000' : '#121212';
        x.fillRect(wx, wy, 8, 4);
      }
      var t = tex(c); t.magFilter = T.NearestFilter; return t;
    }
    var litTex = windowTex(0.55), dimTex = windowTex(0.03);

    function circuitTex(glow) {
      var c = cv(1024, 1024), x = c.getContext('2d');
      x.fillStyle = glow ? '#060606' : '#0c0c0c'; x.fillRect(0, 0, 1024, 1024);
      for (var n = 0; n < (glow ? 60 : 110); n++) {
        var px = Math.floor(rnd() * 32) * 32, py = Math.floor(rnd() * 32) * 32;
        var hot = rnd() < (glow ? 0.7 : 0.1);
        x.strokeStyle = hot ? '#ffd116' : '#2b2b2b';
        x.lineWidth = hot ? 4 : rnd() < 0.3 ? 5 : 2;
        x.shadowColor = '#ffd116'; x.shadowBlur = hot ? 10 : 0;
        x.beginPath(); x.moveTo(px, py);
        for (var s = 0; s < 4; s++) {
          if (s % 2 === 0) px += (rnd() < 0.5 ? -1 : 1) * Math.floor(1 + rnd() * 6) * 32;
          else py += (rnd() < 0.5 ? -1 : 1) * Math.floor(1 + rnd() * 6) * 32;
          x.lineTo(px, py);
        }
        x.stroke();
      }
      return tex(c, 12);
    }
    function glowTex() {
      var c = cv(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, 'rgba(255,209,22,0.9)'); g.addColorStop(0.35, 'rgba(255,209,22,0.25)'); g.addColorStop(1, 'rgba(255,209,22,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128);
      return new T.CanvasTexture(c);
    }
    var halo = glowTex();
    function addHalo(parent, x, y, z, size, op) {
      var s = new T.Sprite(new T.SpriteMaterial({ map: halo, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: op }));
      s.position.set(x, y, z); s.scale.set(size, size, 1); parent.add(s); return s;
    }
    var roofMat = new T.MeshBasicMaterial({ color: 0x040404 });
    function tower(parent, x, z, w, h, lit) {
      var g = new T.BoxGeometry(w, h, w), uv = g.attributes.uv;
      for (var u = 0; u < uv.count; u++) uv.setXY(u, uv.getX(u) * w * 0.7, uv.getY(u) * h * 0.55);
      var mat = new T.MeshBasicMaterial({ map: lit ? litTex : dimTex });
      var m = new T.Mesh(g, [mat, mat, roofMat, roofMat, mat, mat]);
      m.position.set(x, h / 2, z); parent.add(m); return m;
    }

    /* world 1: city of eight glowing districts */
    var city = new T.Group();
    city.position.set(WORLD.city[0], 0, WORLD.city[2]);
    scene.add(city);
    var cityFloor = new T.Mesh(new T.PlaneGeometry(260, 260), new T.MeshBasicMaterial({ map: circuitTex(false) }));
    cityFloor.rotation.x = -Math.PI / 2; city.add(cityFloor);
    var districts = [];
    for (var i = 0; i < 8; i++) {
      var dp = districtPos(i), grp = new T.Group();
      grp.position.set(dp[0], 0, dp[2]);
      var cnt = 11 + Math.floor(rnd() * 6);
      for (var k = 0; k < cnt; k++) {
        var rr = rnd() * 6, an = rnd() * 6.283;
        var th = 2 + rnd() * rnd() * 14;
        tower(grp, Math.cos(an) * rr, Math.sin(an) * rr, 0.9 + rnd() * 1.3, th, true);
      }
      addHalo(grp, 0, 7, 0, 22, 0.35);
      city.add(grp); districts.push(grp);
    }
    for (var f = 0; f < 150; f++) {          // dark filler skyline
      var fa = rnd() * 6.283, fr = 10 + rnd() * 95;
      var fx = Math.cos(fa) * fr, fz = Math.sin(fa) * fr, near = false;
      for (var q = 0; q < 8; q++) { var d2 = districtPos(q); if (Math.hypot(fx - d2[0], fz - d2[2]) < 8) near = true; }
      if (near) continue;
      tower(city, fx, fz, 1.2 + rnd() * 2, 3 + rnd() * 16, false);
    }

    /* world 2: circuit board with glowing chips */
    var chips = new T.Group();
    chips.position.set(WORLD.chips[0], 0, WORLD.chips[2]);
    scene.add(chips);
    var chipFloor = new T.Mesh(new T.PlaneGeometry(220, 220), new T.MeshBasicMaterial({ map: circuitTex(true) }));
    chipFloor.rotation.x = -Math.PI / 2; chips.add(chipFloor);
    function dieTex() {
      var c = cv(256, 256), x = c.getContext('2d');
      x.fillStyle = '#3a3000'; x.fillRect(0, 0, 256, 256);
      x.fillStyle = '#c9a40f'; x.fillRect(14, 14, 228, 228);
      x.fillStyle = '#ffd116'; for (var a = 0; a < 20; a++) for (var b2 = 0; b2 < 20; b2++) if (rnd() < 0.6) x.fillRect(24 + a * 10, 24 + b2 * 10, 6, 6);
      x.fillStyle = '#fff3b0'; x.fillRect(96, 96, 64, 64);
      return new T.CanvasTexture(c);
    }
    var chipSide = new T.MeshBasicMaterial({ color: 0x2a2a2a });
    [-2, -1, 0, 1, 2, 3, -3].forEach(function (cx, idx) {
      var cz = (idx % 3) * 18 - 18, s = 8 + (idx % 2) * 2;
      var m = new T.Mesh(new T.BoxGeometry(s, 3 + (idx % 3), s), [chipSide, chipSide, new T.MeshBasicMaterial({ map: dieTex() }), chipSide, chipSide, chipSide]);
      m.position.set((cx - 1) * 16 + (idx === 1 ? 0 : 0), 1.6, cz);
      chips.add(m);
      addHalo(chips, m.position.x, 3.5, m.position.z, 15, 0.3);
    });
    // the three project chips (positions match chipPos)
    [0, 1, 2].forEach(function (p) {
      var cp = chipPos(p);
      var m = new T.Mesh(new T.BoxGeometry(9, 3.6, 9), [chipSide, chipSide, new T.MeshBasicMaterial({ map: dieTex() }), chipSide, chipSide, chipSide]);
      m.position.set(cp[0] - WORLD.chips[0], 1.8, cp[2] - WORLD.chips[2]);
      chips.add(m);
      addHalo(chips, m.position.x, 4, m.position.z, 18, 0.5);
    });

    /* world 3: glowing tower with a light beam */
    var tw = new T.Group();
    tw.position.set(WORLD.tower[0], 0, WORLD.tower[2]);
    scene.add(tw);
    var towerFloor = new T.Mesh(new T.PlaneGeometry(220, 220), new T.MeshBasicMaterial({ map: circuitTex(false) }));
    towerFloor.rotation.x = -Math.PI / 2; tw.add(towerFloor);
    var edgeMat = new T.LineBasicMaterial({ color: 0xffd116 });
    var segs = [];
    for (var s = 0; s < 9; s++) {
      var sh = 3.2, sw = 5 - s * 0.35;
      var gg = new T.BoxGeometry(sw, sh, sw);
      var mm = new T.Mesh(gg, new T.MeshBasicMaterial({ color: 0x151515 }));
      mm.position.set(s * 0.6, 1.6 + s * 3.3, 0); mm.rotation.y = s * 0.12;
      var ln = new T.LineSegments(new T.EdgesGeometry(gg), edgeMat);
      ln.position.copy(mm.position); ln.rotation.copy(mm.rotation);
      tw.add(mm); tw.add(ln); segs.push(ln);
    }
    var beam = new T.Mesh(new T.CylinderGeometry(0.35, 2.4, 70, 24, 1, true), new T.MeshBasicMaterial({ color: 0xffd116, transparent: true, opacity: 0.22, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
    beam.position.set(5, 36, 0); beam.rotation.z = -0.08; tw.add(beam);
    addHalo(tw, 4, 18, 0, 40, 0.35);
    for (var c2 = 0; c2 < 90; c2++) tower(tw, (rnd() - 0.5) * 120, (rnd() - 0.5) * 120 - 10, 1.2 + rnd() * 2, 2 + rnd() * 12, false);

    /* floating data particles */
    var pc = 600, pg = new T.BufferGeometry(), pp = new Float32Array(pc * 3);
    for (var pi = 0; pi < pc; pi++) {
      var w = pi % 3, base = w === 0 ? WORLD.city : w === 1 ? WORLD.chips : WORLD.tower;
      pp[pi * 3] = base[0] + (rnd() - 0.5) * 120; pp[pi * 3 + 1] = rnd() * 30; pp[pi * 3 + 2] = base[2] + (rnd() - 0.5) * 120;
    }
    pg.setAttribute('position', new T.BufferAttribute(pp, 3));
    var points = new T.Points(pg, new T.PointsMaterial({ color: 0xffd116, size: 0.18, transparent: true, opacity: 0.7, depthWrite: false }));
    scene.add(points);

    var mouse = { x: 0, y: 0 };
    window.addEventListener('pointermove', function (e) {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    });
    function resize() {
      var w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', resize); resize();

    var clock = new T.Clock(), running = true;
    document.addEventListener('visibilitychange', function () { running = !document.hidden; if (running) loop(); });
    function loop() {
      if (!running) return;
      requestAnimationFrame(loop);
      var t = clock.getElapsedTime(), k = reduce ? 1 : 0.035;
      for (var i = 0; i < 3; i++) {
        camCur.p[i] += (camTarget.p[i] - camCur.p[i]) * k;
        camCur.l[i] += (camTarget.l[i] - camCur.l[i]) * k;
      }
      var sway = reduce ? 0 : Math.sin(t * 0.2) * 0.8;
      camera.position.set(camCur.p[0] + mouse.x * 1.4 + sway, camCur.p[1] - mouse.y * 0.9, camCur.p[2]);
      camera.lookAt(camCur.l[0], camCur.l[1], camCur.l[2]);
      for (var d = 0; d < districts.length; d++) districts[d].children[districts[d].children.length - 1].material.opacity = 0.28 + 0.12 * Math.sin(t * 1.4 + d);
      beam.material.opacity = 0.18 + 0.06 * Math.sin(t * 2);
      points.rotation.y = t * 0.01;
      renderer.render(scene, camera);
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
