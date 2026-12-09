import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPANY,
  NAV_ITEMS,
  SERVICES,
  PRODUCT_BLUEPRINTS,
  INTERNSHIP,
  WHY_PILLARS,
  VERIFIED_TECH_GROUPS,
  CAREERS_CULTURE,
} from './company';

test('brand identity and contact details match verified Code Crafters facts', () => {
  assert.equal(COMPANY.legalName, 'Code Crafters Services');
  assert.equal(COMPANY.tagline, 'Code.Create.Conquer');
  assert.equal(COMPANY.contact.email, 'info@code-crafter.in');
  assert.equal(COMPANY.websiteDisplay, 'code-crafter.in');
  assert.ok(COMPANY.contact.fullAddress.includes('Mark-1034'));
  assert.ok(COMPANY.contact.fullAddress.includes('Kolhapur'));
});

test('navigation contains exact 7 requested pages and no Gallery page', () => {
  const labels = NAV_ITEMS.map((item) => item.label);
  assert.deepEqual(labels, [
    'Home',
    'About Us',
    'Services',
    'Products',
    'Internship',
    'Careers',
    'Contact',
  ]);
  assert.equal(
    NAV_ITEMS.some((item) => item.label.toLowerCase().includes('gallery') || item.to.includes('gallery')),
    false
  );
});

test('no banned services (Data Security, Cloud Server, Cloud Computing) appear anywhere in data', () => {
  const serialized = JSON.stringify({
    COMPANY,
    NAV_ITEMS,
    SERVICES,
    PRODUCT_BLUEPRINTS,
    INTERNSHIP,
    WHY_PILLARS,
    VERIFIED_TECH_GROUPS,
    CAREERS_CULTURE,
  }).toLowerCase();

  assert.equal(serialized.includes('data security'), false);
  assert.equal(serialized.includes('cloud server'), false);
  assert.equal(serialized.includes('cloud computing'), false);
});

test('every product blueprint has unique slug and interactive preview tabs', () => {
  const slugs = new Set(PRODUCT_BLUEPRINTS.map((p) => p.slug));
  assert.equal(slugs.size, PRODUCT_BLUEPRINTS.length);
  for (const product of PRODUCT_BLUEPRINTS) {
    assert.ok(product.previewTabs.length >= 2);
  }
});
