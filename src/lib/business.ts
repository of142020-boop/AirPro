export const serviceArea = { '@type': 'Country', name: 'مصر', identifier: 'EG' };

export function getBusinessSchema(site: URL) {
  return {
    '@type': 'Organization',
    '@id': new URL('/#business', site).href,
    name: 'إير برو | AirPro',
    url: site.href,
    telephone: '+201101219418',
    areaServed: serviceArea,
  };
}
