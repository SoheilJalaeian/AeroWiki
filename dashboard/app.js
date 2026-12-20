'use strict';
const $ = selector => document.querySelector(selector);
const main = $('main');
const search = $('#search');
const repo = 'https://github.com/SoheilJalaeian/AeroWiki';
const { pages } = wiki;
const keys = Object.keys(pages);
const groups = {
  concepts: ['Concepts', 'book-open'],
  equations: ['Equations', 'sigma'],
  sources: ['Sources', 'library-big'],
  studies: ['Engineering studies', 'flask-conical'],
};
const views = {
  dashboard: ['Dashboard', 'layout-dashboard'],
  map: ['Knowledge map', 'network'],
  bookmarks: ['Bookmarks', 'bookmark'],
  library: ['Library', 'book-open'],
  ...groups,
  calculator: ['Lift calculator', 'calculator'],
  benchmark: ['Benchmark', 'chart-no-axes-combined'],
  roadmap: ['Study roadmap', 'route'],
};
const type = id => id.split('/')[0];
const entries = group => keys.filter(key => type(key) === group);
const escapeHTML = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const icon = (name, size = 19) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none"
  stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
  aria-hidden="true">${icons[name]}</svg>`;
const tool = (action, name, label) => `<button class="tool" data-action="${action}"
  aria-label="${label}" title="${label}">${icon(name)}</button>`;
const math = (tex, displayMode = false) => katex.renderToString(tex, {
  displayMode, output: 'mathml', throwOnError: false,
});
const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
const route = () => location.hash.slice(1) || 'dashboard';
let spotlight = 1;
let noticeTimer;
function notify(message) {
  $('#notice').textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { $('#notice').textContent = ''; }, 2300);
}
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem('aero.' + key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem('aero.' + key, JSON.stringify(value)); }
  catch { notify('Browser storage unavailable. Changes last until reload.'); }
}
const storedKeys = read('saved', []);
const saved = new Set(keys.filter(key => storedKeys.includes(key)));
const completed = new Set(read('progress', []));
let dark = read('dark', false);
function bookmark(id) {
  const active = saved.has(id);
  const label = active ? 'Remove bookmark' : 'Bookmark';
  return `<button class="tool bookmark" aria-pressed="${active}" data-bookmark="${id}"
    title="${label}" aria-label="${label} ${escapeHTML(pages[id].title)}">${icon('bookmark')}</button>`;
}
function sidebar() {
  const selected = type(route());
  const link = id => `<a href="#${id}" ${id === selected ? 'aria-current="page"' : ''}>
    ${icon(views[id][1])}${views[id][0]}</a>`;
  $('#sidebar').innerHTML = `
    <div class="brand"><a href="#dashboard"><img src="dashboard/logo.svg" alt="">AeroWiki</a>
      <span>v1.0</span>${tool('sidebar','x','Close navigation')}</div>
    <nav>
      ${link('dashboard')}${link('map')}${link('bookmarks')}
      <h2>Library</h2>${Object.keys(groups).map(link).join('')}
      <h2>Tools</h2>${link('calculator')}${link('benchmark')}${link('roadmap')}
    </nav>
    <a class="github" href="${repo}" target="_blank" rel="noopener">${icon('github')}GitHub repository ${icon('arrow-up-right',16)}</a>`;
}
function header() {
  document.documentElement.classList.toggle('dark', dark);
  const current = route();
  const parent = type(current);
  const section = own(views, parent) ? views[parent][0] : 'Dashboard';
  document.title = (own(pages, current) ? pages[current].title : section) + ' · AeroWiki';
  $('#bar').innerHTML = `${tool('sidebar','panel-left','Toggle navigation')}
    <span class="divider"></span>
    <div class="crumb"><a href="#dashboard">Workspace</a>${icon('chevron-right',15)}
    <a href="#${parent}">${section}</a></div>
    <button class="search-open" data-action="search">${icon('search',18)}<span>Search AeroWiki…</span><kbd>Ctrl K</kbd></button>
    ${tool('theme', dark ? 'sun' : 'moon', dark ? 'Use light theme' : 'Use dark theme')}`;
}
function dashboard() {
  return `<section class="hero">
    <div class="eyebrow">Aerospace engineering</div>
    <h1>Aerodynamics</h1>
    <p>Explore the physics of flight, from fluid flow to wing theory.</p>
    <div class="actions"><a class="primary" href="#library">Explore library ${icon('arrow-right',17)}</a>
    <a class="secondary" href="#roadmap">${icon('route',17)} Study roadmap</a></div>
  </section>
  <section class="stats" aria-label="Library overview">
    ${Object.entries(groups).map(([id,[name,symbol]]) => `<a class="card stat ${id}" href="#${id}">
      <span class="tile">${icon(symbol,24)}</span>
      <div><strong>${entries(id).length}</strong>${name}</div>${icon('arrow-up-right',17)}</a>`).join('')}
  </section>
  <div class="panels">
    <section class="card map">
      <div class="panel-title"><h2>Knowledge map</h2>
        <a class="tool" href="#map" aria-label="Expand knowledge map" title="Expand knowledge map">${icon('maximize-2',17)}</a>
      </div>${graph(false)}
    </section>
    <section class="card spotlight">
      <div class="panel-title"><h2>Equation spotlight</h2>
        <div class="switch">${tool('prev','chevron-left','Previous equation')}${tool('next','chevron-right','Next equation')}</div>
      </div>
      <div id="equation" aria-live="polite">${equationCard()}</div>
    </section>
  </div>
  <section class="card studies-list">
    <div class="panel-title"><h2>Engineering studies</h2><a class="link" href="#studies">View all ${icon('arrow-right',16)}</a></div>
    ${rows(entries('studies'))}
  </section>`;
}
const descriptions = {
  'lift-equation': 'Calculate lift from air density, flight speed, wing area and a whole-wing lift coefficient.',
  'drag-equation': 'Calculate drag using a coefficient paired with its stated reference area.',
  'dynamic-pressure': 'Relate fluid density and relative speed to the pressure scale used for aerodynamic forces.',
  'reynolds-number': 'Compare inertial and viscous effects at a chosen length and speed.',
  'mach-number': 'Compare the speed of a flow with the local speed of sound.',
  'bernoulli-equation': 'Relate pressure and speed along a streamline in steady, inviscid, constant-density flow.',
};
function equationCard() {
  const eq = entries('equations');
  const key = eq[spotlight];
  const page = pages[key];
  // Show the explicit force form; the article also gives the equivalent q form.
  const formula = page.formula.replace(/=qS[^=]*=/, '=');
  return `<a class="formula" href="#${key}" aria-label="Read ${page.title}">${math(formula, true)}</a>
    <div class="heading"><h3>${page.title}</h3>${bookmark(key)}</div>
    <p>${descriptions[key.split('/')[1]] || escapeHTML(page.summary)}</p>
    <div class="foot"><a class="link" href="#${key}">View equation ${icon('arrow-right',16)}</a>
      <span class="dots">${eq.map((id,i) => `<button data-slide="${i}" aria-label="${pages[id].title}" aria-pressed="${i === spotlight}"></button>`).join('')}</span>
    </div>`;
}

// Fixed positions keep the overview stable. Only links in the records draw edges.
const overview = [
  ['concepts/lift',270,112,'Lift',18],
  ['concepts/dynamic-pressure',147,67,'Dynamic pressure',11],
  ['concepts/drag',406,96,'Drag',13],
  ['concepts/airfoil-theory',185,178,'Airfoil theory',10],
  ['concepts/finite-wing-aerodynamics',338,179,'Finite wing',10],
  ['equations/lift-equation',268,25,'Lift equation',9],
  ['equations/drag-equation',390,26,'Drag equation',8],
  ['equations/dynamic-pressure',75,25,'',7],
  ['sources/nasa-glenn-dynamic-pressure',44,98,'',6],
  ['sources/nasa-glenn-lift-equation',201,16,'',5],
  ['sources/nasa-glenn-drag-equation',479,49,'',6],
  ['sources/mit-ocw-16-100-lecture-8',90,142,'MIT 16.100',8],
  ['sources/naca-tn-1270',437,174,'NACA TN 1270',8],
  ['sources/mit-ocw-16-100-lecture-15',77,207,'',6],
  ['concepts/boundary-layers',502,126,'',7],
  ['studies/wing-lift',259,218,'',7],
  ['studies/naca-tn-1270-lifting-line',382,221,'',6],
];
function linked(a,b) {
  return pages[a].links.includes(b) || pages[b].links.includes(a);
}
function neighbors(key) {
  return keys.filter(k => linked(key,k));
}
function graph(full, center = 'concepts/lift') {
  let positions = overview.filter(([key]) => own(pages, key));
  if (full) {
    const links = neighbors(center);
    positions = [[center, 300, 200, 'Selected', 21], ...links.map((id,i) => {
      const angle = 2 * Math.PI * i / links.length - Math.PI / 2;
      return [id, 300 + Math.cos(angle)*211, 200 + Math.sin(angle)*160, i+1, 14];
    })];
  }
  const lines = positions.map(([id,x,y],i) => positions.slice(i+1)
    .filter(([other]) => linked(id,other))
    .map(([other,u,v]) => `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" data-endpoints="${id} ${other}"/>`).join('')).join('');
  const nodes = positions.map(([key,x,y,label,r]) => {
    const title = escapeHTML(pages[key].title);
    const numbered = typeof label === 'number';
    return `<a href="#${key}" class="node ${type(key)}" aria-label="${title}" data-node="${key}" transform="translate(${x},${y})">
      <title>${title}</title><circle class="halo" r="${r+5}"/><circle r="${r}"/>
      <text y="${numbered ? 4 : r+17}" class="${numbered ? 'num' : ''}">${label}</text></a>`;
  }).join('');
  return `<div class="graph"><svg role="group" aria-label="Linked library pages" viewBox="${full ? '0 0 600 400' : '0 0 550 238'}">
    ${lines}${nodes}</svg></div><div class="legend">${Object.keys(groups).map(id =>
    `<span class="${id}">${id === 'studies' ? 'Studies' : groups[id][0]}</span>`).join('')}</div>`;
}
function mapView(key) {
  const selected = own(pages,key) ? key : 'concepts/lift';
  return `<h1>Knowledge map</h1><p class="intro">Choose a page to see its incoming and outgoing links. Select a node to read it.</p>
    <div class="card full-map"><section>
      <select aria-label="Center page" id="center">${Object.entries(groups).map(([id,[name]]) =>
      `<optgroup label="${name}">${entries(id).map(k => `<option value="${k}" ${selected===k?'selected':''}>${escapeHTML(pages[k].title)}</option>`).join('')}</optgroup>`).join('')}</select>
      ${graph(true,selected)}<a class="link" href="#${selected}">Read selected page ${icon('arrow-right',16)}</a>
    </section><section><h2>Linked pages</h2>
      ${neighbors(selected).map((k,i) => `<div class="neighbor ${type(k)}"><b>${i+1}</b>
        <a href="#${k}">${escapeHTML(pages[k].title)}</a>
        <a class="tool" href="#map/${k}" title="Center on this page" aria-label="Center on ${escapeHTML(pages[k].title)}">${icon('focus',17)}</a></div>`).join('')}
    </section></div>`;
}
function rows(ids) {
  return ids.map(key => `<div class="row ${type(key)}">
    <a href="#${key}"><span class="tile">${icon(groups[type(key)][1])}</span>
      <div><strong>${escapeHTML(pages[key].title)}</strong>
      <p>${escapeHTML(pages[key].summary)}</p></div></a>${bookmark(key)}</div>`).join('');
}
function matches(ids, query) {
  const words = query.toLowerCase().trim().split(/\s+/);
  const score = key => {
    const {title, summary, body} = pages[key];
    const part = [title, summary, body].map(x => x.toLowerCase());
    const ranks = words.map(word => part.findIndex(x => x.includes(word)));
    return ranks.includes(-1) ? -1 : ranks.reduce((a,b) => a + b,0);
  };
  return ids.map(id => [id,score(id)]).filter(([,rank]) => rank >= 0)
    .sort((a,b) => a[1]-b[1]).map(([id]) => id);
}
function library(id) {
  return `<h1>${views[id][0]}</h1>
    <div class="filters"><label class="field">${icon('search',18)}
      <input type="search" id="filter" aria-label="Filter pages" placeholder="Filter ${views[id][0].toLowerCase()}…"></label>
      <select id="sort" aria-label="Sort pages"><option>Index order</option><option>Title A–Z</option></select>
    </div>
    ${id === 'bookmarks' ? '' : `<div class="tabs">${['library', ...Object.keys(groups)].map(k =>
      `<a href="#${k}" class="${id===k?'active':''}">${k==='library'?'All':views[k][0]}</a>`).join('')}</div>`}
    <section class="card" id="results"></section>`;
}
function filterLibrary() {
  const id = route();
  const ids = id === 'bookmarks' ? [...saved] : id === 'library' ? keys : entries(id);
  const result = matches(ids, $('#filter').value);
  if ($('#sort').selectedIndex) result.sort((a,b) => pages[a].title.localeCompare(pages[b].title));
  $('#results').innerHTML = rows(result) || `<div class="empty">${!ids.length
    ? 'Use the bookmark icon on a page to save it here. <a class="link" href="#library">Explore library →</a>'
    : 'No matches. Try a different search.'}</div>`;
}
function openSearch() {
  search.innerHTML = `<label class="field">${icon('search')}<input type="search" autocomplete="off"
    aria-label="Search pages and tools" placeholder="Search pages and tools…" autofocus></label>
    ${tool('close','x','Close search')}<div id="hits"></div>`;
  const input = search.querySelector('input');
  input.oninput = () => {
    const q = input.value.trim();
    const tools = Object.keys(views).filter(id => (!q ? ['calculator','benchmark','roadmap'].includes(id) :
      views[id][0].toLowerCase().includes(q.toLowerCase())));
    const ids = tools.concat(matches(keys,q));
    $('#hits').innerHTML = ids.map(id => {
      const [label,symbol] = views[type(id)];
      return `<a class="hit ${type(id)}" href="#${id}">${icon(symbol,18)}
        ${escapeHTML(pages[id]?.title || label)}<small>${pages[id] ? label : 'Workspace'}</small></a>`;
    }).join('') || '<div class="empty">No matching pages or tools</div>';
    $('#hits').scrollTop = 0;
  };
  input.oninput();
  search.showModal();
  input.focus();
}
search.onkeydown = e => {
  const items = [search.querySelector('input'), ...search.querySelectorAll('a')];
  const i = items.indexOf(e.target);
  if (i === 0 && e.key === 'Enter') items[1]?.click();
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    items[(i+(e.key==='ArrowUp'?-1:1)+items.length)%items.length].focus();
  }
};
search.onclick = e => {
  if (e.target.closest('a') || e.target === search && !search.matches(':hover')) search.close();
};

// Protect TeX (including absolute-value bars in tables) from Markdown parsing.
function markdown(page) {
  const formulas = [];
  const source = page.body.replace(/^# .+\n/, '').replace(/(\$\$|\$)(.+?)\1/gs, (_,delimiter,tex) => {
    formulas.push([tex,delimiter.length === 2]);
    return `AEROMATH${formulas.length-1}END`;
  });
  const doc = DOMPurify.sanitize(marked.parse(source), {RETURN_DOM_FRAGMENT:true,
    FORBID_TAGS:['img','video','audio','source','style','form','input','button'], FORBID_ATTR:['style','id','name']});
  const base = new URL(page.path, 'https://wiki.invalid/');
  for (const a of doc.querySelectorAll('a[href]')) {
    const url = new URL(a.getAttribute('href'),base);
    if (url.origin === base.origin) {
      const path = url.pathname.slice(1);
      const target = keys.find(id => pages[id].path === path);
      if (target) { a.href = '#' + target; continue; }
      a.href = './' + path + url.hash;
    } else if (!['https:', 'http:'].includes(url.protocol)) {
      a.removeAttribute('href');
      continue;
    }
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }
  const container = document.createElement('div');
  container.append(doc);
  return container.innerHTML.replace(/AEROMATH(\d+)END/g, (_,i) => math(...formulas[i]));
}
function reader(key) {
  const page = pages[key];
  const group = type(key);
  const action = {'studies/wing-lift':'calculator','studies/naca-tn-1270-lifting-line':'benchmark','equations/lift-equation':'calculator'}[key];
  return `<article class="card ${group}">
    <div class="heading"><a class="link" href="#${group}">${icon('arrow-left',16)} ${groups[group][0]}</a>
      <div class="actions"><a class="tool" href="#map/${key}" title="Show connections" aria-label="Show connections">${icon('network')}</a>${bookmark(key)}</div></div>
    <h1>${escapeHTML(page.body.split('\n')[0].slice(2))}</h1>
    ${action ? `<a href="#${action}" class="primary">Open ${views[action][0].toLowerCase()} ${icon('arrow-right',16)}</a>` : ''}
    <div class="prose">${markdown(page)}</div>
    <a class="link" href="./${page.path}" target="_blank" rel="noopener">Markdown file ${icon('external-link',15)}</a>
  </article>`;
}

const fields = [
  ['density_kg_m3','Freestream density ρ','kg/m³'],
  ['speed_m_s','Relative speed V','m/s'],
  ['wing_reference_area_m2','Wing planform area S','m²'],
  ['whole_wing_lift_coefficient','Whole-wing coefficient C<sub>L</sub>','unitless'],
];
function calculator() {
  return `<h1>Lift calculator</h1><p class="intro">Explore the effect of a supplied whole-wing coefficient. The baseline values are illustrative.</p>
  <div class="panels calc">
    <section class="card"><div class="panel-title"><h2>Flow and wing inputs</h2>${tool('reset','rotate-ccw','Reset inputs')}</div>
      ${fields.map(([key,name,unit]) => `<label>${name}<span class="field"><input type="number" step="any" id="${key}"
        value="${wiki.inputs[key]}" required><span>${unit}</span></span></label>`).join('')}
    </section>
    <section class="card"><h2>Calculated lift</h2><div class="formula">${math(pages['equations/lift-equation'].formula,true)}</div>
      <div aria-live="polite" id="output"></div>
      <a class="link" href="#equations/lift-equation">Symbols and assumptions ${icon('arrow-right',15)}</a>
    </section>
  </div>
  <div class="card context">Lift is positive perpendicular to the freestream. The coefficient stays fixed as speed varies.
  Check its applicability to the geometry and flow regime. These outputs are physically unvalidated.
  <a class="link" href="#studies/wing-lift">Method and Python checks ${icon('arrow-right',15)}</a></div>`;
}
function updateLift() {
  const [rho, speed, area, cl] = fields.map(([id]) => $('#'+id).valueAsNumber);
  const q = 0.5*rho*speed**2;
  const lift = q*area*cl;
  const output = $('#output');
  if (!(rho>0 && area>0 && speed>=0 && [lift,q,lift*1.21].every(Number.isFinite))) {
    output.textContent = 'Enter finite values. Density and area must be positive and speed cannot be negative. Check for overflow.';
    return;
  }
  const fmt = n => n.toLocaleString('en-US', {maximumSignificantDigits:7});
  output.innerHTML = `<strong>${fmt(lift)} N</strong>
    <p>Dynamic pressure · ${fmt(q)} Pa</p><h3>Speed sensitivity</h3>
    ${[0.9,1,1.1].map(f => `<div class="sensitivity"><span>${fmt(speed*f)} m/s</span>
      <i style="width:${lift ? f*f*35 : 0}%"></i>${fmt(lift*f*f)} N</div>`).join('')}`;
}
const metrics = {
  cl_max: ['Maximum lift coefficient','unitless'],
  lift_curve_slope_per_deg: ['Lift-curve slope','per degree'],
  zero_lift_angle_deg: ['Zero-lift angle','degrees'],
};
function benchmark() {
  return `<h1>NACA TN 1270 benchmark</h1>
    <p class="intro">Compare the report’s generalized lifting-line calculations with its smooth-wing wind-tunnel measurements.</p>
    <div class="card bench">
      <select aria-label="Comparison metric" id="metric">${Object.entries(metrics).map(([k,[name,unit]]) =>
        `<option value="${k}">${name} (${unit})</option>`).join('')}</select>
      <div id="comparison"></div>
    </div>
    <div class="card context">This retrospective comparison uses rounded values in Table II. The report gives no measurement uncertainty in that table. Independent physical validation remains open.
      <a class="link" href="#studies/naca-tn-1270-lifting-line">Review the audit ${icon('arrow-right',15)}</a>
      <a class="link" href="#sources/naca-tn-1270">Source note and original PDF ${icon('arrow-right',15)}</a></div>`;
}
function compare() {
  const metric = $('#metric').value;
  const angle = metric === 'zero_lift_angle_deg';
  const suffix = angle ? '°' : '%';
  const summary = wiki.audit.summary[metric];
  const error = metric + (angle ? '_signed_difference_deg' : '_signed_percent_error');
  $('#comparison').innerHTML = `<div class="metrics">${[['Mean absolute',summary.mean_absolute],['Maximum absolute',summary.maximum_absolute],['Root mean square',summary.root_mean_square]]
    .map(([label,n])=>`<div>${label}<strong>${n.toFixed(2)}${suffix}</strong></div>`).join('')}</div>
    <p>Discrepancy = published calculation − experiment${angle ? ' (degrees)' : ', expressed as a percentage of the experiment'}.</p>
    <div class="scroll"><table><thead><tr><th>Wing</th><th>Calculation</th><th>Experiment</th><th>Discrepancy</th></tr></thead><tbody>
    ${wiki.measurements.map(row => {
      const diff = wiki.audit.comparisons.find(c => c.wing===row.wing)[error];
      return `<tr><th>${escapeHTML(row.wing)}</th><td>${row.generalized_calculation[metric]}</td>
        <td>${row.experiment[metric]}</td><td>${diff>0?'+':''}${diff.toFixed(2)}${suffix}</td></tr>`;
    }).join('')}</tbody></table></div>`;
}
const steps = [
  ['Flow foundations','fluid-properties-and-continuum','conservation-of-mass','conservation-of-momentum'],
  ['Pressure and similarity','bernoulli-equation','dynamic-pressure','reynolds-number','mach-number'],
  ['Aerodynamic forces','lift','drag','boundary-layers'],
  ['Wings','airfoil-theory','finite-wing-aerodynamics'],
  ['Practice','equations/lift-equation','studies/wing-lift','studies/naca-tn-1270-lifting-line'],
];
function roadmap() {
  return `<h1>Study roadmap</h1><p class="intro">A suggested reading order. Check off each stage as you go. Reading progress is saved in this browser and does not assess mastery.</p>
    <section class="card roadmap"><div class="heading"><h2 id="progress">${completed.size} of ${steps.length} stages read</h2>
      <progress max="${steps.length}" value="${completed.size}"></progress></div>
    ${steps.map(([title,...ids],i) => `<div class="stage"><label><input type="checkbox" data-stage="${i}" ${completed.has(i)?'checked':''}>
      ${i+1}. ${title}</label>
      <div>${ids.map(id=>id.includes('/')?id:'concepts/'+id).map(key=>
      `<a href="#${key}">${escapeHTML(pages[key].title)}</a>`).join('')}</div></div>`).join('')}</section>`;
}

function render() {
  document.body.classList.remove('show-menu');
  search.close();
  sidebar();
  header();
  const id = route();
  const libraryPage = own(groups,id) || ['library','bookmarks'].includes(id);
  if (own(pages,id)) main.innerHTML = reader(id);
  else if (libraryPage) {
    main.innerHTML = library(id);
    $('#filter').oninput = $('#sort').onchange = filterLibrary;
    filterLibrary();
  } else if (id==='calculator') {
    main.innerHTML = calculator();
    for (const input of main.querySelectorAll('input')) input.oninput = updateLift;
    updateLift();
  } else if (id==='benchmark') {
    main.innerHTML = benchmark();
    $('#metric').onchange = compare;
    compare();
  } else if (id==='roadmap') main.innerHTML = roadmap();
  else if (type(id)==='map') {
    main.innerHTML = mapView(id.slice(4));
    $('#center').onchange = e => location.hash = 'map/' + e.target.value;
  } else main.innerHTML = dashboard();
  for (const node of document.querySelectorAll('[data-node]')) {
    const highlight = active => {
      for (const line of document.querySelectorAll('[data-endpoints]')) {
        line.classList.toggle('highlight',active && line.dataset.endpoints.split(' ').includes(node.dataset.node));
      }
    };
    node.onmouseenter = node.onfocus = () => highlight(true);
    node.onmouseleave = node.onblur = () => highlight(false);
  }
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
}
document.addEventListener('click', e => {
  if (e.target.closest('#shade, #sidebar a')) document.body.classList.remove('show-menu');
  const button = e.target.closest('button');
  if (!button) return;
  const {action, bookmark:id, slide} = button.dataset;
  if (action==='sidebar') document.body.classList.toggle(matchMedia('(max-width: 960px)').matches ? 'show-menu' : 'collapsed');
  if (action==='theme') { dark=!dark; save('dark',dark); header(); }
  if (action==='search') openSearch();
  if (action==='close') search.close();
  if (action==='reset') {
    for (const [id] of fields) $('#'+id).value = wiki.inputs[id];
    updateLift();
  }
  if (id) {
    if (saved.has(id)) saved.delete(id); else saved.add(id);
    notify(saved.has(id)?'Bookmark added':'Bookmark removed');
    save('saved',[...saved]);
    if (route()==='bookmarks') filterLibrary();
    else button.outerHTML = bookmark(id);
  }
  if (slide !== undefined || ['prev','next'].includes(action)) {
    const count = entries('equations').length;
    spotlight = slide === undefined ? (spotlight + (action==='next'?1:-1) + count)%count : Number(slide);
    $('#equation').innerHTML = equationCard();
  }
});
document.addEventListener('change',e => {
  if (!e.target.matches('[data-stage]')) return;
  const stage = Number(e.target.dataset.stage);
  if (e.target.checked) completed.add(stage); else completed.delete(stage);
  save('progress',[...completed]);
  $('progress').value = completed.size;
  $('#progress').textContent = `${completed.size} of ${steps.length} stages read`;
});
document.addEventListener('keydown',e => {
  if (e.key==='Escape') document.body.classList.remove('show-menu');
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase()==='k') {
    e.preventDefault();
    if (!search.open) openSearch();
  }
});
window.onhashchange = render;
render();
