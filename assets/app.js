'use strict';
const I18N = {
  en: {
    skip: 'Skip to content', sample: 'Sample project', saveProject: 'Save project',
    heroEyebrow: '✦ STARTUP LAUNCH KIT · EN / عربي', heroTitle: 'One idea in. A whole brand out.',
    heroSub: 'Enter your business idea once, then forge names, a logo, colors, slogans, a landing page, a business plan, pricing, a 30-day content calendar, a pitch deck and a brand book — all in your browser, no sign-up.',
    ad1: 'Advertisement slot 1 — reserved for a sponsor banner (728×90)',
    ad2: 'Advertisement slot 2 — reserved for a sponsor card (300×250)',
    modules: 'MODULES', progress: 'LAUNCH PROGRESS', savedProjects: 'SAVED PROJECTS',
    dashEyebrow: '✦ DASHBOARD', dashTitle: 'Your project brief',
    dashSub: 'Everything below shares this brief. Change it and every module regenerates from the same state. Autosaved locally as you type.',
    fIdea: 'Business idea', fIndustry: 'Industry', fAudience: 'Target audience', fTone: 'Brand tone',
    fKeywords: 'Keywords (comma separated)', fBudget: 'Launch budget (USD)', fProjectName: 'Project name',
    forgeAll: 'Forge everything ↗', newProject: 'New project',
    m1e: 'NAME GENERATOR', m1t: 'Business names', m1s: '50 names across compound, invented, prefix/suffix and Arabic-transliteration styles, each scored for length and pronounceability. Domain rows validate format only — real availability must be checked at a registrar.',
    m2e: 'LOGO STUDIO', m2t: 'Logo studio', m2s: 'Pick an icon, font, color scheme and layout. The variant grid updates live; export production SVG or PNG.',
    m3e: 'COLOR PALETTE', m3t: 'Color palette', m3s: 'Harmonious palettes from a base color or your industry mood. Lock colors you love, copy hex values, and check every pair against WCAG AA/AAA.',
    m4e: 'SLOGAN GENERATOR', m4t: 'Slogans — English & Arabic', m4s: 'At least 30 slogans per language, built from your idea, audience and tone. Star favorites and copy with one click.',
    m5e: 'LANDING PAGE BUILDER', m5t: 'Landing page', m5s: 'A live preview built from your name, logo, colors and slogan. Edit the copy, then export a standalone single-file HTML page.',
    m6e: 'BUSINESS PLAN', m6t: 'Business plan', m6s: 'A structured plan with market sizing, an editable competitor table, revenue model, cost breakdown and a break-even calculator with chart.',
    m7e: 'PRICING CALCULATOR', m7t: 'Pricing calculator', m7s: 'Cost-plus and margin pricing, a competitor anchor, three subscription tiers and break-even units with a profit chart.',
    m8e: 'CONTENT CALENDAR', m8t: '30-day social content calendar', m8s: 'Thirty ready posts with hook, caption, hashtags and CTA, in English or Arabic, for your chosen platform.',
    m9e: 'PITCH DECK', m9t: 'Pitch deck outline', m9s: 'Eleven slides generated from your project data. Preview in-app, export Markdown or a standalone HTML slide file.',
    m10e: 'BRAND KIT EXPORT', m10t: 'Brand kit & brand book', m10s: 'Download the full project as JSON, or open a printable brand book with logo, colors, fonts, voice and slogans.',
    generate: 'Generate', regenerate: 'Regenerate', styleFilter: 'Style', favOnly: 'Favorites only',
    dlSvg: 'Download SVG', dlPng: 'Download PNG', shuffle: 'Shuffle variants', variants: 'Variants',
    baseColor: 'Base color', harmony: 'Harmony', fromMood: 'From industry mood', copyAll: 'Copy all',
    contrast: 'WCAG contrast matrix', exportHtml: 'Export HTML ↗', refreshPreview: 'Refresh preview',
    exportMd: 'Export Markdown', print: 'Print', exportCsv: 'Export CSV',
    dlJson: 'Download project JSON', openBook: 'Open printable brand book ↗', importJson: 'Import JSON',
    footerNote: 'Runs entirely in your browser. Your projects never leave this device.',
    dashboard: 'Dashboard', names: 'Names', logo: 'Logo', colors: 'Colors', slogans: 'Slogans',
    landing: 'Landing page', plan: 'Business plan', pricing: 'Pricing', calendar: 'Content calendar',
    deck: 'Pitch deck', brandkit: 'Brand kit', copied: 'Copied to clipboard', saved: 'Project saved',
    loaded: 'Project loaded', duplicated: 'Project duplicated', deleted: 'Project deleted',
    noSaved: 'No saved projects yet.', load: 'Load', duplicate: 'Duplicate', del: 'Delete',
    select: 'Select', selected: 'Selected', copy: 'Copy', score: 'Score', checkRegistrar: 'format valid — check at registrar',
    invalidFormat: 'invalid domain format', complete: 'complete', ofModules: 'of 10 modules ready',
    untitled: 'Untitled project', lock: 'Lock', unlock: 'Unlock', generated: 'Generated',
    needIdea: 'Add a business idea first — or load the sample project.',
    downloaded: 'Download started', imported: 'Project imported', importFail: 'Could not import that file.'
  },
  ar: {
    skip: 'تخطَّ إلى المحتوى', sample: 'مشروع تجريبي', saveProject: 'حفظ المشروع',
    heroEyebrow: '✦ حقيبة إطلاق الشركات الناشئة · عربي / EN', heroTitle: 'فكرة واحدة تدخل… علامة كاملة تخرج.',
    heroSub: 'أدخل فكرة عملك مرة واحدة، ثم اصنع الأسماء والشعار والألوان والشعارات النصية وصفحة الهبوط وخطة العمل والتسعير وتقويم محتوى 30 يومًا وعرض المستثمرين ودليل الهوية — كل ذلك في متصفحك دون تسجيل.',
    ad1: 'مساحة إعلانية 1 — محجوزة لبانر راعٍ (728×90)',
    ad2: 'مساحة إعلانية 2 — محجوزة لبطاقة راعٍ (300×250)',
    modules: 'الوحدات', progress: 'تقدم الإطلاق', savedProjects: 'المشاريع المحفوظة',
    dashEyebrow: '✦ لوحة التحكم', dashTitle: 'موجز مشروعك',
    dashSub: 'كل ما يلي يشارك هذا الموجز. غيّره وستتولد كل الوحدات من الحالة نفسها. يُحفظ تلقائيًا على جهازك أثناء الكتابة.',
    fIdea: 'فكرة العمل', fIndustry: 'القطاع', fAudience: 'الجمهور المستهدف', fTone: 'نبرة العلامة',
    fKeywords: 'الكلمات المفتاحية (مفصولة بفواصل)', fBudget: 'ميزانية الإطلاق (دولار)', fProjectName: 'اسم المشروع',
    forgeAll: 'اصنع كل شيء ↗', newProject: 'مشروع جديد',
    m1e: 'مولّد الأسماء', m1t: 'أسماء الأعمال', m1s: '50 اسمًا بأنماط مركّبة ومبتكرة وبادئات ولواحق ونقحرة عربية، مع تقييم للطول وسهولة النطق. صفوف النطاقات تتحقق من الصيغة فقط — التوفر الحقيقي يُفحص لدى مسجّل نطاقات.',
    m2e: 'استوديو الشعار', m2t: 'استوديو الشعار', m2s: 'اختر الأيقونة والخط ومخطط الألوان والتخطيط. شبكة البدائل تتحدث مباشرة؛ صدّر SVG أو PNG بجودة إنتاج.',
    m3e: 'لوحة الألوان', m3t: 'لوحة الألوان', m3s: 'لوحات متناسقة من لون أساسي أو مزاج قطاعك. اقفل الألوان التي تحبها وانسخ قيم hex وافحص كل زوج وفق WCAG AA/AAA.',
    m4e: 'مولّد الشعارات النصية', m4t: 'الشعارات النصية — عربي وإنجليزي', m4s: '30 شعارًا على الأقل لكل لغة، مبنية من فكرتك وجمهورك ونبرتك. نجّم المفضلة وانسخ بنقرة واحدة.',
    m5e: 'منشئ صفحة الهبوط', m5t: 'صفحة الهبوط', m5s: 'معاينة مباشرة مبنية من اسمك وشعارك وألوانك وشعارك النصي. حرّر النص ثم صدّر صفحة HTML مستقلة في ملف واحد.',
    m6e: 'خطة العمل', m6t: 'خطة العمل', m6s: 'خطة منظمة مع حجم السوق وجدول منافسين قابل للتحرير ونموذج إيرادات وتفصيل تكاليف وحاسبة نقطة تعادل مع رسم بياني.',
    m7e: 'حاسبة التسعير', m7t: 'حاسبة التسعير', m7s: 'تسعير بالتكلفة والهامش، ومرساة منافسين، وثلاث باقات اشتراك، ووحدات نقطة التعادل مع رسم للأرباح.',
    m8e: 'تقويم المحتوى', m8t: 'تقويم محتوى اجتماعي 30 يومًا', m8s: 'ثلاثون منشورًا جاهزًا مع خطاف ونص ووسوم ودعوة إجراء، بالعربية أو الإنجليزية، لمنصتك المختارة.',
    m9e: 'عرض المستثمرين', m9t: 'مخطط عرض المستثمرين', m9s: 'إحدى عشرة شريحة مولّدة من بيانات مشروعك. عاين داخل التطبيق وصدّر Markdown أو ملف شرائح HTML مستقلًا.',
    m10e: 'تصدير حقيبة الهوية', m10t: 'حقيبة الهوية ودليل العلامة', m10s: 'نزّل المشروع كاملًا بصيغة JSON، أو افتح دليل علامة قابلًا للطباعة فيه الشعار والألوان والخطوط والصوت والشعارات.',
    generate: 'توليد', regenerate: 'إعادة توليد', styleFilter: 'النمط', favOnly: 'المفضلة فقط',
    dlSvg: 'تنزيل SVG', dlPng: 'تنزيل PNG', shuffle: 'خلط البدائل', variants: 'البدائل',
    baseColor: 'اللون الأساسي', harmony: 'التناسق', fromMood: 'من مزاج القطاع', copyAll: 'نسخ الكل',
    contrast: 'مصفوفة تباين WCAG', exportHtml: 'تصدير HTML ↗', refreshPreview: 'تحديث المعاينة',
    exportMd: 'تصدير Markdown', print: 'طباعة', exportCsv: 'تصدير CSV',
    dlJson: 'تنزيل JSON المشروع', openBook: 'فتح دليل العلامة للطباعة ↗', importJson: 'استيراد JSON',
    footerNote: 'يعمل بالكامل في متصفحك. مشاريعك لا تغادر هذا الجهاز أبدًا.',
    dashboard: 'لوحة التحكم', names: 'الأسماء', logo: 'الشعار', colors: 'الألوان', slogans: 'الشعارات النصية',
    landing: 'صفحة الهبوط', plan: 'خطة العمل', pricing: 'التسعير', calendar: 'تقويم المحتوى',
    deck: 'عرض المستثمرين', brandkit: 'حقيبة الهوية', copied: 'تم النسخ', saved: 'تم حفظ المشروع',
    loaded: 'تم تحميل المشروع', duplicated: 'تم تكرار المشروع', deleted: 'تم حذف المشروع',
    noSaved: 'لا مشاريع محفوظة بعد.', load: 'تحميل', duplicate: 'تكرار', del: 'حذف',
    select: 'اختيار', selected: 'مختار', copy: 'نسخ', score: 'التقييم', checkRegistrar: 'صيغة صحيحة — تحقق لدى المسجّل',
    invalidFormat: 'صيغة نطاق غير صحيحة', complete: 'مكتمل', ofModules: 'من 10 وحدات جاهزة',
    untitled: 'مشروع بلا عنوان', lock: 'قفل', unlock: 'فتح القفل', generated: 'تم التوليد',
    needIdea: 'أضف فكرة عمل أولًا — أو حمّل المشروع التجريبي.',
    downloaded: 'بدأ التنزيل', imported: 'تم استيراد المشروع', importFail: 'تعذر استيراد هذا الملف.'
  }
};
const INDUSTRIES = {
  technology: { en: 'Technology', ar: 'تقنية', roots: ['cloud', 'byte', 'nova', 'stack', 'pixel', 'logic', 'orbit', 'signal'], mood: '#2563eb', icon: 'bolt' },
  food: { en: 'Food & Beverage', ar: 'أطعمة ومشروبات', roots: ['brew', 'bean', 'table', 'olive', 'spice', 'harvest', 'crumb', 'feast'], mood: '#b45309', icon: 'coffee' },
  fashion: { en: 'Fashion & Beauty', ar: 'أزياء وجمال', roots: ['velvet', 'silk', 'aura', 'bloom', 'atelier', 'glow', 'thread', 'muse'], mood: '#be185d', icon: 'feather' },
  health: { en: 'Health & Fitness', ar: 'صحة ولياقة', roots: ['pulse', 'vital', 'form', 'stride', 'balance', 'core', 'energy', 'well'], mood: '#059669', icon: 'heart' },
  education: { en: 'Education', ar: 'تعليم', roots: ['learn', 'mind', 'scholar', 'path', 'mentor', 'bright', 'quest', 'academy'], mood: '#7c3aed', icon: 'book' },
  finance: { en: 'Finance', ar: 'تمويل', roots: ['ledger', 'capital', 'vault', 'yield', 'trust', 'fund', 'coin', 'ledger'], mood: '#0f766e', icon: 'chart' },
  travel: { en: 'Travel', ar: 'سفر', roots: ['voyage', 'atlas', 'harbor', 'summit', 'wander', 'route', 'haven', 'compass'], mood: '#0284c7', icon: 'compass' },
  ecommerce: { en: 'E-commerce', ar: 'تجارة إلكترونية', roots: ['cart', 'market', 'shelf', 'bazaar', 'store', 'goods', 'crate', 'shop'], mood: '#ea580c', icon: 'cart' },
  creative: { en: 'Creative', ar: 'إبداع', roots: ['canvas', 'studio', 'frame', 'ink', 'craft', 'vision', 'muse', 'forge'], mood: '#db2777', icon: 'camera' },
  realestate: { en: 'Real Estate', ar: 'عقارات', roots: ['haven', 'estate', 'keystone', 'dwelling', 'terrace', 'arcade', 'home', 'nest'], mood: '#92400e', icon: 'key' }
};
function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function uid() { return 'p' + Date.now().toString(36) + Math.floor(Math.random() * 9999).toString(36); }
function money(n) { const v = Number(n) || 0; return '$' + v.toLocaleString('en-US', { maximumFractionDigits: v % 1 ? 2 : 0 }); }
function keywordsOf(p) {
  const raw = String(p.keywords || '').split(',').map(function (s) { return s.trim().toLowerCase().replace(/[^a-z0-9 ]/g, ''); }).filter(Boolean);
  const ideaWords = String(p.idea || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 3 && ['with', 'that', 'this', 'from', 'your', 'their', 'about', 'online', 'service', 'services', 'platform'].indexOf(w) < 0; });
  return Array.from(new Set(raw.concat(ideaWords))).slice(0, 10);
}
function scoreName(name) {
  const n = String(name).toLowerCase().replace(/[^a-z]/g, '');
  if (!n) return 0;
  let score = 100;
  if (n.length < 4) score -= (4 - n.length) * 8;
  if (n.length > 9) score -= (n.length - 9) * 5;
  const vowels = (n.match(/[aeiou]/g) || []).length;
  const ratio = vowels / n.length;
  score -= Math.abs(ratio - 0.42) * 70;
  const clusters = n.match(/[^aeiou]{3,}/g) || [];
  score -= clusters.length * 9;
  if (/(.)\1\1/.test(n)) score -= 10;
  if (/[aeiou]$/.test(n)) score += 4;
  return Math.max(5, Math.min(99, Math.round(score)));
}
function domainCheck(name) {
  const slug = String(name).toLowerCase().replace(/[^a-z0-9-]/g, '');
  const valid = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(slug) && slug.length >= 2 && slug.indexOf('--') < 0;
  return { slug: slug, valid: valid, variants: ['.com', '.io', '.co'].map(function (t) { return slug + t; }) };
}
function generateNames(p, count) {
  count = count || 50;
  const ind = INDUSTRIES[p.industry] || INDUSTRIES.technology;
  const keys = keywordsOf(p);
  const roots = Array.from(new Set(keys.concat(ind.roots)));
  const prefixes = ['get', 'try', 'go', 'my', 'the', 'use', 'join', 'hello', 'hey', 'by'];
  const suffixes = ['ly', 'hub', 'lab', 'hq', 'ify', 'io', 'app', 'base', 'nest', 'works', 'forge', 'loop', 'mind', 'box'];
  const arabicRoots = ['noor', 'qamar', 'layl', 'sahra', 'barq', 'nahl', 'ward', 'bahr', 'shams', 'nujoom', 'yasmin', 'safa', 'amar', 'layali', 'zain', 'karam', 'huda', 'fajr', 'nada', 'rimal'];
  const arabicSuffix = ['ia', 'a', 'labs', 'hub', 'studio', 'works', 'nest', 'ly'];
  const syllA = ['ka', 'ze', 'no', 'va', 'mi', 'lo', 'ra', 'ti', 'sa', 'nu', 've', 'xo', 'al', 'or', 'be', 'fi'];
  const syllB = ['ra', 'lo', 'mi', 'ta', 'na', 'vi', 'ko', 'sa', 'ri', 'da', 'me', 'nu'];
  const syllC = ['a', 'o', 'ia', 'io', 'ly', 'ra', 'na', ''];
  const out = []; const seen = {};
  function add(name, style) {
    const clean = cap(String(name).replace(/[^a-zA-Z]/g, ''));
    const key = clean.toLowerCase();
    if (clean.length < 3 || clean.length > 16 || seen[key]) return;
    seen[key] = 1;
    out.push({ name: clean, style: style, score: scoreName(clean), domain: domainCheck(clean) });
  }
  let guard = 0;
  while (out.length < count && guard < 4000) {
    guard++;
    const slot = out.length % 4;
    if (slot === 0) {
      const a = pick(roots); const b = pick(roots.concat(ind.roots));
      if (a !== b) add(cap(a) + cap(b), 'compound');
    } else if (slot === 1) {
      add(pick(syllA) + pick(syllB) + pick(syllC), 'invented');
    } else if (slot === 2) {
      if (Math.random() < 0.5) add(pick(prefixes) + cap(pick(roots)), 'affix');
      else add(pick(roots) + pick(suffixes), 'affix');
    } else {
      if (Math.random() < 0.55) add(pick(arabicRoots) + pick(arabicSuffix), 'arabic');
      else add(cap(pick(arabicRoots)) + cap(pick(roots)), 'arabic');
    }
  }
  return out.slice(0, count);
}
function hexToHsl(hex) {
  let h = String(hex).replace('#', '');
  if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
  const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let hue = 0; const l = (max + min) / 2; const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (d !== 0) {
    if (max === r) hue = 60 * (((g - b) / d) % 6);
    else if (max === g) hue = 60 * ((b - r) / d + 2);
    else hue = 60 * ((r - g) / d + 4);
  }
  if (hue < 0) hue += 360;
  return { h: hue, s: s * 100, l: l * 100 };
}
function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(100, s)) / 100; l = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; } else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
  function part(v) { return Math.round((v + m) * 255).toString(16).padStart(2, '0'); }
  return ('#' + part(r) + part(g) + part(b)).toUpperCase();
}
function generatePalette(baseHex, harmony) {
  const base = hexToHsl(baseHex || '#C9A24B');
  const s = Math.max(28, Math.min(82, base.s || 55));
  let specs = [];
  if (harmony === 'analogous') specs = [[-40, s, 42], [-18, s, 54], [0, s, 48], [22, s, 60], [45, Math.max(20, s - 18), 72]];
  else if (harmony === 'triadic') specs = [[0, s, 46], [120, s, 42], [240, s, 52], [0, Math.max(18, s - 30), 82], [120, Math.max(18, s - 25), 24]];
  else if (harmony === 'monochrome') specs = [[0, s, 18], [0, s, 34], [0, s, 50], [0, Math.max(15, s - 20), 68], [0, Math.max(10, s - 35), 86]];
  else specs = [[0, s, 46], [180, s, 44], [0, Math.max(16, s - 28), 80], [180, Math.max(16, s - 22), 26], [30, Math.min(88, s + 8), 60]];
  return specs.map(function (sp) { return hslToHex(base.h + sp[0], sp[1], sp[2]); });
}
function luminance(hex) {
  let h = String(hex).replace('#', '');
  if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
  const parts = [0, 2, 4].map(function (i) {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * parts[0] + 0.7152 * parts[1] + 0.0722 * parts[2];
}
function contrastRatio(a, b) {
  const l1 = luminance(a), l2 = luminance(b);
  const hi = Math.max(l1, l2), lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}
function wcagLevel(ratio) {
  return { aaNormal: ratio >= 4.5, aaLarge: ratio >= 3, aaaNormal: ratio >= 7, aaaLarge: ratio >= 4.5 };
}
function breakEven(fixedCosts, price, unitCost) {
  const margin = Number(price) - Number(unitCost);
  if (margin <= 0) return { units: Infinity, revenue: Infinity, margin: margin };
  const units = Math.ceil(Number(fixedCosts) / margin);
  return { units: units, revenue: units * Number(price), margin: margin };
}
function pricingMath(cost, markupPct, marginPct, competitor) {
  const c = Number(cost) || 0;
  const costPlus = c * (1 + (Number(markupPct) || 0) / 100);
  const m = Math.min(95, Math.max(0, Number(marginPct) || 0)) / 100;
  const marginPrice = m >= 1 ? c : c / (1 - m);
  const anchor = Number(competitor) || 0;
  const recommended = anchor > 0 ? (marginPrice + anchor) / 2 : marginPrice;
  return { costPlus: costPlus, marginPrice: marginPrice, anchor: anchor, recommended: recommended };
}
function subscriptionTiers(base) {
  const b = Math.max(1, Math.round(Number(base) || 19));
  return [
    { name: 'Starter', price: b, features: ['Core features', '1 workspace', 'Email support', 'Monthly reports'] },
    { name: 'Growth', price: Math.round(b * 2.4), features: ['Everything in Starter', '5 workspaces', 'Priority support', 'Advanced analytics', 'Integrations'] },
    { name: 'Scale', price: Math.round(b * 5), features: ['Everything in Growth', 'Unlimited workspaces', 'Dedicated manager', 'Custom reporting', 'SLA support'] }
  ];
}
const TONE_WORDS = {
  bold: { en: 'fearless', ar: 'بجرأة' }, friendly: { en: 'warm', ar: 'بودّ' },
  luxury: { en: 'refined', ar: 'برقيّ' }, minimal: { en: 'simple', ar: 'ببساطة' },
  playful: { en: 'joyful', ar: 'بمرح' }, trustworthy: { en: 'trusted', ar: 'بثقة' }
};
function sloganContext(p) {
  const keys = keywordsOf(p);
  return {
    name: p.selectedName || p.projectName || 'BrandForge',
    idea: (p.idea || 'your idea').trim(),
    audience: (p.audience || 'people who care').trim(),
    keyword: keys[0] || 'craft',
    keyword2: keys[1] || 'quality',
    industry: (INDUSTRIES[p.industry] || INDUSTRIES.technology).en.toLowerCase(),
    tone: (TONE_WORDS[p.tone] || TONE_WORDS.bold).en,
    toneAr: (TONE_WORDS[p.tone] || TONE_WORDS.bold).ar
  };
}
function fillTemplate(tpl, ctx) {
  return tpl.replace(/\{(\w+)\}/g, function (m, k) { return ctx[k] || m; });
}
const SLOGANS_EN = [
  '{name}. Built for {audience}.', 'Where {keyword} meets {keyword2}.', '{capKeyword}, reimagined.',
  'Made {tone}. Made for you.', 'Less noise. More {keyword}.', 'Your {keyword}, elevated.',
  'Start {tone}. Stay ahead.', 'The {industry} experience, perfected.', 'Crafted for {audience} who expect more.',
  'Do {keyword} the {name} way.', 'Small details. Big {keyword2}.', 'From idea to {keyword} in minutes.',
  '{name} — because {audience} deserve better.', 'Turn everyday moments into {keyword} moments.',
  'Quality you can feel. {keyword2} you can trust.', 'Designed {tone}, delivered daily.',
  'The smarter way to {keyword}.', 'Where {audience} begin.', 'Boldly {keyword}. Beautifully simple.',
  'Your next chapter starts with {name}.', '{keyword} without the compromise.', 'Made to be remembered.',
  'Experience {keyword2}, the {tone} way.', 'For {audience}. For life.', 'Think {keyword}. Think {name}.',
  'Elevate the everyday.', 'Craft, care, and {keyword} — in every detail.', 'Join {audience} already switching to {name}.',
  'The {tone} choice in {industry}.', 'More {keyword}. Less effort.', 'Built to last. Priced to start.',
  'Where quality finds {audience}.', '{name}: {keyword} done right.', 'Begin {tone}. Grow with {name}.',
  'Everything {audience} need, nothing they do not.', 'A better {keyword} is here.', 'Signature {keyword2}, delivered.',
  'Made by makers, for {audience}.', 'The future of {industry} is {tone}.', 'Love your {keyword} again.'
];
const SLOGANS_AR = [
  '{name}… صُنع خصيصًا لـ{audienceAr}.', 'حيث يلتقي الإتقان بالذوق.', 'تجربة جديدة… بروح عربية أصيلة.',
  'صُنع {toneAr}، وصُمم ليليق بك.', 'ضجيج أقل… وقيمة أكبر.', 'ارتقِ بيومك مع {name}.',
  'ابدأ {toneAr} وابقَ في المقدمة.', 'تجربة متقنة في كل تفصيلة.', 'لمن يتوقع الأفضل دائمًا.',
  'افعلها على طريقة {name}.', 'تفاصيل صغيرة… وأثر كبير.', 'من الفكرة إلى الإنجاز في دقائق.',
  '{name}… لأنك تستحق الأفضل.', 'حوّل لحظاتك اليومية إلى لحظات استثنائية.',
  'جودة تُلمس… وثقة تُبنى.', 'صُمم {toneAr} ويصلك كل يوم.',
  'الطريقة الأذكى لإنجاز أكثر.', 'من هنا تبدأ الحكاية.', 'ببساطة جميلة… وحضور لا يُنسى.',
  'فصلك القادم يبدأ مع {name}.', 'بلا مساومة على الجودة.', 'صُنع ليبقى في الذاكرة.',
  'عِش التجربة {toneAr}.', 'لك… ولأسلوب حياتك.', 'فكّر في الجودة… فكّر في {name}.',
  'ارتقِ بالعادي إلى استثنائي.', 'حرفية وعناية في كل تفصيلة.', 'انضم إلى من اختاروا {name}.',
  'الخيار الأذكى اليوم.', 'قيمة أكبر… وجهد أقل.', 'بُني ليدوم… وسعره في المتناول.',
  'حيث تجد الجودة أهلها.', '{name}… الإتقان كما يجب أن يكون.', 'ابدأ {toneAr} ونمُ مع {name}.',
  'كل ما تحتاجه… ولا شيء زائد.', 'الأفضل وصل أخيرًا.', 'لمسة مميزة تصل إليك.',
  'من صُنّاع شغوفين… إليك.', 'المستقبل يُصنع {toneAr}.', 'أحبّ يومك من جديد مع {name}.'
];
function generateSlogans(p, lang) {
  const ctx = sloganContext(p);
  ctx.capKeyword = cap(ctx.keyword);
  ctx.audienceAr = p.audienceAr || 'عملائنا';
  const list = lang === 'ar' ? SLOGANS_AR : SLOGANS_EN;
  return list.map(function (tpl) { return fillTemplate(tpl, ctx); });
}
const CALENDAR_TYPES = {
  en: [
    { type: 'Hook story', hook: 'Stop scrolling — this changes how you think about {keyword}.', cta: 'Save this post' },
    { type: 'Educational', hook: '3 mistakes {audience} make with {keyword} (and the fix).', cta: 'Share with a friend' },
    { type: 'Behind the scenes', hook: 'Inside {name}: how we craft every detail.', cta: 'Follow for more' },
    { type: 'Social proof', hook: 'What {audience} say after switching to {name}.', cta: 'Read the reviews' },
    { type: 'Offer', hook: 'This week only: a {tone} way to start with {name}.', cta: 'Tap the link in bio' },
    { type: 'Question', hook: 'Quick question for {audience}: what matters most?', cta: 'Tell us in the comments' },
    { type: 'Tutorial', hook: '60 seconds to better {keyword}. Watch this.', cta: 'Try it today' },
    { type: 'Myth busting', hook: 'Myth: great {keyword} has to be expensive. Reality:', cta: 'Learn more' },
    { type: 'Community', hook: 'Spotlight on our community of {audience}.', cta: 'Tag someone who should join' },
    { type: 'Product focus', hook: 'Meet the detail everyone asks about.', cta: 'Shop now' }
  ],
  ar: [
    { type: 'قصة جاذبة', hook: 'توقف عن التمرير — هذا سيغيّر نظرتك تمامًا.', cta: 'احفظ المنشور' },
    { type: 'تعليمي', hook: '3 أخطاء شائعة… والحل أبسط مما تظن.', cta: 'شاركه مع صديق' },
    { type: 'خلف الكواليس', hook: 'من داخل {name}: كيف نصنع كل تفصيلة.', cta: 'تابعنا للمزيد' },
    { type: 'دليل اجتماعي', hook: 'ماذا يقول عملاؤنا بعد تجربة {name}؟', cta: 'اقرأ الآراء' },
    { type: 'عرض', hook: 'هذا الأسبوع فقط: بداية مميزة مع {name}.', cta: 'الرابط في البايو' },
    { type: 'سؤال', hook: 'سؤال سريع: ما الأهم بالنسبة لك؟', cta: 'أخبرنا في التعليقات' },
    { type: 'شرح سريع', hook: '60 ثانية فقط لنتيجة أفضل. شاهد.', cta: 'جرّب اليوم' },
    { type: 'تصحيح مفاهيم', hook: 'خرافة: الجودة العالية تعني سعرًا مرتفعًا. الحقيقة:', cta: 'اعرف المزيد' },
    { type: 'مجتمع', hook: 'نسلّط الضوء على مجتمعنا الرائع.', cta: 'اذكر من يجب أن ينضم' },
    { type: 'تركيز على المنتج', hook: 'تعرّف على التفصيلة التي يسأل عنها الجميع.', cta: 'تسوق الآن' }
  ]
};
function generateCalendar(p, opts) {
  opts = opts || {};
  const lang = opts.lang || 'en';
  const platform = opts.platform || 'Instagram';
  const pillars = (opts.pillars && opts.pillars.length ? opts.pillars : ['Education', 'Story', 'Offer', 'Community']);
  const ctx = sloganContext(p);
  const types = CALENDAR_TYPES[lang] || CALENDAR_TYPES.en;
  const tagBase = [ctx.name.replace(/[^A-Za-z0-9]/g, ''), cap(ctx.keyword).replace(/[^A-Za-z0-9]/g, ''), 'Startup', 'SmallBusiness', cap(ctx.industry.split(' ')[0]).replace(/[^A-Za-z0-9]/g, '')];
  const rows = [];
  for (let day = 1; day <= 30; day++) {
    const t = types[(day - 1) % types.length];
    const pillar = pillars[(day - 1) % pillars.length];
    const hook = fillTemplate(t.hook, ctx);
    const caption = lang === 'ar'
      ? hook + ' في ' + ctx.name + ' نؤمن أن التفاصيل تصنع الفرق. تابعنا على ' + platform + ' لمزيد من ' + pillar + '.'
      : hook + ' At ' + ctx.name + ' we believe details make the difference. Follow along on ' + platform + ' for more ' + pillar.toLowerCase() + ' content made for ' + ctx.audience + '.';
    rows.push({
      day: day, platform: platform, pillar: pillar, type: t.type, hook: hook, caption: caption,
      hashtags: tagBase.map(function (h) { return '#' + h; }).join(' ') + (lang === 'ar' ? ' #علامة_تجارية #ريادة_أعمال' : ''),
      cta: t.cta
    });
  }
  return rows;
}
function calendarCsv(rows) {
  function cell(v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; }
  const head = ['Day', 'Platform', 'Pillar', 'Type', 'Hook', 'Caption', 'Hashtags', 'CTA'].join(',');
  const lines = rows.map(function (r) { return [r.day, r.platform, r.pillar, r.type, r.hook, r.caption, r.hashtags, r.cta].map(cell).join(','); });
  return head + '\n' + lines.join('\n');
}
const ICONS = {
  bolt: 'M13 2 L4 14 h6 l-2 8 L20 9 h-7 z',
  star: 'M12 2 l2.9 6.3 6.9.8 -5.1 4.7 1.4 6.8 L12 17.2 5.9 20.6 7.3 13.8 2.2 9.1 9.1 8.3 z',
  leaf: 'M5 19 C5 10 11 4 20 4 C20 13 14 19 6 19 M5 19 C8 14 12 10 17 7',
  heart: 'M12 20 C6 15.5 3 12.3 3 8.9 C3 6 5.2 4 7.8 4 C9.5 4 11.1 4.9 12 6.2 C12.9 4.9 14.5 4 16.2 4 C18.8 4 21 6 21 8.9 C21 12.3 18 15.5 12 20 z',
  shield: 'M12 3 L20 5.5 V11 C20 16 16.5 19.4 12 21 C7.5 19.4 4 16 4 11 V5.5 z',
  diamond: 'M7 4 H17 L21 9 L12 20 L3 9 z M3 9 H21 M12 20 L8.5 9 L12 4 L15.5 9 L12 20',
  sun: 'M12 8 a4 4 0 1 0 0.001 0 M12 2 v3 M12 19 v3 M2 12 h3 M19 12 h3 M4.5 4.5 l2 2 M17.5 17.5 l2 2 M19.5 4.5 l-2 2 M6.5 17.5 l-2 2',
  moon: 'M20 14.5 A8.5 8.5 0 1 1 9.5 4 A7 7 0 0 0 20 14.5 z',
  mountain: 'M3 19 L9 8 L13 14 L16 10 L21 19 z',
  wave: 'M2 9 C5 5.5 8 5.5 11 9 C14 12.5 17 12.5 20 9 M2 15 C5 11.5 8 11.5 11 15 C14 18.5 17 18.5 20 15',
  crown: 'M3 18 L4.5 8 L9 12 L12 5 L15 12 L19.5 8 L21 18 z M4 21 H20',
  rocket: 'M12 2 C15.5 5 17 9 16.5 13 L12 17 L7.5 13 C7 9 8.5 5 12 2 z M7.5 13 L4 18 L8 17 M16.5 13 L20 18 L16 17 M12 21 v-3',
  coffee: 'M5 9 H17 V15 a4 4 0 0 1 -4 4 H9 a4 4 0 0 1 -4 -4 z M17 10.5 h1.5 a2.8 2.8 0 0 1 0 5.6 H17 M8 3.5 c0 1.4 -1 1.6 -1 3 M12 3.5 c0 1.4 -1 1.6 -1 3',
  code: 'M8 6 L3 12 L8 18 M16 6 L21 12 L16 18 M13.5 4 L10.5 20',
  chart: 'M4 20 V10 M10 20 V4 M16 20 V13 M21 20 H3',
  chat: 'M4 5 H20 V16 H12 L6 20 V16 H4 z',
  cart: 'M3 4 H6 L8 16 H19 L21 8 H7 M9 21 a1.4 1.4 0 1 0 0.001 0 M18 21 a1.4 1.4 0 1 0 0.001 0',
  camera: 'M4 8 H8 L10 5 H14 L16 8 H20 V19 H4 z M12 16.5 a3.5 3.5 0 1 0 0.001 0',
  music: 'M9 18 V5 L20 3 V16 M9 18 a3 3 0 1 1 -0.001 0 M20 16 a3 3 0 1 1 -0.001 0',
  globe: 'M12 21 a9 9 0 1 0 0.001 0 M3 12 H21 M12 3 C15 6.5 15 17.5 12 21 C9 17.5 9 6.5 12 3',
  feather: 'M20 4 C13 4 6 10 5 18 L4 20 L6 19 C14 18 20 12 20 4 z M5 19 C8 13 13 8 18 6',
  cube: 'M12 3 L21 7.5 V16.5 L12 21 L3 16.5 V7.5 z M3 7.5 L12 12 L21 7.5 M12 12 V21',
  key: 'M14.5 14.5 A5 5 0 1 1 17.5 9.5 L21 6 M17 10 L20 13 M14 7 L17 10',
  compass: 'M12 21 a9 9 0 1 0 0.001 0 M15.5 8.5 L13.5 13.5 L8.5 15.5 L10.5 10.5 z',
  book: 'M5 3 H19 V21 H5 z M5 18 H19 M9 7 H15',
  spark: 'M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 z',
  hexagon: 'M12 2.5 L20.5 7.2 V16.8 L12 21.5 L3.5 16.8 V7.2 z',
  triangle: 'M12 4 L21 20 H3 z',
  circle: 'M12 21 a9 9 0 1 0 0.001 0 M12 16 a4 4 0 1 0 0.001 0'
};
const LOGO_FONTS = ['Manrope', 'DM Sans', 'Playfair Display', 'Space Grotesk', 'Poppins', 'Inter', 'IBM Plex Sans Arabic'];
const LOGO_SCHEMES = [
  { name: 'Onyx Gold', bg: '#111110', fg: '#C9A24B', text: '#111110' },
  { name: 'Ivory Ink', bg: '#F4EFE3', fg: '#141310', text: '#141310' },
  { name: 'Deep Teal', bg: '#0F3D3E', fg: '#E8C87E', text: '#0F3D3E' },
  { name: 'Royal Blue', bg: '#1D3FAE', fg: '#FFFFFF', text: '#1D3FAE' },
  { name: 'Terracotta', bg: '#B5502A', fg: '#FFF3E4', text: '#8A3B1E' },
  { name: 'Forest', bg: '#1E4634', fg: '#D9E8C9', text: '#1E4634' },
  { name: 'Plum', bg: '#43234F', fg: '#F0C9E8', text: '#43234F' },
  { name: 'Mono', bg: '#FFFFFF', fg: '#111110', text: '#111110' }
];
function iconSvg(icon, color, size) {
  const d = ICONS[icon] || ICONS.spark;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="' + color + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
}
function logoSvg(p, opts) {
  opts = opts || {};
  const name = opts.name || p.selectedName || p.projectName || 'BrandForge';
  const icon = opts.icon || p.logo.icon;
  const font = opts.font || p.logo.font;
  const scheme = opts.scheme || LOGO_SCHEMES[p.logo.scheme] || LOGO_SCHEMES[0];
  const layout = opts.layout || p.logo.layout;
  const tagline = opts.tagline != null ? opts.tagline : (p.slogan || '');
  const d = ICONS[icon] || ICONS.spark;
  const iconGroup = function (x, y, scale, color) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + scale + ')" fill="none" stroke="' + color + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></g>';
  };
  if (layout === 'top') {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" width="480" height="300" role="img" aria-label="' + esc(name) + ' logo">'
      + '<rect x="190" y="24" width="100" height="100" rx="26" fill="' + scheme.bg + '"/>'
      + iconGroup(212, 46, 2.35, scheme.fg)
      + '<text x="240" y="190" text-anchor="middle" font-family="' + font + ', sans-serif" font-size="46" font-weight="800" fill="' + scheme.text + '">' + esc(name) + '</text>'
      + (tagline ? '<text x="240" y="228" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="17" fill="#6F6A5E">' + esc(tagline.slice(0, 56)) + '</text>' : '')
      + '</svg>';
  }
  if (layout === 'badge') {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" width="480" height="300" role="img" aria-label="' + esc(name) + ' logo">'
      + '<circle cx="240" cy="118" r="86" fill="' + scheme.bg + '"/>'
      + '<circle cx="240" cy="118" r="74" fill="none" stroke="' + scheme.fg + '" stroke-width="1.6" stroke-dasharray="3 5"/>'
      + iconGroup(206, 84, 2.85, scheme.fg)
      + '<text x="240" y="252" text-anchor="middle" font-family="' + font + ', sans-serif" font-size="42" font-weight="800" fill="' + scheme.text + '">' + esc(name) + '</text>'
      + '</svg>';
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" width="640" height="220" role="img" aria-label="' + esc(name) + ' logo">'
    + '<rect x="24" y="44" width="132" height="132" rx="34" fill="' + scheme.bg + '"/>'
    + iconGroup(54, 74, 3.1, scheme.fg)
    + '<text x="186" y="118" font-family="' + font + ', sans-serif" font-size="58" font-weight="800" fill="' + scheme.text + '">' + esc(name) + '</text>'
    + (tagline ? '<text x="190" y="156" font-family="DM Sans, sans-serif" font-size="20" fill="#6F6A5E">' + esc(tagline.slice(0, 52)) + '</text>' : '')
    + '</svg>';
}
function defaultProject() {
  return {
    id: uid(), projectName: '', idea: '', industry: 'technology', audience: '', tone: 'bold',
    keywords: '', budget: 5000, selectedName: '', favoriteNames: [], names: [],
    logo: { icon: 'spark', font: 'Manrope', scheme: 0, layout: 'left', variantSeed: 0 },
    palette: generatePalette('#C9A24B', 'complementary'), paletteLocks: [false, false, false, false, false],
    baseColor: '#C9A24B', harmony: 'complementary',
    slogansEn: [], slogansAr: [], favoriteSlogans: [], slogan: '', sloganLang: 'en',
    landing: { headline: '', subtext: '', cta: 'Get started', features: '', pricingNote: '' },
    plan: {
      tam: 1200000, sam: 180000, som: 12000, price: 29, unitCost: 9, fixedCosts: 4200,
      competitors: [
        { name: 'Competitor A', price: 39, strength: 'Known brand', weakness: 'Slow support' },
        { name: 'Competitor B', price: 19, strength: 'Low price', weakness: 'Limited features' }
      ]
    },
    pricing: { cost: 9, markup: 120, margin: 60, competitor: 39, fixedCosts: 4200, monthlyUnits: 300 },
    calendar: { platform: 'Instagram', lang: 'en', pillars: 'Education, Story, Offer, Community', rows: [] },
    deckSlide: 0, deckGenerated: false, updatedAt: Date.now()
  };
}
function sampleProject() {
  const p = defaultProject();
  p.projectName = 'NoorBrew launch';
  p.idea = 'Specialty coffee subscription delivering freshly roasted beans to remote workers';
  p.industry = 'food';
  p.audience = 'busy remote professionals';
  p.tone = 'friendly';
  p.keywords = 'coffee, ritual, morning, craft, fresh';
  p.budget = 8000;
  p.selectedName = 'NoorBrew';
  p.logo = { icon: 'coffee', font: 'Manrope', scheme: 4, layout: 'left', variantSeed: 1 };
  p.baseColor = '#B45309';
  p.palette = generatePalette('#B45309', 'analogous');
  p.harmony = 'analogous';
  p.landing = {
    headline: 'Fresh coffee, on your schedule',
    subtext: 'Small-batch beans roasted to order and delivered before your first meeting.',
    cta: 'Start my subscription',
    features: 'Roasted within 48 hours of shipping\nPause or skip anytime\nBrew guides in English and Arabic\nFree delivery over $35',
    pricingNote: 'Plans from $19 per month. Cancel anytime.'
  };
  return p;
}
function landingHtml(p) {
  const name = p.selectedName || p.projectName || 'BrandForge';
  const colors = p.palette && p.palette.length >= 5 ? p.palette : generatePalette('#C9A24B', 'complementary');
  const headline = p.landing.headline || sloganContext(p).name + ' — ' + (p.idea || 'Built for you');
  const subtext = p.landing.subtext || p.slogan || ('Made for ' + (p.audience || 'you') + '.');
  const cta = p.landing.cta || 'Get started';
  const features = String(p.landing.features || 'Fast to start\nHonest pricing\nSupport that answers').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
  const tiers = subscriptionTiers(pricingMath(p.pricing.cost, p.pricing.markup, p.pricing.margin, p.pricing.competitor).recommended);
  const featureCards = features.map(function (f) {
    return '<article class="card"><span class="mark">✦</span><h3>' + esc(f) + '</h3><p>Crafted with care for ' + esc(p.audience || 'our customers') + '.</p></article>';
  }).join('');
  const tierCards = tiers.map(function (t, i) {
    return '<article class="card' + (i === 1 ? ' featured' : '') + '"><p class="eyebrow">' + esc(t.name) + '</p><p class="price">$' + t.price + '<small>/mo</small></p><ul>'
      + t.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul><a class="btn" href="#cta">' + esc(cta) + '</a></article>';
  }).join('');
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
    + '<title>' + esc(name) + ' — ' + esc(headline) + '</title>\n<meta name="description" content="' + esc(subtext) + '">\n'
    + '<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Manrope:wght@700;800&display=swap" rel="stylesheet">\n'
    + '<style>body{margin:0;font-family:"DM Sans",sans-serif;color:#141310;background:#FAF9F6}header,main,footer{max-width:1080px;margin:auto;padding:24px}nav{display:flex;justify-content:space-between;align-items:center}.logo{font-family:Manrope,sans-serif;font-weight:800;font-size:22px}.eyebrow{letter-spacing:.18em;font-size:12px;font-weight:700;color:' + colors[0] + ';text-transform:uppercase}h1{font-family:Manrope,sans-serif;font-size:clamp(38px,6vw,64px);line-height:1.05;margin:12px 0}.sub{font-size:19px;color:#6F6A5E;max-width:640px}.btn{display:inline-block;background:#111110;color:#fff;text-decoration:none;border-radius:999px;padding:13px 26px;font-weight:700}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin:28px 0}.card{background:#fff;border:1px solid #E7E2D6;border-radius:20px;padding:24px}.featured{border-color:' + colors[0] + ';background:' + colors[2] + '}.mark{color:' + colors[0] + ';font-size:22px}.price{font-family:Manrope,sans-serif;font-size:40px;font-weight:800}.price small{font-size:15px;color:#6F6A5E}ul{color:#6F6A5E;padding-left:18px}footer{color:#6F6A5E;border-top:1px solid #E7E2D6}</style>\n</head>\n<body>\n'
    + '<header><nav><span class="logo">✦ ' + esc(name) + '</span><a class="btn" href="#pricing">' + esc(cta) + '</a></nav>'
    + '<p class="eyebrow">' + esc((INDUSTRIES[p.industry] || INDUSTRIES.technology).en) + '</p><h1>' + esc(headline) + '</h1><p class="sub">' + esc(subtext) + '</p>'
    + '<p><a class="btn" id="cta" href="#pricing">' + esc(cta) + ' ↗</a></p></header>\n'
    + '<main><section><p class="eyebrow">Why ' + esc(name) + '</p><div class="grid">' + featureCards + '</div></section>'
    + '<section id="pricing"><p class="eyebrow">Pricing</p><div class="grid">' + tierCards + '</div><p>' + esc(p.landing.pricingNote || '') + '</p></section></main>\n'
    + '<footer>© 2026 ' + esc(name) + '. All rights reserved.</footer>\n</body>\n</html>';
}
function planMarkdown(p) {
  const ctx = sloganContext(p);
  const be = breakEven(p.plan.fixedCosts, p.plan.price, p.plan.unitCost);
  const compRows = p.plan.competitors.map(function (c) { return '| ' + c.name + ' | ' + money(c.price) + ' | ' + c.strength + ' | ' + c.weakness + ' |'; }).join('\n');
  return '# Business Plan — ' + ctx.name + '\n\n'
    + '## Executive summary\n' + ctx.name + ' is a ' + ctx.industry + ' venture: ' + (p.idea || 'a new offering') + ', built for ' + ctx.audience + ' with a ' + ctx.tone + ' brand voice. Launch budget: ' + money(p.budget) + '.\n\n'
    + '## Problem\n' + cap(ctx.audience) + ' struggle to get consistent quality in ' + ctx.industry + ' without wasting time or overpaying.\n\n'
    + '## Solution\n' + (p.idea || ctx.name) + '. Differentiated by ' + ctx.keyword + ' and ' + ctx.keyword2 + ', delivered with a ' + ctx.tone + ' experience.\n\n'
    + '## Market sizing\n- TAM: ' + Number(p.plan.tam).toLocaleString() + ' potential customers\n- SAM: ' + Number(p.plan.sam).toLocaleString() + ' reachable customers\n- SOM (year 1 target): ' + Number(p.plan.som).toLocaleString() + ' customers\n\n'
    + '## Competitors\n| Competitor | Price | Strength | Weakness |\n|---|---|---|---|\n' + compRows + '\n\n'
    + '## Revenue model\nSubscription and direct sales at ' + money(p.plan.price) + ' per unit, unit cost ' + money(p.plan.unitCost) + ', contribution margin ' + money(be.margin) + ' per unit.\n\n'
    + '## Cost breakdown\n- Monthly fixed costs: ' + money(p.plan.fixedCosts) + '\n- Launch budget: ' + money(p.budget) + '\n- Unit cost: ' + money(p.plan.unitCost) + '\n\n'
    + '## Break-even\nBreak-even volume: ' + (isFinite(be.units) ? be.units.toLocaleString() + ' units' : 'not reachable at current price') + ' (' + (isFinite(be.revenue) ? money(be.revenue) + ' revenue' : '—') + ').\n\n'
    + '## Go to market\n30-day social content calendar, landing page, partnerships with communities serving ' + ctx.audience + ', and referral incentives.\n';
}
function deckSlides(p) {
  const ctx = sloganContext(p);
  const be = breakEven(p.plan.fixedCosts, p.plan.price, p.plan.unitCost);
  const pm = pricingMath(p.pricing.cost, p.pricing.markup, p.pricing.margin, p.pricing.competitor);
  return [
    { title: ctx.name, bullets: [p.slogan || ctx.tone + ' ' + ctx.industry + ' for ' + ctx.audience, 'Launch budget: ' + money(p.budget)] },
    { title: 'The problem', bullets: [cap(ctx.audience) + ' cannot get consistent ' + ctx.keyword + ' quality', 'Existing options are slow, generic or overpriced', 'Time and trust are being wasted every week'] },
    { title: 'The solution', bullets: [p.idea || ctx.name, 'Built around ' + ctx.keyword + ' and ' + ctx.keyword2, 'A ' + ctx.tone + ' experience from first click to delivery'] },
    { title: 'Product', bullets: String(p.landing.features || 'Core offer\nFast onboarding\nHuman support').split('\n').filter(Boolean).slice(0, 5) },
    { title: 'Market', bullets: ['TAM: ' + Number(p.plan.tam).toLocaleString() + ' customers', 'SAM: ' + Number(p.plan.sam).toLocaleString() + ' reachable customers', 'SOM year 1: ' + Number(p.plan.som).toLocaleString() + ' customers'] },
    { title: 'Business model', bullets: ['Price: ' + money(p.plan.price) + ' per unit', 'Unit cost: ' + money(p.plan.unitCost), 'Recommended price anchor: ' + money(Math.round(pm.recommended)), 'Subscription tiers from ' + money(subscriptionTiers(pm.recommended)[0].price) + '/month'] },
    { title: 'Competition', bullets: p.plan.competitors.map(function (c) { return c.name + ' (' + money(c.price) + ') — weakness: ' + c.weakness; }).concat(['Our edge: ' + ctx.keyword + ', speed and brand trust']) },
    { title: 'Go to market', bullets: ['30-day content calendar on ' + p.calendar.platform, 'Landing page with clear pricing', 'Community partnerships for ' + ctx.audience, 'Referral loop from day one'] },
    { title: 'Traction plan', bullets: ['Month 1: launch landing page and waitlist', 'Month 2: first 100 paying customers', 'Month 3: referral and partnerships', 'Break-even at ' + (isFinite(be.units) ? be.units.toLocaleString() + ' units' : 'a revised price')] },
    { title: 'Financials', bullets: ['Monthly fixed costs: ' + money(p.plan.fixedCosts), 'Contribution margin: ' + money(be.margin) + ' per unit', 'Break-even revenue: ' + (isFinite(be.revenue) ? money(be.revenue) : '—')] },
    { title: 'The ask', bullets: ['Raising / allocating ' + money(p.budget) + ' to launch', 'Use of funds: product, brand, first campaigns', 'Join us — ' + ctx.name + ' ↗'] }
  ];
}
function deckMarkdown(p) {
  return '# Pitch Deck — ' + sloganContext(p).name + '\n\n' + deckSlides(p).map(function (s, i) {
    return '## ' + (i + 1) + '. ' + s.title + '\n' + s.bullets.map(function (b) { return '- ' + b; }).join('\n');
  }).join('\n\n') + '\n';
}
function deckHtml(p) {
  const slides = deckSlides(p).map(function (s, i) {
    return '<section class="slide"><p class="eyebrow">' + (i + 1) + ' / ' + deckSlides(p).length + '</p><h2>' + esc(s.title) + '</h2><ul>'
      + s.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></section>';
  }).join('\n');
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>'
    + esc(sloganContext(p).name) + ' — Pitch Deck</title>\n'
    + '<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Manrope:wght@700;800&display=swap" rel="stylesheet">\n'
    + '<style>body{margin:0;font-family:"DM Sans",sans-serif;background:#111110;color:#fff}.slide{min-height:92vh;display:grid;align-content:center;padding:6vh 8vw;border-bottom:1px solid #333}.eyebrow{color:#C9A24B;letter-spacing:.18em;font-weight:700}h2{font-family:Manrope,sans-serif;font-size:clamp(34px,6vw,64px);margin:10px 0}li{font-size:clamp(17px,2.4vw,24px);color:#D8D2C4;margin:10px 0}</style>\n</head>\n<body>\n'
    + slides + '\n</body>\n</html>';
}
function completion(p) {
  const checks = [
    Boolean(p.idea), Boolean(p.selectedName), Boolean(p.logo && p.logo.icon),
    Boolean(p.palette && p.palette.length === 5), Boolean(p.favoriteSlogans.length || p.slogan),
    Boolean(p.landing.headline), Boolean(p.plan.competitors.length && p.plan.tam > 0),
    Boolean(p.pricing.cost > 0), Boolean(p.calendar.rows && p.calendar.rows.length === 30),
    Boolean(p.deckGenerated)
  ];
  const done = checks.filter(Boolean).length;
  return { checks: checks, done: done, total: 10, pct: Math.round(done * 10) };
}
let lang = 'en';
let P = defaultProject();
function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }
function $(id) { return document.getElementById(id); }
function toast(msg) {
  const el = $('toast'); if (!el) return;
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toast._timer); toast._timer = setTimeout(function () { el.classList.remove('show'); }, 2400);
}
function download(filename, content, type) {
  const blob = content instanceof Blob ? content : new Blob([content], { type: type || 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 800);
  toast(t('downloaded'));
}
function copyText(text) {
  function done() { toast(t('copied')); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
  else { fallbackCopy(text); done(); }
}
function fallbackCopy(text) {
  const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); } catch (e) { }
  ta.remove();
}
function slugFile() { return (P.selectedName || P.projectName || 'brandforge').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'brandforge'; }
function autosave() {
  P.updatedAt = Date.now();
  try { localStorage.setItem('brandforge_current', JSON.stringify(P)); } catch (e) { }
  renderProgress(); renderSummary();
}
function loadProjects() {
  try { return JSON.parse(localStorage.getItem('brandforge_projects') || '[]'); } catch (e) { return []; }
}
function storeProjects(list) { try { localStorage.setItem('brandforge_projects', JSON.stringify(list)); } catch (e) { } }
function applyI18n() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
  $('langBtn').textContent = lang === 'ar' ? 'English' : 'العربية';
  renderNav(); renderHeroStats();
}
const MODULES = [
  ['dashboard', 'dashboard', '✦'], ['mod-names', 'names', '01'], ['mod-logo', 'logo', '02'],
  ['mod-colors', 'colors', '03'], ['mod-slogans', 'slogans', '04'], ['mod-landing', 'landing', '05'],
  ['mod-plan', 'plan', '06'], ['mod-pricing', 'pricing', '07'], ['mod-calendar', 'calendar', '08'],
  ['mod-deck', 'deck', '09'], ['mod-brandkit', 'brandkit', '10']
];
function renderNav() {
  const c = completion(P);
  $('moduleNav').innerHTML = MODULES.map(function (m, i) {
    const done = i > 0 && c.checks[i - 1];
    return '<a href="#' + m[0] + '"><span class="num">' + m[2] + '</span>' + esc(t(m[1])) + (done ? '<span class="done" aria-hidden="true">✦</span>' : '') + '</a>';
  }).join('');
}
function renderHeroStats() {
  const c = completion(P);
  $('heroStats').innerHTML = [
    '<span class="stat-chip"><b>10</b> ' + esc(t('modules').toLowerCase()) + '</span>',
    '<span class="stat-chip"><b>50</b> ' + esc(t('names').toLowerCase()) + '</span>',
    '<span class="stat-chip"><b>30+</b> ' + esc(t('slogans')) + ' EN/AR</span>',
    '<span class="stat-chip"><b>' + c.pct + '%</b> ' + esc(t('complete')) + '</span>'
  ].join('');
}
function renderProgress() {
  const c = completion(P);
  const fill = $('progressFill'); if (!fill) return;
  fill.style.width = c.pct + '%';
  $('progressBarWrap').setAttribute('aria-valuenow', String(c.pct));
  $('progressText').textContent = c.pct + '% ' + t('complete') + ' · ' + c.done + ' ' + t('ofModules');
  renderNav(); renderHeroStats();
}
function renderSummary() {
  const ctx = sloganContext(P);
  const cells = [
    [t('fProjectName'), P.projectName || t('untitled')],
    [t('selected') + ' · ' + t('names'), P.selectedName || '—'],
    [t('fIndustry'), (INDUSTRIES[P.industry] || INDUSTRIES.technology)[lang === 'ar' ? 'ar' : 'en']],
    [t('fAudience'), P.audience || '—'],
    [t('fBudget'), money(P.budget)],
    [t('slogans'), P.slogan || '—']
  ];
  $('dashSummary').innerHTML = cells.map(function (c) {
    return '<div class="summary-cell"><div class="k">' + esc(c[0]) + '</div><div class="v">' + esc(c[1]) + '</div></div>';
  }).join('');
  $('kitSummary').innerHTML = '<div class="summary-grid">' + cells.map(function (c) {
    return '<div class="summary-cell"><div class="k">' + esc(c[0]) + '</div><div class="v">' + esc(c[1]) + '</div></div>';
  }).join('') + '</div><p class="muted">' + esc(ctx.name) + ' · ' + esc(P.palette.join('  ')) + ' · ' + esc(P.logo.font) + '</p>';
}
function syncBriefFromInputs() {
  P.idea = $('fIdea').value.trim(); P.industry = $('fIndustry').value;
  P.audience = $('fAudience').value.trim(); P.tone = $('fTone').value;
  P.keywords = $('fKeywords').value.trim(); P.budget = Number($('fBudget').value) || 0;
  P.projectName = $('fProjectName').value.trim();
}
function syncInputsFromProject() {
  $('fIdea').value = P.idea || ''; $('fIndustry').value = P.industry || 'technology';
  $('fAudience').value = P.audience || ''; $('fTone').value = P.tone || 'bold';
  $('fKeywords').value = P.keywords || ''; $('fBudget').value = P.budget || 0;
  $('fProjectName').value = P.projectName || '';
  $('baseColor').value = P.baseColor || '#C9A24B'; $('harmony').value = P.harmony || 'complementary';
}
function renderSaved() {
  const list = loadProjects();
  if (!list.length) { $('savedList').innerHTML = '<p class="muted">' + esc(t('noSaved')) + '</p>'; return; }
  $('savedList').innerHTML = list.map(function (pr) {
    return '<div class="saved-item"><b>' + esc(pr.projectName || pr.selectedName || t('untitled')) + '</b>'
      + '<span class="muted">' + esc(pr.selectedName || '') + ' · ' + new Date(pr.updatedAt || Date.now()).toLocaleDateString() + '</span>'
      + '<div class="saved-actions">'
      + '<button type="button" class="btn small ghost" data-action="proj-load" data-id="' + esc(pr.id) + '">' + esc(t('load')) + '</button>'
      + '<button type="button" class="btn small ghost" data-action="proj-dup" data-id="' + esc(pr.id) + '">' + esc(t('duplicate')) + '</button>'
      + '<button type="button" class="btn small ghost" data-action="proj-del" data-id="' + esc(pr.id) + '">' + esc(t('del')) + '</button>'
      + '</div></div>';
  }).join('');
}
function renderNames() {
  const filter = $('nameStyleFilter').value;
  const favOnly = $('nameFavOnly').checked;
  let list = P.names || [];
  if (filter !== 'all') list = list.filter(function (n) { return n.style === filter; });
  if (favOnly) list = list.filter(function (n) { return P.favoriteNames.indexOf(n.name) >= 0; });
  $('selectedNameLine').textContent = P.selectedName ? t('selected') + ': ' + P.selectedName : '';
  if (!list.length) { $('namesGrid').innerHTML = '<div class="empty">' + esc(t('needIdea')) + '</div>'; return; }
  $('namesGrid').innerHTML = list.map(function (n) {
    const fav = P.favoriteNames.indexOf(n.name) >= 0;
    const domains = n.domain.variants.map(function (d) {
      return '<span>' + esc(d) + ' — <span class="' + (n.domain.valid ? 'ok' : 'bad') + '">' + esc(n.domain.valid ? t('checkRegistrar') : t('invalidFormat')) + '</span></span>';
    }).join('');
    return '<article class="name-card' + (P.selectedName === n.name ? ' selected' : '') + '">'
      + '<div class="name-top"><span class="name-word">' + esc(n.name) + '</span>'
      + '<button type="button" class="icon-btn' + (fav ? ' starred' : '') + '" data-action="name-fav" data-name="' + esc(n.name) + '" aria-label="Favorite ' + esc(n.name) + '" aria-pressed="' + fav + '">★</button></div>'
      + '<span class="tag">' + esc(n.style) + '</span>'
      + '<div class="muted">' + esc(t('score')) + ' ' + n.score + '/100</div>'
      + '<div class="score-bar"><div class="score-fill" style="width:' + n.score + '%"></div></div>'
      + '<div class="domains">' + domains + '</div>'
      + '<div class="card-actions"><button type="button" class="btn small dark" data-action="name-select" data-name="' + esc(n.name) + '">' + esc(P.selectedName === n.name ? t('selected') : t('select')) + '</button>'
      + '<button type="button" class="btn small ghost" data-action="copy" data-text="' + esc(n.name) + '">' + esc(t('copy')) + '</button></div></article>';
  }).join('');
}
function renderLogo() {
  const iconKeys = Object.keys(ICONS);
  $('logoControls').innerHTML =
    '<div class="logo-controls"><div><p class="control-label">Icon · ' + iconKeys.length + '</p><div class="icon-grid">'
    + iconKeys.map(function (k) {
      return '<button type="button" class="icon-cell' + (P.logo.icon === k ? ' active' : '') + '" data-action="logo-icon" data-icon="' + k + '" aria-label="Icon ' + k + '" aria-pressed="' + (P.logo.icon === k) + '">' + iconSvg(k, 'currentColor', 26) + '</button>';
    }).join('') + '</div></div>'
    + '<div><p class="control-label">Font</p><div class="chip-row">'
    + LOGO_FONTS.map(function (f) {
      return '<button type="button" class="chip' + (P.logo.font === f ? ' active' : '') + '" data-action="logo-font" data-font="' + esc(f) + '" style="font-family:\'' + esc(f) + '\',sans-serif">' + esc(f) + '</button>';
    }).join('') + '</div></div>'
    + '<div><p class="control-label">Color scheme</p><div class="chip-row">'
    + LOGO_SCHEMES.map(function (s, i) {
      return '<button type="button" class="scheme-cell' + (P.logo.scheme === i ? ' active' : '') + '" data-action="logo-scheme" data-scheme="' + i + '" aria-label="' + esc(s.name) + '" title="' + esc(s.name) + '"><span style="background:' + s.bg + '"></span><span style="background:' + s.fg + '"></span></button>';
    }).join('') + '</div></div>'
    + '<div><p class="control-label">Layout</p><div class="chip-row">'
    + ['left', 'top', 'badge'].map(function (l) {
      return '<button type="button" class="chip' + (P.logo.layout === l ? ' active' : '') + '" data-action="logo-layout" data-layout="' + l + '">' + cap(l) + '</button>';
    }).join('') + '</div></div></div>';
  $('logoPreview').innerHTML = logoSvg(P);
  const variants = [];
  for (let i = 0; i < 8; i++) {
    const seed = (P.logo.variantSeed || 0) + i;
    variants.push({
      icon: iconKeys[seed % iconKeys.length],
      font: LOGO_FONTS[seed % LOGO_FONTS.length],
      scheme: LOGO_SCHEMES[seed % LOGO_SCHEMES.length],
      layout: ['left', 'top', 'badge'][seed % 3]
    });
  }
  $('logoVariants').innerHTML = variants.map(function (v, i) {
    return '<button type="button" class="variant" data-action="logo-variant" data-index="' + i + '" aria-label="Use variant ' + (i + 1) + '">'
      + logoSvg(P, v) + '<span class="muted">' + esc(v.font) + ' · ' + esc(v.scheme.name) + ' · ' + esc(v.layout) + '</span></button>';
  }).join('');
  renderLogo._variants = variants;
}
function renderPalette() {
  $('paletteRow').innerHTML = P.palette.map(function (hex, i) {
    const locked = P.paletteLocks[i];
    const textColor = contrastRatio(hex, '#FFFFFF') >= contrastRatio(hex, '#141310') ? '#FFFFFF' : '#141310';
    return '<div class="swatch"><div class="swatch-color" style="background:' + hex + ';color:' + textColor + '"><span class="swatch-hex">' + hex + '</span></div>'
      + '<div class="swatch-body"><span class="muted">RGB ' + [1, 3, 5].map(function (j) { return parseInt(hex.slice(j, j + 2), 16); }).join(', ') + '</span>'
      + '<div class="card-actions"><button type="button" class="btn small ghost" data-action="copy" data-text="' + hex + '">' + esc(t('copy')) + '</button>'
      + '<button type="button" class="btn small ' + (locked ? 'dark' : 'ghost') + '" data-action="palette-lock" data-index="' + i + '" aria-pressed="' + locked + '">' + (locked ? '🔒 ' + esc(t('unlock')) : '🔓 ' + esc(t('lock'))) + '</button></div></div></div>';
  }).join('');
  const head = '<tr><th></th>' + P.palette.map(function (hex) { return '<th><span class="cell-swatch" style="background:' + hex + '"></span>' + hex + '</th>'; }).join('') + '</tr>';
  const rows = P.palette.map(function (fg) {
    return '<tr><th><span class="cell-swatch" style="background:' + fg + '"></span>' + fg + '</th>' + P.palette.map(function (bg) {
      if (fg === bg) return '<td class="muted">—</td>';
      const r = contrastRatio(fg, bg); const lv = wcagLevel(r);
      return '<td><b>' + r.toFixed(2) + ':1</b><br><span class="' + (lv.aaNormal ? 'pass' : 'fail') + '">AA ' + (lv.aaNormal ? '✓' : '✗') + '</span> '
        + '<span class="' + (lv.aaaNormal ? 'pass' : 'fail') + '">AAA ' + (lv.aaaNormal ? '✓' : '✗') + '</span></td>';
    }).join('') + '</tr>';
  }).join('');
  $('contrastWrap').innerHTML = '<table><thead>' + head + '</thead><tbody>' + rows + '</tbody></table>';
}
function renderSlogans() {
  document.querySelectorAll('[data-action="slogan-lang"]').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-lang') === P.sloganLang);
  });
  let list = P.sloganLang === 'ar' ? P.slogansAr : P.slogansEn;
  if ($('sloganFavOnly').checked) list = list.filter(function (s) { return P.favoriteSlogans.indexOf(s) >= 0; });
  if (!list.length) { $('slogansList').innerHTML = '<div class="empty">' + esc(t('needIdea')) + '</div>'; return; }
  $('slogansList').innerHTML = list.map(function (s) {
    const fav = P.favoriteSlogans.indexOf(s) >= 0;
    return '<div class="slogan" dir="' + (P.sloganLang === 'ar' ? 'rtl' : 'ltr') + '"><p>' + esc(s) + '</p>'
      + '<button type="button" class="icon-btn' + (fav ? ' starred' : '') + '" data-action="slogan-fav" data-text="' + esc(s) + '" aria-label="Favorite slogan" aria-pressed="' + fav + '">★</button>'
      + '<button type="button" class="btn small ghost" data-action="slogan-use" data-text="' + esc(s) + '">' + esc(t('select')) + '</button>'
      + '<button type="button" class="btn small ghost" data-action="copy" data-text="' + esc(s) + '">' + esc(t('copy')) + '</button></div>';
  }).join('');
}
function fieldHtml(id, label, value, type, step) {
  return '<label class="field"><span>' + esc(label) + '</span><input id="' + id + '" type="' + (type || 'text') + '"'
    + (step ? ' step="' + step + '"' : '') + ' value="' + esc(value) + '"></label>';
}
function renderLandingControls() {
  $('landingControls').innerHTML = '<div class="grid2">'
    + fieldHtml('landHeadline', 'Headline', P.landing.headline)
    + fieldHtml('landCta', 'CTA button', P.landing.cta)
    + '<label class="field wide"><span>Subtext</span><textarea id="landSub">' + esc(P.landing.subtext) + '</textarea></label>'
    + '<label class="field"><span>Features (one per line)</span><textarea id="landFeatures">' + esc(P.landing.features) + '</textarea></label>'
    + '<label class="field"><span>Pricing note</span><textarea id="landPricing">' + esc(P.landing.pricingNote) + '</textarea></label>'
    + '</div>';
  ['landHeadline', 'landCta', 'landSub', 'landFeatures', 'landPricing'].forEach(function (id) {
    $(id).addEventListener('input', function () {
      P.landing.headline = $('landHeadline').value; P.landing.cta = $('landCta').value;
      P.landing.subtext = $('landSub').value; P.landing.features = $('landFeatures').value;
      P.landing.pricingNote = $('landPricing').value;
      refreshLanding(); autosave();
    });
  });
  refreshLanding();
}
function refreshLanding() { $('landingFrame').srcdoc = landingHtml(P); }
function drawBreakEvenChart(canvasId, fixed, price, unitCost) {
  const canvas = $(canvasId); if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const be = breakEven(fixed, price, unitCost);
  const maxUnits = isFinite(be.units) ? Math.max(10, Math.ceil(be.units * 1.8)) : 100;
  const maxMoney = Math.max(fixed + unitCost * maxUnits, price * maxUnits, 1);
  const padL = 64, padB = 34, padT = 18, padR = 16;
  function X(u) { return padL + (u / maxUnits) * (W - padL - padR); }
  function Y(m) { return H - padB - (m / maxMoney) * (H - padB - padT); }
  ctx.strokeStyle = '#E7E2D6'; ctx.fillStyle = '#6F6A5E'; ctx.font = '12px DM Sans, sans-serif';
  for (let i = 0; i <= 4; i++) {
    const m = maxMoney * i / 4;
    ctx.beginPath(); ctx.moveTo(padL, Y(m)); ctx.lineTo(W - padR, Y(m)); ctx.stroke();
    ctx.fillText(money(Math.round(m)), 6, Y(m) + 4);
  }
  ctx.fillText('0 units', padL, H - 12);
  ctx.fillText(maxUnits.toLocaleString() + ' units', W - padR - 70, H - 12);
  ctx.lineWidth = 2.5; ctx.strokeStyle = '#B5502A';
  ctx.beginPath(); ctx.moveTo(X(0), Y(fixed)); ctx.lineTo(X(maxUnits), Y(fixed + unitCost * maxUnits)); ctx.stroke();
  ctx.strokeStyle = '#2E7D4F';
  ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(maxUnits), Y(price * maxUnits)); ctx.stroke();
  ctx.fillStyle = '#B5502A'; ctx.fillText('Total cost', X(maxUnits) - 76, Y(fixed + unitCost * maxUnits) - 8);
  ctx.fillStyle = '#2E7D4F'; ctx.fillText('Revenue', X(maxUnits) - 62, Y(price * maxUnits) - 8);
  if (isFinite(be.units)) {
    ctx.strokeStyle = '#C9A24B'; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(X(be.units), Y(0)); ctx.lineTo(X(be.units), Y(be.revenue)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#8A6D25';
    ctx.beginPath(); ctx.arc(X(be.units), Y(be.revenue), 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillText('Break-even ' + be.units.toLocaleString(), Math.min(X(be.units) + 8, W - 150), Y(be.revenue) - 10);
  }
}
function renderPlan() {
  $('planControls').innerHTML = '<div class="grid2">'
    + fieldHtml('planTam', 'TAM (customers)', P.plan.tam, 'number')
    + fieldHtml('planSam', 'SAM (customers)', P.plan.sam, 'number')
    + fieldHtml('planSom', 'SOM year 1 (customers)', P.plan.som, 'number')
    + fieldHtml('planPrice', 'Price per unit ($)', P.plan.price, 'number', '0.5')
    + fieldHtml('planUnitCost', 'Unit cost ($)', P.plan.unitCost, 'number', '0.5')
    + fieldHtml('planFixed', 'Monthly fixed costs ($)', P.plan.fixedCosts, 'number')
    + '</div>';
  ['planTam', 'planSam', 'planSom', 'planPrice', 'planUnitCost', 'planFixed'].forEach(function (id) {
    $(id).addEventListener('input', function () {
      P.plan.tam = Number($('planTam').value) || 0; P.plan.sam = Number($('planSam').value) || 0;
      P.plan.som = Number($('planSom').value) || 0; P.plan.price = Number($('planPrice').value) || 0;
      P.plan.unitCost = Number($('planUnitCost').value) || 0; P.plan.fixedCosts = Number($('planFixed').value) || 0;
      renderPlanOutput(); autosave();
    });
  });
  renderPlanOutput();
}
function renderPlanOutput() {
  const ctx = sloganContext(P);
  const be = breakEven(P.plan.fixedCosts, P.plan.price, P.plan.unitCost);
  const somRevenue = P.plan.som * P.plan.price;
  const compRows = P.plan.competitors.map(function (c, i) {
    return '<tr><td><input type="text" data-comp="' + i + '" data-key="name" value="' + esc(c.name) + '" aria-label="Competitor name"></td>'
      + '<td><input type="number" data-comp="' + i + '" data-key="price" value="' + esc(c.price) + '" aria-label="Competitor price"></td>'
      + '<td><input type="text" data-comp="' + i + '" data-key="strength" value="' + esc(c.strength) + '" aria-label="Strength"></td>'
      + '<td><input type="text" data-comp="' + i + '" data-key="weakness" value="' + esc(c.weakness) + '" aria-label="Weakness"></td>'
      + '<td><button type="button" class="btn small ghost" data-action="comp-del" data-index="' + i + '">' + esc(t('del')) + '</button></td></tr>';
  }).join('');
  $('planOutput').innerHTML =
    '<h3>Executive summary</h3><p>' + esc(ctx.name) + ' — ' + esc(P.idea || 'a new ' + ctx.industry + ' venture') + ', for ' + esc(ctx.audience) + '. Launch budget ' + money(P.budget) + '.</p>'
    + '<h3>Problem &amp; solution</h3><p>' + esc(cap(ctx.audience)) + ' need reliable ' + esc(ctx.keyword) + ' without friction. ' + esc(ctx.name) + ' delivers it with a ' + esc(ctx.tone) + ' experience built on ' + esc(ctx.keyword) + ' and ' + esc(ctx.keyword2) + '.</p>'
    + '<div class="kpi-grid">'
    + '<div class="kpi"><div class="k">TAM</div><div class="v">' + Number(P.plan.tam).toLocaleString() + '</div></div>'
    + '<div class="kpi"><div class="k">SAM</div><div class="v">' + Number(P.plan.sam).toLocaleString() + '</div></div>'
    + '<div class="kpi"><div class="k">SOM</div><div class="v">' + Number(P.plan.som).toLocaleString() + '</div></div>'
    + '<div class="kpi"><div class="k">SOM revenue</div><div class="v">' + money(somRevenue) + '</div></div>'
    + '<div class="kpi"><div class="k">Break-even</div><div class="v">' + (isFinite(be.units) ? be.units.toLocaleString() + ' units' : '—') + '</div></div>'
    + '<div class="kpi"><div class="k">Margin / unit</div><div class="v">' + money(be.margin) + '</div></div></div>'
    + '<h3>Competitors</h3><div class="table-wrap"><table><thead><tr><th>Name</th><th>Price</th><th>Strength</th><th>Weakness</th><th></th></tr></thead><tbody>'
    + compRows + '</tbody></table></div>'
    + '<div class="row"><button type="button" class="btn small ghost" data-action="comp-add">+ Add competitor</button></div>'
    + '<h3>Revenue model &amp; costs</h3><p>Price ' + money(P.plan.price) + ', unit cost ' + money(P.plan.unitCost) + ', monthly fixed costs ' + money(P.plan.fixedCosts) + '. Break-even revenue: ' + (isFinite(be.revenue) ? money(be.revenue) : 'not reachable — raise price or cut costs') + '.</p>'
    + '<canvas class="chart" id="planChart" width="860" height="360" role="img" aria-label="Break-even chart"></canvas>';
  document.querySelectorAll('[data-comp]').forEach(function (input) {
    input.addEventListener('input', function () {
      const i = Number(input.getAttribute('data-comp')); const key = input.getAttribute('data-key');
      P.plan.competitors[i][key] = key === 'price' ? Number(input.value) || 0 : input.value;
      autosave();
    });
  });
  drawBreakEvenChart('planChart', P.plan.fixedCosts, P.plan.price, P.plan.unitCost);
}
function renderPricing() {
  $('pricingControls').innerHTML = '<div class="grid2">'
    + fieldHtml('priceCost', 'Unit cost ($)', P.pricing.cost, 'number', '0.5')
    + fieldHtml('priceMarkup', 'Markup % (cost-plus)', P.pricing.markup, 'number')
    + fieldHtml('priceMargin', 'Target margin %', P.pricing.margin, 'number')
    + fieldHtml('priceCompetitor', 'Competitor price anchor ($)', P.pricing.competitor, 'number', '0.5')
    + fieldHtml('priceFixed', 'Monthly fixed costs ($)', P.pricing.fixedCosts, 'number')
    + fieldHtml('priceUnits', 'Expected monthly units', P.pricing.monthlyUnits, 'number')
    + '</div>';
  ['priceCost', 'priceMarkup', 'priceMargin', 'priceCompetitor', 'priceFixed', 'priceUnits'].forEach(function (id) {
    $(id).addEventListener('input', function () {
      P.pricing.cost = Number($('priceCost').value) || 0; P.pricing.markup = Number($('priceMarkup').value) || 0;
      P.pricing.margin = Number($('priceMargin').value) || 0; P.pricing.competitor = Number($('priceCompetitor').value) || 0;
      P.pricing.fixedCosts = Number($('priceFixed').value) || 0; P.pricing.monthlyUnits = Number($('priceUnits').value) || 0;
      renderPricingOutput(); autosave();
    });
  });
  renderPricingOutput();
}
function renderPricingOutput() {
  const pm = pricingMath(P.pricing.cost, P.pricing.markup, P.pricing.margin, P.pricing.competitor);
  const be = breakEven(P.pricing.fixedCosts, pm.recommended, P.pricing.cost);
  const profit = (pm.recommended - P.pricing.cost) * P.pricing.monthlyUnits - P.pricing.fixedCosts;
  const tiers = subscriptionTiers(pm.recommended);
  $('pricingOutput').innerHTML = '<div class="kpi-grid">'
    + '<div class="kpi"><div class="k">Cost-plus price</div><div class="v">' + money(Math.round(pm.costPlus * 100) / 100) + '</div></div>'
    + '<div class="kpi"><div class="k">Margin price</div><div class="v">' + money(Math.round(pm.marginPrice * 100) / 100) + '</div></div>'
    + '<div class="kpi"><div class="k">Competitor anchor</div><div class="v">' + money(pm.anchor) + '</div></div>'
    + '<div class="kpi"><div class="k">Recommended</div><div class="v">' + money(Math.round(pm.recommended * 100) / 100) + '</div></div>'
    + '<div class="kpi"><div class="k">Break-even units</div><div class="v">' + (isFinite(be.units) ? be.units.toLocaleString() : '—') + '</div></div>'
    + '<div class="kpi"><div class="k">Monthly profit</div><div class="v">' + money(Math.round(profit)) + '</div></div></div>'
    + '<h3>Subscription tiers</h3><div class="tiers">'
    + tiers.map(function (tier, i) {
      return '<article class="tier' + (i === 1 ? ' featured' : '') + '"><span class="tag">' + esc(tier.name) + '</span>'
        + '<span class="price">$' + tier.price + '<small class="muted">/mo</small></span><ul>'
        + tier.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></article>';
    }).join('') + '</div>'
    + '<canvas class="chart" id="pricingChart" width="860" height="360" role="img" aria-label="Pricing break-even chart"></canvas>';
  drawBreakEvenChart('pricingChart', P.pricing.fixedCosts, pm.recommended, P.pricing.cost);
}
function renderCalendarControls() {
  $('calendarControls').innerHTML = '<div class="grid2">'
    + '<label class="field"><span>Platform</span><select id="calPlatform">'
    + ['Instagram', 'TikTok', 'X', 'LinkedIn', 'Facebook', 'YouTube'].map(function (pl) {
      return '<option value="' + pl + '"' + (P.calendar.platform === pl ? ' selected' : '') + '>' + pl + '</option>';
    }).join('') + '</select></label>'
    + '<label class="field"><span>Language</span><select id="calLang">'
    + '<option value="en"' + (P.calendar.lang === 'en' ? ' selected' : '') + '>English</option>'
    + '<option value="ar"' + (P.calendar.lang === 'ar' ? ' selected' : '') + '>العربية</option></select></label>'
    + '<label class="field wide"><span>Content pillars (comma separated)</span><input id="calPillars" type="text" value="' + esc(P.calendar.pillars) + '"></label>'
    + '</div>';
  ['calPlatform', 'calLang', 'calPillars'].forEach(function (id) {
    $(id).addEventListener('input', function () {
      P.calendar.platform = $('calPlatform').value; P.calendar.lang = $('calLang').value; P.calendar.pillars = $('calPillars').value;
      autosave();
    });
  });
  renderCalendar();
}
function renderCalendar() {
  const rows = P.calendar.rows || [];
  if (!rows.length) { $('calendarOutput').innerHTML = '<div class="empty">' + esc(t('needIdea')) + '</div>'; return; }
  $('calendarOutput').innerHTML = '<table><thead><tr><th>Day</th><th>Pillar</th><th>Type</th><th>Hook</th><th>Caption</th><th>Hashtags</th><th>CTA</th><th></th></tr></thead><tbody>'
    + rows.map(function (r, i) {
      return '<tr><td><b>' + r.day + '</b></td><td>' + esc(r.pillar) + '</td><td>' + esc(r.type) + '</td><td>' + esc(r.hook) + '</td><td>' + esc(r.caption) + '</td><td>' + esc(r.hashtags) + '</td><td>' + esc(r.cta) + '</td>'
        + '<td><button type="button" class="btn small ghost" data-action="cal-copy-one" data-index="' + i + '">' + esc(t('copy')) + '</button></td></tr>';
    }).join('') + '</tbody></table>';
}
function renderDeck() {
  const slides = deckSlides(P);
  const idx = Math.max(0, Math.min(slides.length - 1, P.deckSlide || 0));
  const s = slides[idx];
  $('deckPreview').innerHTML = '<div class="deck-stage"><p class="eyebrow">✦ ' + (idx + 1) + ' / ' + slides.length + '</p><h3>' + esc(s.title) + '</h3><ul>'
    + s.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></div>'
    + '<div class="row"><button type="button" class="btn small ghost" data-action="deck-prev" aria-label="Previous slide">←</button>'
    + '<button type="button" class="btn small ghost" data-action="deck-next" aria-label="Next slide">→</button></div>';
  $('deckGrid').innerHTML = slides.map(function (sl, i) {
    return '<button type="button" class="deck-thumb' + (i === idx ? ' active' : '') + '" data-action="deck-goto" data-index="' + i + '"><span class="tag">' + (i + 1) + '</span><b>' + esc(sl.title) + '</b><span class="muted">' + esc(sl.bullets[0] || '') + '</span></button>';
  }).join('');
}
function renderAll() {
  syncInputsFromProject();
  renderSummary(); renderProgress(); renderSaved();
  renderNames(); renderLogo(); renderPalette(); renderSlogans();
  renderLandingControls(); renderPlan(); renderPricing(); renderCalendarControls(); renderDeck();
}
function forgeAll(announce) {
  syncBriefFromInputs();
  if (!P.idea && !P.keywords) { toast(t('needIdea')); }
  P.names = generateNames(P, 50);
  if (!P.selectedName && P.names.length) P.selectedName = P.names.slice().sort(function (a, b) { return b.score - a.score; })[0].name;
  const ind = INDUSTRIES[P.industry] || INDUSTRIES.technology;
  if (P.logo.icon === 'spark') P.logo.icon = ind.icon;
  const fresh = generatePalette(P.baseColor, P.harmony);
  P.palette = P.palette.map(function (hex, i) { return P.paletteLocks[i] ? hex : fresh[i]; });
  P.slogansEn = generateSlogans(P, 'en');
  P.slogansAr = generateSlogans(P, 'ar');
  if (!P.slogan) P.slogan = P.slogansEn[0] || '';
  if (!P.landing.headline) P.landing.headline = P.slogan;
  if (!P.landing.subtext) P.landing.subtext = (P.idea || '') + (P.audience ? ' — for ' + P.audience + '.' : '');
  if (!P.landing.features) P.landing.features = 'Fast to start\nHonest, clear pricing\nSupport in English and Arabic\nMade for ' + (P.audience || 'you');
  P.calendar.rows = generateCalendar(P, {
    platform: P.calendar.platform, lang: P.calendar.lang,
    pillars: String(P.calendar.pillars).split(',').map(function (s) { return s.trim(); }).filter(Boolean)
  });
  P.deckGenerated = true;
  renderAll(); autosave();
  if (announce) toast(t('generated') + ' ✦');
}
function brandBookHtml(p) {
  const ctx = sloganContext(p);
  const scheme = LOGO_SCHEMES[p.logo.scheme] || LOGO_SCHEMES[0];
  const swatches = p.palette.map(function (hex) {
    return '<div class="sw"><div class="swc" style="background:' + hex + '"></div><b>' + hex + '</b></div>';
  }).join('');
  const favSlogans = (p.favoriteSlogans.length ? p.favoriteSlogans : [p.slogan].concat(p.slogansEn.slice(0, 4))).filter(Boolean);
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<title>' + esc(ctx.name) + ' — Brand Book</title>\n'
    + '<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Manrope:wght@700;800&family=IBM+Plex+Sans+Arabic:wght@400;600&display=swap" rel="stylesheet">\n'
    + '<style>body{font-family:"DM Sans","IBM Plex Sans Arabic",sans-serif;color:#141310;max-width:900px;margin:auto;padding:48px 32px}h1,h2{font-family:Manrope,sans-serif}.eyebrow{letter-spacing:.18em;font-size:12px;font-weight:700;color:#C9A24B;text-transform:uppercase}.swatches{display:flex;gap:14px;flex-wrap:wrap}.sw{width:140px}.swc{height:90px;border-radius:16px;border:1px solid #E7E2D6}.card{border:1px solid #E7E2D6;border-radius:20px;padding:28px;margin:22px 0}button{background:#111110;color:#fff;border:0;border-radius:999px;padding:12px 24px;font:inherit;font-weight:700;cursor:pointer}@media print{button{display:none}.card{break-inside:avoid}}</style>\n</head>\n<body>\n'
    + '<p class="eyebrow">✦ Brand Book</p><h1>' + esc(ctx.name) + '</h1><p>' + esc(p.slogan || '') + '</p>'
    + '<p><button onclick="window.print()">Print / Save PDF</button></p>'
    + '<section class="card"><p class="eyebrow">Logo</p>' + logoSvg(p) + '<p>Icon: ' + esc(p.logo.icon) + ' · Layout: ' + esc(p.logo.layout) + ' · Scheme: ' + esc(scheme.name) + '. Keep clear space equal to the icon height on all sides. Do not recolor, stretch or add effects.</p></section>'
    + '<section class="card"><p class="eyebrow">Colors</p><div class="swatches">' + swatches + '</div></section>'
    + '<section class="card"><p class="eyebrow">Typography</p><p style="font-family:\'' + esc(p.logo.font) + '\',sans-serif;font-size:34px;font-weight:800">' + esc(p.logo.font) + ' — AaBbCc 123</p><p>Headlines: ' + esc(p.logo.font) + ' / Manrope. Body: DM Sans. Arabic: IBM Plex Sans Arabic.</p></section>'
    + '<section class="card"><p class="eyebrow">Voice</p><p>Tone: <b>' + esc(p.tone) + '</b>. Audience: ' + esc(ctx.audience) + '. We speak clearly, ' + esc(ctx.tone) + ' and human — in English and Arabic. Idea: ' + esc(p.idea || '') + '</p></section>'
    + '<section class="card"><p class="eyebrow">Slogans</p><ul>' + favSlogans.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></section>'
    + '<footer><p>© 2026 ' + esc(ctx.name) + '. Brand book generated with BrandForge Studio.</p></footer>\n</body>\n</html>';
}
function handleAction(action, el) {
  const name = el.getAttribute('data-name');
  const text = el.getAttribute('data-text');
  if (action === 'copy') copyText(text || '');
  else if (action === 'gen-names') { syncBriefFromInputs(); P.names = generateNames(P, 50); renderNames(); autosave(); toast(t('generated')); }
  else if (action === 'name-fav') {
    const i = P.favoriteNames.indexOf(name);
    if (i >= 0) P.favoriteNames.splice(i, 1); else P.favoriteNames.push(name);
    renderNames(); autosave();
  }
  else if (action === 'name-select') { P.selectedName = name; P.slogansEn = generateSlogans(P, 'en'); P.slogansAr = generateSlogans(P, 'ar'); renderNames(); renderLogo(); renderSlogans(); refreshLanding(); renderDeck(); autosave(); }
  else if (action === 'logo-icon') { P.logo.icon = el.getAttribute('data-icon'); renderLogo(); autosave(); }
  else if (action === 'logo-font') { P.logo.font = el.getAttribute('data-font'); renderLogo(); autosave(); }
  else if (action === 'logo-scheme') { P.logo.scheme = Number(el.getAttribute('data-scheme')); renderLogo(); autosave(); }
  else if (action === 'logo-layout') { P.logo.layout = el.getAttribute('data-layout'); renderLogo(); autosave(); }
  else if (action === 'logo-variant') {
    const v = renderLogo._variants[Number(el.getAttribute('data-index'))];
    if (v) { P.logo.icon = v.icon; P.logo.font = v.font; P.logo.scheme = LOGO_SCHEMES.indexOf(v.scheme); P.logo.layout = v.layout; renderLogo(); autosave(); }
  }
  else if (action === 'logo-random') { P.logo.variantSeed = (P.logo.variantSeed || 0) + 3; renderLogo(); autosave(); }
  else if (action === 'logo-svg') download(slugFile() + '-logo.svg', logoSvg(P), 'image/svg+xml;charset=utf-8');
  else if (action === 'logo-png') {
    const svg = logoSvg(P);
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement('canvas');
      canvas.width = img.width * 2; canvas.height = img.height * 2;
      const c = canvas.getContext('2d');
      c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, canvas.width, canvas.height);
      c.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(function (blob) { if (blob) download(slugFile() + '-logo.png', blob); });
    };
    img.onerror = function () { toast(t('importFail')); };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  else if (action === 'gen-palette') {
    P.baseColor = $('baseColor').value; P.harmony = $('harmony').value;
    const fresh = generatePalette(P.baseColor, P.harmony);
    P.palette = P.palette.map(function (hex, i) { return P.paletteLocks[i] ? hex : fresh[i]; });
    renderPalette(); refreshLanding(); autosave(); toast(t('generated'));
  }
  else if (action === 'palette-mood') {
    const ind = INDUSTRIES[P.industry] || INDUSTRIES.technology;
    P.baseColor = ind.mood; $('baseColor').value = ind.mood;
    const fresh = generatePalette(ind.mood, P.harmony);
    P.palette = P.palette.map(function (hex, i) { return P.paletteLocks[i] ? hex : fresh[i]; });
    renderPalette(); refreshLanding(); autosave();
  }
  else if (action === 'palette-lock') {
    const i = Number(el.getAttribute('data-index')); P.paletteLocks[i] = !P.paletteLocks[i];
    renderPalette(); autosave();
  }
  else if (action === 'palette-copy-all') copyText(P.palette.join(', '));
  else if (action === 'gen-slogans') {
    syncBriefFromInputs();
    P.slogansEn = generateSlogans(P, 'en'); P.slogansAr = generateSlogans(P, 'ar');
    renderSlogans(); autosave(); toast(t('generated'));
  }
  else if (action === 'slogan-lang') { P.sloganLang = el.getAttribute('data-lang'); renderSlogans(); autosave(); }
  else if (action === 'slogan-fav') {
    const i = P.favoriteSlogans.indexOf(text);
    if (i >= 0) P.favoriteSlogans.splice(i, 1); else P.favoriteSlogans.push(text);
    renderSlogans(); autosave();
  }
  else if (action === 'slogan-use') { P.slogan = text; renderLogo(); refreshLanding(); renderDeck(); autosave(); toast(t('selected') + ': ' + text); }
  else if (action === 'landing-export') download(slugFile() + '-landing.html', landingHtml(P), 'text/html;charset=utf-8');
  else if (action === 'landing-refresh') refreshLanding();
  else if (action === 'plan-md') download(slugFile() + '-business-plan.md', planMarkdown(P), 'text/markdown;charset=utf-8');
  else if (action === 'plan-print') {
    const w = window.open('', '_blank');
    if (w) { w.document.write('<!DOCTYPE html><html><head><title>Business Plan</title><style>body{font-family:sans-serif;max-width:820px;margin:auto;padding:40px;line-height:1.6}pre{white-space:pre-wrap;font:inherit}</style></head><body><pre>' + esc(planMarkdown(P)) + '</pre><script>window.print()<\/script></body></html>'); w.document.close(); }
  }
  else if (action === 'comp-add') { P.plan.competitors.push({ name: 'New competitor', price: 29, strength: '', weakness: '' }); renderPlanOutput(); autosave(); }
  else if (action === 'comp-del') { P.plan.competitors.splice(Number(el.getAttribute('data-index')), 1); renderPlanOutput(); autosave(); }
  else if (action === 'gen-calendar') {
    syncBriefFromInputs();
    P.calendar.platform = $('calPlatform').value; P.calendar.lang = $('calLang').value; P.calendar.pillars = $('calPillars').value;
    P.calendar.rows = generateCalendar(P, {
      platform: P.calendar.platform, lang: P.calendar.lang,
      pillars: String(P.calendar.pillars).split(',').map(function (s) { return s.trim(); }).filter(Boolean)
    });
    renderCalendar(); autosave(); toast(t('generated'));
  }
  else if (action === 'calendar-csv') download(slugFile() + '-calendar-30.csv', calendarCsv(P.calendar.rows || []), 'text/csv;charset=utf-8');
  else if (action === 'calendar-copy') copyText((P.calendar.rows || []).map(function (r) { return 'Day ' + r.day + ' · ' + r.hook + '\n' + r.caption + '\n' + r.hashtags + '\nCTA: ' + r.cta; }).join('\n\n'));
  else if (action === 'cal-copy-one') {
    const r = P.calendar.rows[Number(el.getAttribute('data-index'))];
    if (r) copyText(r.hook + '\n' + r.caption + '\n' + r.hashtags + '\nCTA: ' + r.cta);
  }
  else if (action === 'gen-deck') { P.deckGenerated = true; P.deckSlide = 0; renderDeck(); autosave(); toast(t('generated')); }
  else if (action === 'deck-md') { P.deckGenerated = true; download(slugFile() + '-pitch-deck.md', deckMarkdown(P), 'text/markdown;charset=utf-8'); autosave(); }
  else if (action === 'deck-html') { P.deckGenerated = true; download(slugFile() + '-pitch-deck.html', deckHtml(P), 'text/html;charset=utf-8'); autosave(); }
  else if (action === 'deck-prev') { P.deckSlide = Math.max(0, (P.deckSlide || 0) - 1); renderDeck(); }
  else if (action === 'deck-next') { P.deckSlide = Math.min(deckSlides(P).length - 1, (P.deckSlide || 0) + 1); renderDeck(); }
  else if (action === 'deck-goto') { P.deckSlide = Number(el.getAttribute('data-index')); renderDeck(); }
  else if (action === 'kit-json') download(slugFile() + '-brandforge-project.json', JSON.stringify(P, null, 2), 'application/json;charset=utf-8');
  else if (action === 'kit-book') {
    const w = window.open('', '_blank');
    if (w) { w.document.write(brandBookHtml(P)); w.document.close(); }
    else download(slugFile() + '-brand-book.html', brandBookHtml(P), 'text/html;charset=utf-8');
  }
  else if (action === 'proj-load' || action === 'proj-dup' || action === 'proj-del') {
    const id = el.getAttribute('data-id');
    let list = loadProjects();
    const found = list.find(function (pr) { return pr.id === id; });
    if (action === 'proj-load' && found) { P = Object.assign(defaultProject(), JSON.parse(JSON.stringify(found))); renderAll(); autosave(); toast(t('loaded')); }
    if (action === 'proj-dup' && found) {
      const copy = JSON.parse(JSON.stringify(found));
      copy.id = uid(); copy.projectName = (copy.projectName || t('untitled')) + ' (copy)'; copy.updatedAt = Date.now();
      list.unshift(copy); storeProjects(list); renderSaved(); toast(t('duplicated'));
    }
    if (action === 'proj-del') { list = list.filter(function (pr) { return pr.id !== id; }); storeProjects(list); renderSaved(); toast(t('deleted')); }
  }
}
function init() {
  try {
    const saved = JSON.parse(localStorage.getItem('brandforge_current') || 'null');
    if (saved && saved.id) P = Object.assign(defaultProject(), saved);
    lang = localStorage.getItem('brandforge_lang') || 'en';
  } catch (e) { }
  applyI18n();
  if (!P.names || !P.names.length) { P = sampleProject(); syncInputsFromProject(); forgeAll(false); }
  else renderAll();
  document.querySelectorAll('#briefForm input, #briefForm select').forEach(function (input) {
    input.addEventListener('input', function () { syncBriefFromInputs(); autosave(); });
    input.addEventListener('change', function () { syncBriefFromInputs(); autosave(); });
  });
  $('nameStyleFilter').addEventListener('change', renderNames);
  $('nameFavOnly').addEventListener('change', renderNames);
  $('sloganFavOnly').addEventListener('change', renderSlogans);
  $('baseColor').addEventListener('input', function () { P.baseColor = $('baseColor').value; });
  $('harmony').addEventListener('change', function () { P.harmony = $('harmony').value; autosave(); });
  document.addEventListener('click', function (ev) {
    const el = ev.target.closest('[data-action]');
    if (el) handleAction(el.getAttribute('data-action'), el);
  });
  $('langBtn').addEventListener('click', function () {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('brandforge_lang', lang); } catch (e) { }
    applyI18n(); renderAll();
  });
  $('sampleBtn').addEventListener('click', function () { P = sampleProject(); syncInputsFromProject(); forgeAll(true); });
  $('forgeAllBtn').addEventListener('click', function () { forgeAll(true); });
  $('newProjectBtn').addEventListener('click', function () { P = defaultProject(); renderAll(); autosave(); toast(t('newProject')); });
  $('saveBtn').addEventListener('click', function () {
    syncBriefFromInputs();
    if (!P.projectName) P.projectName = P.selectedName || t('untitled');
    const list = loadProjects().filter(function (pr) { return pr.id !== P.id; });
    list.unshift(JSON.parse(JSON.stringify(P)));
    storeProjects(list); renderSaved(); syncInputsFromProject(); autosave(); toast(t('saved'));
  });
  $('importFile').addEventListener('change', function () {
    const file = $('importFile').files[0];
    if (!file) return;
    file.text().then(function (txt) {
      try {
        const data = JSON.parse(txt);
        if (!data || typeof data !== 'object') throw new Error('bad');
        P = Object.assign(defaultProject(), data);
        renderAll(); autosave(); toast(t('imported'));
      } catch (e) { toast(t('importFail')); }
    });
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.target.matches('input, textarea, select')) return;
    if (ev.key === 'ArrowRight' && document.activeElement.closest && document.activeElement.closest('#mod-deck')) handleAction('deck-next', document.body);
    if (ev.key === 'ArrowLeft' && document.activeElement.closest && document.activeElement.closest('#mod-deck')) handleAction('deck-prev', document.body);
  });
  renderProgress();
}
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    generateNames, generatePalette, contrastRatio, wcagLevel, breakEven, pricingMath,
    subscriptionTiers, generateSlogans, generateCalendar, calendarCsv, scoreName, domainCheck,
    hexToHsl, hslToHex, luminance, logoSvg, landingHtml, planMarkdown, deckSlides, deckMarkdown,
    defaultProject, sampleProject, completion, ICONS, LOGO_FONTS, LOGO_SCHEMES
  };
}
