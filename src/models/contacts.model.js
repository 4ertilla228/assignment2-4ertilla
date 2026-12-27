const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');

const FILE = path.join(__dirname, '..', '..', 'data', 'contacts.json');
const GROUPS = ['family', 'friends', 'work'];

async function writeAll(contacts) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(contacts, null, 2));
}

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf-8'));
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
    await writeAll([]);
    return [];
  }
}

function pick(body) {
  const data = {};
  for (const key of ['name', 'email', 'phone', 'group']) {
    if (body[key] !== undefined) data[key] = body[key];
  }
  return data;
}

function validate(body, partial) {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return ['request body must be a JSON object'];
  }
  const errors = [];
  const { name, email, phone, group } = body;

  if (name === undefined) {
    if (!partial) errors.push('name is required');
  } else if (typeof name !== 'string' || name.trim() === '') {
    errors.push('name must be a non-empty string');
  }

  if (email === undefined) {
    if (!partial) errors.push('email is required');
  } else if (typeof email !== 'string' || !email.includes('@')) {
    errors.push('email must be a string containing "@"');
  }

  if (phone !== undefined && typeof phone !== 'string') {
    errors.push('phone must be a string');
  }

  if (group !== undefined && !GROUPS.includes(group)) {
    errors.push(`group must be one of: ${GROUPS.join(', ')}`);
  }
  return errors;
}

const validateFull = (body) => validate(body, false);
const validatePartial = (body) => validate(body, true);

async function findAll(group) {
  const contacts = await readAll();
  if (group === undefined) return contacts;
  const wanted = String(group).toLowerCase();
  return contacts.filter((c) => c.group && c.group.toLowerCase() === wanted);
}

async function findById(id) {
  const contacts = await readAll();
  return contacts.find((c) => c.id === id) || null;
}

async function create(body) {
  const now = new Date().toISOString();
  const contact = { id: crypto.randomUUID(), ...pick(body), createdAt: now, updatedAt: now };
  const contacts = await readAll();
  contacts.push(contact);
  await writeAll(contacts);
  return contact;
}

async function replace(id, body) {
  const contacts = await readAll();
  const index = contacts.findIndex((c) => c.id === id);
  if (index === -1) return null;
  const old = contacts[index];
  contacts[index] = { id, ...pick(body), createdAt: old.createdAt, updatedAt: new Date().toISOString() };
  await writeAll(contacts);
  return contacts[index];
}

async function update(id, body) {
  const contacts = await readAll();
  const index = contacts.findIndex((c) => c.id === id);
  if (index === -1) return null;
  contacts[index] = { ...contacts[index], ...pick(body), updatedAt: new Date().toISOString() };
  await writeAll(contacts);
  return contacts[index];
}

async function remove(id) {
  const contacts = await readAll();
  const index = contacts.findIndex((c) => c.id === id);
  if (index === -1) return false;
  contacts.splice(index, 1);
  await writeAll(contacts);
  return true;
}

module.exports = { validateFull, validatePartial, findAll, findById, create, replace, update, remove };