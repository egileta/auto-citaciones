import { describe, it, expect } from 'vitest';
import { buildLocalBusinessJsonLd } from '../src/lib/jsonld';
import { getProjectBySlug } from '../src/lib/projects';

describe('buildLocalBusinessJsonLd', () => {
  it('builds a LocalBusiness JSON-LD with the project NAP', () => {
    const project = getProjectBySlug('easyseo')!;
    const jsonLd = buildLocalBusinessJsonLd(project, 'https://easyseo.easyleads.es');

    expect(jsonLd['@type']).toBe('LocalBusiness');
    expect(jsonLd.name).toBe('Agencia Easy SEO Local Vizcaya');
    expect(jsonLd.telephone).toBe('+34 695 50 19 79');
    expect((jsonLd.address as Record<string, unknown>).addressCountry).toBe('ES');
    expect(jsonLd.sameAs as string[]).toContain('https://www.linkedin.com/company/easy-seo-vizcaya');
  });
});

describe('buildLocalBusinessJsonLd optional fields', () => {
  it('adds geo, taxID and founder only when the project defines them', () => {
    const withExtras = buildLocalBusinessJsonLd(getProjectBySlug('arabar')!, 'https://arabar.easyleads.es');
    expect(withExtras.geo).toEqual({ '@type': 'GeoCoordinates', latitude: 42.54565070790666, longitude: -2.577671047413893 });
    expect(withExtras.taxID).toBe('B79463824');
    expect(withExtras.founder).toEqual({ '@type': 'Person', name: 'Eneko Arizmendi Bujedo' });

    const plain = buildLocalBusinessJsonLd(getProjectBySlug('easyseo')!, 'https://easyseo.easyleads.es');
    expect(plain).not.toHaveProperty('geo');
    expect(plain).not.toHaveProperty('taxID');
    expect(plain).not.toHaveProperty('founder');
  });
});
