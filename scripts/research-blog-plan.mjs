import { readFile, writeFile } from 'node:fs/promises';
const dir = 'docs/seo-2026-12-05';
const config = JSON.parse(await readFile(`${dir}/research-config.json`, 'utf8'));
const origin = process.env.KEYWORD_STUDIO_ORIGIN || 'http://127.0.0.1:8787';
const bootstrap = await fetch(origin + '/api/volume/bootstrap').then(r => r.json());
if (!bootstrap.token || !bootstrap.connection?.ads) throw new Error('Keyword Studio Google Ads connection unavailable');
const report = { startedAt: new Date().toISOString(), tool: 'Keyword_Studio', apiVersion: bootstrap.connection.version, ...config, results: [] };
async function query(endpoint, input) {
  const response = await fetch(origin + endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Studio-Token': bootstrap.token }, body: JSON.stringify({ geo: config.geo, language: config.language, ...input }), signal: AbortSignal.timeout(150000) });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || `HTTP ${response.status}`);
  return result;
}
for (const cluster of config.clusters) {
  let pageToken;
  const record = { id: cluster.id, keywords: cluster.keywords, pages: [] };
  for (let page = 0; page < config.maxPagesPerCluster; page++) {
    try {
      const result = await query('/api/keyword-ideas', { keywords: cluster.keywords, ...(pageToken ? { pageToken } : {}), refresh: true });
      record.pages.push(result);
      pageToken = result.nextPageToken;
      if (!pageToken) break;
    } catch (error) { record.error = error.message; break; }
  }
  report.results.push(record);
  await writeFile(`${dir}/keyword-studio-live.json`, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ cluster: cluster.id, rows: record.pages.reduce((n,p) => n + p.rows.length, 0), hasMore: !!pageToken, error: record.error }));
}
report.completedAt = new Date().toISOString();
await writeFile(`${dir}/keyword-studio-live.json`, JSON.stringify(report, null, 2) + '\n');
