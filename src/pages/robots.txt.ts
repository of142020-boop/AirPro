import { launchReady, site } from '../../config/launch.mjs';

const aiSearchBots = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'ClaudeBot',
  'Google-Extended',
  'Applebot-Extended',
  'bingbot',
];

export function GET() {
  const botRules = aiSearchBots.map(bot => `User-agent: ${bot}\nAllow: /`).join('\n\n');
  const lines = [
    'User-agent: *',
    'Allow: /',
    '',
    botRules,
  ];
  if (launchReady && site) {
    lines.push('', `Sitemap: ${site}/sitemap.xml`);
  }
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
