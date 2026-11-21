import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

// Uses the user's running Keyword Studio API. Credentials stay inside that tool.
const origin = process.env.KEYWORD_STUDIO_ORIGIN || 'http://127.0.0.1:8787';
const directory = path.resolve('docs/seo-2026-11-20');
await mkdir(directory, { recursive: true });
const file = path.join(directory, 'keyword-studio-research.json');
const plan = JSON.parse(await readFile('src/data/keyword-map.json', 'utf8'));
/** @type {Record<string, any>} */
let report = { checkedAt: new Date().toISOString(), tool: 'Keyword_Studio', country: 'Egypt', geo: '2818', language: '1019', network: 'GOOGLE_SEARCH', clusters: [], historical: null };
try { report = JSON.parse(await readFile(file, 'utf8')); } catch (e) { if (e.code !== 'ENOENT') throw e; }
const bootstrap = await fetch(origin + '/api/volume/bootstrap').then(r => r.json());
if (!bootstrap.token) throw new Error('Keyword Studio is not available locally.');
const save = () => writeFile(file, JSON.stringify(report, null, 2) + '\n');
async function query(endpoint, input) {
  const response = await fetch(origin + endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Studio-Token': bootstrap.token }, body: JSON.stringify({ geo: '2818', language: '1019', ...input }), signal: AbortSignal.timeout(150000) });
  const result = await response.json(); if (!response.ok) throw new Error(result.error || `Studio HTTP ${response.status}`); return result;
}
const clusters = [
  { id: 'kitchen-selection', keywords: ['شفاط مطبخ', 'شفاط مطبخ بدون مدخنة', 'شفاط بلت ان', 'شفاط هرمي', 'شفاط مسطح', 'فلتر شفاط مطبخ'] },
  { id: 'installation', keywords: ['تركيب شفاط مطبخ', 'تركيب شفاط المطبخ على الشباك', 'تأسيس شفاط المطبخ', 'تركيب شفاط توشيبا', 'مقاس ماسورة شفاط المطبخ'] },
  { id: 'bathroom', keywords: ['شفاط حمام', 'شفاط سقف حمام', 'شفاط حمام بدون شباك', 'شفاط حمام صامت', 'تركيب شفاط حمام'] },
  { id: 'restaurant', keywords: ['شفاطات مطاعم', 'هود مطاعم', 'مداخن مطاعم', 'تهوية المطاعم', 'تنظيف هود المطاعم'] },
  { id: 'industrial', keywords: ['شفاط صناعي', 'شفاط مركزي', 'بلاور طرد مركزي', 'بلاور مطاعم', 'دكت تهوية', 'دكت تكييف'] },
  { id: 'maintenance', keywords: ['صيانة شفاط المطبخ', 'تنظيف شفاط المطبخ', 'فلتر كربون شفاط', 'ضعف سحب شفاط المطبخ', 'صوت شفاط المطبخ عالي', 'صيانة بلاور'] }
];
for (const cluster of clusters) {
  if (report.clusters.some(c => c.id === cluster.id && c.result)) continue;
  try {
    const result = await query('/api/keyword-ideas', { keywords: cluster.keywords });
    report.clusters = report.clusters.filter(c => c.id !== cluster.id);
    report.clusters.push({ ...cluster, result });
    await save(); console.log(`${cluster.id}: ${result.rows.length} ideas${result.nextPageToken ? ' (more available)' : ''}`);
  } catch (error) { report.clusters.push({ ...cluster, error: error.message }); await save(); console.error(cluster.id + ': ' + error.message); }
}
const candidates = ['شفاط مطبخ', 'افضل شفاط مطبخ', 'شفاط مطبخ بدون مدخنة', 'افضل شفاط مطبخ بدون مدخنة', 'شفاط مطبخ بفلتر', 'فلتر كربون شفاط', 'فلتر شفاط مطبخ', 'شفاط بلت ان', 'مقاس شفاط المطبخ', 'ارتفاع شفاط المطبخ عن البوتاجاز', 'الفرق بين الشفاط الهرمي والمسطح', 'اسعار تركيب شفاط المطبخ', 'سعر تركيب شفاط', 'تنظيف فلتر شفاط المطبخ', 'شفاط حمام', 'شفاط حمام صامت', 'شفاط سقف حمام', 'افضل شفاط حمام', 'مقاسات شفاط الحمام', 'شفاط حمام بدون شباك', 'تهوية الحمام بدون شباك', 'شفاط حمام بالريموت', 'شفاط مركزي', 'سعر شفاط مركزي', 'شفاط صناعي', 'بلاور شفط وطرد', 'سعر هود مطاعم', 'اسعار شفاطات المطاعم', 'حساب قدرة شفاط المطعم', 'هواء تعويض المطاعم', 'ماسورة شفاط المطبخ', 'مقاس ماسورة شفاط المطبخ', 'خرطوم شفاط مطبخ', 'رداد شفاط المطبخ', 'شفاط المطبخ لا يسحب', 'تغيير موتور شفاط المطبخ', 'صيانة شفاط توشيبا', 'قطع غيار شفاط مطبخ', 'تنظيف شفاط المطبخ من الدهون', 'تركيب شفاط زجاج', 'شفاط توشيبا 25 سم', 'شفاط توشيبا 30 سم', 'شفاط مطبخ 60 سم', 'شفاط مطبخ 90 سم'];
if (!report.historical) {
  const keywords = [...new Set([...plan.flatMap(p => [p.primary, ...p.secondary]), ...candidates])];
  report.historicalInput = keywords;
  report.historical = await query('/api/research', { mode: 'historical', keywords, refresh: true });
  report.completedAt = new Date().toISOString(); await save();
  console.log(`historical: ${report.historical.rows.length} results for ${keywords.length} inputs`);
}
const unique = new Map();
for (const c of report.clusters) for (const row of c.result?.rows || []) unique.set(row.keyword, row);
console.log(JSON.stringify({ file, clusters: report.clusters.length, uniqueIdeas: unique.size, top: [...unique.values()].sort((a,b)=>(b.volume || 0)-(a.volume || 0)).slice(0,35).map(r=>({keyword:r.keyword,volume:r.volume})), historical: report.historical?.rows.length }, null, 2));
