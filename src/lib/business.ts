export const serviceArea = { '@type': 'Country', name: 'مصر', identifier: 'EG' };
export const STORE_URL = 'https://shop.airpro-eg.com';

export const storeLinksBySlug: Record<string, { url: string; label: string; note: string }> = {
  'home-hood': { url: `${STORE_URL}/category/kitchen-hoods`, label: 'تصفح شفاطات المطبخ في متجر إير برو', note: 'تحتاج شراء الشفاط أو طقم الدكت قبل التركيب؟ تصفح شفاطات المطبخ 60 و90 سم في متجر إير برو مع خيار إضافة خدمة التركيب.' },
  'built-in-hood': { url: `${STORE_URL}/product/built-in-kitchen-hood-unit`, label: 'شفاط مطبخ بلت إن في المتجر', note: 'يمكنك طلب شفاط مطبخ بلت إن مخفي 60 أو 90 سم مع مراجعة مخطط القص وقطر المخرج من متجر إير برو.' },
  'flat-hood': { url: `${STORE_URL}/product/flat-under-cabinet-kitchen-hood`, label: 'شفاط مطبخ مسطح في المتجر', note: 'تصفح الشفاط المسطح أسفل الدولاب وفلاتر الكربون المتوافقة في متجر إير برو.' },
  'pyramid-hood': { url: `${STORE_URL}/product/pyramid-stainless-kitchen-hood`, label: 'شفاط مطبخ هرمي في المتجر', note: 'تصفح الشفاط الهرمي الستانلس والشفاط الزجاجي المائل بمدخنة في متجر إير برو.' },
  'toshiba-hoods': { url: `${STORE_URL}/category/kitchen-hoods`, label: 'شفاطات المطبخ والشباك في المتجر', note: 'تصفح شفاطات الشباك والمطبخ ومستلزمات التركيب في متجر إير برو.' },
  'window-hood': { url: `${STORE_URL}/product/window-kitchen-exhaust-fan`, label: 'شفاط مطبخ شباك في المتجر', note: 'اطلب شفاط مطبخ شباك 25 أو 30 سم مع شاتر حماية من متجر إير برو.' },
  'bathroom-fans': { url: `${STORE_URL}/category/bathroom-central`, label: 'تصفح شفاطات الحمام في متجر إير برو', note: 'تصفح شفاطات الحمام السقفية فوق الجبس وشفاطات الحائط والزجاج 10 و15 سم في متجر إير برو.' },
  'central-exhaust': { url: `${STORE_URL}/category/bathroom-central`, label: 'مراوح الشفط المركزي في المتجر', note: 'تصفح المراوح الخطية (Inline) والصندوقية المعزولة للصوت لشبكات الشفط المركزي في متجر إير برو.' },
  'maintenance': { url: `${STORE_URL}/category/filters-parts`, label: 'فلاتر وقطع غيار الشفاط في المتجر', note: 'تحتاج فلتر كربون أو فلتر دهون ألومنيوم أو موتور شفاط مطابق للموديل؟ تصفح قسم الفلاتر وقطع الغيار في متجر إير برو.' },
  'exhaust-ducts': { url: `${STORE_URL}/category/ducts-accessories`, label: 'تسوق الدكت والصاج والإكسسوارات في المتجر', note: 'تصفح خرطوم الشفاط، ومواسير PVC المسطحة، ودكت الصاج المجلفن، والأكواع والمشتركات والردادات في متجر إير برو.' },
  'ac-ducts': { url: `${STORE_URL}/category/ducts-accessories`, label: 'جريلات التكييف ودكت الصاج في المتجر', note: 'تصفح جريلات التكييف والتهوية الألومنيوم ودكت الصاج المجلفن والدكت المعزول في متجر إير برو.' },
  'restaurants-hood': { url: `${STORE_URL}/category/commercial-blowers`, label: 'هود المطاعم والبلاورات في المتجر', note: 'تصفح هود المطاعم الستانلس وفلاتر البافل والبلاورات الطاردة المركزية في متجر إير برو.' },
  'industrial-blowers': { url: `${STORE_URL}/category/commercial-blowers`, label: 'البلاورات والشفاطات الصناعية في المتجر', note: 'تصفح بلاورات الطرد المركزي والشفاطات الصناعية الحائطية ووصلات الكانفاس في متجر إير برو.' },
  'restaurant-hood-cleaning': { url: `${STORE_URL}/product/stainless-baffle-grease-filter`, label: 'فلاتر بافل وهود المطاعم في المتجر', note: 'تحتاج تجديد فلاتر البافل الستانلس لهود المطعم؟ تصفحها في متجر إير برو.' },
  'blower-maintenance': { url: `${STORE_URL}/product/centrifugal-restaurant-blower`, label: 'البلاورات ووصلات الكانفاس في المتجر', note: 'تصفح البلاورات الطاردة المركزية ووصلات الكانفاس المانعة للاهتزاز في متجر إير برو.' },
  'kitchen-hood-selection': { url: `${STORE_URL}/category/kitchen-hoods`, label: 'تصفح شفاطات المطبخ في المتجر', note: 'جاهز للمقارنة والطلب؟ تصفح جميع أنواع شفاطات المطبخ 60 و90 سم في متجر إير برو.' },
  'ductless-kitchen-hood': { url: `${STORE_URL}/product/kitchen-hood-carbon-filter`, label: 'فلاتر الكربون والشفاطات في المتجر', note: 'اطلب فلتر الكربون المطابق لرقم موديل شفاطك أو تصفح الشفاطات الداعمة لإعادة التدوير في متجر إير برو.' },
  'kitchen-hood-size': { url: `${STORE_URL}/category/kitchen-hoods`, label: 'تصفح شفاطات 60 و90 سم في المتجر', note: 'بعد مراجعة المقاس المناسب لمطبخك، تصفح شفاطات 60 و90 سم المتاحة مع خيار التركيب في متجر إير برو.' },
  'kitchen-hood-filters': { url: `${STORE_URL}/category/filters-parts`, label: 'اطلب فلتر الكربون أو الدهون من المتجر', note: 'اطلب فلتر الكربون أو فلتر الدهون الألومنيوم أو البافل الستانلس بمطابقة رقم الموديل من متجر إير برو.' },
  'bathroom-fan-selection': { url: `${STORE_URL}/category/bathroom-central`, label: 'تصفح شفاطات الحمام في المتجر', note: 'تصفح شفاطات الحمام 10 و15 سم والشفاطات السقفية ومراوح الدكت في متجر إير برو.' },
  'bathroom-ventilation': { url: `${STORE_URL}/product/ceiling-bathroom-exhaust-fan`, label: 'شفاط سقف الحمام في المتجر', note: 'تصفح شفاطات سقف الحمام فوق الجبس ومستلزمات الدكت والرداد في متجر إير برو.' },
  'exhaust-duct-sizing': { url: `${STORE_URL}/category/ducts-accessories`, label: 'تسوق الدكت والأكواع والردادات من المتجر', note: 'تصفح خرطوم الشفاط ومواسير PVC والأكواع والمشتركات ونقّاصات الأقطار في متجر إير برو.' },
  'blower-selection': { url: `${STORE_URL}/category/commercial-blowers`, label: 'تصفح البلاورات في متجر إير برو', note: 'تصفح بلاورات الطرد المركزي والشفاطات الصناعية في متجر إير برو واطلب المطابقة حسب التدفق والضغط.' },
  'restaurant-ventilation': { url: `${STORE_URL}/category/commercial-blowers`, label: 'هود المطاعم والبلاورات في المتجر', note: 'تصفح هود المطاعم الستانلس وفلاتر البافل والبلاورات ودكت الصاج في متجر إير برو.' },
  'central-kitchen-exhaust': { url: `${STORE_URL}/product/inline-central-exhaust-fan`, label: 'مراوح الشفط المركزي في المتجر', note: 'تصفح المراوح الخطية والصندوقية المعزولة للصوت في متجر إير برو.' },
  'ac-duct-types': { url: `${STORE_URL}/category/ducts-accessories`, label: 'دكت الصاج والجريلات في المتجر', note: 'تصفح دكت الصاج المجلفن والدكت المعزول وجريلات التكييف الألومنيوم في متجر إير برو.' },
  'ac-duct-insulation': { url: `${STORE_URL}/product/insulated-flexible-duct-pipe`, label: 'الدكت المعزول ومستلزماته في المتجر', note: 'تصفح الدكت الفليكسيبل المعزول وشريط الألومنيوم الحراري ومستلزمات التثبيت في متجر إير برو.' },
  'kitchen-hood-cleaning': { url: `${STORE_URL}/category/filters-parts`, label: 'فلاتر الشفاط وقطع الغيار في المتجر', note: 'تحتاج استبدال فلتر دهون أو فلتر كربون؟ اطلبه بمطابقة الموديل من متجر إير برو.' },
};

export function getStoreLink(slug: string) {
  return storeLinksBySlug[slug] ?? {
    url: STORE_URL,
    label: 'تصفح متجر إير برو',
    note: 'تصفح الشفاطات والفلاتر ومستلزمات الدكت والبلاورات في متجر إير برو مع الشحن لجميع محافظات مصر.',
  };
}

export const businessSpecialties = [
  'تركيب شفاط مطبخ وتأسيس مسار الدكت',
  'تركيب شفاط بلت إن وشفاط هرمي وشفاط مسطح',
  'تركيب شفاط المطبخ على الشباك والزجاج',
  'تركيب شفاط حمام سقفي وحائطي',
  'تأسيس شبكات الشفاط المركزي',
  'تصنيع وتركيب هود ومداخن المطاعم',
  'تركيب وصيانة البلاورات والشفاطات الصناعية',
  'تصنيع وتركيب دكت الشفط ودكت التكييف وعزل مجاري الهواء',
  'تنظيف هود ومداخن المطاعم وصيانة شفاطات المطابخ',
];

export function getBusinessSchema(site: URL) {
  return {
    '@type': 'Organization',
    '@id': new URL('/#business', site).href,
    name: 'إير برو | AirPro',
    alternateName: ['إير برو', 'AirPro', 'إير برو للشفاطات والتهوية'],
    description: 'خدمة متخصصة في تأسيس وتركيب وصيانة الشفاطات والبلاورات وهود المطاعم ودكت التهوية والتكييف في جميع أنحاء مصر.',
    url: site.href,
    sameAs: [STORE_URL],
    logo: new URL('/brand/airpro-logo.png', site).href,
    telephone: '+201031037094',
    areaServed: serviceArea,
    knowsLanguage: 'ar-EG',
    knowsAbout: businessSpecialties,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+201031037094',
        contactType: 'customer service',
        areaServed: 'EG',
        availableLanguage: ['ar'],
      },
    ],
  };
}
