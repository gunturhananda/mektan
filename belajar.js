// ============================================================================
// PAGE BELAJAR — STUDY GUIDE INTERAKTIF MEKANIKA TANAH UNJA (KELOMPOK 7)
// Render Tahap 0..5, Flowchart, Peta Korelasi, 7-Blok Modul, Casagrande SVG,
// KaTeX + Fallback Renderer, Mini-Quiz & Kuis Campuran Ujian (localStorage)
// ============================================================================
(function (global) {
  'use strict';

  function isKelompok2() {
    return typeof document !== 'undefined' && /Kelompok 2/i.test(document.title || '');
  }

  function getStorageKey() {
    return isKelompok2() ? 'k2_belajar_progress' : 'k7_belajar_progress';
  }

  let uiState = loadProgress();
  let lastR = null;
  let lastR0 = null;
  let lastContainer = null;

  function defaultState() {
    return {
      quizVersion: 4,
      activeModuleId: '0',
      activeBlock: 1,
      showAllBlocks: false,
      viewMode: 'belajar', // 'belajar' | 'ujian' | 'sumber'
      searchQuery: '',
      mobileSidebarOpen: false,
      understoodIds: [],
      stageQuizAnswers: {},
      examQuiz: {
        questionIds: [],
        optionPerms: {},
        answers: {}
      }
    };
  }

  function loadProgress() {
    const base = defaultState();
    try {
      if (typeof localStorage === 'undefined') return base;
      const raw = localStorage.getItem(getStorageKey());
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      const sameQuizVer = parsed && parsed.quizVersion === base.quizVersion;
      return {
        ...base,
        ...parsed,
        quizVersion: base.quizVersion,
        understoodIds: Array.isArray(parsed.understoodIds) ? parsed.understoodIds : [],
        stageQuizAnswers: sameQuizVer && parsed.stageQuizAnswers && typeof parsed.stageQuizAnswers === 'object' ? parsed.stageQuizAnswers : {},
        examQuiz: sameQuizVer ? {
          questionIds: Array.isArray(parsed?.examQuiz?.questionIds) ? parsed.examQuiz.questionIds : [],
          optionPerms: parsed?.examQuiz?.optionPerms && typeof parsed.examQuiz.optionPerms === 'object' ? parsed.examQuiz.optionPerms : {},
          answers: parsed?.examQuiz?.answers && typeof parsed.examQuiz.answers === 'object' ? parsed.examQuiz.answers : {}
        } : base.examQuiz
      };
    } catch (e) {
      return base;
    }
  }

  function saveProgress() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(getStorageKey(), JSON.stringify(uiState));
      }
    } catch (e) {}
  }

  function formatExpSafe(v) {
    return typeof global.fmtExp === 'function' ? global.fmtExp(v) : Number(v).toExponential(2).replace('.', ',');
  }

  function getKlasifikasiSummary(R) {
    const p200 = Number(R?.ansar?.lolos200 ?? 0);
    const ll = Number(R?.atterberg?.LL ?? 0);
    const pi = Number(R?.atterberg?.PI ?? 0);
    const cu = Number(R?.hidrometer?.cu ?? 0);
    const cc = Number(R?.hidrometer?.cc ?? 0);
    const aashto = (p200 <= 35 && ll <= 40 && pi <= 10) ? 'A-2-4' : (p200 <= 35 && ll <= 40 ? 'A-2-6' : 'A-6/A-7');
    const aboveA = pi >= Math.max(4, 0.73 * (ll - 20));
    const fineType = (pi >= 4 && pi <= 7 && ll < 30 && aboveA) ? 'SC/CL-ML' : (aboveA ? 'SC' : 'SM');
    if (p200 > 50) return { uscs: aboveA ? (ll >= 50 ? 'CH' : 'CL') : (ll >= 50 ? 'MH' : 'ML'), aashto };
    if (p200 > 12) return { uscs: aboveA ? 'SC' : 'SM', aashto, svgZone: fineType };
    const grad = (cu >= 6 && cc >= 1 && cc <= 3) ? 'SW' : 'SP';
    if (p200 >= 5) return { uscs: `${grad}-${aboveA ? 'SC' : 'SM'}`, aashto, svgZone: fineType };
    return { uscs: grad, aashto, svgZone: fineType };
  }

  function escHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Fallback jika CDN KaTeX tidak tersedia (mis. saat dibuka offline lewat file://)
  function fallbackLatexToHtml(tex) {
    let s = escHtml(tex.trim()).replace(/\\displaystyle\s*/g, '');
    s = s.replace(/\\text\{([^}]*)\}/g, '<span class="not-italic font-sans">$1</span>');
    s = s.replace(/\\overline\{([^}]*)\}/g, '<span style="text-decoration:overline">$1</span>');
    s = s.replace(/\\sqrt\{([^}]*)\}/g, '&radic;($1)');
    // Nested/simple frac helper (1-2 passes)
    for (let pass = 0; pass < 2; pass++) {
      s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '<span class="inline-flex flex-col items-center align-middle mx-0.5 text-[0.88em] leading-tight"><span class="border-b border-current px-1">$1</span><span class="px-1">$2</span></span>');
    }
    const symMap = {
      '\\times': '&times;',
      '\\cdot': '&middot;',
      '\\sigma': '&sigma;',
      '\\varphi': '&phi;',
      '\\phi': '&phi;',
      '\\gamma': '&gamma;',
      '\\tau': '&tau;',
      '\\varepsilon': '&epsilon;',
      '\\epsilon': '&epsilon;',
      '\\Delta': '&Delta;',
      '\\delta': '&delta;',
      '\\theta': '&theta;',
      '\\pi': '&pi;',
      '\\mu': '&mu;',
      '\\sum': '&Sigma;',
      '\\le': '&le;',
      '\\ge': '&ge;',
      '\\approx': '&approx;',
      '\\rightarrow': '&rarr;',
      '\\to': '&rarr;',
      '\\circ': '&deg;',
      '\\left(': '(',
      '\\right)': ')',
      '\\left[': '[',
      '\\right]': ']',
      '\\quad': '&nbsp;&nbsp;',
      '\\qquad': '&nbsp;&nbsp;&nbsp;&nbsp;',
      '\\%': '%',
      '\\,': '&thinsp;'
    };
    Object.keys(symMap).forEach((k) => {
      s = s.split(k).join(symMap[k]);
    });
    s = s.replace(/_\{([^}]*)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>');
    s = s.replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/\^([A-Za-z0-9]+)/g, '<sup>$1</sup>');
    s = s.replace(/\\+/g, '');
    return `<span class="font-serif italic">${s}</span>`;
  }

  function renderTexExpr(tex, displayMode) {
    const raw = String(tex || '')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .trim();
    if (global.katex && typeof global.katex.renderToString === 'function') {
      try {
        const expr = !displayMode && /\\(frac|dfrac|sum)/.test(raw) ? `\\displaystyle ${raw}` : raw;
        return global.katex.renderToString(expr, {
          displayMode: !!displayMode,
          throwOnError: false,
          strict: 'ignore'
        });
      } catch (e) {}
    }
    const html = fallbackLatexToHtml(raw);
    return displayMode ? `<div class="py-1.5 text-center text-base overflow-x-auto">${html}</div>` : html;
  }

  function renderTextWithMath(s) {
    return renderMathInHtml(escHtml(s));
  }

  // Transform only text segments outside HTML tags
  function renderMathInHtml(html) {
    if (!html) return '';
    const parts = String(html).split(/(<[^>]+>)/g);
    let insidePreOrCode = 0;
    return parts
      .map((part) => {
        if (part.startsWith('<')) {
          if (/^<(code|pre|script|style|svg)\b/i.test(part)) insidePreOrCode++;
          else if (/^<\/(code|pre|script|style|svg)>/i.test(part)) insidePreOrCode = Math.max(0, insidePreOrCode - 1);
          return part;
        }
        if (insidePreOrCode > 0 || !part.includes('$')) return part;
        return part.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (_, dispTex, inlineTex) => {
          return dispTex !== undefined ? renderTexExpr(dispTex, true) : renderTexExpr(inlineTex, false);
        });
      })
      .join('');
  }

  function formatNum(v, d = 2) {
    return typeof global.fmt === 'function' ? global.fmt(v, d) : Number(v).toFixed(d).replace('.', ',');
  }

  function getModules() {
    return Array.isArray(global.BELAJAR_MODULES) ? global.BELAJAR_MODULES : [];
  }

  function getStages() {
    return Array.isArray(global.BELAJAR_STAGES) ? global.BELAJAR_STAGES : [];
  }

  function getModuleById(id) {
    const mods = getModules();
    return mods.find((m) => m.id === id) || mods[0];
  }

  function getSampleBadgeClass(sampleType) {
    if (!sampleType) return 'bg-slate-100 text-slate-700 border-slate-200';
    if (sampleType === 'UDS') return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    if (sampleType === 'DS') return 'bg-amber-50 text-amber-800 border-amber-200';
    if (sampleType === 'DS & UDS') return 'bg-indigo-50 text-indigo-800 border-indigo-200';
    if (sampleType === 'In-Situ') return 'bg-sky-50 text-sky-800 border-sky-200';
    if (sampleType === 'Gabungan') return 'bg-purple-50 text-purple-800 border-purple-200';
    return 'bg-slate-100 text-slate-700 border-slate-200';
  }

  function getStatusBadgeClass(m) {
    if (m.id === '0') return 'bg-slate-800 text-white border-slate-800';
    if (m.id === '3.4') return 'bg-indigo-50 text-indigo-800 border-indigo-200';
    if (m.isBoringBridge) return 'bg-blue-50 text-blue-800 border-blue-200';
    if (m.hasCalc) return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    return 'bg-orange-50 text-orange-800 border-orange-200';
  }

  // Navigasi antar modul di Page Belajar
  function jumpToModule(id, blockNum) {
    const mods = getModules();
    const target = mods.find((m) => m.id === id);
    if (!target) return;
    uiState.activeModuleId = target.id;
    uiState.viewMode = 'belajar';
    uiState.mobileSidebarOpen = false;
    const validBlocks = getBlocksForModule(target).map((b) => b.num);
    if (blockNum && validBlocks.includes(blockNum)) {
      uiState.activeBlock = blockNum;
    } else {
      uiState.activeBlock = validBlocks[0] || 1;
    }
    saveProgress();
    rerender();
    if (typeof window !== 'undefined' && window.scrollTo) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function getBlocksForModule(m) {
    if (!m || m.isOverview) return [];
    const hasFull7 = Boolean(m.hasCalc || m.hasGraph || m.id === '3.4');
    if (hasFull7) {
      return [
        { num: 1, short: '1. Tujuan', title: '1. Tujuan & Peran di Proyek Nyata' },
        { num: 2, short: '2. Teori', title: '2. Landasan Teori (Intuisi Fisika)' },
        { num: 3, short: '3. Alat & Prosedur', title: '3. Alat, Prosedur & Titik Rawan Salah' },
        { num: 4, short: '4. Data Form', title: '4. Apa yang Didapat (Data Mentah & Sampel)' },
        { num: 5, short: '5. Hitungan', title: '5. Alur Perhitungan (Rumus → Variabel → Makna)' },
        { num: 6, short: '6. Peta Grafik', title: '6. Peta Asal Grafik (Form vs Perhitungan)' },
        { num: 7, short: '7. Korelasi', title: '7. Jembatan Korelasi Antar-Uji' }
      ];
    }
    return [
      { num: 1, short: '1. Tujuan', title: '1. Tujuan & Peran di Proyek Nyata' },
      { num: 2, short: '2. Teori', title: '2. Landasan Teori (Intuisi Fisika)' },
      { num: 3, short: '3. Alat & Prosedur', title: '3. Alat, Prosedur & Titik Rawan Salah' },
      { num: 4, short: '4. Data Form', title: '4. Apa yang Didapat (Data Mentah & Sampel)' },
      { num: 7, short: '7. Korelasi', title: '7. Jembatan Korelasi Antar-Uji' }
    ];
  }

  // SVG Interaktif Grafik Plastisitas Casagrande untuk Modul 3.4
  function buildCasagrandeSvg(R) {
    const ll = Number(R?.atterberg?.LL || 21.75);
    const pi = Number(R?.atterberg?.PI || 4.91);
    const W = 560;
    const H = 320;
    const pad = { l: 54, r: 22, t: 24, b: 46 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    const xPx = (v) => pad.l + (Math.max(0, Math.min(100, v)) / 100) * pw;
    const yPx = (v) => pad.t + ph - (Math.max(0, Math.min(60, v)) / 60) * ph;

    // A-line: from LL=20 (PI=0) / practical from (25.48, 4) to (100, 58.4)
    const xA1 = xPx(25.48), yA1 = yPx(4);
    const xA2 = xPx(100), yA2 = yPx(0.73 * (100 - 20));
    // U-line: PI = 0.9*(LL-8) from (16, 7.2) to (74.67, 60)
    const xU1 = xPx(16), yU1 = yPx(7.2);
    const xU2 = xPx(74.67), yU2 = yPx(60);

    let gridLines = '';
    for (let x = 0; x <= 100; x += 10) {
      const px = xPx(x);
      gridLines += `<line x1="${px}" y1="${pad.t}" x2="${px}" y2="${pad.t + ph}" stroke="${x === 50 ? '#dc2626' : '#e2e8f0'}" stroke-width="${x === 50 ? 1.5 : 1}" ${x === 50 ? 'stroke-dasharray="5,4"' : ''}/>`;
      gridLines += `<text x="${px}" y="${pad.t + ph + 16}" text-anchor="middle" font-size="10" fill="#475569">${x}</text>`;
    }
    for (let y = 0; y <= 60; y += 10) {
      const py = yPx(y);
      gridLines += `<line x1="${pad.l}" y1="${py}" x2="${pad.l + pw}" y2="${py}" stroke="#e2e8f0" stroke-width="1"/>`;
      gridLines += `<text x="${pad.l - 8}" y="${py + 3}" text-anchor="end" font-size="10" fill="#475569">${y}</text>`;
    }

    const ptX = xPx(ll);
    const ptY = yPx(pi);

    return `
      <div class="mt-3 p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div>
            <div class="text-xs font-bold text-slate-900">Visualisasi Interaktif Grafik Plastisitas Casagrande (USCS)</div>
            <div class="text-[11px] text-slate-500">Garis A: PI = 0,73(LL &minus; 20) &bull; Batas vertikal LL = 50% (Low vs High Plasticity) &bull; Data live sesuai NIM aktif</div>
          </div>
          <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-800 border border-indigo-200">
            Titik Sampel: LL = ${formatNum(ll, 2)}% &bull; PI = ${formatNum(pi, 2)}%
          </span>
        </div>
        <div class="overflow-x-auto">
          <svg viewBox="0 0 ${W} ${H}" class="w-full max-w-[600px] h-auto mx-auto block" role="img" aria-label="Grafik Plastisitas Casagrande USCS">
            <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            ${gridLines}
            <!-- Zona CL-ML (LL 12.44..29.59, PI 4..7) -->
            <rect x="${xPx(12.4)}" y="${yPx(7)}" width="${xPx(29.6) - xPx(12.4)}" height="${yPx(4) - yPx(7)}" fill="#fef3c7" fill-opacity="0.7" stroke="#f59e0b" stroke-width="1"/>
            <text x="${xPx(19)}" y="${yPx(5.2)}" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#92400e">CL-ML</text>

            <!-- Batas horizontal PI=4 dan PI=7 untuk awal garis A -->
            <line x1="${xPx(12.4)}" y1="${yPx(4)}" x2="${xPx(25.48)}" y2="${yPx(4)}" stroke="#0284c7" stroke-width="2"/>
            <line x1="${xPx(16)}" y1="${yPx(7)}" x2="${xPx(29.59)}" y2="${yPx(7)}" stroke="#0284c7" stroke-width="1.5"/>

            <!-- Garis A & Garis U -->
            <line x1="${xA1}" y1="${yA1}" x2="${xA2}" y2="${yA2}" stroke="#0284c7" stroke-width="2.4"/>
            <line x1="${xU1}" y1="${yU1}" x2="${xU2}" y2="${yU2}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,4"/>

            <!-- Label Garis & Zona -->
            <text x="${xPx(66)}" y="${yPx(38)}" font-size="11" font-weight="bold" fill="#0369a1" transform="rotate(-30 ${xPx(66)} ${yPx(38)})">Garis A (A-Line)</text>
            <text x="${xPx(44)}" y="${yPx(36)}" font-size="10" fill="#475569" transform="rotate(-36 ${xPx(44)} ${yPx(36)})">Garis U</text>

            <text x="${xPx(34)}" y="${yPx(21)}" font-size="11" font-weight="bold" fill="#1e293b">CL atau OL</text>
            <text x="${xPx(35)}" y="${yPx(7)}" font-size="11" font-weight="bold" fill="#475569">ML atau OL</text>
            <text x="${xPx(72)}" y="${yPx(47)}" font-size="11" font-weight="bold" fill="#1e293b">CH atau OH</text>
            <text x="${xPx(73)}" y="${yPx(18)}" font-size="11" font-weight="bold" fill="#475569">MH atau OH</text>
            <text x="${xPx(50) + 4}" y="${pad.t + 14}" font-size="9.5" font-weight="bold" fill="#b91c1c">Batas LL = 50%</text>

            <!-- Garis bantu ke titik sampel -->
            <line x1="${ptX}" y1="${pad.t + ph}" x2="${ptX}" y2="${ptY}" stroke="#4f46e5" stroke-width="1.2" stroke-dasharray="3,3"/>
            <line x1="${pad.l}" y1="${ptY}" x2="${ptX}" y2="${ptY}" stroke="#4f46e5" stroke-width="1.2" stroke-dasharray="3,3"/>

            <!-- Titik sampel aktif -->
            <circle cx="${ptX}" cy="${ptY}" r="6" fill="#4f46e5" stroke="#ffffff" stroke-width="2"/>
            <rect x="${Math.min(ptX + 8, W - 185)}" y="${Math.max(pad.t + 4, ptY - 24)}" width="170" height="22" rx="5" fill="#1e1b4b" fill-opacity="0.92"/>
            <text x="${Math.min(ptX + 14, W - 179)}" y="${Math.max(pad.t + 18, ptY - 10)}" font-size="9.5" font-weight="bold" fill="#ffffff">
              (${formatNum(ll, 2)}%, ${formatNum(pi, 2)}%) → Zona ${escHtml(getKlasifikasiSummary(R).svgZone || 'SC')}
            </text>

            <!-- Judul Sumbu -->
            <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">Batas Cair / Liquid Limit, LL (%)</text>
            <text x="16" y="${pad.t + ph / 2}" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a" transform="rotate(-90 16 ${pad.t + ph / 2})">Indeks Plastisitas, PI (%)</text>
          </svg>
        </div>
      </div>
    `;
  }

  // Tabel Boring Log & Peta Sampel DS/UDS Khusus Modul 2.5 (dan ringkas di Tahap 0)
  function buildBoringStratigrafiHtml() {
    const layers = [
      { depth: '0,00 – 0,15 m', ketebalan: '0,15 m', warna: 'Coklat tua', visual: 'Lempung berpasir', tipe: 'DS' },
      { depth: '0,15 – 0,30 m', ketebalan: '0,15 m', warna: 'Coklat muda', visual: 'Lempung berpasir', tipe: 'DS' },
      { depth: '0,30 – 0,60 m', ketebalan: '0,30 m', warna: 'Coklat kekuningan → kuning', visual: 'Lempung berpasir (butiran kasar)', tipe: 'DS' },
      { depth: '0,60 – 1,05 m', ketebalan: '0,45 m', warna: 'Kuning oranye → oranye kekuningan', visual: 'Lempung berpasir', tipe: 'DS' },
      { depth: '1,05 – 1,50 m', ketebalan: '0,45 m', warna: 'Oranye kecoklatan → merah oranye', visual: 'Lempung berbutir halus (zona pengambilan Tabung Shelby)', tipe: 'UDS & DS' }
    ];
    return `
      <div class="mt-4 rounded-xl border border-slate-200 overflow-hidden bg-white">
        <div class="px-3.5 py-2.5 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-bold text-slate-900">Ringkasan Stratigrafi Boring Log UNJA (Foto Form Lapangan /module)</span>
          <span class="text-[11px] text-slate-600">Interval catat tiap 0,15 m hingga 1,50 m</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-xs text-left">
            <thead class="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th class="px-3 py-2 font-semibold">Kedalaman</th>
                <th class="px-3 py-2 font-semibold">Warna Dominan</th>
                <th class="px-3 py-2 font-semibold">Deskripsi Lapisan (Remarks)</th>
                <th class="px-3 py-2 font-semibold">Sampel</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${layers.map((l) => `
                <tr>
                  <td class="px-3 py-2 font-mono font-semibold text-slate-900 whitespace-nowrap">${l.depth}</td>
                  <td class="px-3 py-2 text-slate-700">${l.warna}</td>
                  <td class="px-3 py-2 text-slate-700">${l.visual}</td>
                  <td class="px-3 py-2 whitespace-nowrap"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${getSampleBadgeClass(l.tipe)}">${l.tipe}</span></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function buildSampleAssignmentTableHtml() {
    const rows = [
      { id: '3.1.1', uji: '3.1.1 Kadar Air', jenis: 'DS & UDS', alasan: 'Membandingkan kadar air alami tersegel (UDS) vs galian dangkal (DS).' },
      { id: '3.1.2', uji: '3.1.2 Berat Spesifik (Gs)', jenis: 'DS & UDS', alasan: 'Mengukur kerapatan partikel padat tanah pada Piknometer A (UDS) & B (DS).' },
      { id: '3.2.1', uji: '3.2.1 – 3.2.3 Batas Atterberg', jenis: 'DS', alasan: 'Butuh tanah dijemur, ditumbuk, dan diayak lolos saringan No. 40.' },
      { id: '3.3.1', uji: '3.3.1 & 3.3.2 Analisa Butiran', jenis: 'DS', alasan: 'Butiran dicuci, dioven, dan disaring sehingga struktur aslinya memang diurai.' },
      { id: '3.5', uji: '3.5 & 3.6 Pemadatan & CBR', jenis: 'DS', alasan: 'Tanah dipecah, dicampur kadar air bervariasi, lalu ditumbuk ulang di cetakan.' },
      { id: '3.7', uji: '3.7 Konsolidasi 1D', jenis: 'UDS', alasan: 'Wajib menjaga angka pori awal (e0) & histori tegangan asli lapangan.' },
      { id: '3.8', uji: '3.8 Kuat Tekan Bebas (UCS)', jenis: 'UDS', alasan: 'Mengukur kekuatan tekan silinder tanah utuh tanpa remas.' },
      { id: '3.9', uji: '3.9 Direct Shear & 3.10 Triaksial', jenis: 'UDS', alasan: 'Struktur & ikatan alami antarbutir sangat menentukan kohesi (c) dan sudut geser (φ).' },
      { id: '3.11', uji: '3.11 Permeabilitas', jenis: 'DS', alasan: 'Di prosedur UNJA memakai 200 g lolos saringan No. 20 (cetak ulang di permeameter).' }
    ];
    return `
      <div class="mt-4 rounded-xl border border-indigo-200 overflow-hidden bg-white">
        <div class="px-3.5 py-2.5 bg-indigo-50 border-b border-indigo-200 flex items-center justify-between gap-2">
          <span class="text-xs font-bold text-indigo-950">Peta Penugasan Sampel: Uji BAB III Mana Pakai DS vs UDS?</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-xs text-left">
            <thead class="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th class="px-3 py-2 font-semibold">Modul Uji BAB III</th>
                <th class="px-3 py-2 font-semibold">Sampel Wajib</th>
                <th class="px-3 py-2 font-semibold">Alasan Teknis</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${rows.map((r) => `
                <tr>
                  <td class="px-3 py-2 whitespace-nowrap">
                    <button type="button" data-jump-mod="${r.id}" class="font-semibold text-blue-700 hover:underline text-left">${r.uji}</button>
                  </td>
                  <td class="px-3 py-2 whitespace-nowrap"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${getSampleBadgeClass(r.jenis)}">${r.jenis}</span></td>
                  <td class="px-3 py-2 text-slate-700">${r.alasan}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Mini-Quiz Unik Per Percobaan (setiap modul punya quiz spesifik sendiri)
  function buildModuleQuizHtml(m) {
    const qz = global.BELAJAR_QUIZZES;
    if (!qz || !qz.moduleQuizzes || !m || !qz.moduleQuizzes[m.id]) return '';
    const questions = qz.moduleQuizzes[m.id];
    const isTheoryOnly = !m.hasCalc && !m.isOverview && !m.isBoringBridge;

    let answeredCount = 0;
    let correctCount = 0;
    questions.forEach((q) => {
      const picked = uiState.stageQuizAnswers[q.id];
      if (typeof picked === 'number') {
        answeredCount++;
        if (picked === q.jawaban) correctCount++;
      }
    });

    const cardsHtml = questions.map((q, idx) => {
      const picked = uiState.stageQuizAnswers[q.id];
      const hasPicked = typeof picked === 'number';
      const isRight = hasPicked && picked === q.jawaban;

      const opsiHtml = q.opsi.map((opt, oi) => {
        let cls = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
        let badge = '';
        if (hasPicked) {
          if (oi === q.jawaban) {
            cls = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold';
            badge = '<span class="ml-auto text-[11px] font-bold text-emerald-700">✓ Kunci</span>';
          } else if (oi === picked && oi !== q.jawaban) {
            cls = 'border-rose-400 bg-rose-50 text-rose-900';
            badge = '<span class="ml-auto text-[11px] font-bold text-rose-700">✕ Pilihanmu</span>';
          } else {
            cls = 'border-slate-200 bg-slate-50/70 text-slate-500';
          }
        }
        const abcd = ['A', 'B', 'C', 'D'][oi] || String(oi + 1);
        return `
          <button type="button" data-stage-qid="${q.id}" data-opt-idx="${oi}" class="w-full text-left px-3 py-2 rounded-xl border text-xs flex items-start gap-2.5 transition ${cls}">
            <span class="w-5 h-5 rounded-md border border-current/25 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">${abcd}</span>
            <span class="leading-relaxed">${renderTextWithMath(opt)}</span>
            ${badge}
          </button>
        `;
      }).join('');

      const feedbackHtml = hasPicked ? `
        <div class="mt-2.5 p-3 rounded-xl border text-xs leading-relaxed ${isRight ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-rose-50 border-rose-200 text-rose-950'}">
          <div class="font-bold mb-1">${isRight ? 'Benar!' : 'Kurang tepat.'} Pembahasan:</div>
          <p>${renderTextWithMath(q.pembahasan)}</p>
        </div>` : '';

      return `
        <div class="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-[11px] font-bold text-slate-500">Soal ${idx + 1} dari ${questions.length}</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-800 border border-indigo-200">${escHtml(q.kategori)}</span>
          </div>
          <div class="text-sm font-semibold text-slate-900 leading-snug">${renderTextWithMath(q.pertanyaan)}</div>
          <div class="space-y-1.5">${opsiHtml}</div>
          ${feedbackHtml}
        </div>
      `;
    }).join('');

    return `
      <section id="stageMiniQuizBox" class="rounded-2xl border-2 border-indigo-200 bg-indigo-50/40 p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-700 text-white">
                ${isTheoryOnly ? 'Quiz Ringan Teori &bull; Tujuan &amp; Kegunaan' : 'Quiz Percobaan Ini'}
              </span>
              <span class="text-xs font-bold text-indigo-900">Modul ${escHtml(m.kode)}: ${escHtml(m.title)}</span>
            </div>
            <p class="text-xs text-slate-600 mt-1">
              ${isTheoryOnly
                ? 'Uji ini tidak dihitung di lab, jadi cukup pahami tujuan, kegunaan di proyek, dan konsep intinya biar nempel.'
                : 'Soal khusus untuk percobaan ini (dari konsep dasar hingga praktik/grafiknya). Skor otomatis tersimpan.'}
            </p>
          </div>
          <div class="flex items-center gap-2">
            <div class="px-3 py-1.5 rounded-xl bg-white border border-indigo-200 text-xs font-bold text-slate-800">
              Skor: <span class="text-indigo-700">${correctCount}/${questions.length}</span>
              <span class="text-[11px] font-normal text-slate-500 ml-1">(${answeredCount} dijawab)</span>
            </div>
            <button type="button" id="btnResetModuleQuiz" data-reset-mod="${escHtml(m.id)}" class="px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition">
              Ulangi Quiz
            </button>
          </div>
        </div>
        <div class="grid grid-cols-1 gap-3">${cardsHtml}</div>
      </section>
    `;
  }

  // Render Tahap 0 (Overview)
  function buildOverviewHtml(m, R) {
    const flowNodes = Array.isArray(global.BELAJAR_FLOW_NODES) ? global.BELAJAR_FLOW_NODES : [];
    const corrs = Array.isArray(global.BELAJAR_CORRELATIONS) ? global.BELAJAR_CORRELATIONS : [];

    const colorBadge = {
      sky: 'bg-sky-50 border-sky-200 hover:border-sky-400 text-sky-900',
      indigo: 'bg-indigo-50 border-indigo-200 hover:border-indigo-400 text-indigo-900',
      emerald: 'bg-emerald-50 border-emerald-200 hover:border-emerald-400 text-emerald-900',
      amber: 'bg-amber-50 border-amber-200 hover:border-amber-400 text-amber-900',
      orange: 'bg-orange-50 border-orange-200 hover:border-orange-400 text-orange-900',
      rose: 'bg-rose-50 border-rose-200 hover:border-rose-400 text-rose-900'
    };

    const flowHtml = flowNodes.map((n, idx) => `
      <div class="flex items-stretch gap-2">
        <button type="button" data-jump-mod="${n.target}" class="flex-1 text-left p-3.5 rounded-xl border-2 transition shadow-xs group ${colorBadge[n.color] || 'bg-slate-50 border-slate-200'}">
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-white/80 border border-current/15">TAHAP ${n.step}</span>
            <span class="text-[11px] font-semibold opacity-80 group-hover:underline">Buka ${n.target} &rarr;</span>
          </div>
          <div class="text-sm font-extrabold leading-snug">${escHtml(n.title)}</div>
          <div class="text-[11px] font-semibold opacity-85 mt-0.5">${renderTextWithMath(n.sub)}</div>
          <p class="text-xs opacity-90 mt-1.5 leading-relaxed">${renderTextWithMath(n.desc)}</p>
        </button>
        ${idx < flowNodes.length - 1 ? '<div class="hidden xl:flex items-center text-slate-400 font-bold text-lg select-none">&rarr;</div>' : ''}
      </div>
    `).join('');

    // SVG Ringkasan Alur Hulu -> Hilir
    const svgPipeline = `
      <div class="overflow-x-auto pb-2">
        <svg viewBox="0 0 920 118" class="w-full min-w-[680px] h-auto block" role="img" aria-label="Diagram Alir Praktikum Mekanika Tanah">
          <defs>
            <marker id="arrowHead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#475569"/>
            </marker>
          </defs>
          ${[
            { x: 10, w: 132, c1: '#e0f2fe', c2: '#0284c7', t1: '1. Lapangan', t2: 'Sondir, SPT, VS, SandCone', mod: '2.1' },
            { x: 162, w: 136, c1: '#e0e7ff', c2: '#4f46e5', t1: '2. Boring & Sampling', t2: 'Boring Log + DS & UDS', mod: '2.5' },
            { x: 318, w: 132, c1: '#dcfce7', c2: '#059669', t1: '3. Indeks & Atterberg', t2: 'w, Gs, LL, PL, SL', mod: '3.1.1' },
            { x: 470, w: 132, c1: '#fef3c7', c2: '#d97706', t1: '4. Butiran & Klasifikasi', t2: 'Ansar + Anhid -> USCS', mod: '3.4' },
            { x: 622, w: 132, c1: '#ffedd5', c2: '#ea580c', t1: '5. Pemadatan & CBR', t2: 'Proctor -> Daya Dukung', mod: '3.5' },
            { x: 774, w: 136, c1: '#ffe4e6', c2: '#e11d48', t1: '6. Mekanika & Rembesan', t2: 'Konsol, UCS, DS, k', mod: '3.7' }
          ].map((b, i) => `
            <g class="cursor-pointer" data-jump-mod="${b.mod}">
              <rect x="${b.x}" y="16" width="${b.w}" height="74" rx="12" fill="${b.c1}" stroke="${b.c2}" stroke-width="1.8"/>
              <text x="${b.x + b.w / 2}" y="44" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${b.t1}</text>
              <text x="${b.x + b.w / 2}" y="63" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">${b.t2}</text>
              <text x="${b.x + b.w / 2}" y="80" text-anchor="middle" font-size="8.5" fill="${b.c2}">Klik modul ${b.mod}</text>
            </g>
            ${i < 5 ? `<line x1="${b.x + b.w + 2}" y1="53" x2="${b.x + b.w + 17}" y2="53" stroke="#475569" stroke-width="2" marker-end="url(#arrowHead)"/>` : ''}
          `).join('')}
        </svg>
      </div>
    `;

    // Live Snapshot dari computeAll() sesuai NIM (berfungsi identik untuk Kelompok 7 & Kelompok 2)
    const klas = getKlasifikasiSummary(R);
    const stCc = [...(R.konsolidasi?.stages || [])].reverse().find((s) => s.cc != null);
    const stCv = [...(R.konsolidasi?.stages || [])].reverse().find((s) => s.cv != null);
    const liveStats = [
      { label: 'Sondir qc rata²', val: `${formatNum(R.sondir.qcAvg, 2)} kg/cm²`, mod: '2.1' },
      { label: 'Kadar Air UDS / DS', val: `${formatNum(R.kadarAir.tt.avg, 2)}% / ${formatNum(R.kadarAir.tg.avg, 2)}%`, mod: '3.1.1' },
      { label: 'Berat Spesifik Gs rata²', val: `${formatNum(R.beratSpesifik.avg, 3)}`, mod: '3.1.2' },
      { label: 'LL / PL / PI', val: `${formatNum(R.atterberg.LL, 2)}% / ${formatNum(R.atterberg.PL, 2)}% / ${formatNum(R.atterberg.PI, 2)}%`, mod: '3.2.1' },
      { label: 'Lolos No. 200', val: `${formatNum(R.ansar.lolos200, 2)}% (${klas.uscs} / ${klas.aashto})`, mod: '3.4' },
      { label: 'Proctor γd maks & w_opt', val: `${formatNum(R.pemadatan.gdMax, 3)} g/cm³ @ ${formatNum(R.pemadatan.wOpt, 2)}%`, mod: '3.5' },
      { label: 'CBR Maks (3x65)', val: `${formatNum(R.cbr.sets[2]?.cbrMax ?? 0, 2)}%`, mod: '3.6' },
      { label: 'Konsolidasi Cc & Cv', val: `Cc=${stCc ? formatNum(stCc.cc, 4) : '—'} • Cv=${stCv ? formatExpSafe(stCv.cv) : '—'}`, mod: '3.7' },
      { label: 'UCS qu / Direct Shear', val: `qu=${formatNum(R.ucs.qu, 3)} • c=${formatNum(R.directShear.c, 3)}, φ=${formatNum(R.directShear.phi, 1)}°`, mod: '3.8' }
    ];

    const corrTableHtml = corrs.map((c) => `
      <tr class="hover:bg-slate-50/80">
        <td class="px-3 py-2.5 font-bold text-slate-900 align-top">${renderMathInHtml(c.param)}</td>
        <td class="px-3 py-2.5 align-top whitespace-nowrap">
          <button type="button" data-jump-mod="${c.fromId}" class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-bold transition">
            ${escHtml(c.fromName)}
          </button>
        </td>
        <td class="px-3 py-2.5 align-top">
          <div class="flex flex-wrap gap-1.5">
            ${c.toList.map((t) => `
              <button type="button" data-jump-mod="${t.id}" class="px-2 py-0.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-semibold transition">
                &rarr; ${renderTextWithMath(t.name)}
              </button>
            `).join('')}
          </div>
        </td>
        <td class="px-3 py-2.5 text-xs text-slate-600 leading-relaxed align-top">${renderMathInHtml(c.desc)}</td>
      </tr>
    `).join('');

    return `
      <div class="space-y-5">
        <div class="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-900 text-white">Tahap 0 &bull; Overview Peta Besar</span>
              <h2 class="text-xl font-extrabold text-slate-900 mt-1.5">${escHtml(m.title)}</h2>
              <p class="text-sm text-slate-600 mt-0.5">${escHtml(m.subtitle)}</p>
            </div>
          </div>

          <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <div class="text-xs font-bold text-slate-700 mb-2">Diagram Alir Interaktif Hulu &rarr; Hilir (Klik kotak mana saja untuk langsung belajar modulnya):</div>
            ${svgPipeline}
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            ${flowHtml}
          </div>
        </div>

        <!-- Ringkasan Live Snapshot NIM aktif -->
        <div class="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">Ringkasan Hasil Praktikum Live (NIM +Δ = +${formatNum(R.delta, 2)})</h3>
              <p class="text-xs text-slate-500">Klik kartu nilai mana saja untuk mempelajari rumus asal, cara hitung, serta petanya ke uji lain.</p>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            ${liveStats.map((st) => `
              <button type="button" data-jump-mod="${st.mod}" class="text-left p-3 rounded-xl bg-slate-50 hover:bg-blue-50/70 border border-slate-200 hover:border-blue-300 transition">
                <div class="text-[11px] font-semibold text-slate-500">${escHtml(st.label)}</div>
                <div class="text-sm font-extrabold text-slate-900 font-mono mt-0.5">${escHtml(st.val)}</div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Tabel Peta Korelasi Nilai -->
        <div class="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
          <div class="px-5 py-3.5 bg-slate-900 text-white">
            <h3 class="text-sm font-extrabold">Tabel Peta Korelasi Nilai ("Nilai X Keluar dari Uji A, Dipakai Ulang di Uji B &amp; C")</h3>
            <p class="text-xs text-slate-300 mt-0.5">Kunci hafalan ujian: ikuti panah dari kolom "Keluar dari Uji" menuju "Dipakai di Uji" — klik chip mana pun untuk melompat ke modul.</p>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left">
              <thead class="bg-slate-50 text-slate-600 border-b border-slate-200">
                <tr>
                  <th class="px-3 py-2.5 font-bold">Parameter / Output</th>
                  <th class="px-3 py-2.5 font-bold">Keluar dari Uji</th>
                  <th class="px-3 py-2.5 font-bold">Dipakai Ulang di Uji</th>
                  <th class="px-3 py-2.5 font-bold">Cara Pemakaiannya</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">${corrTableHtml}</tbody>
            </table>
          </div>
        </div>

        <!-- Stratigrafi Lapangan -->
        <div class="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-2">
          <h3 class="text-base font-extrabold text-slate-900">Profil Lapisan Tanah Lokasi UNJA (Jembatan Boring &amp; Sampling)</h3>
          <p class="text-xs text-slate-600">Seluruh sampel tanah BAB III Kelompok 7 berasal dari pengeboran tangan 0,00–1,50 m berikut:</p>
          ${buildBoringStratigrafiHtml()}
        </div>
      </div>
    `;
  }

  // Render blok konten 1..7 dari sebuah modul
  function buildBlockContentHtml(m, blockNum, R) {
    const b = m.blocks || {};
    if (blockNum === 1) {
      return `
        <div class="space-y-3 text-sm text-slate-700 leading-relaxed">
          <h4 class="text-base font-extrabold text-slate-900">1. Tujuan &amp; Peran di Proyek Nyata</h4>
          <div>${renderMathInHtml(b.b1_tujuan || '<p>Belum tersedia di sumber.</p>')}</div>
          ${m.standards && m.standards.length ? `
            <div class="pt-2 flex flex-wrap items-center gap-1.5 text-xs">
              <span class="font-bold text-slate-600">Acuan Standar di Sumber:</span>
              ${m.standards.map((s) => `<span class="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 font-mono text-[11px] text-slate-800">${escHtml(s)}</span>`).join('')}
            </div>` : ''}
        </div>
      `;
    }

    if (blockNum === 2) {
      return `
        <div class="space-y-3 text-sm text-slate-700 leading-relaxed">
          <h4 class="text-base font-extrabold text-slate-900">2. Landasan Teori (Intuisi Fisika)</h4>
          <div>${renderMathInHtml(b.b2_teori || '<p>Belum tersedia di sumber.</p>')}</div>
        </div>
      `;
    }

    if (blockNum === 3) {
      const ap = b.b3_alat_prosedur || {};
      return `
        <div class="space-y-4 text-sm text-slate-700">
          <h4 class="text-base font-extrabold text-slate-900">3. Alat, Prosedur Bertahap &amp; Titik Rawan Salah</h4>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">Peralatan</div>
              <ul class="list-disc pl-4 space-y-1 text-xs leading-relaxed">
                ${(ap.alat || []).map((x) => `<li>${renderMathInHtml(x)}</li>`).join('')}
              </ul>
              ${ap.bahan && ap.bahan.length ? `
                <div class="text-xs font-extrabold uppercase tracking-wider text-slate-700 mt-3 mb-1.5">Bahan / Benda Uji</div>
                <ul class="list-disc pl-4 space-y-1 text-xs leading-relaxed">
                  ${ap.bahan.map((x) => `<li>${renderMathInHtml(x)}</li>`).join('')}
                </ul>` : ''}
            </div>
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">Prosedur Bertahap (/module &amp; /laprak)</div>
              <ol class="list-decimal pl-4 space-y-1.5 text-xs leading-relaxed">
                ${(ap.prosedur || []).map((x) => `<li>${renderMathInHtml(x)}</li>`).join('')}
              </ol>
            </div>
          </div>
          <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-300">
            <div class="text-xs font-extrabold text-amber-950 mb-1.5 flex items-center gap-1.5">
              <span>⚠</span> Catatan Ujian / Titik Rawan Salah (Human Error di Lab)
            </div>
            <ul class="list-disc pl-4 space-y-1.5 text-xs text-amber-950 leading-relaxed">
              ${(ap.rawanSalah || []).map((x) => `<li>${renderMathInHtml(x)}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
    }

    if (blockNum === 4) {
      const df = b.b4_form || {};
      return `
        <div class="space-y-3 text-sm text-slate-700">
          <h4 class="text-base font-extrabold text-slate-900">4. Apa yang Didapat (Data Mentah dari Form &amp; Asal Sampel)</h4>
          <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-950 leading-relaxed">
            <span class="font-bold">Asal Sampel Tanah (DS vs UDS):</span> ${renderMathInHtml(df.sampelAsal || 'Belum tersedia di sumber.')}
          </div>
          <div class="overflow-x-auto rounded-xl border border-slate-200">
            <table class="w-full text-xs text-left bg-white">
              <thead class="bg-slate-100 text-slate-700 border-b border-slate-200">
                <tr>
                  <th class="px-3 py-2 font-bold">Simbol / Kolom</th>
                  <th class="px-3 py-2 font-bold">Nama Parameter</th>
                  <th class="px-3 py-2 font-bold">Satuan</th>
                  <th class="px-3 py-2 font-bold">Fungsi &amp; Cara Catat</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${(df.kolomForm || []).map((col) => `
                  <tr>
                    <td class="px-3 py-2 font-mono font-bold text-slate-900 whitespace-nowrap">${renderTextWithMath(col.simbol)}</td>
                    <td class="px-3 py-2 font-semibold text-slate-800">${renderTextWithMath(col.nama)}</td>
                    <td class="px-3 py-2 font-mono text-slate-600 whitespace-nowrap">${escHtml(col.satuan)}</td>
                    <td class="px-3 py-2 text-slate-700 leading-relaxed">${renderMathInHtml(col.fungsi)}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
          ${df.note ? `<p class="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3 leading-relaxed"><b>Catatan Form:</b> ${renderMathInHtml(df.note)}</p>` : ''}
          ${m.isBoringBridge ? buildBoringStratigrafiHtml() + buildSampleAssignmentTableHtml() : ''}
        </div>
      `;
    }

    if (blockNum === 5) {
      const calcObj = typeof b.b5_perhitungan === 'function' ? b.b5_perhitungan(R) : null;
      if (!calcObj) {
        return `<div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">Tidak ada pengolahan data perhitungan pada modul ini.</div>`;
      }
      const formulasHtml = (calcObj.formulas || []).map((f) => `
        <div class="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2">
          <div class="text-xs font-extrabold text-slate-900">${escHtml(f.nama)}</div>
          <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200 overflow-x-auto text-center text-slate-900">
            ${renderTexExpr(f.latex, true)}
          </div>
          ${f.asalVariabel && f.asalVariabel.length ? `
            <div class="text-xs text-slate-700">
              <div class="font-bold text-slate-800 mb-1">Asal setiap variabel:</div>
              <ul class="list-disc pl-4 space-y-0.5 leading-relaxed">
                ${f.asalVariabel.map((v) => `<li>${renderMathInHtml(v)}</li>`).join('')}
              </ul>
            </div>` : ''}
        </div>
      `).join('');

      let ctaButtons = '';
      if (m.id === '3.4') {
        ctaButtons = `
          <div class="flex flex-wrap gap-2">
            <button type="button" data-open-calc="atterberg" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs">
              Buka Hitungan Atterberg (LL &amp; PI) &rarr;
            </button>
            <button type="button" data-open-calc="ansar" class="px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition shadow-xs">
              Buka Hitungan Analisa Saringan &rarr;
            </button>
          </div>
        `;
      } else if (m.calcTab) {
        ctaButtons = `
          <button type="button" data-open-calc="${m.calcTab}" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs inline-flex items-center gap-1.5">
            <span>Buka Hitungan Lengkap di Page Perhitungan</span>
            <span>&rarr;</span>
          </button>
        `;
      }

      return `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-base font-extrabold text-slate-900">5. Alur Perhitungan (Rumus &rarr; Asal Variabel &rarr; Makna Hasil)</h4>
            ${ctaButtons}
          </div>
          <div class="space-y-2.5">${formulasHtml}</div>
          ${calcObj.contohSubstitusiHtml ? `
            <div class="rounded-xl border border-blue-200 bg-blue-50/30 p-3.5 space-y-2">
              <div class="text-xs font-extrabold text-blue-950">Contoh Substitusi Angka (Tersinkron Live dengan Page Perhitungan &bull; Δ = +${formatNum(R.delta, 2)})</div>
              ${renderMathInHtml(calcObj.contohSubstitusiHtml)}
            </div>` : ''}
          ${calcObj.maknaHasil && calcObj.maknaHasil.length ? `
            <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">
              <div class="text-xs font-extrabold text-emerald-950 mb-1.5">Arti Fisis / Geoteknik Hasil Akhir (Cara Membaca Nilai)</div>
              <ul class="list-disc pl-4 space-y-1 text-xs text-emerald-950 leading-relaxed">
                ${calcObj.maknaHasil.map((mh) => `<li>${renderMathInHtml(mh)}</li>`).join('')}
              </ul>
            </div>` : ''}
        </div>
      `;
    }

    if (blockNum === 6) {
      const graphs = typeof b.b6_grafik === 'function' ? b.b6_grafik(R) : [];
      const ctaGraphBtn = m.graphCat ? `
        <button type="button" data-open-graph="${m.graphCat}" data-open-calc-fallback="${m.calcTab || ''}" class="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition shadow-xs inline-flex items-center gap-1.5">
          <span>Buka Grafik Uji Ini di Page Grafik</span>
          <span>&rarr;</span>
        </button>
      ` : '';

      if (!graphs || graphs.length === 0) {
        return `
          <div class="space-y-3">
            <h4 class="text-base font-extrabold text-slate-900">6. Peta Asal Grafik (Form &rarr; Grafik vs Perhitungan &rarr; Grafik)</h4>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5">
              <div class="font-bold text-slate-900">Tidak ada grafik terpisah untuk modul ${escHtml(m.kode)} pada /laprak, /module, maupun Page Grafik MM Block.</div>
              <p>${m.id === '3.2.2'
                ? renderMathInHtml('Nilai Batas Plastis ($PL$) diperoleh dari rata-rata kadar air gulungan tanah retak ($\\pm 3\\text{ mm}$) tanpa kurva tersendiri; grafik Flow Curve hanya dipakai pada 3.2.1 Batas Cair untuk memperoleh $LL$ sebelum menghitung $PI = LL - PL$.')
                : 'Output pengujian ini berupa nilai skalar langsung di Form & Kesimpulan (/module dan Page Perhitungan) tanpa kurva grafik.'}</p>
            </div>
            ${ctaGraphBtn ? `<div>${ctaGraphBtn}</div>` : ''}
          </div>
        `;
      }

      const graphCards = graphs.map((g, gi) => `
        <div class="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div class="px-4 py-2.5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-extrabold">${graphs.length > 1 ? `Grafik #${gi + 1}: ` : ''}${renderTextWithMath(g.namaGrafik)}</span>
          </div>
          <div class="p-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <div class="font-bold text-slate-900 mb-0.5">Parameter yang Dicari</div>
              <div class="text-slate-700 leading-relaxed">${renderMathInHtml(g.dicari)}</div>
            </div>
            <div class="p-2.5 rounded-lg bg-amber-50 border border-amber-200">
              <div class="font-bold text-amber-950 mb-0.5">Sumber Data Titik (Form vs Hitungan)</div>
              <div class="text-amber-950 leading-relaxed">${renderMathInHtml(g.sumberData)}</div>
            </div>
            <div class="p-2.5 rounded-lg bg-sky-50 border border-sky-200">
              <div class="font-bold text-sky-950 mb-0.5">Sumbu X (Satuan &amp; Skala)</div>
              <div class="text-sky-950 leading-relaxed">${renderMathInHtml(g.sumbuX)}</div>
            </div>
            <div class="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
              <div class="font-bold text-emerald-950 mb-0.5">Sumbu Y (Satuan &amp; Skala)</div>
              <div class="text-emerald-950 leading-relaxed">${renderMathInHtml(g.sumbuY)}</div>
            </div>
            <div class="md:col-span-2 p-3 rounded-lg bg-indigo-50 border border-indigo-200">
              <div class="font-bold text-indigo-950 mb-0.5">Cara Menarik Garis / Membaca Nilai Output</div>
              <div class="text-indigo-950 leading-relaxed">${renderMathInHtml(g.caraBaca)}</div>
            </div>
          </div>
          ${g.renderPlasticityChart ? `<div class="px-4 pb-4">${buildCasagrandeSvg(R)}</div>` : ''}
        </div>
      `).join('');

      return `
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-base font-extrabold text-slate-900">6. Peta Asal Grafik (Form &rarr; Grafik vs Perhitungan &rarr; Grafik)</h4>
            ${ctaGraphBtn}
          </div>
          <div class="space-y-3">${graphCards}</div>
        </div>
      `;
    }

    if (blockNum === 7) {
      const kor = b.b7_korelasi || { masukDari: [], keluarKe: [] };
      return `
        <div class="space-y-3">
          <h4 class="text-base font-extrabold text-slate-900">7. Jembatan Korelasi (&ldquo;Ambil dari Mana? / Dipakai di Mana?&rdquo;)</h4>
          <p class="text-xs text-slate-600">Klik nama uji di bawah untuk langsung melompat mempelajari modul pengirim/penerima parameternya.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2.5">
              <div class="text-xs font-extrabold text-sky-950 uppercase tracking-wider">&larr; Masuk dari Uji Lain (Input)</div>
              ${(kor.masukDari || []).length === 0
                ? '<div class="text-xs text-slate-500 italic">Tahap awal (pengujian langsung di lapangan, tidak memerlukan input hasil uji lab sebelumnya).</div>'
                : (kor.masukDari || []).map((item) => `
                  <div class="p-2.5 rounded-xl bg-white border border-sky-200 shadow-xs space-y-1">
                    <button type="button" data-jump-mod="${item.ujiId}" class="px-2.5 py-1 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold transition inline-flex items-center gap-1">
                      <span>${escHtml(item.label)}</span>
                      <span>&rarr;</span>
                    </button>
                    <p class="text-xs text-slate-700 leading-relaxed">${renderMathInHtml(item.nilai)}</p>
                  </div>
                `).join('')}
            </div>

            <div class="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2.5">
              <div class="text-xs font-extrabold text-amber-950 uppercase tracking-wider">Dipakai di Uji Lain (Output) &rarr;</div>
              ${(kor.keluarKe || []).length === 0
                ? '<div class="text-xs text-slate-500 italic">Hasil akhir langsung dipakai untuk desain geoteknik lapangan.</div>'
                : (kor.keluarKe || []).map((item) => `
                  <div class="p-2.5 rounded-xl bg-white border border-amber-200 shadow-xs space-y-1">
                    <button type="button" data-jump-mod="${item.ujiId}" class="px-2.5 py-1 rounded-lg bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold transition inline-flex items-center gap-1">
                      <span>${escHtml(item.label)}</span>
                      <span>&rarr;</span>
                    </button>
                    <p class="text-xs text-slate-700 leading-relaxed">${renderMathInHtml(item.nilai)}</p>
                  </div>
                `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    return '';
  }

  // Render halaman modul 2.1..3.11
  function buildModuleDetailHtml(m, R) {
    const blocks = getBlocksForModule(m);
    const validNums = blocks.map((b) => b.num);
    const activeNum = validNums.includes(uiState.activeBlock) ? uiState.activeBlock : validNums[0];
    const hasOnly147 = !(m.hasCalc || m.hasGraph || m.id === '3.4');

    const tabsNav = blocks.map((blk) => {
      const isAct = !uiState.showAllBlocks && blk.num === activeNum;
      return `
        <button type="button" data-select-block="${blk.num}" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition whitespace-nowrap ${isAct ? 'bg-slate-900 text-white border-slate-900 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'}">
          ${escHtml(blk.short)}
        </button>
      `;
    }).join('');

    const contentHtml = uiState.showAllBlocks
      ? blocks.map((blk) => `<div class="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">${buildBlockContentHtml(m, blk.num, R)}</div>`).join('')
      : `<div class="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">${buildBlockContentHtml(m, activeNum, R)}</div>`;

    const missingNotice = m.sources && m.sources.missing && m.sources.missing.length ? `
      <div class="p-3 rounded-xl bg-orange-50 border border-orange-200 text-xs text-orange-950">
        <b>Catatan Kelengkapan Sumber (/laprak &amp; /module):</b>
        <ul class="list-disc pl-4 mt-1 space-y-0.5">
          ${m.sources.missing.map((x) => `<li>${escHtml(x)}</li>`).join('')}
        </ul>
      </div>
    ` : '';

    const sourceFilesFooter = m.sources ? `
      <div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600 space-y-1">
        <div class="font-bold text-slate-800">Sumber Resmi Modul Ini:</div>
        <div><b>/laprak:</b> ${(m.sources.laprak || []).length ? escHtml(m.sources.laprak.join(' • ')) : 'Belum tersedia di sumber'}</div>
        <div><b>/module:</b> ${(m.sources.module || []).length ? escHtml(m.sources.module.join(' • ')) : 'Belum tersedia di sumber'}</div>
      </div>
    ` : '';

    return `
      <div class="space-y-4">
        <!-- Module Header Card -->
        <div class="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-900 text-white">Modul ${escHtml(m.kode)}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getStatusBadgeClass(m)}">${escHtml(m.statusLabel)}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getSampleBadgeClass(m.sampleType)}">Sampel: ${escHtml(m.sampleType)}</span>
            ${hasOnly147 ? '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">Fokus Blok 1–4 + 7</span>' : ''}
          </div>
          <div>
            <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">${escHtml(m.title)}</h2>
            <p class="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">${renderTextWithMath(m.subtitle)}</p>
          </div>

          ${missingNotice}

          <!-- Block Selector + Toggle Show All -->
          <div class="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">${tabsNav}</div>
            <button type="button" id="btnToggleAllBlocks" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${uiState.showAllBlocks ? 'bg-indigo-700 text-white border-indigo-700' : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'}">
              ${uiState.showAllBlocks ? '✓ Mode Tampil Semua Blok' : 'Tampilkan Semua Blok'}
            </button>
          </div>
        </div>

        <!-- Block Content -->
        <div class="space-y-4">${contentHtml}</div>

        ${sourceFilesFooter}
      </div>
    `;
  }

  // Render Mode Kuis Campuran Ujian (15 Soal Acak Lintas Semua Percobaan)
  function buildExamMixHtml() {
    const qz = global.BELAJAR_QUIZZES;
    if (!qz) return '<div class="p-6 text-sm text-slate-600">Bank soal belum dimuat.</div>';

    if (!uiState.examQuiz.questionIds || uiState.examQuiz.questionIds.length === 0) {
      uiState.examQuiz.questionIds = qz.pickExamQuestionIds(15);
      uiState.examQuiz.optionPerms = typeof qz.buildExamOptionPerms === 'function'
        ? qz.buildExamOptionPerms(uiState.examQuiz.questionIds)
        : {};
      uiState.examQuiz.answers = {};
      saveProgress();
    }
    if (!uiState.examQuiz.optionPerms) uiState.examQuiz.optionPerms = {};

    const allMap = new Map(qz.getAllQuestions().map((q) => [q.id, q]));
    const selectedQuestions = uiState.examQuiz.questionIds.map((id) => allMap.get(id)).filter(Boolean);

    let answered = 0;
    let correct = 0;
    selectedQuestions.forEach((q) => {
      const a = uiState.examQuiz.answers[q.id];
      if (typeof a === 'number') {
        answered++;
        if (a === q.jawaban) correct++;
      }
    });

    const pct = selectedQuestions.length ? Math.round((correct / selectedQuestions.length) * 100) : 0;

    const listHtml = selectedQuestions.map((q, idx) => {
      const picked = uiState.examQuiz.answers[q.id];
      const hasPicked = typeof picked === 'number';
      const isRight = hasPicked && picked === q.jawaban;
      const perm = Array.isArray(uiState.examQuiz.optionPerms[q.id]) && uiState.examQuiz.optionPerms[q.id].length === q.opsi.length
        ? uiState.examQuiz.optionPerms[q.id]
        : [0, 1, 2, 3].slice(0, q.opsi.length);

      return `
        <div class="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-slate-900">Soal ${idx + 1} / ${selectedQuestions.length}</span>
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">${escHtml(q.tahap.toUpperCase())}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-800 border border-indigo-200">${escHtml(q.kategori)}</span>
              ${q.modulId !== '0' ? `<button type="button" data-jump-mod="${q.modulId}" class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200">Modul ${q.modulId}</button>` : ''}
            </div>
          </div>
          <div class="text-sm font-semibold text-slate-900 leading-snug">${renderTextWithMath(q.pertanyaan)}</div>
          <div class="space-y-1.5">
            ${perm.map((origOi, displayIdx) => {
              const opt = q.opsi[origOi];
              let cls = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
              let badge = '';
              if (hasPicked) {
                if (origOi === q.jawaban) {
                  cls = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold';
                  badge = '<span class="ml-auto text-[11px] font-bold text-emerald-700">✓ Kunci</span>';
                } else if (origOi === picked) {
                  cls = 'border-rose-400 bg-rose-50 text-rose-900';
                  badge = '<span class="ml-auto text-[11px] font-bold text-rose-700">✕ Pilihanmu</span>';
                } else {
                  cls = 'border-slate-200 bg-slate-50/70 text-slate-500';
                }
              }
              return `
                <button type="button" data-exam-qid="${q.id}" data-opt-idx="${origOi}" class="w-full text-left px-3 py-2 rounded-xl border text-xs flex items-start gap-2.5 transition ${cls}">
                  <span class="w-5 h-5 rounded-md border border-current/25 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">${['A', 'B', 'C', 'D'][displayIdx]}</span>
                  <span class="leading-relaxed">${renderTextWithMath(opt)}</span>
                  ${badge}
                </button>
              `;
            }).join('')}
          </div>
          ${hasPicked ? `
            <div class="mt-2 p-3 rounded-xl border text-xs leading-relaxed ${isRight ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-rose-50 border-rose-200 text-rose-950'}">
              <div class="font-bold mb-1">${isRight ? 'Benar!' : 'Kurang tepat.'} Pembahasan:</div>
              <p>${renderTextWithMath(q.pembahasan)}</p>
            </div>` : ''}
        </div>
      `;
    }).join('');

    return `
      <div class="space-y-4">
        <div class="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
          <div>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-600 text-white">Simulasi Ujian Lintas Bab</span>
            <h2 class="text-xl font-extrabold text-slate-900 mt-1.5">Kuis Campuran Ujian (15 Soal Acak Lintas Tahap 0&ndash;5)</h2>
            <p class="text-xs sm:text-sm text-slate-600 mt-0.5">Mengalir bertahap dari dasar (Tahap 0) ke aplikasi (Tahap 5): 15 soal acak berimbang dari bank 59 soal.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <div class="px-4 py-2 rounded-xl bg-slate-900 text-white text-center">
              <div class="text-[10px] uppercase tracking-wider text-slate-300">Skor Aktif</div>
              <div class="text-lg font-extrabold font-mono">${correct}/${selectedQuestions.length} (${pct}%)</div>
              <div class="text-[10px] text-slate-400">${answered} terjawab</div>
            </div>
            <button type="button" id="btnNewExamMix" class="px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold transition shadow-xs">
              Ulangi Kuis (Acak Soal Baru)
            </button>
            <button type="button" id="btnBackToStudy" class="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-300 transition">
              &larr; Kembali ke Materi
            </button>
          </div>
        </div>
        <div class="space-y-3">${listHtml}</div>
      </div>
    `;
  }

  // Render Mode Peta Sumber (/laprak & /module)
  function buildSourceMapHtml() {
    const rows = Array.isArray(global.BELAJAR_SOURCE_MAP) ? global.BELAJAR_SOURCE_MAP : [];
    return `
      <div class="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
        <div class="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-900 text-white">Transparansi Data</span>
            <h2 class="text-lg font-extrabold text-slate-900 mt-1">Peta Pemetaan Sumber (/laprak &amp; /module)</h2>
            <p class="text-xs text-slate-600 mt-0.5">Daftar jujur file rujukan yang menyusun masing-masing modul. Bagian yang tidak ada di sumber ditandai jelas.</p>
          </div>
          <button type="button" id="btnBackToStudyFromSource" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">
            &larr; Kembali Belajar
          </button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-xs text-left">
            <thead class="bg-slate-50 text-slate-700 border-b border-slate-200">
              <tr>
                <th class="px-3 py-2.5 font-bold">Modul</th>
                <th class="px-3 py-2.5 font-bold">Rujukan /laprak</th>
                <th class="px-3 py-2.5 font-bold">Rujukan /module</th>
                <th class="px-3 py-2.5 font-bold">Status Kelengkapan</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${rows.map((r) => `
                <tr class="hover:bg-slate-50/70">
                  <td class="px-3 py-2.5 font-bold text-slate-900 whitespace-nowrap">${escHtml(r.mod)}</td>
                  <td class="px-3 py-2.5 text-slate-700">${escHtml(r.laprak)}</td>
                  <td class="px-3 py-2.5 ${r.module.includes('Belum tersedia') ? 'text-amber-800 font-semibold' : 'text-slate-700'}">${escHtml(r.module)}</td>
                  <td class="px-3 py-2.5 font-semibold text-slate-800">${escHtml(r.status)}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Render Sidebar Navigasi Daftar Modul
  function buildSidebarHtml(modules) {
    const stages = getStages();
    const q = (uiState.searchQuery || '').trim().toLowerCase();

    const groupsHtml = stages.map((st) => {
      const stageMods = modules.filter((m) => m.tahap === st.id);
      const filtered = q
        ? stageMods.filter((m) => `${m.kode} ${m.title} ${m.subtitle} ${m.sampleType} ${m.statusLabel}`.toLowerCase().includes(q))
        : stageMods;

      if (q && filtered.length === 0) return '';

      const doneInStage = stageMods.filter((m) => uiState.understoodIds.includes(m.id)).length;
      const itemsHtml = filtered.map((m) => {
        const isActive = uiState.viewMode === 'belajar' && uiState.activeModuleId === m.id;
        const isDone = uiState.understoodIds.includes(m.id);
        return `
          <button type="button" data-jump-mod="${m.id}" class="w-full text-left px-2.5 py-2 rounded-xl border transition space-y-1 ${isActive ? 'bg-slate-900 text-white border-slate-900 shadow-xs' : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'}">
            <div class="flex items-center justify-between gap-1.5">
              <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${isActive ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-700'}">${escHtml(m.kode)}</span>
              <div class="flex items-center gap-1">
                ${m.sampleType !== 'Overview' ? `<span class="text-[9.5px] font-bold px-1.5 py-0.5 rounded border ${isActive ? 'bg-white/10 text-white border-white/25' : getSampleBadgeClass(m.sampleType)}">${escHtml(m.sampleType)}</span>` : ''}
                ${isDone ? `<span class="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold" title="Sudah Paham">✓</span>` : ''}
              </div>
            </div>
            <div class="text-xs font-bold leading-snug line-clamp-2">${escHtml(m.title)}</div>
            <div class="text-[10px] ${isActive ? 'text-slate-300' : 'text-slate-500'}">${escHtml(m.statusLabel)}</div>
          </button>
        `;
      }).join('');

      return `
        <div class="space-y-1.5">
          <div class="px-1 flex items-center justify-between text-[11px] font-extrabold text-slate-700">
            <span>${escHtml(st.code)} &bull; ${escHtml(st.title.replace(/^BAB [IVX]+:\s*/, ''))}</span>
            <span class="font-mono text-[10px] text-slate-500">${doneInStage}/${stageMods.length}</span>
          </div>
          <div class="space-y-1.5">${itemsHtml}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs space-y-3">
        <div>
          <label for="belajarSearchInput" class="sr-only">Cari modul</label>
          <input id="belajarSearchInput" type="search" value="${escHtml(uiState.searchQuery)}" placeholder="Cari uji, sampel DS/UDS, grafik..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div class="space-y-4 max-h-[68vh] overflow-y-auto pr-1">
          ${groupsHtml || '<div class="text-xs text-slate-500 text-center py-4">Tidak ada modul yang cocok.</div>'}
        </div>
      </div>
    `;
  }

  // Main render entry point dipanggil dari index.html
  function renderBelajarPage(containerEl, R, R0) {
    if (!containerEl) return;
    lastContainer = containerEl;
    lastR = R;
    lastR0 = R0;

    const modules = getModules();
    const totalMods = modules.length;
    const validIds = new Set(modules.map((m) => m.id));
    uiState.understoodIds = uiState.understoodIds.filter((id) => validIds.has(id));
    const currentMod = getModuleById(uiState.activeModuleId);
    if (currentMod && uiState.activeModuleId !== currentMod.id) {
      uiState.activeModuleId = currentMod.id;
    }

    const doneCount = uiState.understoodIds.length;
    const progressPct = totalMods > 0 ? Math.round((doneCount / totalMods) * 100) : 0;

    const currentIdx = modules.findIndex((m) => m.id === currentMod.id);
    const prevMod = currentIdx > 0 ? modules[currentIdx - 1] : null;
    const nextMod = currentIdx >= 0 && currentIdx < modules.length - 1 ? modules[currentIdx + 1] : null;
    const isUnderstood = uiState.understoodIds.includes(currentMod.id);

    // Cek apakah ini modul terakhir di tahapnya (petunjuk hangat kerjakan Mini-Quiz)
    const isLastInStage = nextMod ? nextMod.tahap !== currentMod.tahap : true;

    let mainBodyHtml = '';
    if (uiState.viewMode === 'ujian') {
      mainBodyHtml = buildExamMixHtml();
    } else if (uiState.viewMode === 'sumber') {
      mainBodyHtml = buildSourceMapHtml();
    } else {
      const modHtml = currentMod.isOverview ? buildOverviewHtml(currentMod, R) : buildModuleDetailHtml(currentMod, R);
      const quizHtml = buildModuleQuizHtml(currentMod);

      mainBodyHtml = `
        <div class="space-y-5">
          ${modHtml}

          <!-- Tandai Paham & Navigasi Sebelumnya / Selanjutnya -->
          <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div>
              ${prevMod ? `
                <button type="button" data-jump-mod="${prevMod.id}" class="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800 transition">
                  &larr; Sebelumnya (${escHtml(prevMod.kode)})
                </button>` : '<span class="text-xs text-slate-400">Awal Kurikulum</span>'}
            </div>

            <button type="button" id="btnToggleUnderstood" data-mod-id="${currentMod.id}" class="px-4 py-2 rounded-xl text-xs font-extrabold border transition ${isUnderstood ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-emerald-300'}">
              ${isUnderstood ? '✓ Sudah Paham Modul Ini' : 'Tandai Sudah Paham'}
            </button>

            <div>
              ${nextMod ? `
                <button type="button" data-jump-mod="${nextMod.id}" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs">
                  Selanjutnya (${escHtml(nextMod.kode)}) &rarr;
                </button>` : '<span class="text-xs font-bold text-emerald-700">Selesai Tahap 5 ✓</span>'}
            </div>
          </div>

          ${isLastInStage ? `
            <div class="p-3 rounded-xl bg-indigo-900 text-white text-xs flex flex-wrap items-center justify-between gap-2">
              <span><b>Akhir ${escHtml(currentMod.tahap.toUpperCase())}:</b> Jangan lupa kerjakan Quiz percobaan di bawah sebelum lanjut ke tahap berikutnya!</span>
              <a href="#stageMiniQuizBox" class="px-2.5 py-1 rounded-lg bg-white text-indigo-950 font-bold">Ke Soal &darr;</a>
            </div>` : ''}

          ${quizHtml}
        </div>
      `;
    }

    const activeNimLabel = (typeof global.state === 'object' && global.state)
      ? `NIM ${global.state.nimRaw || '0'} (+${formatNum(R.delta, 2)})`
      : `+${formatNum(R.delta, 2)}`;

    containerEl.innerHTML = `
      <div class="space-y-4">
        <!-- Study Top Banner -->
        <div class="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white p-4 sm:p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500 text-slate-950">Page Belajar &bull; ${isKelompok2() ? 'Kelompok 2 (R1)' : 'Kelompok 7'}</span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/15 text-slate-100 font-mono">Data Live: ${escHtml(activeNimLabel)}</span>
              </div>
              <h1 class="text-lg sm:text-2xl font-extrabold mt-1">Panduan Belajar Praktikum Mekanika Tanah UNJA</h1>
              <p class="text-xs text-slate-300 mt-0.5">Materi, rumus terverifikasi, asal grafik, jembatan korelasi DS/UDS, dan latihan ujian dari /laprak &amp; /module.</p>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" data-belajar-mode="belajar" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${uiState.viewMode === 'belajar' ? 'bg-white text-slate-950' : 'bg-white/10 text-white hover:bg-white/20'}">
                Belajar Bertahap
              </button>
              <button type="button" data-belajar-mode="ujian" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${uiState.viewMode === 'ujian' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white hover:bg-white/20'}">
                Kuis Campuran Ujian (15)
              </button>
              <button type="button" data-belajar-mode="sumber" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${uiState.viewMode === 'sumber' ? 'bg-emerald-400 text-slate-950' : 'bg-white/10 text-white hover:bg-white/20'}">
                Peta Sumber
              </button>
            </div>
          </div>

          <!-- Progress Bar + Mobile Drawer Toggle -->
          <div class="pt-2 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
            <div class="flex-1 min-w-[210px] space-y-1">
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-slate-200">Progres Penguasaan Materi</span>
                <span class="font-mono font-bold text-emerald-300">${doneCount} / ${totalMods} Modul (${progressPct}%)</span>
              </div>
              <div class="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
                <div class="h-full bg-emerald-400 transition-all duration-300" style="width:${progressPct}%"></div>
              </div>
            </div>
            <button type="button" id="btnToggleBelajarDrawer" class="lg:hidden px-3 py-1.5 rounded-xl bg-white text-slate-950 text-xs font-bold">
              ${uiState.mobileSidebarOpen ? '✕ Tutup Daftar Modul' : '☰ Pilih Modul (21)'}
            </button>
          </div>
        </div>

        <!-- Body Grid: Sidebar + Active Content -->
        <div class="flex flex-col lg:flex-row gap-5 items-start">
          <aside class="w-full lg:w-72 xl:w-80 shrink-0 lg:sticky lg:top-20 ${uiState.mobileSidebarOpen ? 'block' : 'hidden lg:block'}">
            ${buildSidebarHtml(modules)}
          </aside>
          <div class="flex-1 min-w-0 w-full">
            ${mainBodyHtml}
          </div>
        </div>
      </div>
    `;

    attachBelajarHandlers(containerEl);
  }

  function rerender() {
    if (lastContainer && lastR) {
      renderBelajarPage(lastContainer, lastR, lastR0);
    }
  }

  function attachBelajarHandlers(root) {
    // Search input preserving cursor position safely
    const searchInput = root.querySelector('#belajarSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const val = e.target.value;
        const pos = e.target.selectionStart;
        uiState.searchQuery = val;
        saveProgress();
        rerender();
        const fresh = lastContainer?.querySelector('#belajarSearchInput');
        if (fresh) {
          fresh.focus();
          try { fresh.setSelectionRange(pos, pos); } catch (err) {}
        }
      });
    }

    // Mobile drawer toggle
    root.querySelector('#btnToggleBelajarDrawer')?.addEventListener('click', () => {
      uiState.mobileSidebarOpen = !uiState.mobileSidebarOpen;
      saveProgress();
      rerender();
    });

    // View mode switchers
    root.querySelectorAll('[data-belajar-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.viewMode = btn.getAttribute('data-belajar-mode') || 'belajar';
        saveProgress();
        rerender();
      });
    });

    root.querySelector('#btnBackToStudy')?.addEventListener('click', () => {
      uiState.viewMode = 'belajar';
      saveProgress();
      rerender();
    });

    root.querySelector('#btnBackToStudyFromSource')?.addEventListener('click', () => {
      uiState.viewMode = 'belajar';
      saveProgress();
      rerender();
    });

    // Module jump links (sidebar, flowchart, correlation chips, prev/next, quiz links)
    root.querySelectorAll('[data-jump-mod]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-jump-mod');
        if (id) jumpToModule(id);
      });
    });

    // Block tab switch
    root.querySelectorAll('[data-select-block]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.activeBlock = Number(btn.getAttribute('data-select-block')) || 1;
        uiState.showAllBlocks = false;
        saveProgress();
        rerender();
      });
    });

    // Toggle Show All Blocks
    root.querySelector('#btnToggleAllBlocks')?.addEventListener('click', () => {
      uiState.showAllBlocks = !uiState.showAllBlocks;
      saveProgress();
      rerender();
    });

    // Toggle Understood
    root.querySelector('#btnToggleUnderstood')?.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-mod-id');
      if (!id) return;
      const idx = uiState.understoodIds.indexOf(id);
      if (idx >= 0) {
        uiState.understoodIds.splice(idx, 1);
      } else {
        uiState.understoodIds.push(id);
      }
      saveProgress();
      rerender();
    });

    // Cross-page deep links: Page Perhitungan & Page Grafik
    root.querySelectorAll('[data-open-calc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-open-calc');
        if (typeof global.openPerhitunganTab === 'function' && tabId) {
          global.openPerhitunganTab(tabId);
        }
      });
    });

    root.querySelectorAll('[data-open-graph]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-open-graph');
        const tabFallback = btn.getAttribute('data-open-calc-fallback');
        if (typeof global.openGrafikCategory === 'function' && cat) {
          global.openGrafikCategory(cat, tabFallback);
        }
      });
    });

    // Mini-Quiz options
    root.querySelectorAll('[data-stage-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.getAttribute('data-stage-qid');
        const oi = Number(btn.getAttribute('data-opt-idx'));
        if (qid && !Number.isNaN(oi)) {
          uiState.stageQuizAnswers[qid] = oi;
          saveProgress();
          rerender();
        }
      });
    });

    // Reset Module Quiz
    root.querySelector('#btnResetModuleQuiz')?.addEventListener('click', (e) => {
      const modId = e.currentTarget.getAttribute('data-reset-mod');
      const list = global.BELAJAR_QUIZZES?.moduleQuizzes?.[modId] || [];
      list.forEach((q) => { delete uiState.stageQuizAnswers[q.id]; });
      saveProgress();
      rerender();
    });

    // Exam Mix Quiz options
    root.querySelectorAll('[data-exam-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.getAttribute('data-exam-qid');
        const oi = Number(btn.getAttribute('data-opt-idx'));
        if (qid && !Number.isNaN(oi)) {
          uiState.examQuiz.answers[qid] = oi;
          saveProgress();
          rerender();
        }
      });
    });

    // New Random Exam Mix (15 soal)
    root.querySelector('#btnNewExamMix')?.addEventListener('click', () => {
      if (global.BELAJAR_QUIZZES) {
        uiState.examQuiz.questionIds = global.BELAJAR_QUIZZES.pickExamQuestionIds(15);
        uiState.examQuiz.optionPerms = typeof global.BELAJAR_QUIZZES.buildExamOptionPerms === 'function'
          ? global.BELAJAR_QUIZZES.buildExamOptionPerms(uiState.examQuiz.questionIds)
          : {};
        uiState.examQuiz.answers = {};
        saveProgress();
        rerender();
      }
    });
  }

  global.renderBelajarPage = renderBelajarPage;
  global.jumpToBelajarModule = jumpToModule;
})(typeof window !== 'undefined' ? window : globalThis);
