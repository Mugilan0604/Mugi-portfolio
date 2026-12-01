(function () {
  'use strict';

  /* ---------- Content (from Mugilan's resume) ---------- */
  var SKILLS = [
    { id: 'testing', name: 'Testing', intro: 'Core testing types used daily across web and mobile releases.', items: [
      ['Manual Testing', 'Hands-on execution of test cases against requirements and user stories.'],
      ['Functional Testing', 'Structured checks that each feature behaves as specified.'],
      ['Regression Testing', 'Regression cycles for 2 sprint releases a month to keep existing features stable.'],
      ['Smoke & Sanity', 'Quick build checks and focused re-checks after fixes.'],
      ['Black Box Testing', 'Testing from the user’s view, without reading the code.'],
      ['UI Testing', 'Form fields, buttons, search filters and validation rules.'],
      ['End-to-End Testing', 'Full workflows across modules, from first screen to final result.']
    ]},
    { id: 'api', name: 'API Testing', intro: '60+ REST APIs verified in Postman and Swagger.', items: [
      ['REST APIs', 'Request and response checks across 60+ endpoints.'],
      ['Postman', 'Building and running API requests and collections.'],
      ['Swagger', 'Exploring and validating endpoints from API documentation.'],
      ['HTTP Status Codes', 'Confirming the right status code for each scenario.'],
      ['JSON Validation', 'Checking response data and JSON fields for accuracy.']
    ]},
    { id: 'automation', name: 'Automation', intro: 'UI automation with Python and Playwright (ongoing).', items: [
      ['Python', 'Scripting language used for the automation work.'],
      ['Playwright', 'Browser automation for repetitive regression workflows.'],
      ['Web UI Automation', 'Automating the web application’s user flows.'],
      ['Locators', 'Reliable element locators that survive UI changes.'],
      ['Assertions', 'Clear pass/fail checks inside each automated test.']
    ]},
    { id: 'ai', name: 'AI in QA', intro: 'Generating and running browser tests from natural-language prompts.', items: [
      ['AI-Powered Testing', 'Using AI to speed up test creation and reduce manual scripting.'],
      ['Playwright MCP', 'Letting an AI assistant drive a real browser through Playwright.'],
      ['Claude API', 'The model behind the prompt-driven test scenarios.'],
      ['Prompt-Driven Test Generation', 'Browser test scenarios generated and executed from plain-language prompts.']
    ]},
    { id: 'platforms', name: 'Platforms', intro: 'Web and mobile applications, checked against the backend.', items: [
      ['Web Applications', 'Functional and UI testing of the web application.'],
      ['Mobile Applications', 'User workflows, navigation, form validations and UI consistency across devices.'],
      ['Cross-Platform Data Validation', 'Mobile and web data compared with backend API responses.']
    ]},
    { id: 'design', name: 'Scenario Design', intro: 'Turning requirements into test cases that catch real problems.', items: [
      ['Test Cases & Scenarios', '1,500+ test cases designed and executed.'],
      ['Positive & Negative Cases', 'Checking both the happy path and invalid input.'],
      ['Edge Cases', 'Boundaries and unusual inputs that often hide bugs.'],
      ['Requirement Analysis', 'Reading requirements closely before writing tests.']
    ]},
    { id: 'defects', name: 'Defect Management', intro: '430+ defects reported and tracked through the life cycle.', items: [
      ['Bug Reporting', 'Clear reports developers can reproduce quickly.'],
      ['Bug Tracking', 'Following each defect until it is resolved.'],
      ['Defect Life Cycle', 'From new, to fixed, to verified and closed.'],
      ['Retesting', 'Confirming fixes and checking nothing else broke.']
    ]},
    { id: 'process', name: 'QA Process', intro: 'Working within a structured delivery process.', items: [
      ['SDLC', 'Software development life cycle.'],
      ['STLC', 'Software testing life cycle.'],
      ['Quality Assurance', 'Coordinating validation across development, QA and staging environments.']
    ]}
  ];

  var PROJECTS = [
    { id: 'facility', name: 'Facility Management QA', intro: 'QA ownership for four modules at Property Automate (Sep 2025 – present).', items: [
      ['Visitor Management', 'Functional, UI and API testing of the module.'],
      ['Parking Management', 'Functional, UI and API testing of the module.'],
      ['Contact Management', 'Functional, UI and API testing of the module.'],
      ['Facility Operations', 'Functional, UI and API testing of the module.'],
      ['Mobile App QA', 'Workflows, navigation, form validations and UI consistency across devices.'],
      ['Environments', 'Validation across development, QA and staging.']
    ]},
    { id: 'playwright', name: 'UI Automation with Python & Playwright', intro: 'Ongoing project to automate repetitive regression workflows of the web application.', items: [
      ['Playwright scripts', 'Scripts in Python that automate regression workflows.'],
      ['Reliable locators', 'Locators built to stay stable.'],
      ['Assertions', 'Clear checks for expected results.'],
      ['Reusable functions', 'Shared helpers for maintainable tests that reduce manual effort.']
    ]},
    { id: 'ai', name: 'AI-Powered Testing', intro: 'Playwright MCP with the Claude API (current work).', items: [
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
    projects: ['Project Files', 'Three builds'],
    project_selected: ['Project Details', 'Full breakdown'],
    experience: ['Experience', 'Property Automate'],
    about: ['About Me', 'Built different'],
    contact: ['Contact Me', 'Open to QA roles']
  };

  var CAMERAS = {
    main: { p: [0, 15, 38], l: [0, 4, 0] },
    skills: { p: [26, 11, 24], l: [8, 3, 0] },
    skill_selected: { p: [14, 7, 14], l: [6, 2, 0] },
    projects: { p: [-26, 12, 22], l: [-8, 3, 0] },
    project_selected: { p: [-14, 7, 12], l: [-6, 2, 0] },
    experience: { p: [0, 34, 6], l: [0, 0, 0] },
    about: { p: [4, 6, -22], l: [0, 4, 4] },
    contact: { p: [0, 3, 18], l: [0, 6, 0] }
  };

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
  var selected = null;

  /* ---------- Text scramble ---------- */
  var GLYPHS = '01<>/\\_[]{}#$%&*+=';
  var scrambleTimers = new WeakMap();
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function scramble(node, text) {
    if (reduce) { node.textContent = text; return; }
    clearInterval(scrambleTimers.get(node));
    var frame = 0, total = 14;
    var t = setInterval(function () {
      frame++;
      var reveal = Math.floor((frame / total) * text.length);
      var out = '';
      for (var i = 0; i < text.length; i++) {
        out += i < reveal || text[i] === ' ' ? text[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      node.textContent = out;
      if (frame >= total) { clearInterval(t); node.textContent = text; }
    }, 32);
    scrambleTimers.set(node, t);
  }

  /* ---------- Status window ---------- */
  var bars = $('bars');
  for (var b = 0; b < 20; b++) bars.appendChild(document.createElement('i'));
  function setProbe(text) { $('st-probe').textContent = text; }
  function lightBars(frac) {
    var kids = bars.children, on = Math.round(kids.length * frac);
    for (var i = 0; i < kids.length; i++) kids[i].classList.toggle('on', i < on);
  }
  function boot(done) {
    var pct = 0;
    var t = setInterval(function () {
      pct = Math.min(100, pct + 2 + Math.floor(Math.random() * 6));
      $('boot-pct').textContent = (pct < 100 ? (pct < 10 ? '00' : '0') : '') + pct + '%';
      lightBars(pct / 100);
      if (pct >= 100) {
        clearInterval(t);
        scramble($('st-user'), 'connected');
        scramble($('st-sys'), 'online');
        setTimeout(done, 500);
      }
    }, 45);
  }

  /* ---------- Views ---------- */
  var panels = { list: $('list-panel'), details: $('details-panel'), info: $('info-panel') };

  function hideAll() {
    for (var k in panels) panels[k].hidden = true;
    $('nav').querySelectorAll('button').forEach(function (b) { b.tabIndex = -1; });
  }

  function go(next, payload) {
    if (state === 'preloading') return;
    state = next;
    hud.dataset.state = next;
    hideAll();
    $('menu').hidden = true;
    $('menu-toggle').setAttribute('aria-expanded', 'false');
    var t = TITLES[next] || TITLES.main;
    scramble($('title-line'), t[0]);
    scramble($('title-sub'), t[1]);
    setCamera(next);

    if (next === 'main') {
      $('nav').querySelectorAll('button').forEach(function (b) { b.tabIndex = 0; });
      setProbe('idle'); lightBars(1);
    } else if (next === 'skills') {
      renderList('skills_list.exe', SKILLS, 'skill_selected', null);
    } else if (next === 'skill_selected') {
      renderList('skills_list.exe', SKILLS, 'skill_selected', payload);
      renderDetails('skill_details.exe', payload);
    } else if (next === 'projects') {
      renderList('project_list.exe', PROJECTS, 'project_selected', null);
    } else if (next === 'project_selected') {
      renderList('project_list.exe', PROJECTS, 'project_selected', payload);
      renderDetails('project_details.exe', payload);
    } else if (next === 'experience') {
      renderExperience();
    } else if (next === 'about') {
      renderAbout();
    } else if (next === 'contact') {
      renderContact();
    }
  }

  function back() {
    if (state === 'skill_selected') go('skills');
    else if (state === 'project_selected') go('projects');
    else if (state !== 'main' && state !== 'preloading') go('main');
  }

  function renderList(title, data, selState, current) {
    $('list-title').textContent = title;
    var ul = $('list');
    ul.textContent = '';
    data.forEach(function (d, i) {
      var li = el('li');
      var b = el('button', 'list__btn');
      b.type = 'button';
      b.appendChild(el('span', 'list__num', pad(i + 1)));
      b.appendChild(el('span', 'list__name', d.name));
      if (current && current.id === d.id) b.setAttribute('aria-current', 'true');
      b.addEventListener('click', function () { go(selState, d); });
      b.addEventListener('mouseenter', function () { setProbe('probing ' + d.id + '...'); });
      b.addEventListener('mouseleave', function () { setProbe('idle'); });
      li.appendChild(b);
      ul.appendChild(li);
    });
    panels.list.hidden = false;
  }

  function renderDetails(title, d) {
    selected = d;
    $('details-title').textContent = title;
    $('details-head').textContent = d.name;
    $('details-intro').textContent = d.intro;
    var wrap = $('cards');
    wrap.textContent = '';
    d.items.forEach(function (it, i) {
      var c = el('div', 'card');
      c.style.animationDelay = (i * 50) + 'ms';
      c.appendChild(el('div', 'card__num', pad(i + 1)));
      c.appendChild(el('h3', 'card__title', it[0]));
      c.appendChild(el('p', 'card__text', it[1]));
      wrap.appendChild(c);
    });
    setProbe(d.id + ' online');
    panels.details.hidden = false;
  }

  function infoOpen(title) {
    $('info-title').textContent = title;
    var body = $('info-body');
    body.textContent = '';
    panels.info.hidden = false;
    return body;
  }

  function tlRow(year, val, textNode) {
    var r = el('div', 'tl');
    r.appendChild(el('div', 'tl__year', year));
    var c = el('div');
    c.appendChild(el('div', 'tl__val', val));
    var t = el('div', 'tl__text');
    t.appendChild(textNode);
    c.appendChild(t);
    r.appendChild(c);
    return r;
  }

  function renderExperience() {
    var body = infoOpen('experience.exe');
    var ul = el('ul');
    [
      'Managed QA for 4 facility management modules: Visitor, Parking, Contact Management and Facility Operations.',
      'Designed and executed 1,500+ test cases covering end-to-end workflows, including positive, negative and edge cases.',
      'Verified 60+ REST APIs in Postman and Swagger for status codes, response data and JSON fields.',
      'Executed mobile app QA and checked mobile and web data against backend API responses.',
      'Ran regression cycles for 2 sprint releases per month across development, QA and staging.',
      'Reported and tracked 430+ defects through the defect life cycle, working with developers to resolve them.',
      'Performing AI-powered testing with Playwright MCP and the Claude API, generating browser test scenarios from natural-language prompts.'
    ].forEach(function (s) { ul.appendChild(el('li', null, s)); });
    body.appendChild(tlRow('Sep 2025 – Now', 'Associate QA · Property Automate', ul));
    var edu = el('p', null, 'Annamalai University');
    body.appendChild(tlRow('2020 – 2025', 'MSc in Software Engineering', edu));
  }

  function renderAbout() {
    var body = infoOpen('about_me.exe');
    body.appendChild(el('p', 'info__sum', 'Software Test Engineer with 1+ year of experience in quality assurance across manual, functional, API, regression and mobile application testing. Skilled in test case design, requirement analysis, defect tracking and UI validation across development, QA and staging environments. Validates REST APIs with Postman and Swagger, builds UI automation with Python and Playwright, and performs AI-powered testing using Playwright MCP with the Claude API.'));
    var stats = el('div', 'stats');
    [['1,500+', 'test cases'], ['430+', 'defects'], ['60+', 'REST APIs'], ['4', 'modules']].forEach(function (s) {
      var d = el('div', 'stat');
      d.appendChild(el('b', null, s[0]));
      d.appendChild(el('span', null, s[1]));
      stats.appendChild(d);
    });
    body.appendChild(stats);
    var chips = el('div', 'chips');
    ['Attention to Detail', 'Analytical Thinking', 'Problem-Solving', 'Teamwork', 'Communication'].forEach(function (s) { chips.appendChild(el('span', 'chip', s)); });
    body.appendChild(chips);
    body.appendChild(el('p', 'info__sum', 'Chennai, India · MSc in Software Engineering, Annamalai University (2020 – 2025).')).style.marginTop = '18px';
  }

  function renderContact() {
    var body = infoOpen('contact.exe');
    var box = el('div', 'contact');
    function row(label, value, href) {
      var r = el('div', 'contact__row');
      r.appendChild(el('div', 'contact__label', label));
      var v = href ? el('a', 'contact__value', value) : el('div', 'contact__value', value);
      if (href) { v.href = href; if (href.indexOf('http') === 0) { v.target = '_blank'; v.rel = 'noopener'; } }
      r.appendChild(v);
      box.appendChild(r);
    }
    row('Email', 'Mugilanmugilan636@gmail.com', 'mailto:Mugilanmugilan636@gmail.com');
    row('Phone', '+91 9042290979', 'tel:+919042290979');
    row('LinkedIn', 'linkedin.com/in/mugilan-m-4b953527b', 'https://linkedin.com/in/mugilan-m-4b953527b');
    row('Location', 'Chennai, India');
    body.appendChild(box);
    var actions = el('div', 'btn-row');
    var dl = el('a', 'btn btn--primary', 'Download résumé');
    dl.href = 'Mugilan_Software_Tester.pdf';
    dl.download = 'Mugilan_Software_Tester.pdf';
    actions.appendChild(dl);
    body.appendChild(actions);
  }

  /* ---------- Events ---------- */
  document.addEventListener('click', function (e) {
    var v = e.target.closest && e.target.closest('[data-view]');
    if (v) { go(v.getAttribute('data-view')); return; }
  });
  $('logo').addEventListener('click', function () { go('main'); });
  $('list-close').addEventListener('click', function () { go('main'); });
  $('details-close').addEventListener('click', back);
  $('details-back').addEventListener('click', back);
  $('info-close').addEventListener('click', function () { go('main'); });
  $('menu-toggle').addEventListener('click', function () {
    var open = $('menu').hidden;
    $('menu').hidden = !open;
    this.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!$('menu').hidden) { $('menu').hidden = true; $('menu-toggle').setAttribute('aria-expanded', 'false'); return; }
      back();
    }
  });
  document.querySelectorAll('[data-scramble]').forEach(function (n) {
    var text = n.textContent;
    n.parentNode.addEventListener('mouseenter', function () { scramble(n, text); });
  });
  document.querySelectorAll('.hud__nav_btn').forEach(function (b) {
    b.addEventListener('mouseenter', function () { setProbe('probing ' + b.dataset.view + '...'); });
    b.addEventListener('mouseleave', function () { setProbe('idle'); });
  });

  /* ---------- 3D scene (own design: wireframe test-grid city) ---------- */
  var camTarget = { p: new Float32Array(CAMERAS.main.p), l: new Float32Array(CAMERAS.main.l) };
  var camCur = { p: new Float32Array(CAMERAS.main.p), l: new Float32Array(CAMERAS.main.l) };
  function setCamera(s) {
    var c = CAMERAS[s] || CAMERAS.main;
    camTarget.p.set(c.p);
    camTarget.l.set(c.l);
  }

  function startScene() {
    if (!window.THREE) { document.body.style.background = 'radial-gradient(circle at 50% 60%, #1a1500, #090909 70%)'; return; }
    var T = window.THREE;
    var host = $('scene');
    var renderer;
    try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (err) { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    host.appendChild(renderer.domElement);
    var scene = new T.Scene();
    scene.fog = new T.Fog(0x090909, 30, 95);
    var camera = new T.PerspectiveCamera(55, 1, 0.1, 200);

    var fill = new T.MeshBasicMaterial({ color: 0x0c0c0c });
    var edge = new T.LineBasicMaterial({ color: 0xffd116, transparent: true, opacity: 0.55 });
    var edgeHot = new T.LineBasicMaterial({ color: 0xffd116, transparent: true, opacity: 1 });
    var city = new T.Group();
    var hot = [];
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var x = -14; x <= 14; x++) {
      for (var z = -14; z <= 14; z++) {
        if (rnd() < 0.35) continue;
        var dist = Math.sqrt(x * x + z * z);
        var h = 0.6 + rnd() * rnd() * (dist < 8 ? 9 : 5);
        var g = new T.BoxGeometry(1.4, h, 1.4);
        var m = new T.Mesh(g, fill);
        m.position.set(x * 2.4, h / 2, z * 2.4);
        var isHot = rnd() < 0.06;
        var lines = new T.LineSegments(new T.EdgesGeometry(g), isHot ? edgeHot : edge);
        lines.position.copy(m.position);
        city.add(m); city.add(lines);
        if (isHot) hot.push(lines);
      }
    }
    scene.add(city);
    var grid = new T.GridHelper(150, 75, 0xffd116, 0x3a3000);
    grid.material.transparent = true; grid.material.opacity = 0.35;
    scene.add(grid);

    var mouse = { x: 0, y: 0 };
    window.addEventListener('pointermove', function (e) {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    });
    function resize() {
      var w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', resize);
    resize();

    var clock = new T.Clock();
    var running = true;
    document.addEventListener('visibilitychange', function () { running = !document.hidden; if (running) loop(); });
    function loop() {
      if (!running) return;
      requestAnimationFrame(loop);
      var t = clock.getElapsedTime();
      var k = reduce ? 1 : 0.04;
      for (var i = 0; i < 3; i++) {
        camCur.p[i] += (camTarget.p[i] - camCur.p[i]) * k;
        camCur.l[i] += (camTarget.l[i] - camCur.l[i]) * k;
      }
      var drift = reduce ? 0 : Math.sin(t * 0.15) * 1.5;
      camera.position.set(camCur.p[0] + mouse.x * 1.2 + drift, camCur.p[1] - mouse.y * 0.8, camCur.p[2]);
      camera.lookAt(camCur.l[0], camCur.l[1], camCur.l[2]);
      for (var j = 0; j < hot.length; j++) hot[j].material.opacity = 0.5 + 0.5 * Math.sin(t * 2 + j);
      renderer.render(scene, camera);
    }
    loop();
  }

  /* ---------- Start ---------- */
  startScene();
  boot(function () {
    state = 'main';
    hud.dataset.state = 'main';
    scramble($('title-line'), TITLES.main[0]);
    scramble($('title-sub'), TITLES.main[1]);
    $('nav').querySelectorAll('button').forEach(function (b) { b.tabIndex = 0; });
    setProbe('idle');
  });
})();
