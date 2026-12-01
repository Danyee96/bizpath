/**
 * Client-side dashboard exports: styled .xlsx workbook (ExcelJS) and native
 * vector PDF (jsPDF + autoTable). Both share the same theme palette.
 */

/* ──────────────────────────────────────────────────────────────────────────
 * Excel theme — ARGB hex (ExcelJS expects 'FFRRGGBB')
 * Aligned with the PDF + UI palette: navy / primary / light + neutrals.
 * ────────────────────────────────────────────────────────────────────────── */
const XLSX_THEME = {
  navy:       'FF2D2E80',
  primary:    'FF3839B3',
  light:      'FF5A5CFF',
  ink:        'FF0D0E2E',
  white:      'FFFFFFFF',
  muted:      'FF64748B',
  text:       'FF1E293B',
  tint:       'FFE8E9F5',
  tintSoft:   'FFF3F4FB',
  border:     'FFD6D9EC',
  borderSoft: 'FFE6E8F3',
  ragGreen:   'FF16A34A',
  ragAmber:   'FFF59E0B',
  ragRed:     'FFDC2626',
}

const XLSX_FONT = 'Calibri'

function fillSolid(argb) {
  return { type: 'pattern', pattern: 'solid', fgColor: { argb } }
}

function thinBorder(argb = XLSX_THEME.borderSoft) {
  const side = { style: 'thin', color: { argb } }
  return { top: side, left: side, bottom: side, right: side }
}

/**
 * Add a branded title block at the top of a worksheet.
 *
 * Returns the row index after the block.
 *
 * @param {import('exceljs').Worksheet} ws
 * @param {string} title
 * @param {string} subtitle
 * @param {number} columns Number of columns to span
 */
function addSheetTitle(ws, title, subtitle, columns) {
  const lastCol = ws.getColumn(columns).letter
  // Title row
  ws.mergeCells(`A1:${lastCol}1`)
  const tCell = ws.getCell('A1')
  tCell.value = title
  tCell.font = { name: XLSX_FONT, size: 18, bold: true, color: { argb: XLSX_THEME.white } }
  tCell.fill = fillSolid(XLSX_THEME.navy)
  tCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 }
  ws.getRow(1).height = 32
  // Subtitle row
  ws.mergeCells(`A2:${lastCol}2`)
  const sCell = ws.getCell('A2')
  sCell.value = subtitle
  sCell.font = { name: XLSX_FONT, size: 10, bold: true, color: { argb: XLSX_THEME.white } }
  sCell.fill = fillSolid(XLSX_THEME.primary)
  sCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 }
  ws.getRow(2).height = 20
  // Spacer
  ws.getRow(3).height = 6
  return 4
}

/**
 * Style a header row (column titles) starting at given row index.
 *
 * @param {import('exceljs').Worksheet} ws
 * @param {number} rowIdx
 * @param {string[]} headers
 */
function styleHeaderRow(ws, rowIdx, headers) {
  const row = ws.getRow(rowIdx)
  row.values = headers
  row.height = 22
  for (let c = 1; c <= headers.length; c += 1) {
    const cell = row.getCell(c)
    cell.font = { name: XLSX_FONT, size: 10, bold: true, color: { argb: XLSX_THEME.white } }
    cell.fill = fillSolid(XLSX_THEME.navy)
    cell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1, wrapText: true }
    cell.border = {
      top: { style: 'thin', color: { argb: XLSX_THEME.navy } },
      left: { style: 'thin', color: { argb: XLSX_THEME.navy } },
      bottom: { style: 'medium', color: { argb: XLSX_THEME.primary } },
      right: { style: 'thin', color: { argb: XLSX_THEME.navy } },
    }
  }
}

/**
 * Write a data row with zebra fill + soft borders. First column is treated as label (bold).
 *
 * @param {import('exceljs').Worksheet} ws
 * @param {number} rowIdx
 * @param {Array<string|number|null|undefined>} values
 * @param {{ alt?: boolean, numericCols?: number[], percentCols?: number[] }} [opts]
 */
function styleDataRow(ws, rowIdx, values, opts = {}) {
  const row = ws.getRow(rowIdx)
  row.values = values
  row.height = 18
  const fillArgb = opts.alt ? XLSX_THEME.tintSoft : XLSX_THEME.white
  for (let c = 1; c <= values.length; c += 1) {
    const cell = row.getCell(c)
    cell.fill = fillSolid(fillArgb)
    cell.border = thinBorder(XLSX_THEME.borderSoft)
    cell.font = {
      name: XLSX_FONT,
      size: 10,
      bold: c === 1,
      color: { argb: c === 1 ? XLSX_THEME.ink : XLSX_THEME.text },
    }
    if ((opts.numericCols ?? []).includes(c)) {
      cell.alignment = { vertical: 'middle', horizontal: 'right', indent: 1 }
      if (typeof cell.value === 'number') cell.numFmt = '#,##0.00'
    } else if ((opts.percentCols ?? []).includes(c)) {
      cell.alignment = { vertical: 'middle', horizontal: 'right', indent: 1 }
    } else {
      cell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1, wrapText: true }
    }
  }
}

function num(v) {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : v
}

function ragArgb(name) {
  const k = String(name ?? '').toLowerCase()
  if (k.includes('green') || k.includes('track')) return XLSX_THEME.ragGreen
  if (k.includes('amber') || k.includes('watch')) return XLSX_THEME.ragAmber
  if (k.includes('red') || k.includes('risk')) return XLSX_THEME.ragRed
  return null
}

/**
 * Build & download a richly styled .xlsx workbook for the dashboard.
 *
 * @param {Record<string, unknown>} data Dashboard API payload (`dash`)
 * @param {{
 *   title: string,
 *   tabLabel: string,
 *   periodScopeLabel: string,
 *   periodLabel: string,
 *   quarterPeriod: string,
 *   entityLabel: string,
 *   generatedAt: string,
 *   chartTitles?: { subsidiaryRanking?: string, rag?: string, trend?: string },
 *   pdf?: Record<string, string | undefined>,
 * }} ctx
 * @param {{
 *   subsidiaryRanking?: string | null,
 *   rag?: string | null,
 *   trend?: string | null,
 * }} [charts] PNG data URLs from Chart.js (`toBase64Image`)
 */
export async function downloadDashboardExcel(data, ctx, charts = null) {
  const ExcelJSMod = await import('exceljs')
  const ExcelJS = ExcelJSMod?.default ?? ExcelJSMod
  const Workbook =
    ExcelJS?.Workbook ??
    ExcelJSMod?.Workbook ??
    ExcelJSMod?.default?.Workbook ??
    (typeof window !== 'undefined' ? window.ExcelJS?.Workbook : undefined)
  if (typeof Workbook !== 'function') {
    throw new Error('ExcelJS Workbook constructor could not be resolved')
  }
  const L = mergePdfLabels(ctx)
  const s = data.summary ?? {}

  const wb = new Workbook()
  wb.creator = L.brandFooter
  wb.created = new Date()
  wb.title = ctx.title
  wb.company = L.wordmark

  /* ─── Sheet 1: Overview ─────────────────────────────────────────────── */
  const ov = wb.addWorksheet(L.sectionSummary || 'Overview', {
    views: [{ showGridLines: false }],
    properties: { defaultRowHeight: 18 },
  })
  ov.columns = [
    { width: 28 }, { width: 24 }, { width: 24 }, { width: 24 }, { width: 24 },
  ]
  let r = addSheetTitle(ov, ctx.title, L.reportSubtitle, 5)

  // Meta block (2-col key/value)
  const metaItems = [
    [L.metaGenerated, ctx.generatedAt],
    [L.metaView, ctx.tabLabel],
    [L.metaPeriodScope, ctx.periodScopeLabel],
    [L.metaPeriod, ctx.periodLabel],
    [L.metaPeriodKey, ctx.quarterPeriod],
    [L.metaEntity, ctx.entityLabel],
  ]
  // Section header
  ov.mergeCells(`A${r}:E${r}`)
  const metaHdr = ov.getCell(`A${r}`)
  metaHdr.value = L.reportSubtitle.toUpperCase()
  metaHdr.font = { name: XLSX_FONT, size: 9, bold: true, color: { argb: XLSX_THEME.navy } }
  metaHdr.fill = fillSolid(XLSX_THEME.tint)
  metaHdr.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 }
  ov.getRow(r).height = 18
  r += 1
  for (const [label, value] of metaItems) {
    const row = ov.getRow(r)
    row.height = 18
    row.getCell(1).value = label
    row.getCell(2).value = value ?? '—'
    row.getCell(1).fill = fillSolid(XLSX_THEME.tintSoft)
    row.getCell(1).font = { name: XLSX_FONT, size: 10, bold: true, color: { argb: XLSX_THEME.muted } }
    row.getCell(1).alignment = { vertical: 'middle', horizontal: 'left', indent: 1 }
    row.getCell(1).border = thinBorder()
    row.getCell(2).fill = fillSolid(XLSX_THEME.white)
    row.getCell(2).font = { name: XLSX_FONT, size: 11, bold: true, color: { argb: XLSX_THEME.navy } }
    row.getCell(2).alignment = { vertical: 'middle', horizontal: 'left', indent: 1 }
    row.getCell(2).border = thinBorder()
    ov.mergeCells(`B${r}:E${r}`)
    r += 1
  }
  r += 1 // spacer

  // Summary stat cards (label / value pairs)
  ov.mergeCells(`A${r}:E${r}`)
  const statHdr = ov.getCell(`A${r}`)
  statHdr.value = (L.holdingScore ? L.sectionSummary : 'Summary').toUpperCase()
  statHdr.font = { name: XLSX_FONT, size: 9, bold: true, color: { argb: XLSX_THEME.navy } }
  statHdr.fill = fillSolid(XLSX_THEME.tint)
  statHdr.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 }
  ov.getRow(r).height = 18
  r += 1
  const stats = [
    [L.holdingScore, s.holding_score],
    [L.subsidiaries, num(s.subsidiaries_total)],
    [`${L.metaView ? 'On track' : 'On track'}`, num(s.subsidiaries_on_track)],
    ['At risk', num(s.subsidiaries_at_risk)],
    [L.kpisTracked, num(s.kpis_tracked)],
    [L.objectives, num(s.objectives_count)],
    ['RAG green', num(s.rag_green)],
    ['RAG amber', num(s.rag_amber)],
    ['RAG red', num(s.rag_red)],
  ]
  styleHeaderRow(ov, r, ['Metric', 'Value'])
  ov.mergeCells(`B${r}:E${r}`)
  r += 1
  let alt = false
  for (const [label, value] of stats) {
    const row = ov.getRow(r)
    row.height = 18
    row.getCell(1).value = label
    row.getCell(2).value = value ?? '—'
    ov.mergeCells(`B${r}:E${r}`)
    const fillArgb = alt ? XLSX_THEME.tintSoft : XLSX_THEME.white
    for (let c = 1; c <= 5; c += 1) {
      const cell = row.getCell(c)
      cell.fill = fillSolid(fillArgb)
      cell.border = thinBorder()
    }
    row.getCell(1).font = { name: XLSX_FONT, size: 10, bold: true, color: { argb: XLSX_THEME.ink } }
    row.getCell(1).alignment = { vertical: 'middle', horizontal: 'left', indent: 1 }
    row.getCell(2).font = { name: XLSX_FONT, size: 10, bold: true, color: { argb: XLSX_THEME.navy } }
    row.getCell(2).alignment = { vertical: 'middle', horizontal: 'left', indent: 1 }
    if (typeof row.getCell(2).value === 'number') row.getCell(2).numFmt = '#,##0.##'
    // Color RAG rows
    const rag = ragArgb(label)
    if (rag) row.getCell(2).font = { ...row.getCell(2).font, color: { argb: rag } }
    alt = !alt
    r += 1
  }

  /* ─── Sheet 2: Perspectives ─────────────────────────────────────────── */
  const ps = wb.addWorksheet(L.sectionPerspectives || 'Perspectives', {
    views: [{ showGridLines: false, state: 'frozen', ySplit: 4 }],
  })
  ps.columns = [{ width: 32 }, { width: 14 }, { width: 12 }, { width: 14 }]
  r = addSheetTitle(ps, L.sectionPerspectives, ctx.title, 4)
  styleHeaderRow(ps, r, [L.thPerspective, L.thScore, L.thKpis, `${L.thWeight} ${L.pct}`])
  r += 1
  alt = false
  for (const p of data.perspectives ?? []) {
    styleDataRow(ps, r, [
      p.key ?? '',
      num(p.score),
      num(p.kpis),
      p.weight != null ? `${p.weight}%` : '—',
    ], { alt, numericCols: [2, 3], percentCols: [4] })
    alt = !alt
    r += 1
  }
  ps.autoFilter = { from: { row: 4, column: 1 }, to: { row: r - 1, column: 4 } }

  /* ─── Sheet 3: Subsidiary ranking ───────────────────────────────────── */
  const sr = wb.addWorksheet(L.sectionRanking || 'Ranking', {
    views: [{ showGridLines: false, state: 'frozen', ySplit: 4 }],
  })
  sr.columns = [{ width: 8 }, { width: 40 }, { width: 14 }]
  r = addSheetTitle(sr, L.sectionRanking, ctx.title, 3)
  styleHeaderRow(sr, r, ['#', L.thName, L.thScore])
  r += 1
  alt = false
  ;(data.subsidiary_ranking ?? []).forEach((rec, idx) => {
    styleDataRow(sr, r, [idx + 1, rec.name ?? '', num(rec.score)], {
      alt, numericCols: [1, 3],
    })
    sr.getRow(r).getCell(1).font = {
      name: XLSX_FONT, size: 10, bold: true, color: { argb: XLSX_THEME.primary },
    }
    sr.getRow(r).getCell(1).alignment = { vertical: 'middle', horizontal: 'center' }
    alt = !alt
    r += 1
  })
  sr.autoFilter = { from: { row: 4, column: 1 }, to: { row: r - 1, column: 3 } }

  /* ─── Sheet 4: RAG distribution ─────────────────────────────────────── */
  const rg = wb.addWorksheet(L.sectionRag || 'RAG', {
    views: [{ showGridLines: false, state: 'frozen', ySplit: 4 }],
  })
  rg.columns = [{ width: 24 }, { width: 14 }]
  r = addSheetTitle(rg, L.sectionRag, ctx.title, 2)
  styleHeaderRow(rg, r, [L.thBucket, L.pct])
  r += 1
  alt = false
  for (const rec of data.rag_distribution ?? []) {
    styleDataRow(rg, r, [rec.name ?? '', num(rec.value)], { alt, percentCols: [2] })
    const ragColor = ragArgb(rec.name)
    if (ragColor) {
      rg.getRow(r).getCell(1).font = {
        name: XLSX_FONT, size: 10, bold: true, color: { argb: ragColor },
      }
      rg.getRow(r).getCell(2).font = {
        name: XLSX_FONT, size: 10, bold: true, color: { argb: ragColor },
      }
    }
    alt = !alt
    r += 1
  }

  /* ─── Sheet 5: Score trend (if present) ─────────────────────────────── */
  const ht = data.holding_trend
  if (ht?.labels?.length && ht?.values?.length) {
    const tr = wb.addWorksheet(ctx.chartTitles?.trend || 'Trend', {
      views: [{ showGridLines: false, state: 'frozen', ySplit: 4 }],
    })
    tr.columns = [{ width: 18 }, { width: 14 }]
    r = addSheetTitle(tr, ctx.chartTitles?.trend || 'Score trend', ctx.title, 2)
    styleHeaderRow(tr, r, ['Period', L.thScore])
    r += 1
    alt = false
    for (let i = 0; i < ht.labels.length; i += 1) {
      styleDataRow(tr, r, [ht.labels[i], num(ht.values[i])], { alt, numericCols: [2] })
      alt = !alt
      r += 1
    }
  }

  /* ─── Sheet: Charts (embed Chart.js snapshots as images) ────────────── */
  const chartEntries = []
  if (charts?.subsidiaryRanking) {
    chartEntries.push([ctx.chartTitles?.subsidiaryRanking || 'Subsidiary ranking', charts.subsidiaryRanking])
  }
  if (charts?.rag) {
    chartEntries.push([ctx.chartTitles?.rag || 'RAG distribution', charts.rag])
  }
  if (charts?.trend) {
    chartEntries.push([ctx.chartTitles?.trend || 'Score trend', charts.trend])
  }
  if (chartEntries.length) {
    const ch = wb.addWorksheet('Charts', {
      views: [{ showGridLines: false }],
    })
    ch.columns = [
      { width: 14 }, { width: 14 }, { width: 14 }, { width: 14 },
      { width: 14 }, { width: 14 }, { width: 14 }, { width: 14 },
      { width: 14 }, { width: 14 }, { width: 14 }, { width: 14 },
    ]
    r = addSheetTitle(ch, 'Visual analytics', ctx.title, 12)
    for (const [label, dataUrl] of chartEntries) {
      // Section heading
      ch.mergeCells(`A${r}:L${r}`)
      const hdr = ch.getCell(`A${r}`)
      hdr.value = String(label).toUpperCase()
      hdr.font = { name: XLSX_FONT, size: 10, bold: true, color: { argb: XLSX_THEME.white } }
      hdr.fill = fillSolid(XLSX_THEME.navy)
      hdr.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 }
      ch.getRow(r).height = 22
      r += 1
      // Add image — strip data URL prefix
      try {
        const m = /^data:(image\/(png|jpeg|jpg));base64,(.+)$/i.exec(dataUrl)
        if (m) {
          const ext = m[2].toLowerCase() === 'jpg' ? 'jpeg' : m[2].toLowerCase()
          const imgId = wb.addImage({ base64: m[3], extension: ext })
          // Reserve ~22 rows of vertical space for the image
          const startRow = r - 1 // 0-indexed (image anchors below the header row)
          const endRow = startRow + 22
          ch.addImage(imgId, {
            tl: { col: 0.2, row: startRow + 0.2 },
            br: { col: 11.8, row: endRow - 0.2 },
            editAs: 'oneCell',
          })
          // Bump the row cursor past the image area
          for (let i = r; i <= endRow + 1; i += 1) {
            ch.getRow(i).height = 18
          }
          r = endRow + 2
        }
      } catch {
        /* ignore image embed errors */
      }
    }
  }

  /* ─── Sheet: KPI detail ─────────────────────────────────────────────── */
  const kp = wb.addWorksheet(L.sectionKpis || 'KPIs', {
    views: [{ showGridLines: false, state: 'frozen', ySplit: 4 }],
  })
  kp.columns = [
    { width: 36 }, { width: 18 }, { width: 12 }, { width: 12 },
    { width: 10 }, { width: 12 }, { width: 12 }, { width: 10 },
  ]
  r = addSheetTitle(kp, L.sectionKpis, ctx.title, 8)
  styleHeaderRow(kp, r, [
    L.kpiName, L.thPerspective, L.thTarget, L.thActual,
    L.thR, L.thKpiScore, L.thWeight, L.thDir,
  ])
  r += 1
  alt = false
  for (const k of data.kpi_rows ?? []) {
    styleDataRow(kp, r, [
      k.name ?? '',
      k.perspective ?? '',
      num(k.target),
      num(k.actual),
      num(k.ratio),
      num(k.score),
      num(k.weight),
      k.dir ?? '',
    ], { alt, numericCols: [3, 4, 5, 6, 7] })
    // Direction badge styling
    const dirCell = kp.getRow(r).getCell(8)
    dirCell.alignment = { vertical: 'middle', horizontal: 'center' }
    dirCell.font = { name: XLSX_FONT, size: 10, bold: true, color: { argb: XLSX_THEME.primary } }
    alt = !alt
    r += 1
  }
  kp.autoFilter = { from: { row: 4, column: 1 }, to: { row: r - 1, column: 8 } }

  /* ─── Save & download ───────────────────────────────────────────────── */
  const buf = await wb.xlsx.writeBuffer()
  const blob = new Blob([buf], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  const stamp = new Date().toISOString().slice(0, 10)
  a.href = url
  a.download = `BizPath_dashboard_${stamp}.xlsx`
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

/** Absolute URL so the stamp image can be fetched as a data URL for jsPDF. */
function resolveStampUrl(ctx) {
  if (ctx?.stampImageUrl) return ctx.stampImageUrl
  if (typeof window === 'undefined') return '/images/osm-approved-stamp.png'
  try {
    const base = import.meta.env?.BASE_URL ?? '/'
    const root = `${window.location.origin}${base.endsWith('/') ? base : `${base}/`}`
    return new URL('images/osm-approved-stamp.png', root).href
  } catch {
    return `${window.location.origin}/images/osm-approved-stamp.png`
  }
}

/**
 * @param {Record<string, string | undefined>} pdf from ctx.pdf (merged labels)
 */
function mergePdfLabels(ctx) {
  const p = ctx.pdf ?? {}
  return {
    wordmark: p.wordmark ?? 'BIZPATH',
    brandTagline: p.brandTagline ?? 'Executive performance overview',
    reportSubtitle: p.reportSubtitle ?? 'Performance intelligence report',
    stampCaption: p.stampCaption ?? 'Approved by OSM',
    footerNote: p.footerNote ?? 'Official export · BizPath Performance Management',
    brandFooter: p.brandFooter ?? 'BizPath · Performance Management',
    sectionSummary: p.sectionSummary ?? 'Executive summary',
    sectionPerspectives: p.sectionPerspectives ?? 'Perspectives',
    sectionRanking: p.sectionRanking ?? 'Subsidiary ranking',
    sectionRag: p.sectionRag ?? 'RAG distribution',
    sectionKpis: p.sectionKpis ?? 'KPI performance',
    metaGenerated: p.metaGenerated ?? 'Generated',
    metaView: p.metaView ?? 'View',
    metaPeriodScope: p.metaPeriodScope ?? 'Period scope',
    metaPeriod: p.metaPeriod ?? 'Period',
    metaPeriodKey: p.metaPeriodKey ?? 'Period key',
    metaEntity: p.metaEntity ?? 'Entity scope',
    holdingScore: p.holdingScore ?? 'Holding score',
    subsidiaries: p.subsidiaries ?? 'Subsidiaries',
    onTrackRisk: p.onTrackRisk ?? 'On track / At risk',
    kpisTracked: p.kpisTracked ?? 'KPIs tracked',
    objectives: p.objectives ?? 'Objectives',
    thPerspective: p.thPerspective ?? 'Perspective',
    thScore: p.thScore ?? 'Score',
    thKpis: p.thKpis ?? 'KPIs',
    thName: p.thName ?? 'Name',
    thBucket: p.thBucket ?? 'Bucket',
    pct: p.pct ?? '%',
    thTarget: p.thTarget ?? 'Target',
    thActual: p.thActual ?? 'Actual',
    thR: p.thR ?? 'R',
    thKpiScore: p.thKpiScore ?? 'Score',
    thWeight: p.thWeight ?? 'Weight',
    thDir: p.thDir ?? 'Dir',
    kpiName: p.kpiName ?? 'KPI',
  }
}

/* ──────────────────────────────────────────────────────────────────────────
 * Native vector PDF export via jsPDF + autoTable.
 * Produces sharp, professional, small-size PDFs with real text (not raster).
 * ────────────────────────────────────────────────────────────────────────── */

const PDF_THEME = {
  // Aligned with PrimeVue preset (primary 700/600/400)
  navy:       [45,  46,  128],   // #1a4f4f
  primary:    [56,  57,  179],   // #2c8f6a
  light:      [90,  92,  255],   // #6FCE74
  ink:        [13,  14,  46],    // #123C3F
  text:       [30,  41,  59],
  muted:      [100, 116, 139],
  border:     [214, 217, 236],
  borderSoft: [230, 232, 243],
  tint:       [232, 233, 245],   // #eefbea
  tint2:      [197, 199, 232],   // #d6f4d0
  page:       [245, 246, 251],
  surface:    [255, 255, 255],
  rowAlt:     [243, 244, 251],
  white:      [255, 255, 255],
}

async function fetchImageAsDataUrl(url) {
  if (!url) return null
  if (url.startsWith('data:')) return url
  try {
    const res = await fetch(url, { mode: 'cors' })
    if (!res.ok) return null
    const blob = await res.blob()
    return await new Promise((resolve) => {
      const reader = new FileReader()
      reader.onloadend = () => resolve(reader.result)
      reader.onerror = () => resolve(null)
      reader.readAsDataURL(blob)
    })
  } catch {
    return null
  }
}

function imgDimsFromDataUrl(dataUrl) {
  return new Promise((resolve) => {
    if (!dataUrl) return resolve(null)
    const img = new Image()
    img.onload = () => resolve({ w: img.naturalWidth, h: img.naturalHeight })
    img.onerror = () => resolve(null)
    img.src = dataUrl
  })
}

/**
 * Build PDF file via jsPDF + autoTable (native vector output).
 *
 * @param {Record<string, unknown>} data Dashboard API payload
 * @param {object} ctx
 * @param {{ subsidiaryRanking?: string|null, rag?: string|null, trend?: string|null }} [charts]
 * @returns {Promise<void>}
 */
export async function printDashboardPdf(data, ctx, charts = null) {
  const [{ default: jsPDF }, autoTableMod] = await Promise.all([
    import('jspdf'),
    import('jspdf-autotable'),
  ])
  const autoTable = autoTableMod?.default ?? autoTableMod

  const pdfL = mergePdfLabels(ctx)
  const s = data.summary ?? {}

  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true })
  const PAGE_W = doc.internal.pageSize.getWidth()    // 210
  const PAGE_H = doc.internal.pageSize.getHeight()   // 297
  const M = 12                                       // page margin (mm)
  const CONTENT_W = PAGE_W - M * 2

  let cursorY = M
  let sectionCounter = 0

  /* helpers ─────────────────────────────────────────────────────────────── */
  const setFill = (rgb) => doc.setFillColor(rgb[0], rgb[1], rgb[2])
  const setDraw = (rgb) => doc.setDrawColor(rgb[0], rgb[1], rgb[2])
  const setText = (rgb) => doc.setTextColor(rgb[0], rgb[1], rgb[2])

  const ensureSpace = (needed) => {
    if (cursorY + needed > PAGE_H - M - 18 /* footer */) {
      drawFooter()
      doc.addPage()
      cursorY = M
    }
  }

  const fmt = (v) => (v === null || v === undefined || v === '' ? '—' : String(v))

  /* footer ─────────────────────────────────────────────────────────────── */
  const drawFooter = () => {
    const fy = PAGE_H - 10
    setDraw(PDF_THEME.primary)
    doc.setLineWidth(0.6)
    doc.line(M, fy - 5, PAGE_W - M, fy - 5)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(8)
    setText(PDF_THEME.navy)
    doc.text(pdfL.brandFooter, M, fy)
    doc.setFont('helvetica', 'normal')
    setText(PDF_THEME.muted)
    const pageStr = `${doc.internal.getNumberOfPages()}`
    const pw = doc.getTextWidth(`Page ${pageStr}`)
    doc.text(`Page ${pageStr}`, PAGE_W - M - pw, fy)
  }

  /* header card ─────────────────────────────────────────────────────────── */
  const drawHeader = () => {
    const cardX = M
    const cardY = M
    const cardW = CONTENT_W
    const stripH = 30
    const metaH = 26
    const cardH = stripH + metaH

    // Card background
    setFill(PDF_THEME.surface)
    setDraw(PDF_THEME.border)
    doc.setLineWidth(0.3)
    doc.roundedRect(cardX, cardY, cardW, cardH, 3, 3, 'FD')

    // Gradient strip — simulate via horizontal slices (jsPDF has no native gradient)
    const slices = 60
    for (let i = 0; i < slices; i += 1) {
      const t = i / (slices - 1)
      // Three-stop blend: ink → navy → primary → light
      let r, g, b
      if (t < 0.4) {
        const k = t / 0.4
        r = PDF_THEME.ink[0] + (PDF_THEME.navy[0] - PDF_THEME.ink[0]) * k
        g = PDF_THEME.ink[1] + (PDF_THEME.navy[1] - PDF_THEME.ink[1]) * k
        b = PDF_THEME.ink[2] + (PDF_THEME.navy[2] - PDF_THEME.ink[2]) * k
      } else if (t < 0.8) {
        const k = (t - 0.4) / 0.4
        r = PDF_THEME.navy[0] + (PDF_THEME.primary[0] - PDF_THEME.navy[0]) * k
        g = PDF_THEME.navy[1] + (PDF_THEME.primary[1] - PDF_THEME.navy[1]) * k
        b = PDF_THEME.navy[2] + (PDF_THEME.primary[2] - PDF_THEME.navy[2]) * k
      } else {
        const k = (t - 0.8) / 0.2
        r = PDF_THEME.primary[0] + (PDF_THEME.light[0] - PDF_THEME.primary[0]) * k
        g = PDF_THEME.primary[1] + (PDF_THEME.light[1] - PDF_THEME.primary[1]) * k
        b = PDF_THEME.primary[2] + (PDF_THEME.light[2] - PDF_THEME.primary[2]) * k
      }
      doc.setFillColor(r, g, b)
      const sliceW = cardW / slices
      doc.rect(cardX + i * sliceW, cardY, sliceW + 0.3, stripH, 'F')
    }
    // Re-stroke top corners (rect overlay loses rounding)
    setDraw(PDF_THEME.border)
    doc.setLineWidth(0.3)
    // (Strip is contained within card; rounded card border still visible)

    // Icon badge
    const iconSize = 14
    const iconX = cardX + 6
    const iconY = cardY + (stripH - iconSize) / 2
    doc.setFillColor(255, 255, 255)
    doc.setDrawColor(255, 255, 255)
    doc.setLineWidth(0.4)
    // translucent feel: light fill
    doc.setFillColor(255, 255, 255)
    doc.roundedRect(iconX, iconY, iconSize, iconSize, 2, 2, 'S')
    // Bar chart glyph
    doc.setLineWidth(0.6)
    doc.setDrawColor(255, 255, 255)
    const bx = iconX + 2.5
    const by = iconY + iconSize - 2.5
    const bw = (iconSize - 5) / 4
    const heights = [4, 7, 5.5, 8.5]
    for (let i = 0; i < 4; i += 1) {
      doc.line(bx + i * bw + bw / 2, by, bx + i * bw + bw / 2, by - heights[i])
    }
    doc.line(iconX + 2.5, by + 0.4, iconX + iconSize - 2.5, by + 0.4)

    // Header text
    const tx = iconX + iconSize + 6
    setText([255, 255, 255])
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(7)
    doc.text(pdfL.wordmark.toUpperCase(), tx, cardY + 7, { charSpace: 0.6 })

    doc.setFontSize(15)
    doc.text(ctx.title, tx, cardY + 14)

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8.5)
    setText([235, 236, 250])
    doc.text(pdfL.brandTagline, tx, cardY + 19.5)

    // separator
    doc.setDrawColor(255, 255, 255)
    doc.setLineWidth(0.15)
    doc.line(tx, cardY + 22.5, cardX + cardW - 6, cardY + 22.5)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(8)
    setText([220, 221, 245])
    doc.text(pdfL.reportSubtitle, tx, cardY + 26.5)

    // Meta surface (3-col grid, 2 rows)
    const metaY = cardY + stripH
    setFill([251, 251, 254])
    doc.rect(cardX, metaY, cardW, metaH, 'F')
    setDraw(PDF_THEME.borderSoft)
    doc.setLineWidth(0.2)
    doc.line(cardX, metaY, cardX + cardW, metaY)

    const metaItems = [
      [pdfL.metaGenerated, ctx.generatedAt],
      [pdfL.metaView, ctx.tabLabel],
      [pdfL.metaPeriodScope, ctx.periodScopeLabel],
      [pdfL.metaPeriod, ctx.periodLabel],
      [pdfL.metaPeriodKey, ctx.quarterPeriod],
      [pdfL.metaEntity, ctx.entityLabel],
    ]
    const cellPadX = 3
    const cellPadY = 2.5
    const cellW = (cardW - cellPadX * 4) / 3
    const cellH = (metaH - cellPadY * 3) / 2
    for (let i = 0; i < metaItems.length; i += 1) {
      const col = i % 3
      const row = Math.floor(i / 3)
      const cx = cardX + cellPadX + col * (cellW + cellPadX)
      const cy = metaY + cellPadY + row * (cellH + cellPadY)
      // Cell bg + left accent
      setFill(PDF_THEME.surface)
      setDraw(PDF_THEME.borderSoft)
      doc.setLineWidth(0.2)
      doc.roundedRect(cx, cy, cellW, cellH, 1, 1, 'FD')
      setFill(PDF_THEME.primary)
      doc.rect(cx, cy, 0.9, cellH, 'F')

      const [label, value] = metaItems[i]
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(6.5)
      setText(PDF_THEME.muted)
      doc.text(String(label).toUpperCase(), cx + 2.5, cy + 3.3, { charSpace: 0.3 })

      doc.setFont('helvetica', 'bold')
      doc.setFontSize(8.8)
      setText(PDF_THEME.navy)
      const valueText = doc.splitTextToSize(fmt(value), cellW - 4)
      doc.text(valueText[0] || '', cx + 2.5, cy + cellH - 2)
    }

    cursorY = cardY + cardH + 6
  }

  /* section title with numbered badge ───────────────────────────────────── */
  const drawSectionTitle = (label) => {
    sectionCounter += 1
    ensureSpace(10)
    const num = String(sectionCounter).padStart(2, '0')
    const badgeW = 9
    const badgeH = 5.8
    const badgeX = M
    const badgeY = cursorY
    // Badge — gradient simulated via two-tone fill
    setFill(PDF_THEME.navy)
    doc.roundedRect(badgeX, badgeY, badgeW, badgeH, 1.2, 1.2, 'F')
    setFill(PDF_THEME.light)
    doc.roundedRect(badgeX + badgeW / 2, badgeY, badgeW / 2, badgeH, 0, 0, 'F')
    // Re-cover with rounded mask: redraw rounded outline atop
    setDraw(PDF_THEME.navy)
    doc.setLineWidth(0.1)
    setFill(PDF_THEME.navy)
    // Simpler: just navy badge for cleanliness
    setFill(PDF_THEME.navy)
    doc.roundedRect(badgeX, badgeY, badgeW, badgeH, 1.2, 1.2, 'F')

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(8)
    setText(PDF_THEME.white)
    const numW = doc.getTextWidth(num)
    doc.text(num, badgeX + (badgeW - numW) / 2, badgeY + badgeH - 1.6)

    doc.setFontSize(9)
    setText(PDF_THEME.navy)
    doc.text(String(label).toUpperCase(), badgeX + badgeW + 3, badgeY + badgeH - 1.6, { charSpace: 0.4 })

    cursorY += badgeH + 3
  }

  /* panel accent bar (above content) ────────────────────────────────────── */
  const drawAccentBar = () => {
    setFill(PDF_THEME.primary)
    doc.rect(M, cursorY, CONTENT_W, 0.8, 'F')
    cursorY += 2
  }

  /* summary stat cards (5 cards in a row) ───────────────────────────────── */
  const drawSummaryCards = () => {
    ensureSpace(26)
    const stats = [
      [pdfL.holdingScore, s.holding_score],
      [pdfL.subsidiaries, s.subsidiaries_total],
      [pdfL.onTrackRisk, `${fmt(s.subsidiaries_on_track)} / ${fmt(s.subsidiaries_at_risk)}`],
      [pdfL.kpisTracked, s.kpis_tracked],
      [pdfL.objectives, s.objectives_count],
    ]
    const gap = 2.5
    const cardW = (CONTENT_W - gap * 4) / 5
    const cardH = 22
    for (let i = 0; i < stats.length; i += 1) {
      const cx = M + i * (cardW + gap)
      const cy = cursorY
      // Top accent
      setFill(PDF_THEME.primary)
      doc.rect(cx, cy, cardW, 1.2, 'F')
      // Body
      setFill(PDF_THEME.surface)
      setDraw(PDF_THEME.borderSoft)
      doc.setLineWidth(0.2)
      doc.roundedRect(cx, cy + 1.2, cardW, cardH - 1.2, 1.5, 1.5, 'FD')
      // Label
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(6.5)
      setText(PDF_THEME.muted)
      const labelLines = doc.splitTextToSize(String(stats[i][0]).toUpperCase(), cardW - 4)
      doc.text(labelLines[0] || '', cx + 2.5, cy + 7, { charSpace: 0.3 })
      // Value
      doc.setFontSize(15)
      setText(PDF_THEME.navy)
      const v = fmt(stats[i][1])
      doc.text(String(v), cx + 2.5, cy + cardH - 4)
    }
    cursorY += cardH + 6
  }

  /* generic table renderer using autoTable ──────────────────────────────── */
  const renderTable = (head, body, opts = {}) => {
    autoTable(doc, {
      head,
      body,
      startY: cursorY,
      margin: { left: M, right: M },
      tableWidth: CONTENT_W,
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 8.5,
        cellPadding: { top: 2.4, right: 3, bottom: 2.4, left: 3 },
        textColor: PDF_THEME.text,
        lineColor: PDF_THEME.borderSoft,
        lineWidth: 0.15,
        valign: 'middle',
      },
      headStyles: {
        fillColor: PDF_THEME.tint,
        textColor: PDF_THEME.navy,
        fontStyle: 'bold',
        fontSize: 7.5,
        halign: 'left',
        lineColor: PDF_THEME.primary,
        lineWidth: { bottom: 0.5 },
      },
      bodyStyles: { fillColor: PDF_THEME.surface },
      alternateRowStyles: { fillColor: PDF_THEME.rowAlt },
      ...opts,
    })
    cursorY = doc.lastAutoTable.finalY + 6
  }

  /* chart figure — embed PNG from Chart.js snapshot ─────────────────────── */
  const drawChartFigure = async (titleLabel, dataUrl) => {
    if (!dataUrl) return
    const dims = await imgDimsFromDataUrl(dataUrl)
    if (!dims) return
    drawSectionTitle(titleLabel)
    drawAccentBar()
    const maxW = CONTENT_W
    const maxH = 80
    const ratio = dims.w / dims.h
    let w = maxW
    let h = w / ratio
    if (h > maxH) {
      h = maxH
      w = h * ratio
    }
    ensureSpace(h + 4)
    const fx = M + (CONTENT_W - w) / 2
    // Frame
    setFill([250, 251, 255])
    setDraw(PDF_THEME.tint2)
    doc.setLineWidth(0.2)
    doc.roundedRect(M, cursorY, CONTENT_W, h + 4, 1.5, 1.5, 'FD')
    try {
      doc.addImage(dataUrl, 'PNG', fx, cursorY + 2, w, h, undefined, 'FAST')
    } catch {
      /* ignore unsupported image */
    }
    cursorY += h + 6
  }

  /* ─── render all sections ─────────────────────────────────────────────── */
  drawHeader()

  // 01 Executive summary
  drawSectionTitle(pdfL.sectionSummary)
  drawAccentBar()
  drawSummaryCards()

  // 02 Perspectives
  drawSectionTitle(pdfL.sectionPerspectives)
  drawAccentBar()
  renderTable(
    [[pdfL.thPerspective, pdfL.thScore, pdfL.thKpis, `${pdfL.thWeight} ${pdfL.pct}`]],
    (data.perspectives ?? []).map((p) => [
      fmt(p.key),
      fmt(p.score),
      fmt(p.kpis),
      p.weight != null ? `${p.weight}%` : '—',
    ]),
    {
      columnStyles: {
        0: { fontStyle: 'bold', textColor: PDF_THEME.ink },
        1: { halign: 'right' },
        2: { halign: 'right' },
        3: { halign: 'right' },
      },
    },
  )

  // 03/04/05 charts (if present)
  if (charts?.subsidiaryRanking) {
    await drawChartFigure(ctx.chartTitles?.subsidiaryRanking ?? 'Subsidiary ranking', charts.subsidiaryRanking)
  }
  if (charts?.rag) {
    await drawChartFigure(ctx.chartTitles?.rag ?? 'KPI distribution (RAG)', charts.rag)
  }
  if (charts?.trend) {
    await drawChartFigure(ctx.chartTitles?.trend ?? 'Score trend', charts.trend)
  }

  // Subsidiary ranking table
  drawSectionTitle(pdfL.sectionRanking)
  drawAccentBar()
  renderTable(
    [[pdfL.thName, pdfL.thScore]],
    (data.subsidiary_ranking ?? []).map((r) => [fmt(r.name), fmt(r.score)]),
    {
      columnStyles: {
        0: { fontStyle: 'bold', textColor: PDF_THEME.ink },
        1: { halign: 'right' },
      },
    },
  )

  // RAG distribution
  drawSectionTitle(pdfL.sectionRag)
  drawAccentBar()
  renderTable(
    [[pdfL.thBucket, pdfL.pct]],
    (data.rag_distribution ?? []).map((r) => [fmt(r.name), r.value != null ? `${r.value}%` : '—']),
    {
      columnStyles: {
        0: { fontStyle: 'bold', textColor: PDF_THEME.ink },
        1: { halign: 'right' },
      },
    },
  )

  // Score trend (if available as data)
  const ht = data.holding_trend
  if (ht?.labels?.length && ht?.values?.length) {
    drawSectionTitle(ctx.chartTitles?.trend ?? 'Score trend')
    drawAccentBar()
    renderTable(
      [ht.labels.map((l) => fmt(l))],
      [ht.values.map((v) => fmt(v))],
      {
        styles: {
          font: 'helvetica',
          fontSize: 9,
          cellPadding: 2.4,
          halign: 'center',
          textColor: PDF_THEME.navy,
          fontStyle: 'bold',
          lineColor: PDF_THEME.borderSoft,
          lineWidth: 0.15,
        },
        headStyles: {
          fillColor: PDF_THEME.tint,
          textColor: PDF_THEME.navy,
          fontStyle: 'bold',
          fontSize: 8,
          halign: 'center',
          lineColor: PDF_THEME.primary,
          lineWidth: { bottom: 0.5 },
        },
      },
    )
  }

  // KPI performance
  drawSectionTitle(pdfL.sectionKpis)
  drawAccentBar()
  renderTable(
    [[
      pdfL.kpiName,
      pdfL.thPerspective,
      pdfL.thTarget,
      pdfL.thActual,
      pdfL.thR,
      pdfL.thKpiScore,
      pdfL.thWeight,
      pdfL.thDir,
    ]],
    (data.kpi_rows ?? []).map((k) => [
      fmt(k.name),
      fmt(k.perspective),
      fmt(k.target),
      fmt(k.actual),
      fmt(k.ratio),
      fmt(k.score),
      fmt(k.weight),
      fmt(k.dir),
    ]),
    {
      styles: {
        font: 'helvetica',
        fontSize: 7.5,
        cellPadding: { top: 2, right: 2.5, bottom: 2, left: 2.5 },
        textColor: PDF_THEME.text,
        lineColor: PDF_THEME.borderSoft,
        lineWidth: 0.12,
        valign: 'middle',
      },
      headStyles: {
        fillColor: PDF_THEME.tint,
        textColor: PDF_THEME.navy,
        fontStyle: 'bold',
        fontSize: 6.8,
        halign: 'left',
        lineColor: PDF_THEME.primary,
        lineWidth: { bottom: 0.5 },
      },
      columnStyles: {
        0: { fontStyle: 'bold', textColor: PDF_THEME.ink, cellWidth: 'auto' },
        1: { textColor: PDF_THEME.muted },
        2: { halign: 'right' },
        3: { halign: 'right' },
        4: { halign: 'right' },
        5: { halign: 'right' },
        6: { halign: 'right' },
        7: { halign: 'center', cellWidth: 8 },
      },
    },
  )

  // Footer brand line + stamp
  ensureSpace(34)
  const stampUrl = resolveStampUrl(ctx)
  const stampData = await fetchImageAsDataUrl(stampUrl)
  if (stampData) {
    const stampSize = 24
    const sx = PAGE_W - M - stampSize - 2
    const sy = cursorY
    setFill(PDF_THEME.surface)
    setDraw(PDF_THEME.borderSoft)
    doc.setLineWidth(0.2)
    doc.roundedRect(sx - 1, sy - 1, stampSize + 2, stampSize + 2, 2, 2, 'FD')
    try {
      doc.addImage(stampData, 'PNG', sx, sy, stampSize, stampSize, undefined, 'FAST')
    } catch {
      /* ignore */
    }
  }
  // Footer note (left of stamp)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8)
  setText(PDF_THEME.navy)
  doc.text(pdfL.footerNote, M, cursorY + 6)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(6.5)
  setText(PDF_THEME.primary)
  doc.text(pdfL.brandFooter.toUpperCase(), M, cursorY + 11, { charSpace: 0.5 })

  // Final footer for last page
  drawFooter()

  // Save
  const safeFile = `BizPath_dashboard_${new Date().toISOString().slice(0, 10)}`
  doc.save(`${safeFile}.pdf`)
}
