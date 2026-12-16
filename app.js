const PRESETS = [
  {
    id: 'maritime',
    name: 'Maritime & Logistics',
    sub: 'AIS fleets, ports, chokepoints & supply routes',
    brand: 'Aegis Maritime & Freight Room',
    scope: 'corridor',
    modules: ['ais_ships', 'adsb_air', 'compound_alerts', 'webhooks', 'private_rag'],
    kpis: [['TRACKED VESSELS', '1,420 AIS'], ['CHOKEPOINT RISK', 'HORMUZ / SUEZ'], ['DISPATCH SLA', '< 90 SEC']]
  },
  {
    id: 'legal',
    name: 'AI & Legal Compliance',
    sub: '60 jurisdictions, court precedents & evidence bundles',
    brand: 'LexSovereign Compliance Desk',
    scope: 'globe',
    modules: ['private_rag', 'court_pdf', 'mcp_server', 'sso_rbac'],
    kpis: [['JURISDICTIONS', '60 STATUTES'], ['CASE PRECEDENTS', '90+ LOCKED'], ['AUDIT HASHING', 'SHA-256']]
  },
  {
    id: 'city',
    name: 'City & Transit Ops',
    sub: 'Urban corridors, fleet routing & incident sensors',
    brand: 'MetroOps London Command',
    scope: 'city',
    modules: ['private_sql', 'firms_disasters', 'compound_alerts', 'webhooks'],
    kpis: [['CITY CORRIDORS', '18 ARTERIAL'], ['ACTIVE FLEET', '340 UNITS'], ['RESPONSE SLA', '< 45 SEC']]
  },
  {
    id: 'energy',
    name: 'Energy & Critical Infra',
    sub: 'Refineries, subsea cables, fires & outage alerts',
    brand: 'Helios Grid & Pipeline Monitor',
    scope: 'corridor',
    modules: ['firms_disasters', 'satellites', 'compound_alerts', 'private_sql'],
    kpis: [['MONITORED ASSETS', '105 HUBS'], ['THERMAL SENSORS', 'FIRMS 24H'], ['GRID WATCH', 'IODA / BGP']]
  },
  {
    id: 'markets',
    name: 'Macro & Hedge Desk',
    sub: 'Geopolitics + OHLC markets, VIPs & sanction shifts',
    brand: 'Meridian Macro Intelligence',
    scope: 'globe',
    modules: ['adsb_air', 'mcp_server', 'compound_alerts', 'private_rag'],
    kpis: [['ASSET FEEDS', 'OHLC + FX'], ['CATALYST STREAM', '24/7 OSINT'], ['AGENT ACCESS', 'MCP v1.1']]
  },
  {
    id: 'custom',
    name: 'Custom / Unrelated Build',
    sub: 'Bespoke domain, private schema & workflows',
    brand: 'Custom Spatial Operations Hub',
    scope: 'city',
    modules: ['private_sql', 'private_rag', 'webhooks', 'sso_rbac'],
    kpis: [['CONNECTOR MODE', 'BESPOKE SQL/API'], ['DEPLOYMENT', 'SINGLE-TENANT'], ['PILOT BUILD', '2–4 WEEKS']]
  }
];

const SCOPES = [
  { id: 'globe', name: 'Global 3D Globe', sub: 'Worldwide 60fps tactical sphere' },
  { id: 'corridor', name: 'Regional Corridor', sub: 'Straits, borders & shipping lanes' },
  { id: 'city', name: 'City / Site Grid', sub: 'Metro roads, depots & facilities' }
];

const MODULE_GROUPS = [
  {
    label: 'Live Telemetry & Data Connectors',
    items: [
      { id: 'satellites', label: 'Orbital Satellites' },
      { id: 'adsb_air', label: 'ADS-B Aircraft' },
      { id: 'ais_ships', label: 'AIS Ships & Ports' },
      { id: 'firms_disasters', label: 'Fires & Disasters' },
      { id: 'private_sql', label: 'Private SQL / ERP Connector' }
    ]
  },
  {
    label: 'AI Intelligence & Evidentiary Exports',
    items: [
      { id: 'private_rag', label: 'Citation-Locked Private RAG' },
      { id: 'compound_alerts', label: 'Compound Layer Triggers' },
      { id: 'mcp_server', label: 'Authenticated MCP Server' },
      { id: 'court_pdf', label: 'SHA-256 Court PDF Dossiers' }
    ]
  },
  {
    label: 'Automation & Enterprise Security',
    items: [
      { id: 'webhooks', label: 'Telegram / Slack Webhooks' },
      { id: 'sso_rbac', label: 'SSO / SAML & Role Audit' }
    ]
  }
];

const SWATCHES = ['#00f5ff', '#10b981', '#f97316', '#a855f7', '#38bdf8'];

const state = {
  presetId: 'maritime',
  scope: 'corridor',
  modules: new Set(['ais_ships', 'adsb_air', 'compound_alerts', 'webhooks', 'private_rag']),
  brandName: 'Aegis Maritime & Freight Room',
  hosting: 'Dedicated AWS / GCP VPC',
  accent: '#00f5ff',
  theme: 'dark',
  customDomain: '',
  customEntities: ''
};

function renderControls() {
  const presetGrid = document.getElementById('preset-grid');
  presetGrid.innerHTML = '';
  PRESETS.forEach((p) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `preset-btn${state.presetId === p.id ? ' active' : ''}`;
    btn.innerHTML = `<strong>${p.name}</strong><span>${p.sub}</span>`;
    btn.onclick = () => {
      state.presetId = p.id;
      state.scope = p.scope;
      state.modules = new Set(p.modules);
      state.brandName = p.brand;
      document.getElementById('brand-name').value = p.brand;
      document.getElementById('custom-industry-box').classList.toggle('hidden', p.id !== 'custom');
      renderAll();
    };
    presetGrid.appendChild(btn);
  });

  const scopeRow = document.getElementById('scope-row');
  scopeRow.innerHTML = '';
  SCOPES.forEach((sc) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `preset-btn${state.scope === sc.id ? ' active' : ''}`;
    btn.innerHTML = `<strong>${sc.name}</strong><span>${sc.sub}</span>`;
    btn.onclick = () => {
      state.scope = sc.id;
      renderAll();
    };
    scopeRow.appendChild(btn);
  });

  const modBox = document.getElementById('modules-container');
  modBox.innerHTML = '';
  MODULE_GROUPS.forEach((grp) => {
    const wrap = document.createElement('div');
    const lbl = document.createElement('div');
    lbl.className = 'mod-group-label';
    lbl.textContent = grp.label;
    wrap.appendChild(lbl);
    const chips = document.createElement('div');
    chips.className = 'mod-chips';
    grp.items.forEach((m) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `mod-chip${state.modules.has(m.id) ? ' active' : ''}`;
      chip.textContent = m.label;
      chip.onclick = () => {
        if (state.modules.has(m.id)) state.modules.delete(m.id);
        else state.modules.add(m.id);
        renderAll();
      };
      chips.appendChild(chip);
    });
    wrap.appendChild(chips);
    modBox.appendChild(wrap);
  });

  const swatchRow = document.getElementById('swatch-row');
  swatchRow.innerHTML = '<span class="mini-label">Accent:</span>';
  SWATCHES.forEach((hex) => {
    const sw = document.createElement('button');
    sw.type = 'button';
    sw.className = `swatch-btn${state.accent === hex ? ' active' : ''}`;
    sw.style.background = hex;
    sw.onclick = () => {
      state.accent = hex;
      document.documentElement.style.setProperty('--accent', hex);
      document.documentElement.style.setProperty('--accent-soft', `${hex}24`);
      renderAll();
    };
    swatchRow.appendChild(sw);
  });
}

function buildMarkdownSpec() {
  const preset = PRESETS.find((p) => p.id === state.presetId) || PRESETS[0];
  const scope = SCOPES.find((s) => s.id === state.scope) || SCOPES[0];
  const modLabels = MODULE_GROUPS.flatMap((g) => g.items).filter((i) => state.modules.has(i.id)).map((i) => i.label);
  const needsEnterprise = state.modules.has('sso_rbac') || state.modules.has('private_sql') || state.hosting !== 'SovDash Managed Single-Tenant';
  return [
    `# ${state.brandName} — SovDash Architecture Specification`,
    `- **Blueprint:** ${preset.name}${state.presetId === 'custom' && state.customDomain ? ` (${state.customDomain})` : ''}`,
    ...(state.presetId === 'custom' && state.customEntities ? [`- **Tracked Entities:** ${state.customEntities}`] : []),
    `- **Spatial Engine:** ${scope.name}`,
    `- **Hosting Model:** ${state.hosting}`,
    `- **Theme & Accent:** ${state.theme === 'light' ? 'Editorial Light' : 'Obsidian Dark'} (${state.accent})`,
    `- **Enabled Modules (${modLabels.length}):** ${modLabels.join(', ') || 'Core Viewer'}`,
    `- **Recommended Rollout:** ${needsEnterprise ? 'Production Build (6–10 Weeks)' : 'Pilot Room (2–4 Weeks)'}`
  ].join('\n');
}

function renderPreviewSummary() {
  const preset = PRESETS.find((p) => p.id === state.presetId) || PRESETS[0];
  const scope = SCOPES.find((s) => s.id === state.scope) || SCOPES[0];
  document.getElementById('pv-title').textContent = state.brandName || preset.brand;
  document.getElementById('pv-scope-chip').textContent = scope.id.toUpperCase();

  const tagsEl = document.getElementById('pv-overlay-tags');
  tagsEl.innerHTML = '';
  const allMods = MODULE_GROUPS.flatMap((g) => g.items).filter((i) => state.modules.has(i.id));
  allMods.forEach((m) => {
    const s = document.createElement('span');
    s.className = 'pv-tag';
    s.textContent = m.label;
    tagsEl.appendChild(s);
  });

  const kpiEl = document.getElementById('pv-kpi-strip');
  kpiEl.innerHTML = '';
  preset.kpis.forEach(([k, v]) => {
    const d = document.createElement('div');
    d.className = 'pv-kpi';
    d.innerHTML = `<div class="pv-kpi-l">${k}</div><div class="pv-kpi-v">${v}</div>`;
    kpiEl.appendChild(d);
  });

  const needsProd = state.modules.size >= 5 || state.modules.has('sso_rbac') || state.hosting === 'Air-Gapped On-Premise';
  document.getElementById('pv-timeline').textContent = needsProd ? '6–10 WEEKS (PRODUCTION)' : '2–4 WEEKS (PILOT)';

  const customNote = state.presetId === 'custom' && state.customDomain
    ? ` tailored for <strong>${state.customDomain}</strong>${state.customEntities ? ` monitoring <strong>${state.customEntities}</strong>` : ''}`
    : '';
  document.getElementById('pv-spec-summary').innerHTML =
    `Configured <strong>${scope.name}</strong> workspace deployed on <strong>${state.hosting}</strong>${customNote}, fusing <strong>${allMods.length} active modules</strong> with zero external AI data leakage.`;

  const reqLink = document.getElementById('request-build-link');
  const qs = new URLSearchParams({
    room: state.brandName || preset.brand,
    preset: preset.name,
    scope: scope.name,
    hosting: state.hosting
  });
  reqLink.href = `https://sovdash.com/enterprise.html?${qs.toString()}`;
}

function renderAll() {
  renderControls();
  renderPreviewSummary();
}

// Animated Tactical Canvas Preview
let animT = 0;
function drawPreviewCanvas() {
  const canvas = document.getElementById('pv-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  animT += 0.025;

  ctx.clearRect(0, 0, w, h);
  const isLight = state.theme === 'light';
  ctx.fillStyle = isLight ? '#f8fafc' : '#060a13';
  ctx.fillRect(0, 0, w, h);

  // Subtle spatial grid
  ctx.strokeStyle = isLight ? 'rgba(15,23,42,0.07)' : 'rgba(148,163,184,0.10)';
  ctx.lineWidth = 1;
  for (let x = 26; x < w; x += 36) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 26; y < h; y += 36) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  const cx = w / 2;
  const cy = h / 2;
  const acc = state.accent;

  if (state.scope === 'globe') {
    const r = 82;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = isLight ? 'rgba(14,165,233,0.10)' : 'rgba(0,245,255,0.06)';
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = acc;
    ctx.stroke();

    // Longitude ellipses rotating
    for (let i = 0; i < 4; i++) {
      const rx = Math.max(8, Math.abs(Math.cos(animT * 0.4 + i * 0.78)) * r);
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, r, 0, 0, Math.PI * 2);
      ctx.strokeStyle = isLight ? 'rgba(15,23,42,0.12)' : 'rgba(148,163,184,0.18)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    if (state.modules.has('satellites')) {
      const sx = cx + Math.cos(animT) * 112;
      const sy = cy + Math.sin(animT) * 42;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 112, 42, -0.25, 0, Math.PI * 2);
      ctx.strokeStyle = `${acc}55`;
      ctx.stroke();
      ctx.beginPath(); ctx.arc(sx, sy, 4.5, 0, Math.PI * 2); ctx.fillStyle = '#38bdf8'; ctx.fill();
    }
  } else if (state.scope === 'corridor') {
    // Shipping / energy corridor curves & chokepoints
    ctx.beginPath();
    ctx.moveTo(35, 175);
    ctx.bezierCurveTo(160, 120, 320, 165, 485, 65);
    ctx.strokeStyle = acc;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(45, 70);
    ctx.bezierCurveTo(190, 95, 310, 50, 470, 175);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    // City / tactical arterial street & hub grid
    ctx.strokeStyle = acc;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, 120); ctx.lineTo(480, 120);
    ctx.moveTo(260, 20); ctx.lineTo(260, 220);
    ctx.stroke();
    ctx.strokeStyle = isLight ? 'rgba(15,23,42,0.2)' : 'rgba(148,163,184,0.32)';
    ctx.strokeRect(110, 52, 300, 136);
  }

  // Animated tracking nodes
  const nodes = [
    { x: 145 + Math.sin(animT) * 18, y: 118 + Math.cos(animT * 0.7) * 10, c: '#ef4444' },
    { x: 262 + Math.cos(animT * 0.9) * 26, y: 92 + Math.sin(animT) * 12, c: acc },
    { x: 378 - Math.sin(animT * 0.8) * 14, y: 146 + Math.cos(animT) * 8, c: '#10b981' },
    { x: 205, y: 162, c: '#f59e0b' }
  ];
  nodes.forEach((n, idx) => {
    const pulse = 7 + ((animT * 6 + idx * 3) % 10);
    ctx.beginPath();
    ctx.arc(n.x, n.y, pulse, 0, Math.PI * 2);
    ctx.strokeStyle = `${n.c}44`;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(n.x, n.y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = n.c;
    ctx.fill();
  });

  requestAnimationFrame(drawPreviewCanvas);
}

// Bind static controls
document.getElementById('brand-name').addEventListener('input', (e) => {
  state.brandName = e.target.value;
  renderPreviewSummary();
});
document.getElementById('hosting-mode').addEventListener('change', (e) => {
  state.hosting = e.target.value;
  renderPreviewSummary();
});
document.getElementById('custom-domain-input').addEventListener('input', (e) => {
  state.customDomain = e.target.value;
  renderPreviewSummary();
});
document.getElementById('custom-entities-input').addEventListener('input', (e) => {
  state.customEntities = e.target.value;
  renderPreviewSummary();
});
document.getElementById('theme-dark-btn').onclick = () => {
  state.theme = 'dark';
  document.body.setAttribute('data-theme', 'dark');
  document.getElementById('theme-dark-btn').classList.add('active');
  document.getElementById('theme-light-btn').classList.remove('active');
  renderPreviewSummary();
};
document.getElementById('theme-light-btn').onclick = () => {
  state.theme = 'light';
  document.body.setAttribute('data-theme', 'light');
  document.getElementById('theme-light-btn').classList.add('active');
  document.getElementById('theme-dark-btn').classList.remove('active');
  renderPreviewSummary();
};
document.getElementById('copy-spec-btn').onclick = () => {
  const spec = buildMarkdownSpec();
  if (navigator.clipboard) {
    navigator.clipboard.writeText(spec);
    const btn = document.getElementById('copy-spec-btn');
    btn.textContent = 'Copied Spec ✓';
    setTimeout(() => { btn.textContent = 'Copy Architecture Spec (MD)'; }, 1800);
  }
};

renderAll();
drawPreviewCanvas();
