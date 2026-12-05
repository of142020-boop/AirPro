export const serviceArea = { '@type': 'Country', name: 'مصر', identifier: 'EG' };

export function getBusinessSchema(site: URL) {
  return {
    '@type': 'Organization',
    '@id': new URL('/#business', site).href,
    name: 'إير برو | AirPro',
    url: site.href,
    logo: new URL('/brand/airpro-logo.png', site).href,
    telephone: '+201031037094',
    areaServed: serviceArea,
  };
}
