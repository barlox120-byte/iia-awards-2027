import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cycleIndex,
  validateContactForm,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
} from './portfolio';

test('cycleIndex wraps forward and backward safely', () => {
  assert.equal(cycleIndex(0, 1, 4), 1);
  assert.equal(cycleIndex(3, 1, 4), 0);
  assert.equal(cycleIndex(0, -1, 4), 3);
  assert.equal(cycleIndex(1, -1, 3), 0);
  assert.equal(cycleIndex(0, 1, 0), 0);
});

test('validateContactForm flags missing or invalid fields in French', () => {
  const errors = validateContactForm({
    service: 'Social Media Management',
    fullName: '',
    contact: 'abc',
    project: 'court',
  });
  assert.ok(errors.fullName);
  assert.ok(errors.contact);
  assert.ok(errors.project);
});

test('validateContactForm accepts valid phone or email contact', () => {
  const okPhone = validateContactForm({
    service: 'Community Management',
    fullName: 'Aminata K.',
    contact: '+229 01 97 00 00 00',
    project: 'Je veux développer la visibilité de notre marque sur Facebook.',
  });
  assert.deepEqual(okPhone, {});

  const okEmail = validateContactForm({
    service: 'Audit Stratégique',
    fullName: 'Koffi Mensah',
    contact: 'koffi@exemple.bj',
    project: 'Audit complet de notre page LinkedIn et plan éditorial.',
  });
  assert.deepEqual(okEmail, {});
});

test('buildWhatsAppUrl encodes message for WhatsApp handoff', () => {
  const msg = buildWhatsAppMessage({
    service: 'Ghostwriting LinkedIn',
    fullName: 'Aminata K.',
    contact: '+229 65 00 00 00',
    project: 'Stratégie de contenu LinkedIn sur 3 mois.',
  });
  const url = buildWhatsAppUrl(msg, '22965609617');
  assert.ok(url.startsWith('https://wa.me/22965609617?text='));
  assert.ok(url.includes(encodeURIComponent('Ghostwriting LinkedIn')));
  assert.ok(url.includes(encodeURIComponent('Aminata K.')));
});
