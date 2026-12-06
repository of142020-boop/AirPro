import { launchReady, site } from '../../config/launch.mjs';
import pages from '../data/keyword-map.json';
import { serviceGroups } from '../lib/seo';

export function GET() {
  if (!launchReady || !site) {
    return new Response('# إير برو | AirPro\n\nنسخة معاينة قيد التجهيز.\n', {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const abs = (path: string) => new URL(path, site).href;
  const serviceEntries = pages.filter(page => page.path.startsWith('/services/'));
  const guideEntries = pages.filter(page => page.path.startsWith('/blog/'));

  const groupedServices = serviceGroups.map(group => {
    const items = serviceEntries
      .filter(page => page.group === group.id)
      .map(page => `- [${page.h1}](${abs(page.path)}): ${page.description}`)
      .join('\n');
    return `### ${group.title}\n${items}`;
  }).join('\n\n');

  const guidesList = guideEntries
    .map(page => `- [${page.h1}](${abs(page.path)}): ${page.description}`)
    .join('\n');

  const content = [
    '# إير برو | AirPro',
    '',
    '> إير برو (AirPro) خدمة متخصصة في تأسيس وتركيب وصيانة الشفاطات المنزلية، وشفاطات الحمامات، وشبكات الشفاط المركزي، وهود ومداخن المطاعم، والبلاورات الصناعية، وتصنيع وعزل دكت الشفط والتكييف في جميع أنحاء مصر.',
    '',
    '## معلومات أساسية مؤكدة',
    '- نطاق التغطية: جميع محافظات ومناطق جمهورية مصر العربية (يُحدد موعد المعاينة وتكلفة الانتقال بحسب المحافظة والمنطقة ونوع الخدمة).',
    '- الهاتف والواتساب الرسمي: `01031037094` (`tel:+201031037094` | `https://wa.me/201031037094`).',
    '- طبيعة الخدمة: خدمة تأسيس وتركيب وصيانة مستقلة تلتزم بمخططات وتعليمات الشركات المصنّعة؛ وليست توكيلًا رسميًا أو جهة اعتماد حكومية.',
    '- آلية التسعير والعمل: تبدأ بمراجعة صور الموقع ورقم موديل الجهاز أو مخطط الشبكة، ثم تقديم عرض يفصل أجرة التركيب عن الخامات والوصلات وأعمال الفتح أو التعديل والاستثناءات قبل التنفيذ.',
    '',
    '## الصفحات الرئيسية',
    `- [الرئيسية - تأسيس وتركيب الشفاطات وأنظمة التهوية](${abs('/')}): نظرة شاملة على خدمات التأسيس والتركيب والصيانة وخطوات تجهيز طلب السعر.`,
    `- [جميع الخدمات](${abs('/services')}): فهرس خدمات الشفاطات المنزلية والتجارية والبلاورات والدكت والصيانة.`,
    `- [دليل الشفاطات والتهوية](${abs('/blog')}): أدلة فنية لاختيار المقاسات والأقطار والفلاتر وتشخيص الأعطال قبل الشراء أو التأسيس.`,
    `- [عن إير برو ومنهجية العمل](${abs('/about')}): نطاق التغطية في مصر وخطوات المراجعة والتسليم بشفافية.`,
    `- [تواصل معنا وطلب معاينة](${abs('/contact')}): تجهيز تفاصيل الموقع والموديل لإرسالها عبر واتساب أو الاتصال المباشر.`,
    '',
    '## خدمات التأسيس والتركيب والصيانة',
    '',
    groupedServices,
    '',
    '## الأدلة الفنية وأدلة الاختيار قبل الشراء',
    guidesList,
    '',
  ].join('\n');

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
