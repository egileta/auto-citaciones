import type { Project } from './projects';

export function buildLocalBusinessJsonLd(project: Project, canonicalUrl: string) {
  const { latitude, longitude } = project.nap;
  const hasGeo = typeof latitude === 'number' && typeof longitude === 'number';
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: project.name,
    url: project.website,
    mainEntityOfPage: canonicalUrl,
    telephone: project.nap.telephone,
    description: project.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: project.nap.streetAddress,
      addressLocality: project.nap.addressLocality,
      postalCode: project.nap.postalCode,
      addressCountry: project.nap.addressCountry,
    },
    ...(hasGeo ? { geo: { '@type': 'GeoCoordinates', latitude, longitude } } : {}),
    ...(project.taxID ? { taxID: project.taxID } : {}),
    ...(project.founder ? { founder: { '@type': 'Person', name: project.founder } } : {}),
    sameAs: project.sameAs,
  };
}
