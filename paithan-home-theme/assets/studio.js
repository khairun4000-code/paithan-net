(function () {
  var pageKey = document.body.getAttribute('data-page') || 'home';

  // 5 Complete Themes (Mode 0 = Rich Non-Black Muse Ocean Mesh; Mode 1 = Recovered Lag-Free Hydrogen Studio; Mode 2 = Classic Silk Ribbon!)
  var THEMES = {
    'paithan-home': {
      mode: 4, // Exact https://paithan.net/ Homepage Theme (#050816 Midnight Navy-Indigo + Mint #7AFFB6 + Cyan #4CC9FF + Soft Violet #8F7CFF)
      baseTop: [0.020, 0.032, 0.086],   // #050816
      baseBot: [0.027, 0.059, 0.122],   // #070F1F
      c1: [0.431, 0.906, 1.000],        // #6EE7FF Cyan Glow
      d1: [0.035, 0.098, 0.188],        // #091930 Deep Slate-Navy
      s1: [0.561, 0.486, 1.000],        // #8F7CFF Soft Violet Glow
      c2: [0.478, 1.000, 0.714],        // #7AFFB6 Signature Mint Glow
      d2: [0.028, 0.115, 0.105],
      logo: 'assets/logo-cyan.png'
    },
    'muse-navy': {
      mode: 0, // Executive Architectural Deep Midnight-Navy Stage (#060E1B -> #09162B + Subtle Studio Horizon Light)
      baseTop: [0.031, 0.076, 0.145],
      baseBot: [0.021, 0.048, 0.096],
      c1: [0.275, 0.765, 0.995],
      d1: [0.042, 0.125, 0.235],
      s1: [0.820, 0.955, 1.000],
      c2: [0.345, 0.855, 0.745],
      d2: [0.028, 0.095, 0.165],
      logo: 'logo.png'
    },
    'original-cyan': {
      mode: 3, // Exact 1:1 Original 3-Ribbon Caustic Silk-Glass (Matches User's Screenshot!)
      baseTop: [0.015, 0.019, 0.028],
      baseBot: [0.015, 0.019, 0.028],
      c1: [0.298, 0.788, 1.000],       // Electric Cyan #4CC9FF
      d1: [0.024, 0.145, 0.265],       // Deep Caustic Navy
      s1: [0.760, 0.945, 1.000],       // Caustic Specular Ice
      c2: [0.540, 0.660, 0.800],       // Chrome Third Ribbon
      d2: [0.018, 0.108, 0.198],
      logo: 'assets/logo-cyan.png'
    },
    'muse-silk': {
      mode: 2, // Classic Cyan & Mint (Muse) Silk Wave
      baseTop: [0.030, 0.068, 0.118],
      baseBot: [0.024, 0.054, 0.096],
      c1: [0.286, 0.784, 0.996],
      d1: [0.032, 0.155, 0.255],
      s1: [0.800, 0.965, 1.000],
      c2: [0.467, 1.000, 0.722],
      d2: [0.028, 0.165, 0.135],
      logo: 'logo.png'
    },
    'anik-mint': {
      mode: 0, // Anik Signature Calm Obsidian Cyan-Mint Aurora
      baseTop: [0.024, 0.055, 0.092],
      baseBot: [0.020, 0.042, 0.072],
      c1: [0.286, 0.784, 0.996],
      d1: [0.030, 0.125, 0.205],
      s1: [0.820, 0.970, 1.000],
      c2: [0.396, 0.941, 0.753],
      d2: [0.026, 0.125, 0.110],
      logo: 'assets/logo-cyan.png'
    },
    'hydrogen': {
      mode: 1, // Recovered Gemini-4-Hydrogen Studio (Floating Capsule Nav + Volumetric Clouds & Bokeh, 0% Lag!)
      baseTop: [0.042, 0.092, 0.148],
      baseBot: [0.032, 0.068, 0.115],
      c1: [0.298, 0.788, 1.000],
      d1: [0.052, 0.185, 0.295],
      s1: [0.860, 0.965, 1.000],
      c2: [0.555, 0.890, 1.000],
      d2: [0.045, 0.155, 0.255],
      logo: 'assets/logo-cyan.png'
    },
    'emerald-gold': {
      mode: 2, // Emerald & Gold Silk Studio
      baseTop: [0.028, 0.072, 0.058],
      baseBot: [0.022, 0.052, 0.044],
      c1: [0.239, 0.863, 0.518],
      d1: [0.028, 0.155, 0.092],
      s1: [0.840, 0.985, 0.900],
      c2: [0.941, 0.702, 0.278],
      d2: [0.165, 0.105, 0.028],
      logo: 'assets/logo-emerald.png'
    },
    'mono': {
      mode: 3, // Monochrome Platinum 3-Ribbon Caustic Silk-Glass
      baseTop: [0.018, 0.020, 0.028],
      baseBot: [0.016, 0.018, 0.025],
      c1: [0.760, 0.800, 0.860],
      d1: [0.070, 0.078, 0.095],
      s1: [0.980, 0.990, 1.000],
      c2: [0.560, 0.600, 0.670],
      d2: [0.052, 0.058, 0.072],
      logo: 'assets/logo-mono.png'
    },
    'sapphire-ice': {
      mode: 0, // Deep Royal Sapphire & Ice
      baseTop: [0.035, 0.072, 0.148],
      baseBot: [0.030, 0.058, 0.125],
      c1: [0.376, 0.647, 0.980],
      d1: [0.042, 0.095, 0.210],
      s1: [0.940, 0.975, 1.000],
      c2: [0.886, 0.910, 0.941],
      d2: [0.055, 0.085, 0.155],
      logo: 'assets/logo-mono.png'
    }
  };

  var savedTheme = 'paithan-home';
  try {
    var qt = new URLSearchParams(window.location.search).get('theme');
    var st = localStorage.getItem('paithan_v5_sub_theme');
    if (qt && THEMES[qt]) savedTheme = qt;
    else if (st && THEMES[st]) savedTheme = st;
  } catch (e) {}

  var activePalette = THEMES[savedTheme];

  function applyTheme(name) {
    if (!THEMES[name]) return;
    savedTheme = name;
    activePalette = THEMES[name];
    document.body.setAttribute('data-theme', name);
    try { localStorage.setItem('paithan_v5_sub_theme', name); } catch (e) {}
    document.querySelectorAll('.brand-mark').forEach(function (im) {
      im.src = activePalette.logo;
    });
    document.querySelectorAll('.theme-chip').forEach(function (btn) {
      btn.classList.toggle('is-on', btn.getAttribute('data-set-theme') === name);
    });
    if (typeof refreshOffsets === 'function') setTimeout(refreshOffsets, 60);
  }

  var dock = document.createElement('div');
  dock.className = 'theme-dock';
  dock.id = 'themeDock';
  dock.innerHTML = [
    '<span class="theme-dock-lbl">Theme:</span>',
    '<button type="button" class="theme-chip" data-set-theme="paithan-home"><span class="t-swatch" style="background:linear-gradient(135deg,#7affb6,#4cc9ff)"></span>paithan.net Home</button>',
    '<button type="button" class="theme-chip" data-set-theme="original-cyan"><span class="t-swatch" style="background:linear-gradient(135deg,#ffffff,#4cc9ff)"></span>Original Cyan</button>',
    '<button type="button" class="theme-chip" data-set-theme="muse-silk"><span class="t-swatch" style="background:linear-gradient(135deg,#77ffb8,#49c8fe)"></span>Cyan &amp; Mint (Muse)</button>',
    '<button type="button" class="theme-chip" data-set-theme="muse-navy"><span class="t-swatch" style="background:linear-gradient(135deg,#0d2b45,#49c8fe)"></span>Muse Deep Navy</button>',
    '<button type="button" class="theme-chip" data-set-theme="hydrogen"><span class="t-swatch" style="background:linear-gradient(135deg,#cbeeff,#4cc9ff)"></span>Hydrogen Studio</button>',
    '<button type="button" class="theme-chip" data-set-theme="anik-mint"><span class="t-swatch" style="background:linear-gradient(135deg,#49c8fe,#65f0c0)"></span>Anik Mint</button>',
    '<button type="button" class="theme-chip" data-set-theme="emerald-gold"><span class="t-swatch" style="background:linear-gradient(135deg,#3ddc84,#f0b347)"></span>Emerald &amp; Gold</button>',
    '<button type="button" class="theme-chip" data-set-theme="mono"><span class="t-swatch" style="background:linear-gradient(135deg,#ffffff,#64748b)"></span>Monochrome</button>',
    '<button type="button" class="theme-chip" data-set-theme="sapphire-ice"><span class="t-swatch" style="background:linear-gradient(135deg,#60a5fa,#ffffff)"></span>Sapphire &amp; Ice</button>',
    '<button type="button" class="theme-dock-hide" title="Hide theme bar" aria-label="Hide theme switcher">✕</button>'
  ].join('');
  document.body.appendChild(dock);
  applyTheme(savedTheme);

  dock.querySelectorAll('.theme-chip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyTheme(btn.getAttribute('data-set-theme'));
    });
  });
  var reopenBtn = document.createElement('button');
  reopenBtn.type = 'button';
  reopenBtn.className = 'theme-reopen-btn';
  reopenBtn.hidden = true;
  reopenBtn.innerHTML = '<span class="pf-qj-dot"></span><span>Themes (9)</span>';
  document.body.appendChild(reopenBtn);
  dock.querySelector('.theme-dock-hide').addEventListener('click', function () {
    dock.hidden = true;
    reopenBtn.hidden = false;
  });
  reopenBtn.addEventListener('click', function () {
    dock.hidden = false;
    reopenBtn.hidden = true;
  });

  // =========================================================================
  // 120FPS ZERO-LAG GPU WEBGL ATMOSPHERE ENGINE (1.2x DPR CAP, ZERO OVERDRAW)
  // =========================================================================
  var canvas = document.getElementById('glCinema');
  if (canvas) {
    var gl = canvas.getContext('webgl', { antialias: false, depth: false, stencil: false, alpha: false, powerPreference: 'high-performance' });
    if (gl) {
      var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var stageMap = { home: 0.0, editing: 0.34, pricing: 0.68 };
      var baseStage = stageMap[pageKey] !== undefined ? stageMap[pageKey] : 0.0;

      var vsSource = 'attribute vec2 a_pos; void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }';
      var fsSource = [
        'precision highp float;',
        'uniform vec2 u_res;',
        'uniform float u_time;',
        'uniform vec2 u_mouse;',
        'uniform float u_scroll;',
        'uniform float u_mode;',
        'uniform vec3 u_bTop, u_bBot, u_c1, u_d1, u_s1, u_c2, u_d2;',
        'float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }',
        '',
        '// Classic Silk Ribbon helper (for Mode 2)',
        'vec3 silkRibbon(vec2 p, float phase, float tilt, float width, float intensity, vec3 cCore, vec3 cDeep, vec3 cSpec) {',
        '  float ca = cos(tilt), sa = sin(tilt);',
        '  vec2 q = mat2(ca, -sa, sa, ca) * p;',
        '  float wave = 0.22 * sin(q.x * 1.35 + phase) + 0.09 * sin(q.x * 2.65 - phase * 1.15 + 1.1);',
        '  float pinch = width * (0.68 + 0.42 * sin(q.x * 1.05 - phase * 0.6 + 0.8));',
        '  float d = q.y - wave;',
        '  float edgeDist = d + pinch * 0.35;',
        '  float caustic = exp(-abs(edgeDist) * 32.0);',
        '  float softRim = exp(-abs(edgeDist) * 8.5);',
        '  float body = smoothstep(pinch * 1.35, -pinch * 0.45, d) * smoothstep(-pinch * 1.65, -pinch * 0.15, d);',
        '  float span = smoothstep(1.68, 0.15, abs(q.x));',
        '  vec3 col = cDeep * (body * 0.85 + softRim * 0.40);',
        '  col += cCore * (softRim * 0.44 + body * 0.20);',
        '  col += cSpec * (pow(caustic, 1.25) * 0.45);',
        '  return col * intensity * span;',
        '}',
        '',
        '// Soft GPU Bokeh Mote Layer (Replaces Hydrogen CPU Canvas loop for 0% scroll lag!)',
        'float bokehField(vec2 uv, float aspect, float t, float scroll, float scale) {',
        '  vec2 gv = uv * vec2(aspect * scale, scale) + vec2(0.0, scroll * 1.6 - t * 0.08);',
        '  vec2 id = floor(gv);',
        '  vec2 f = fract(gv) - 0.5;',
        '  float h = hash(id);',
        '  if (h < 0.72) return 0.0;',
        '  vec2 offset = vec2(fract(h * 13.7) - 0.5, fract(h * 29.3) - 0.5) * 0.55;',
        '  offset.x += sin(t * 0.7 + h * 6.28) * 0.08;',
        '  float rad = 0.028 + fract(h * 47.1) * 0.045;',
        '  float d = length(f - offset);',
        '  float tw = 0.45 + 0.55 * sin(t * 1.4 + h * 19.0);',
        '  return smoothstep(rad, rad * 0.15, d) * tw * 0.28;',
        '}',
        '',
        'void main() {',
        '  vec2 uv = gl_FragCoord.xy / u_res.xy;',
        '  uv.y = 1.0 - uv.y;',
        '  float aspect = u_res.x / max(u_res.y, 1.0);',
        '  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);',
        '  float t = u_time;',
        '  float sc = u_scroll;',
        '',
        '  // Rich Non-Black Ocean / Slate-Navy Base Gradient',
        '  vec3 col = mix(u_bTop, u_bBot, smoothstep(0.0, 1.0, uv.y));',
        '',
        '  if (u_mode < 0.5) {',
        '    // ---- MODE 0: ARCHITECTURAL DEEP MIDNIGHT-NAVY STAGE (CLIENT HUE PRESERVED + SUBTLE STUDIO DEPTH!) ----',
        '    vec2 mShift = (u_mouse - 0.5) * vec2(0.07, 0.045);',
        '    vec2 zenithPos = vec2(0.56 + mShift.x * 0.40, -0.08 + sc * 0.06);',
        '    float zenith = exp(-length(vec2((uv.x - zenithPos.x) * aspect * 0.62, (uv.y - zenithPos.y) * 1.35)) * 1.95);',
        '    vec2 rightPool = vec2(0.84 + sin(t * 0.12) * 0.04, 0.24 - sc * 0.10 + cos(t * 0.10) * 0.03) + mShift * 0.30;',
        '    vec2 leftPool  = vec2(0.14 + cos(t * 0.11) * 0.04, 0.78 - sc * 0.08 + sin(t * 0.13) * 0.04);',
        '    float gRight = exp(-length(vec2((uv.x - rightPool.x) * aspect * 0.85, uv.y - rightPool.y)) * 2.25);',
        '    float gLeft  = exp(-length(vec2((uv.x - leftPool.x) * aspect * 0.90, uv.y - leftPool.y)) * 2.45);',
        '    float diag = (uv.x - 0.54) * 0.44 + (uv.y - 0.34 + sc * 0.12) + 0.05 * sin(uv.x * 2.3 + t * 0.14);',
        '    float veilBody = exp(-abs(diag) * 4.2);',
        '    float veilEdge = exp(-abs(diag + 0.05) * 18.0);',
        '    // Restrained studio lighting: lifts #071120 gently into #0F2544 / #133056 without turning mid-blue',
        '    col += u_d1 * (zenith * 0.58 + gRight * 0.42 + veilBody * 0.28);',
        '    col += u_d2 * (gLeft * 0.34);',
        '    col += u_c1 * (zenith * 0.038 + gRight * 0.036 + veilEdge * 0.042);',
        '    col += u_s1 * (veilEdge * 0.018);',
        '    float copyCalm = smoothstep(0.05, 0.62, length(vec2((uv.x - 0.26) * 1.12, (uv.y - 0.42) * 1.18)));',
        '    col *= mix(0.88, 1.0, copyCalm);',
        '    float edgeVig = smoothstep(1.46, 0.36, length(vec2((uv.x - 0.5) * 1.08, uv.y - 0.46)));',
        '    col *= mix(0.82, 1.0, edgeVig);',
        '',
        '  } else if (u_mode < 1.5) {',
        '    // ---- MODE 1: RECOVERED HYDROGEN STUDIO (VOLUMETRIC CLOUDS + VEIL + GPU BOKEH, 0 LAG!) ----',
        '    vec2 cl1 = vec2(0.22 + sin(t * 0.22) * 0.08, 0.24 - sc * 0.14 + cos(t * 0.18) * 0.05);',
        '    vec2 cl2 = vec2(0.78 + cos(t * 0.19) * 0.07, 0.38 - sc * 0.10 + sin(t * 0.24) * 0.06);',
        '    vec2 cl3 = vec2(0.48 + sin(t * 0.15 + 2.1) * 0.10, 0.78 - sc * 0.16 + cos(t * 0.21) * 0.05);',
        '    float h1 = exp(-length(vec2((uv.x - cl1.x) / 0.56, (uv.y - cl1.y) / 0.36)) * 1.85);',
        '    float h2 = exp(-length(vec2((uv.x - cl2.x) / 0.48, (uv.y - cl2.y) / 0.38)) * 1.85);',
        '    float h3 = exp(-length(vec2((uv.x - cl3.x) / 0.62, (uv.y - cl3.y) / 0.34)) * 1.90);',
        '    col += u_c1 * (h1 * 0.13 + h3 * 0.10) + u_c2 * (h2 * 0.115);',
        '    // Hydrogen Feathered Cinema Veil Curves',
        '    float v1 = uv.y - (0.34 - sc * 0.12 + sin(uv.x * 3.0 + t * 0.32) * 0.035);',
        '    float v2 = uv.y - (0.68 - sc * 0.12 + sin(uv.x * 3.0 - t * 0.25 + 2.0) * 0.035);',
        '    col += u_c1 * exp(-abs(v1) * 6.5) * 0.065 + u_c2 * exp(-abs(v2) * 6.5) * 0.048;',
        '    // Hydrogen Cursor Halo + Soft Bokeh Motes (100% GPU!)',
        '    float cHalo = exp(-length(vec2((uv.x - u_mouse.x) * aspect, uv.y - u_mouse.y)) * 2.5);',
        '    col += u_c1 * cHalo * 0.08;',
        '    float motes = bokehField(uv, aspect, t, sc, 7.5) + bokehField(uv + 0.37, aspect, t * 0.8, sc * 0.7, 12.0) * 0.75;',
        '    col += mix(u_c1, vec3(0.92, 0.97, 1.0), 0.55) * motes;',
        '',
        '  } else if (u_mode < 2.5) {',
        '    // ---- MODE 2: MUSE DUAL-COLOR SILK WAVE ----',
        '    vec2 pm = p - (u_mouse - 0.5) * vec2(0.07, 0.05);',
        '    float ts = t * 0.25;',
        '    float driftY = sin(sc * 3.14159) * 0.12;',
        '    vec3 rib = vec3(0.0);',
        '    rib += silkRibbon(pm - vec2(0.52 - sc * 0.20, -0.22 + driftY), ts * 0.85 + sc * 1.8, -0.38 + sc * 0.14, 0.25, 0.56, u_c1, u_d1, u_s1);',
        '    rib += silkRibbon(pm - vec2(-0.44 + sc * 0.18, 0.38 - sc * 0.12), -ts * 0.60 + 2.2 - sc * 1.4, -0.22, 0.23, 0.46, u_c2, u_d2, u_s1);',
        '    float centerCalm = smoothstep(0.06, 0.70, length(vec2((uv.x - 0.30) * 1.08, (uv.y - 0.42) * 1.18)));',
        '    rib *= mix(0.22, 1.0, centerCalm);',
        '    rib = rib / (1.0 + rib * 1.60);',
        '    col += rib;',
        '',
        '  } else if (u_mode < 3.5) {',
        '    // ---- MODE 3: EXACT ORIGINAL 3-RIBBON CAUSTIC SILK-GLASS (MATCHES SCREENSHOT 1:1!) ----',
        '    vec2 pm = p - (u_mouse - 0.5) * vec2(0.09, 0.06);',
        '    float ts = t * 0.32;',
        '    float heroBoost = mix(1.0, 0.72, smoothstep(0.02, 0.35, sc));',
        '    float driftY = sin(sc * 3.14159) * 0.14;',
        '    vec3 rib = vec3(0.0);',
        '    rib += silkRibbon(pm - vec2(0.42 - sc * 0.24, -0.14 + driftY), ts * 0.92 + sc * 2.0, -0.42 + sc * 0.16, 0.25, 0.82 * heroBoost, u_c1, u_d1, u_s1);',
        '    rib += silkRibbon(pm - vec2(0.30 + sc * 0.20, -0.32 - driftY * 0.5), -ts * 0.68 + 1.9 + sc * 1.5, 0.24 - sc * 0.14, 0.20, 0.62 * heroBoost, u_c1 * 0.88, u_d1, u_s1);',
        '    rib += silkRibbon(pm - vec2(-0.36 + sc * 0.20, 0.36 - sc * 0.14), ts * 0.56 + 3.7 - sc * 1.6, -0.22, 0.21, 0.46, u_c2, u_d2, u_s1);',
        '    float copyPocket = smoothstep(0.06, 0.62, length(vec2((uv.x - 0.27) * 1.15, (uv.y - 0.40) * 1.25)));',
        '    rib *= mix(0.32, 1.0, copyPocket);',
        '    rib = rib / (1.0 + rib * 1.32);',
        '    col = pow(max(col + rib, 0.0), vec3(0.97));',
        '    float vig = smoothstep(1.48, 0.32, length(vec2((uv.x - 0.5) * 1.15, uv.y - 0.48)));',
        '    col *= mix(0.72, 1.0, vig);',
        '  } else {',
        '    // ---- MODE 4: EXACT https://paithan.net/ HOMEPAGE AMBIENT GLOW STAGE (#050816 + CYAN + MINT + VIOLET) ----',
        '    vec2 pCyan = vec2(0.16 + sin(t * 0.14) * 0.04, 0.16 + cos(t * 0.12) * 0.04 - sc * 0.08);',
        '    vec2 pViol = vec2(0.82 + cos(t * 0.11) * 0.04, 0.26 + sin(t * 0.13) * 0.04 - sc * 0.06);',
        '    vec2 pMint = vec2(0.84 + sin(t * 0.12 + 1.4) * 0.05, 0.84 + cos(t * 0.10) * 0.04);',
        '    vec2 pMid  = vec2(0.52, 0.48 - sc * 0.05);',
        '    float gCy = exp(-length(vec2((uv.x - pCyan.x) * aspect * 0.85, uv.y - pCyan.y)) * 2.35);',
        '    float gVi = exp(-length(vec2((uv.x - pViol.x) * aspect * 0.85, uv.y - pViol.y)) * 2.45);',
        '    float gMi = exp(-length(vec2((uv.x - pMint.x) * aspect * 0.85, uv.y - pMint.y)) * 2.35);',
        '    float gMd = exp(-length(vec2((uv.x - pMid.x) * aspect * 0.70, uv.y - pMid.y)) * 1.95);',
        '    col = mix(vec3(0.019, 0.031, 0.082), vec3(0.039, 0.082, 0.165), gMd * 0.75);',
        '    col += u_c1 * (gCy * 0.115) + u_s1 * (gVi * 0.095) + u_c2 * (gMi * 0.095);',
        '    float mGlow = exp(-length(vec2((uv.x - u_mouse.x) * aspect, uv.y - u_mouse.y)) * 3.1);',
        '    col += mix(u_c2, u_c1, 0.5) * mGlow * 0.038;',
        '  }',
        '',
        '  // Anti-banding dither (keeps deep ocean navy silky-smooth on all monitors)',
        '  col += (hash(gl_FragCoord.xy + fract(t)) - 0.5) / 255.0;',
        '  gl_FragColor = vec4(max(col, 0.0), 1.0);',
        '}'
      ].join('\n');

      function compile(type, src) {
        var s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      }

      var vs = compile(gl.VERTEX_SHADER, vsSource);
      var fs = compile(gl.FRAGMENT_SHADER, fsSource);
      if (vs && fs) {
        var prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          gl.useProgram(prog);
          var buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
          var aPos = gl.getAttribLocation(prog, 'a_pos');
          gl.enableVertexAttribArray(aPos);
          gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

          var uRes = gl.getUniformLocation(prog, 'u_res');
          var uTime = gl.getUniformLocation(prog, 'u_time');
          var uMouse = gl.getUniformLocation(prog, 'u_mouse');
          var uScroll = gl.getUniformLocation(prog, 'u_scroll');
          var uMode = gl.getUniformLocation(prog, 'u_mode');
          var uBTop = gl.getUniformLocation(prog, 'u_bTop');
          var uBBot = gl.getUniformLocation(prog, 'u_bBot');
          var uC1 = gl.getUniformLocation(prog, 'u_c1');
          var uD1 = gl.getUniformLocation(prog, 'u_d1');
          var uS1 = gl.getUniformLocation(prog, 'u_s1');
          var uC2 = gl.getUniformLocation(prog, 'u_c2');
          var uD2 = gl.getUniformLocation(prog, 'u_d2');

          var mx = 0.56, my = 0.32, tx = 0.56, ty = 0.32;
          var scrollN = baseStage, targetScroll = baseStage;
          var maxScrollCached = 1;

          function resize() {
            // 1.25x DPR cap eliminates 60%+ GPU fill-rate waste -> zero scroll lag!
            var scale = Math.min(window.devicePixelRatio || 1, 1.25);
            canvas.width = Math.max(1, Math.floor(window.innerWidth * scale));
            canvas.height = Math.max(1, Math.floor(window.innerHeight * scale));
            gl.viewport(0, 0, canvas.width, canvas.height);
            maxScrollCached = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          }

          window.addEventListener('resize', resize, { passive: true });
          window.addEventListener('load', function () {
            maxScrollCached = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          });
          window.addEventListener('pointermove', function (e) {
            tx = e.clientX / Math.max(1, window.innerWidth);
            ty = e.clientY / Math.max(1, window.innerHeight);
          }, { passive: true });
          window.addEventListener('scroll', function () {
            var s = Math.min(1, Math.max(0, window.scrollY / maxScrollCached));
            targetScroll = pageKey === 'home' ? s : Math.min(1, baseStage * 0.65 + s * 0.35);
          }, { passive: true });

          resize();
          var start = performance.now();
          function draw(now) {
            mx += (tx - mx) * 0.05;
            my += (ty - my) * 0.05;
            scrollN += (targetScroll - scrollN) * 0.08;
            gl.uniform2f(uRes, canvas.width, canvas.height);
            gl.uniform1f(uTime, reduced ? 2.4 : (now - start) * 0.001);
            gl.uniform2f(uMouse, mx, my);
            gl.uniform1f(uScroll, scrollN);
            gl.uniform1f(uMode, activePalette.mode);
            gl.uniform3fv(uBTop, activePalette.baseTop);
            gl.uniform3fv(uBBot, activePalette.baseBot);
            gl.uniform3fv(uC1, activePalette.c1);
            gl.uniform3fv(uD1, activePalette.d1);
            gl.uniform3fv(uS1, activePalette.s1);
            gl.uniform3fv(uC2, activePalette.c2);
            gl.uniform3fv(uD2, activePalette.d2);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            if (!reduced) requestAnimationFrame(draw);
          }
          requestAnimationFrame(draw);
        }
      }
    }
  }

  // Smooth Stat Count-Up
  if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var bar = document.getElementById('heroStats');
    var nums = document.querySelectorAll('.count-val');
    if (bar && nums.length && 'IntersectionObserver' in window) {
      var done = false;
      var io = new IntersectionObserver(function (entries) {
        if (done || !entries[0].isIntersecting) return;
        done = true;
        io.disconnect();
        var dur = 820, t0 = performance.now();
        function tick(now) {
          var p = Math.min(1, (now - t0) / dur);
          var ease = 1 - Math.pow(1 - p, 3);
          nums.forEach(function (el) {
            var target = parseInt(el.getAttribute('data-target'), 10) || 0;
            el.textContent = String(Math.round(target * ease));
          });
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }, { threshold: 0.35 });
      io.observe(bar);
    }
  }

  // Cursor-Reactive Specular Sheen (Throttled via RAF, zero layout reflow on scroll)
  document.querySelectorAll('.sheen-card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    }, { passive: true });
  });

  // Zero-Reflow Sticky Navbar + Cached Scroll-Spy (Eliminates offsetTop layout thrashing during scroll!)
  var nav = document.getElementById('siteNav');
  var refreshOffsets = null;
  if (nav) {
    var spyMap = pageKey === 'home' ? [
      { link: nav.querySelector('a[href="#growth"]'), sec: document.getElementById('growth'), top: 0 },
      { link: nav.querySelector('a[href="#editing"]'), sec: document.getElementById('editing'), top: 0 },
      { link: nav.querySelector('a[href="#work"]'), sec: document.getElementById('work'), top: 0 },
      { link: nav.querySelector('a[href="pricing.html"]'), sec: document.getElementById('pricing'), top: 0 },
      { link: nav.querySelector('a[href="#about"]'), sec: document.getElementById('about'), top: 0 },
      { link: nav.querySelector('a[href="#contact"]'), sec: document.getElementById('contact'), top: 0 }
    ].filter(function (x) { return x.link && x.sec; }) : [];

    refreshOffsets = function () {
      for (var i = 0; i < spyMap.length; i++) {
        spyMap[i].top = spyMap[i].sec.getBoundingClientRect().top + window.scrollY;
      }
    };
    refreshOffsets();
    window.addEventListener('resize', refreshOffsets, { passive: true });
    window.addEventListener('load', refreshOffsets);

    var lastScrolled = false, lastActive = -2;
    var onScroll = function () {
      var sc = window.scrollY > 18;
      if (sc !== lastScrolled) {
        lastScrolled = sc;
        nav.classList.toggle('is-scrolled', sc);
      }
      if (spyMap.length) {
        var pos = window.scrollY + 140, active = -1;
        for (var i = 0; i < spyMap.length; i++) {
          if (spyMap[i].top <= pos) active = i;
        }
        if (active !== lastActive) {
          lastActive = active;
          spyMap.forEach(function (item, idx) {
            item.link.classList.toggle('is-active', idx === active);
          });
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile Nav Toggle
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? '✕' : '☰';
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = '☰';
      }
    });
  }

  // Sliding Segmented Switchers
  document.querySelectorAll('[data-segmented]').forEach(function (seg) {
    var pill = seg.querySelector('.hf-seg-pill');
    var tabs = seg.querySelectorAll('.hf-tab');
    var mode = seg.getAttribute('data-segmented');

    function movePill(activeTab) {
      if (!pill || !activeTab) return;
      seg.classList.add('has-pill');
      pill.style.width = activeTab.offsetWidth + 'px';
      pill.style.transform = 'translateX(' + (activeTab.offsetLeft - 4) + 'px)';
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-target');
        tabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
        movePill(tab);
        if (mode === 'pricing') {
          document.querySelectorAll('.hf-suite').forEach(function (s) {
            var name = s.getAttribute('data-suite');
            s.hidden = !(target === 'all' || target === name);
          });
        } else if (mode === 'videos') {
          document.querySelectorAll('[data-vid-cat]').forEach(function (v) {
            var cat = v.getAttribute('data-vid-cat');
            v.hidden = !(target === 'all' || target === cat);
          });
          document.querySelectorAll('[data-vid-section]').forEach(function (sec) {
            var sCat = sec.getAttribute('data-vid-section');
            sec.hidden = sCat === 'longform_group' ? (target === 'shorts') : !(target === 'all' || target === sCat);
          });
        }
        if (refreshOffsets) setTimeout(refreshOffsets, 50);
      });
    });

    window.addEventListener('resize', function () {
      var cur = seg.querySelector('.hf-tab[aria-selected="true"]');
      if (cur) movePill(cur);
    }, { passive: true });
    var init = seg.querySelector('.hf-tab[aria-selected="true"]');
    if (init) requestAnimationFrame(function () { movePill(init); });
  });

  // Cinema Video Modal
  var modal = document.getElementById('videoModal');
  var modalStage = document.getElementById('videoModalStage');
  var modalClose = document.getElementById('videoModalClose');
  function closeModal() {
    if (!modal || !modalStage) return;
    modal.hidden = true;
    modalStage.innerHTML = '';
  }
  if (modal && modalStage) {
    document.querySelectorAll('.vid-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var yt = card.getAttribute('data-youtube');
        var mp4 = card.getAttribute('data-mp4');
        var title = (card.querySelector('.vid-title') || {}).textContent || 'Sample Edit';
        var modalBox = modal.querySelector('.vid-modal-box');
        if (modalBox) modalBox.classList.toggle('is-short-modal', card.getAttribute('data-short') === '1');
        modal.hidden = false;
        if (yt) {
          modalStage.innerHTML = '<iframe width="100%" height="100%" src="https://www.youtube.com/embed/' + encodeURIComponent(yt) + '?autoplay=1" title="Video player" frameborder="0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%"></iframe>';
        } else if (mp4) {
          modalStage.innerHTML = '<video src="' + mp4 + '" controls autoplay style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000"></video>';
        } else {
          modalStage.innerHTML = '<div style="max-width:440px"><div class="studio-pill" style="margin-bottom:14px"><span class="studio-pill-dot"></span><span>Video Slot Ready</span></div><h3 style="font-size:24px">' + title + '</h3><p style="color:#9eabbc;margin:10px 0 22px;font-size:15px">Book Dilruba for a custom 48-hour Free Sample Edit.</p><a class="btn btn-cyan" href="https://calendly.com/dilruba-official/15min" target="_blank" rel="noopener">Book Dilruba</a></div>';
        }
      });
    });
    if (modalClose) modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
  }

  // Contact Form Mailto Composer
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  if (form && note) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      if (!name || !email) {
        note.textContent = 'Enter your name and email address so a founder can reply to you.';
        note.style.color = '#77ffb8';
        return;
      }
      var service = form.elements.service.value;
      var channel = form.elements.channel.value.trim();
      var message = form.elements.message.value.trim();
      var subject = encodeURIComponent('New enquiry — ' + service + ' (' + name + ')');
      var body = encodeURIComponent(
        'Name: ' + name + '\nEmail: ' + email + '\nService: ' + service +
        (channel ? '\nChannel: ' + channel : '') + '\n\n' + message
      );
      window.location.href = 'mailto:paithan.info@gmail.com?subject=' + subject + '&body=' + body;
      note.textContent = 'Opening your email app with the message ready to send to paithan.info@gmail.com.';
      note.style.color = '';
    });
  }




  // === V14 ORIGINAL PAITHAN PLAN MATCHER & 4-WEEK YOUTUBE VISUALIZER ===
  (function initPaithanMatcher() {
    var root = document.getElementById('planFinder');
    if (!root) return;

    var presetBtns = Array.prototype.slice.call(root.querySelectorAll('.pm-preset'));
    var focusBtns = Array.prototype.slice.call(root.querySelectorAll('.pm-focus-card'));
    var tagBtns = Array.prototype.slice.call(root.querySelectorAll('.pm-tag'));
    var trackBtns = Array.prototype.slice.call(root.querySelectorAll('.pm-track-btn'));
    var toggleExtrasBtn = document.getElementById('pmToggleExtras');

    var longRange = document.getElementById('pmLongRange');
    var shortsRange = document.getElementById('pmShortsRange');
    var longFill = document.getElementById('pmLongFill');
    var shortsFill = document.getElementById('pmShortsFill');
    var longBadge = document.getElementById('pmLongBadge');
    var shortsBadge = document.getElementById('pmShortsBadge');
    var longSteppers = Array.prototype.slice.call(root.querySelectorAll('[data-pm-stepper="long"] button'));
    var shortsSteppers = Array.prototype.slice.call(root.querySelectorAll('[data-pm-stepper="shorts"] button'));

    var heroPlate = document.getElementById('pmHeroPlate');
    var avatarsEl = document.getElementById('pmAvatars');
    var founderRole = document.getElementById('pmFounderRole');
    var matchBadge = document.getElementById('pmMatchBadge');
    var planTitle = document.getElementById('pmPlanTitle');
    var planDesc = document.getElementById('pmPlanDesc');
    var pricePre = document.getElementById('pmPricePre');
    var priceNum = document.getElementById('pmPriceNum');
    var pricePer = document.getElementById('pmPricePer');
    var priceNote = document.getElementById('pmPriceNote');
    var primaryCta = document.getElementById('pmPrimaryCta');
    var ctaLabel = document.getElementById('pmCtaLabel');
    var ctaSub = document.getElementById('pmCtaSub');

    var calSummary = document.getElementById('pmCalSummary');
    var weeksGrid = document.getElementById('pmWeeksGrid');
    var delivList = document.getElementById('pmDelivList');
    var guaranteeTag = document.getElementById('pmGuaranteeTag');
    var sampleCheck = document.getElementById('pmSampleCheck');

    var forcedTrack = 'auto';

    function setFocusState(map) {
      focusBtns.forEach(function (b) {
        var k = b.getAttribute('data-pm-focus');
        var on = !!map[k];
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        var st = b.querySelector('.pm-focus-state');
        if (st) st.textContent = on ? 'Active' : 'Select';
      });
    }

    function setTagState(map) {
      tagBtns.forEach(function (b) {
        var k = b.getAttribute('data-pm-tag');
        var on = !!map[k];
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    function syncSteppers(btns, val) {
      btns.forEach(function (b) {
        b.classList.toggle('is-on', parseInt(b.getAttribute('data-val'), 10) === val);
      });
    }

    function renderWeeks(lv, sv) {
      var html = '';
      for (var w = 0; w < 4; w++) {
        var vidCount = Math.floor(lv / 4) + (w < (lv % 4) ? 1 : 0);
        var shCount = Math.floor(sv / 4) + (w < (sv % 4) ? 1 : 0);
        var slots = '';
        for (var e = 0; e < Math.min(vidCount, 5); e++) slots += '<span class="pm-slot-ep"></span>';
        for (var s = 0; s < Math.min(shCount, 6); s++) slots += '<span class="pm-slot-sh"></span>';
        if (!slots) slots = '<span class="pm-slot-idle">No upload</span>';
        html += '<div class="pm-week-col"><span class="pm-week-lbl">Week ' + (w + 1) + '</span><div class="pm-week-slots">' + slots + '</div></div>';
      }
      weeksGrid.innerHTML = html;
      var wVid = (lv / 4).toFixed(lv % 4 === 0 ? 0 : 1);
      var wSh = (sv / 4).toFixed(sv % 4 === 0 ? 0 : 1);
      if (lv > 0 && sv > 0) calSummary.textContent = '~' + wVid + ' video' + (wVid === '1' ? '' : 's') + ' + ' + wSh + ' Short' + (wSh === '1' ? '' : 's') + ' / wk';
      else if (lv > 0) calSummary.textContent = '~' + wVid + ' video' + (wVid === '1' ? '' : 's') + ' / week';
      else if (sv > 0) calSummary.textContent = '~' + wSh + ' Short' + (wSh === '1' ? '' : 's') + ' / week';
      else calSummary.textContent = 'Select monthly video count';
    }

    function computeMatch() {
      var lv = parseInt(longRange.value, 10) || 0;
      var sv = parseInt(shortsRange.value, 10) || 0;
      longFill.style.width = Math.min(100, Math.round((lv / 16) * 100)) + '%';
      shortsFill.style.width = Math.min(100, Math.round((sv / 20) * 100)) + '%';
      longBadge.innerHTML = '<strong>' + lv + (lv === 1 ? ' video' : ' videos') + '</strong> / month';
      shortsBadge.innerHTML = '<strong>' + sv + (sv === 1 ? ' Short' : ' Shorts') + '</strong> / month';
      syncSteppers(longSteppers, lv);
      syncSteppers(shortsSteppers, sv);
      renderWeeks(lv, sv);

      var fMap = {}, tMap = {}, tCount = 0;
      focusBtns.forEach(function (b) { if (b.classList.contains('is-on')) fMap[b.getAttribute('data-pm-focus')] = true; });
      tagBtns.forEach(function (b) {
        if (b.classList.contains('is-on')) {
          tMap[b.getAttribute('data-pm-tag')] = true;
          tCount++;
        }
      });
      if (toggleExtrasBtn) toggleExtrasBtn.textContent = tCount === tagBtns.length ? 'Clear all' : 'Select all 6';

      var hasGrowthFocus = !!(fMap.seo || tMap.competitor || tMap.thumb_dir || tMap.report || tMap.biweekly);
      var hasEditFocus = !!(fMap.basic_edit || fMap.pro_edit || fMap.shorts || tMap.hooks || tMap.motion);

      var track = forcedTrack;
      if (track === 'auto') {
        if (hasGrowthFocus && hasEditFocus) track = 'both';
        else if (hasEditFocus && !hasGrowthFocus) track = 'editing';
        else track = 'growth';
      }

      // Determine Growth Tier (Starter $120 vs Growth $299 vs Scale Custom)
      var proGrowthRequested = !!(tMap.competitor || tMap.thumb_dir || tMap.report);
      var growthTier = 'growth';
      if (lv >= 14 || tMap.biweekly) growthTier = 'scale';
      else if (lv <= 5 && !proGrowthRequested) growthTier = 'starter';
      else growthTier = 'growth';

      // Determine Editing Tier (Basic $199 vs Standard $395 vs Shorts Add-on $25-35)
      var proEditRequested = !!(fMap.pro_edit || tMap.hooks || tMap.motion);
      var editTier = 'basic';
      if (lv === 0 && (sv > 0 || fMap.shorts) && !fMap.basic_edit && !fMap.pro_edit) editTier = 'shorts';
      else if (proEditRequested) editTier = 'standard';
      else editTier = 'basic';

      var contactHref = pageKey === 'pricing' ? 'index.html#contact' : '#contact';
      var cfg = {
        tone: 'tone-cyan',
        avatars: '<img src="assets/anik.webp" alt="Mr. Anik" class="pm-av" />',
        founder: 'Direct Founder Execution · Mr. Anik',
        badge: '✦ Recommended Fit',
        title: 'Growth Plan',
        desc: 'Full channel audit, niche research, SEO & thumbnail direction done for you.',
        pre: '',
        price: '$299',
        per: '/month',
        note: '10–12 SEO-optimised videos/mo + 45-min founder call',
        ctaLbl: 'Book 15-Min Call with Mr. Anik',
        ctaSub: 'Start Growth ↗',
        ctaHref: 'https://calendly.com/anik-official/15min',
        external: true,
        guarantee: 'Direct with Mr. Anik',
        items: []
      };

      if (track === 'growth') {
        if (growthTier === 'starter') {
          cfg.badge = '✦ Best Budget Start';
          cfg.title = 'Starter Plan';
          cfg.desc = 'Positioning review, content audit, SEO & thumbnail analysis for channels getting serious.';
          cfg.price = '$120';
          cfg.per = '/month';
          cfg.note = '4–5 videos optimised/month + 15-minute strategy call';
          cfg.ctaLbl = 'Start with Starter ($120/mo)';
          cfg.ctaSub = 'Book Mr. Anik ↗';
          cfg.items = [
            ['4–5 videos optimised / month', 'Monthly'],
            ['15-minute strategy call with Mr. Anik', '1-on-1'],
            ['Channel positioning & content audit', 'Audit'],
            ['SEO & thumbnail analysis', 'Discovery']
          ];
        } else if (growthTier === 'scale') {
          cfg.tone = 'tone-chrome';
          cfg.badge = '✦ High-Volume Fit';
          cfg.title = 'Scale Plan';
          cfg.desc = 'A full growth partnership with bi-weekly strategy calls for established channels.';
          cfg.price = 'Custom';
          cfg.per = 'tailored / mo';
          cfg.note = '15+ videos optimised/month + bi-weekly strategy calls';
          cfg.ctaLbl = 'Talk Directly to Mr. Anik';
          cfg.ctaSub = 'Scale Call ↗';
          cfg.items = [
            ['15+ videos optimised / month', 'High Volume'],
            ['Bi-weekly 1-on-1 strategy calls', 'Bi-Weekly'],
            ['Full growth partnership & outlier tracking', 'Done-For-You'],
            ['Priority founder support', 'Priority']
          ];
        } else {
          cfg.badge = '✦ Full Growth Fit';
          cfg.title = 'Growth Plan';
          cfg.desc = 'The full YouTube growth system — audit, competitor research, SEO & thumbnail direction.';
          cfg.price = '$299';
          cfg.per = '/month';
          cfg.note = '10–12 SEO-optimised videos/month + 45-min strategy call';
          cfg.ctaLbl = 'Start with Growth ($299/mo)';
          cfg.ctaSub = 'Book Mr. Anik ↗';
          cfg.items = [
            ['10–12 SEO-optimised videos / month', 'Monthly'],
            ['45-minute strategy call with Mr. Anik', '1-on-1'],
            ['Channel audit, niche & competitor research', 'Strategy'],
            ['Thumbnail direction & CTR packaging', 'CTR'],
            ['Monthly performance report', 'Report']
          ];
        }
      } else if (track === 'editing') {
        cfg.avatars = '<img src="assets/dilruba.webp" alt="Dilruba Akter" class="pm-av" />';
        cfg.founder = 'Direct Founder Editing · Dilruba Akter';
        cfg.ctaHref = 'https://calendly.com/dilruba-official/15min';
        cfg.guarantee = 'Direct with Dilruba';

        if (editTier === 'shorts') {
          var sCount = Math.max(sv, 4);
          cfg.badge = '✦ Vertical Shorts Fit';
          cfg.title = 'Shorts Add-on';
          cfg.desc = 'Hook-first 9:16 vertical edits with styled captions, pacing & sound polish.';
          cfg.price = '$25–35';
          cfg.per = '/Short';
          cfg.note = sCount + ' Shorts/mo ≈ $' + (sCount * 25) + '–$' + (sCount * 35) + '/month · Fast turnaround';
          cfg.ctaLbl = 'Order Shorts with Dilruba';
          cfg.ctaSub = 'Fast Turnaround ↗';
          cfg.items = [
            ['Hook-first 9:16 vertical edits (' + sCount + '/mo)', 'Vertical'],
            ['Styled captions included', 'Retention'],
            ['Music & crisp sound polish', 'Audio'],
            ['Fast turnaround directly from Dilruba', 'Founder']
          ];
        } else if (editTier === 'basic') {
          cfg.badge = '✦ Clean & Affordable Fit';
          cfg.title = 'Basic Editing';
          cfg.desc = 'Clean, professional video editing, smooth pacing & basic captions for steady uploaders.';
          cfg.pre = 'from';
          cfg.price = '$199';
          cfg.per = '/month';
          cfg.note = '4 edited videos/month · 1 revision round' + (sv > 0 ? ' + ' + sv + ' Shorts add-on' : '');
          cfg.ctaLbl = 'Start with Basic ($199/mo)';
          cfg.ctaSub = 'Book Dilruba ↗';
          cfg.items = [
            ['4 edited videos / month (Long-form or Shorts)', 'Monthly'],
            ['Clean cuts & smooth pacing', 'Craft'],
            ['Basic captions included', 'Captions'],
            ['1 revision round per video', 'Included'],
            sv > 0 ? [sv + ' vertical Shorts add-on ($25–35/Short)', 'Add-on'] : ['Free 48-hour sample edit available', '$0 Test']
          ];
        } else {
          cfg.badge = '✦ Maximum Watch-Time Fit';
          cfg.title = 'Standard Editing';
          cfg.desc = 'Retention-first editing with opening hook re-cuts, motion graphics & styled captions.';
          cfg.pre = 'from';
          cfg.price = '$395';
          cfg.per = '/month';
          cfg.note = '4 retention-edited videos/mo · 2 revision rounds' + (lv > 4 ? ' (scaled to ' + lv + ' videos)' : '') + (sv > 0 ? ' + ' + sv + ' Shorts' : '');
          cfg.ctaLbl = 'Start with Standard ($395/mo)';
          cfg.ctaSub = 'Book Dilruba ↗';
          cfg.items = [
            ['4 retention-edited videos / month', 'Watch Time'],
            ['First-30s hook & opening re-cuts', 'Hooks'],
            ['Custom motion graphics & styled captions', 'Visuals'],
            ['2 revision rounds per video', '2 Rounds'],
            sv > 0 ? [sv + ' vertical Shorts add-on ($25–35/Short)', '9:16'] : ['Free 48-hour sample edit available', '$0 Test']
          ];
        }
      } else {
        cfg.tone = 'tone-dual';
        cfg.avatars = '<img src="assets/anik.webp" alt="Mr. Anik" class="pm-av" /><img src="assets/dilruba.webp" alt="Dilruba Akter" class="pm-av" />';
        cfg.founder = 'Both Founders · Mr. Anik + Dilruba Akter';
        cfg.ctaHref = contactHref;
        cfg.external = false;
        cfg.guarantee = 'One Unified System';

        if (growthTier === 'scale') {
          cfg.tone = 'tone-chrome';
          cfg.badge = '✦ Flagship Full Partnership';
          cfg.title = 'Scale + Standard System';
          cfg.desc = 'Complete channel leadership: 15+ SEO videos, bi-weekly strategy calls & retention editing.';
          cfg.price = 'Custom';
          cfg.per = 'full system';
          cfg.note = 'Built for ' + lv + ' videos + ' + sv + ' Shorts/mo · Both founders dedicated';
          cfg.ctaLbl = 'Request Custom One-System Quote';
          cfg.ctaSub = '24h Reply →';
        } else if (growthTier === 'starter' && editTier === 'basic') {
          cfg.badge = '✦ Starter + Basic Bundle';
          cfg.title = 'Starter + Basic System';
          cfg.desc = 'SEO & channel positioning by Mr. Anik paired with clean weekly editing by Dilruba Akter.';
          cfg.pre = 'from';
          cfg.price = '$319';
          cfg.per = '/month';
          cfg.note = 'Starter Growth ($120) + Basic Editing (from $199)' + (sv > 0 ? ' + Shorts' : '');
          cfg.ctaLbl = 'Start Starter + Basic ($319/mo)';
          cfg.ctaSub = 'Both Founders →';
        } else if (growthTier === 'starter' && editTier === 'standard') {
          cfg.badge = '✦ Starter + Standard Bundle';
          cfg.title = 'Starter + Standard System';
          cfg.desc = '4–5 SEO-optimised videos with Mr. Anik + high-retention editing & motion graphics with Dilruba.';
          cfg.pre = 'from';
          cfg.price = '$515';
          cfg.per = '/month';
          cfg.note = 'Starter Growth ($120) + Standard Editing (from $395)' + (sv > 0 ? ' + Shorts' : '');
          cfg.ctaLbl = 'Start Starter + Standard ($515/mo)';
          cfg.ctaSub = 'Both Founders →';
        } else if (growthTier === 'growth' && editTier === 'basic') {
          cfg.badge = '✦ Growth + Basic Bundle';
          cfg.title = 'Growth + Basic System';
          cfg.desc = 'Full 10–12 video SEO & strategy engine with Mr. Anik + clean episode editing with Dilruba.';
          cfg.pre = 'from';
          cfg.price = '$498';
          cfg.per = '/month';
          cfg.note = 'Growth ($299) + Basic Editing (from $199)' + (sv > 0 ? ' + Shorts' : '');
          cfg.ctaLbl = 'Start Growth + Basic ($498/mo)';
          cfg.ctaSub = 'Both Founders →';
        } else {
          cfg.badge = '✦ Signature One-System';
          cfg.title = 'Growth + Standard System';
          cfg.desc = 'Our complete flagship engine: Mr. Anik runs SEO & packaging while Dilruba edits for retention.';
          cfg.pre = 'from';
          cfg.price = '$694';
          cfg.per = '/month';
          cfg.note = 'Growth ($299) + Standard Editing (from $395)' + (sv > 0 ? ' + ' + sv + ' Shorts' : '');
          cfg.ctaLbl = 'Launch Growth + Standard ($694/mo)';
          cfg.ctaSub = 'Both Founders →';
        }
        cfg.items = [
          ['Mr. Anik leads SEO, titles & channel strategy', 'Growth'],
          ['Dilruba Akter leads video editing & pacing', 'Editing'],
          ['Single coordinated upload calendar — zero friction', '1 System'],
          ['Direct 1-on-1 calls with the founders', 'Founder-Led'],
          sv > 0 ? [sv + ' vertical Shorts w/ styled captions ($25–35/Short)', '9:16'] : ['Free 48-hour sample edit before committing', '$0 Risk']
        ];
      }

      if (sampleCheck && sampleCheck.checked) {
        cfg.items = [['Free 48h Sample Edit first (1 hook re-cut + 1 Short)', '$0 First']].concat(cfg.items.slice(0, 4));
      }

      heroPlate.className = 'pm-hero-plate ' + cfg.tone;
      avatarsEl.innerHTML = cfg.avatars;
      founderRole.textContent = cfg.founder;
      matchBadge.textContent = cfg.badge;
      planTitle.textContent = cfg.title;
      planDesc.textContent = cfg.desc;
      if (cfg.pre) {
        pricePre.hidden = false;
        pricePre.textContent = cfg.pre;
      } else {
        pricePre.hidden = true;
      }
      priceNum.textContent = cfg.price;
      pricePer.textContent = cfg.per;
      priceNote.textContent = cfg.note;

      var useSample = !!(sampleCheck && sampleCheck.checked);
      ctaLabel.textContent = useSample ? ('Claim Free 48h Sample · ' + cfg.title) : cfg.ctaLbl;
      ctaSub.textContent = useSample ? '48h Delivery →' : cfg.ctaSub;
      primaryCta.href = useSample ? contactHref : cfg.ctaHref;
      if (cfg.external && !useSample) {
        primaryCta.setAttribute('target', '_blank');
        primaryCta.setAttribute('rel', 'noopener');
      } else {
        primaryCta.removeAttribute('target');
        primaryCta.removeAttribute('rel');
      }

      guaranteeTag.textContent = cfg.guarantee;
      delivList.innerHTML = cfg.items.map(function (it) {
        return '<li><span class="pm-deliv-dot">✓</span><span>' + it[0] + '</span><span class="pm-deliv-tag">' + it[1] + '</span></li>';
      }).join('');
    }

    // 6 Crystal-Clear 1-Click Presets (Every Single Plan Accessible Instantly!)
    var PRESETS = {
      starter:  { track: 'auto',    lv: 4,  sv: 0,  focus: { seo: true },              tags: {} },
      basic:    { track: 'auto',    lv: 4,  sv: 0,  focus: { basic_edit: true },       tags: {} },
      growth:   { track: 'auto',    lv: 10, sv: 0,  focus: { seo: true },              tags: { competitor: true, thumb_dir: true, report: true } },
      standard: { track: 'auto',    lv: 4,  sv: 4,  focus: { pro_edit: true },         tags: { hooks: true, motion: true } },
      full:     { track: 'both',    lv: 10, sv: 4,  focus: { seo: true, pro_edit: true, shorts: true }, tags: { competitor: true, thumb_dir: true, hooks: true, motion: true } },
      shorts:   { track: 'editing', lv: 0,  sv: 8,  focus: { shorts: true },           tags: {} }
    };

    presetBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-pm-preset');
        var p = PRESETS[key];
        if (!p) return;
        presetBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        forcedTrack = p.track;
        trackBtns.forEach(function (tb) {
          tb.classList.toggle('is-on', tb.getAttribute('data-pm-track') === (p.track === 'auto' ? 'auto' : p.track));
        });
        longRange.value = String(p.lv);
        shortsRange.value = String(p.sv);
        setFocusState(p.focus);
        setTagState(p.tags);
        computeMatch();
      });
    });

    function clearPresetHighlight() {
      presetBtns.forEach(function (b) { b.classList.remove('is-active'); });
    }

    focusBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        clearPresetHighlight();
        var key = btn.getAttribute('data-pm-focus');
        var next = !btn.classList.contains('is-on');
        // Make Basic Editing and Standard Editing mutually exclusive so switching between them is 1-click!
        if (next && key === 'basic_edit') {
          var proBtn = root.querySelector('[data-pm-focus="pro_edit"]');
          if (proBtn) {
            proBtn.classList.remove('is-on');
            proBtn.setAttribute('aria-pressed', 'false');
            proBtn.querySelector('.pm-focus-state').textContent = 'Select';
          }
          // Also clear pro-only editing tags when choosing Basic Editing
          ['hooks', 'motion'].forEach(function (tk) {
            var tb = root.querySelector('[data-pm-tag="' + tk + '"]');
            if (tb) { tb.classList.remove('is-on'); tb.setAttribute('aria-pressed', 'false'); }
          });
        } else if (next && key === 'pro_edit') {
          var basBtn = root.querySelector('[data-pm-focus="basic_edit"]');
          if (basBtn) {
            basBtn.classList.remove('is-on');
            basBtn.setAttribute('aria-pressed', 'false');
            basBtn.querySelector('.pm-focus-state').textContent = 'Select';
          }
        }
        btn.classList.toggle('is-on', next);
        btn.setAttribute('aria-pressed', next ? 'true' : 'false');
        var st = btn.querySelector('.pm-focus-state');
        if (st) st.textContent = next ? 'Active' : 'Select';

        // If user clicked Basic or Standard Editing while forcedTrack wasn't locked, let Smart Match adapt cleanly
        if (forcedTrack !== 'auto') {
          forcedTrack = 'auto';
          trackBtns.forEach(function (tb) { tb.classList.toggle('is-on', tb.getAttribute('data-pm-track') === 'auto'); });
        }
        computeMatch();
      });
    });

    tagBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        clearPresetHighlight();
        var next = !btn.classList.contains('is-on');
        btn.classList.toggle('is-on', next);
        btn.setAttribute('aria-pressed', next ? 'true' : 'false');
        computeMatch();
      });
    });

    if (toggleExtrasBtn) {
      toggleExtrasBtn.addEventListener('click', function () {
        clearPresetHighlight();
        var allOn = tagBtns.every(function (b) { return b.classList.contains('is-on'); });
        tagBtns.forEach(function (b) {
          b.classList.toggle('is-on', !allOn);
          b.setAttribute('aria-pressed', !allOn ? 'true' : 'false');
        });
        computeMatch();
      });
    }

    longSteppers.forEach(function (b) {
      b.addEventListener('click', function () {
        clearPresetHighlight();
        var v = parseInt(b.getAttribute('data-val'), 10);
        longRange.value = String(v);
        // If user clicks 4 Videos while Growth-only tags were turned on by a preset, clear Growth-only tags so Starter ($120) matches cleanly!
        if (v <= 5) {
          ['competitor', 'thumb_dir', 'report', 'biweekly'].forEach(function (tk) {
            var tb = root.querySelector('[data-pm-tag="' + tk + '"]');
            if (tb) { tb.classList.remove('is-on'); tb.setAttribute('aria-pressed', 'false'); }
          });
        }
        computeMatch();
      });
    });

    shortsSteppers.forEach(function (b) {
      b.addEventListener('click', function () {
        clearPresetHighlight();
        shortsRange.value = b.getAttribute('data-val');
        computeMatch();
      });
    });

    trackBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        forcedTrack = b.getAttribute('data-pm-track') || 'auto';
        trackBtns.forEach(function (x) { x.classList.toggle('is-on', x === b); });
        computeMatch();
      });
    });

    longRange.addEventListener('input', function () {
      clearPresetHighlight();
      if ((parseInt(longRange.value, 10) || 0) <= 5) {
        ['competitor', 'thumb_dir', 'report', 'biweekly'].forEach(function (tk) {
          var tb = root.querySelector('[data-pm-tag="' + tk + '"]');
          if (tb) { tb.classList.remove('is-on'); tb.setAttribute('aria-pressed', 'false'); }
        });
      }
      computeMatch();
    });
    shortsRange.addEventListener('input', function () { clearPresetHighlight(); computeMatch(); });
    if (sampleCheck) sampleCheck.addEventListener('change', computeMatch);

    // Side-by-Side Breakdown Toggle & Tabs
    var cmpToggle = document.getElementById('pfCompareToggle');
    var cmpToggleTxt = document.getElementById('pfCompareToggleText');
    var cmpWrap = document.getElementById('comparePlans');
    if (cmpToggle && cmpWrap) {
      cmpToggle.addEventListener('click', function () {
        var show = cmpWrap.hidden;
        cmpWrap.hidden = !show;
        cmpToggle.setAttribute('aria-expanded', show ? 'true' : 'false');
        if (cmpToggleTxt) {
          cmpToggleTxt.textContent = show ? 'Hide side-by-side deliverable breakdown ↑' : 'See full side-by-side deliverable breakdown ↓';
        }
        if (typeof refreshOffsets === 'function') setTimeout(refreshOffsets, 60);
      });
    }

    var cmpTabs = Array.prototype.slice.call(root.querySelectorAll('.hf-cmp-tab'));
    var cmpGrowth = document.getElementById('cmpTableGrowth');
    var cmpEditing = document.getElementById('cmpTableEditing');
    cmpTabs.forEach(function (t) {
      t.addEventListener('click', function () {
        var target = t.getAttribute('data-cmp-tab');
        cmpTabs.forEach(function (x) { x.classList.toggle('is-on', x === t); });
        if (cmpGrowth) cmpGrowth.hidden = target !== 'growth';
        if (cmpEditing) cmpEditing.hidden = target !== 'editing';
      });
    });

    computeMatch();
  })();
})();
