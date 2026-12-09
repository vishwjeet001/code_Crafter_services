import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidEmail,
  isValidPhone,
  isSafeHttpUrl,
  validateContactForm,
  validateInternshipForm,
  validateCareersForm,
} from './validation';

test('email and phone helpers validate properly', () => {
  assert.equal(isValidEmail('info@code-crafter.in'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidPhone('9518396964'), true);
  assert.equal(isValidPhone('+91 91753 76964'), true);
  assert.equal(isValidPhone('12345'), false);
});

test('URL helper blocks unsafe javascript: and data: protocols', () => {
  assert.equal(isSafeHttpUrl('https://github.com/codecrafters'), true);
  assert.equal(isSafeHttpUrl('http://example.com'), true);
  assert.equal(isSafeHttpUrl(''), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl('data:text/html,<h1>x</h1>'), false);
});

test('contact form rejects missing required fields and accepts valid enquiries', () => {
  const invalid = validateContactForm({ name: 'A', email: 'bad', subject: 'Hi', message: 'Short' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Atharv Patil',
    email: 'atharv@example.com',
    phone: '9518396964',
    subject: 'Custom ERP Enquiry',
    message: 'We need a custom web application and ERP workflow for our regional operations.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('internship form validates student fields and track selection', () => {
  const missing = validateInternshipForm({
    fullName: '',
    email: 'student@college.edu',
    phone: '999',
    college: '',
    duration: '',
    track: '',
  });
  assert.equal(missing.valid, false);
  assert.ok(missing.errors.fullName);
  assert.ok(missing.errors.phone);
  assert.ok(missing.errors.college);
  assert.ok(missing.errors.duration);
  assert.ok(missing.errors.track);

  const ok = validateInternshipForm({
    fullName: 'Rohan Deshmukh',
    email: 'rohan@student.in',
    phone: '9876543210',
    college: 'Bharati Vidyapeeth Institute of Management, Kolhapur',
    duration: '6 Months',
    track: 'Elective Track — Java & Spring Boot',
  });
  assert.equal(ok.valid, true);
});

test('careers form validates introduction length and portfolio protocol', () => {
  const unsafe = validateCareersForm({
    fullName: 'Sneha Kulkarni',
    email: 'sneha@dev.in',
    phone: '9876543210',
    roleFocus: 'Frontend Engineering (React / Angular)',
    portfolioUrl: 'javascript:void(0)',
    introduction: 'Too brief',
  });
  assert.equal(unsafe.valid, false);
  assert.ok(unsafe.errors.portfolioUrl);
  assert.ok(unsafe.errors.introduction);

  const safe = validateCareersForm({
    fullName: 'Sneha Kulkarni',
    email: 'sneha@dev.in',
    phone: '9876543210',
    roleFocus: 'Frontend Engineering (React / Angular)',
    portfolioUrl: 'https://github.com/snehak',
    resumeFileName: 'sneha-kulkarni-cv.pdf',
    introduction: 'React and TypeScript engineer focused on clean operational interfaces and responsive web apps.',
  });
  assert.equal(safe.valid, true);
});
