import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const dir = 'docs/seo-2026-11-20';
const research = JSON.parse(await readFile(`${dir}/keyword-studio-research.json`, 'utf8'));
const plan = JSON.parse(await readFile('src/data/keyword-map.json', 'utf8'));
const before = JSON.parse(execFileSync('git', ['show', 'HEAD:src/data/keyword-map.json'], { encoding: 'utf8' }));
const norm = v => String(v || '').normalize('NFKC').replace(/[\u064b-\u065f\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim();
const quote = v => '"' + String(v ?? '').replace(/^[=+@\-\t\r]/, "'$&").replace(/"/g, '""') + '"';
const csv = rows => '\uFEFF' + rows.map(r => r.map(quote).join(',')).join('\r\n');
const byKeyword = new Map();
for (const cluster of research.clusters) for (const row of cluster.result?.rows || []) {
  const key = norm(row.keyword), old = byKeyword.get(key);
  byKeyword.set(key, { ...row, clusters: [...new Set([...(old?.clusters || []), cluster.id])], evidence: 'Keyword Studio / Keyword Planner ideas' });
}
for (const row of research.historical.rows) {
  const key = norm(row.keyword), old = byKeyword.get(key);
  byKeyword.set(key, { ...old, ...row, volume: row.volume ?? old?.volume ?? null, clusters: old?.clusters || [], evidence: row.volume != null || !old ? 'Keyword Studio / historical' : old.evidence });
}
const exactOwners = new Map(plan.map(p => [norm(p.primary), p.path]));
const originalOwners = new Map(before.map(p => [norm(p.primary), p.path]));
const secondaryOwners = new Map();
for (const p of plan) for (const keyword of p.secondary) if (!secondaryOwners.has(norm(keyword))) secondaryOwners.set(norm(keyword), p.path);
function assign(keyword) {
  const n = norm(keyword);
  if (exactOwners.has(n)) return { target: exactOwners.get(n), decision: 'هدف رئيسي معتمد', priority: 'P1' };
  const unrelated = !/شفاط|تهوي|بلاور|هود|دكت|مجاري الهواء|صاج التكييف/.test(n);
  const unsupportedBrand = /فريش|تورنيدو|بيكو|بوش|اريستون|زانوسي|اليكا|بيورتي|ايكوماتيك|سيمنس|جليم|كاندي|سامسونج|بلتكنو|البا/.test(n);
  if (unrelated || unsupportedBrand || /اماكن بيع|للبيع|مستعمل|جوميا|امازون|اولكس|عروض|خصم/.test(n) || /اسعار|سعر/.test(n) && !/تركيب|صيانه|تنظيف|دكت/.test(n)) return { target: null, decision: unrelated ? 'استبعاد: خارج نطاق المحتوى الحالي' : 'تأجيل: شراء أو ماركة أو سعر يحتاج بيانات توريد موثقة', priority: 'خارج خطة التنفيذ' };
  if (secondaryOwners.has(n)) return { target: secondaryOwners.get(n), decision: 'موضوع فرعي معتمد', priority: 'P1' };
  let target;
  if (/مطعم|مطاعم|مصانع/.test(n)) target = /تنظيف|صيانه/.test(n) ? '/services/restaurant-hood-cleaning' : /مصانع/.test(n) ? '/services/industrial-blowers' : '/services/restaurants-hood';
  else if (/دكت.*تكييف|دكت.*مكيف|تكييف.*دكت|صاج التكييف|مجاري الهواء/.test(n)) target = '/services/ac-ducts';
  else if (/بلاور/.test(n)) target = /صيانه|تصليح|عطل/.test(n) ? '/services/blower-maintenance' : '/blog/blower-selection';
  else if (/حمام/.test(n)) target = /تركيب|تاسيس/.test(n) ? '/services/bathroom-fans' : '/blog/bathroom-fan-selection';
  else if (/فلتر|فلاتر|كربون/.test(n)) target = '/blog/kitchen-hood-filters';
  else if (/تنظيف|غسل|دهون|شحوم/.test(n)) target = '/blog/kitchen-hood-cleaning';
  else if (/توصيل.*اسلاك|مكثف|مفتاح|فتله/.test(n)) return { target: '/services/maintenance', decision: 'مراجعة فنية فقط؛ لا تُنشر تعليمات توصيل كهربائي', priority: 'P2' };
  else if (/صيانه|تصليح|قطع غيار|موتور/.test(n)) target = '/services/maintenance';
  else if (/لا يسحب|ضعف|اعطال|صوت|روائح/.test(n)) target = '/blog/kitchen-hood-repairs';
  else if (/تركيب|تاسيس/.test(n)) target = /شباك|زجاج/.test(n) ? '/services/window-hood' : /توشيبا/.test(n) ? '/services/toshiba-hoods' : /بلت|مخفي/.test(n) ? '/services/built-in-hood' : /هرمي/.test(n) ? '/services/pyramid-hood' : /مسطح/.test(n) ? '/services/flat-hood' : '/services/home-hood';
  else if (/مقاس|ارتفاع|سم|سنتي/.test(n)) target = '/blog/kitchen-hood-size';
  else if (/ماسور|خرطوم|قطر|دكت/.test(n)) target = '/blog/exhaust-duct-sizing';
  else if (/بدون مدخن|دون مدخن/.test(n)) target = '/blog/ductless-kitchen-hood';
  else if (/مركزي/.test(n)) target = '/services/central-exhaust';
  else if (/صناعي/.test(n)) target = '/services/industrial-blowers';
  else target = '/blog/kitchen-hood-selection';
  return { target, decision: 'مرشح موضوعي للمراجعة؛ ليس تكليفًا بنشر الكلمة حرفيًا', priority: 'P2' };
}
const inventory = [...byKeyword.values()].map(row => ({ keyword: row.keyword, volume: row.volume, evidence: row.evidence, clusters: row.clusters, ...assign(row.keyword) })).sort((a,b)=>(b.volume ?? -1)-(a.volume ?? -1));
await writeFile(`${dir}/keyword-inventory.csv`, csv([['الكلمة','متوسط البحث الشهري التقديري','مصدر القياس','المجموعات','القرار','الصفحة المقترحة','الأولوية'], ...inventory.map(r=>[r.keyword,r.volume,r.evidence,r.clusters.join(' | '),r.decision,r.target,r.priority])]));
const lookup = word => byKeyword.get(norm(word));
const maps = plan.map(p=>({ ...p, primaryMetrics: lookup(p.primary) || null, beforeOwner: originalOwners.get(norm(p.primary)) || null, implementation: before.some(b=>b.path===p.path) ? 'تحسين صفحة قائمة' : 'دليل جديد لفجوة مستقلة', secondaryMetrics: p.secondary.map(keyword=>({ keyword,volume:lookup(keyword)?.volume ?? null })) }));
await writeFile(`${dir}/page-keyword-map.json`, JSON.stringify(maps,null,2)+'\n');
await writeFile(`${dir}/page-keyword-map.csv`,csv([['الصفحة','الكلمة الرئيسية','البحث الشهري','الكلمات الثانوية','النية','التنفيذ','العنوان','H1','الوصف'],...maps.map(p=>[p.path,p.primary,p.primaryMetrics?.volume,p.secondary.join(' | '),p.intent,p.implementation,p.title,p.h1,p.description])]));
const summary = { checkedAt: research.checkedAt, completedAt: research.completedAt, rawUniqueIdeaTexts: new Set(research.clusters.flatMap(c=>(c.result?.rows||[]).map(r=>r.keyword))).size, normalizedInventory: inventory.length, historicalInputCount: research.historicalInput.length, historicalResults: research.historical.rows.length, historicalWithVolume: research.historical.rows.filter(r=>r.volume!=null).length, clusters:research.clusters.map(c=>({id:c.id,count:c.result?.rows.length||0,hasMore:!!c.result?.nextPageToken})), source:'Local Keyword_Studio API, Google Ads v26, Egypt, Arabic, GOOGLE_SEARCH', period:'November 2025 – October 2026', pagesBefore:before.length,pagesAfter:plan.length,newPages:maps.filter(p=>p.implementation.startsWith('دليل')).map(p=>({path:p.path,keyword:p.primary,volume:p.primaryMetrics?.volume})), caveats:['Search volume is historical, not predicted organic visits.','Advertising competition is not organic SEO difficulty.','Close variants and related volumes must not be added as unique demand.','Null means unavailable, not zero.','Inventory topic rules are triage; the page map is the manually reviewed execution plan.','No Search Console query data or live ranking positions were available.','One kitchen ideas page has more results; the report is a bounded research sample, not every possible keyword.'] };
await writeFile(`${dir}/summary.json`,JSON.stringify(summary,null,2)+'\n');
console.log(JSON.stringify(summary,null,2));
