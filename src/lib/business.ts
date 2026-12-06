export const serviceArea = { '@type': 'Country', name: 'مصر', identifier: 'EG' };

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
