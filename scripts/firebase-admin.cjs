// Runs only on your computer after a deploy. The key is ignored by git and must never be committed.
const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

initializeApp({ credential: cert(require('../src/serviceAccountKey.json')) });
module.exports = getFirestore();
