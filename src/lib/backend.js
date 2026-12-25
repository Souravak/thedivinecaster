// Every call to Firebase and EmailJS goes through this file.
// The Firebase web config is public by design. Access is decided by firestore.rules.
const firebaseConfig = {
  apiKey: 'AIzaSyCvafXWcjByZCRfX9G4hfU1RZ0vU84sKFM',
  authDomain: 'thedivinecaster-877cc.firebaseapp.com',
  projectId: 'thedivinecaster-877cc',
  storageBucket: 'thedivinecaster-877cc.appspot.com',
  messagingSenderId: '293556884205',
  appId: '1:293556884205:web:927adc85f21909063572e4',
};

let app;
const getApp = async () => {
  app ??= import('firebase/app').then(({ initializeApp }) => initializeApp(firebaseConfig));
  return app;
};

const store = async () => {
  const [lite, instance] = await Promise.all([import('firebase/firestore/lite'), getApp()]);
  return { ...lite, db: lite.getFirestore(instance) };
};

let authPromise;
const auth = () => {
  authPromise ??= Promise.all([import('firebase/auth'), getApp()]).then(([sdk, instance]) => ({
    ...sdk,
    // Memory only: closing or refreshing the page always signs out.
    auth: sdk.initializeAuth(instance, { persistence: sdk.inMemoryPersistence }),
  }));
  return authPromise;
};

export async function readDoc(collection, id) {
  const { db, doc, getDoc } = await store();
  const snapshot = await getDoc(doc(db, collection, id));
  return snapshot.exists() ? snapshot.data() : null;
}

export async function readAll(collection) {
  const { db, collection: col, getDocs } = await store();
  const snapshot = await getDocs(col(db, collection));
  return snapshot.docs.map((d) => ({ id: d.id, data: d.data() }));
}

export async function updateFields(collection, id, data) {
  const { db, doc, updateDoc } = await store();
  await updateDoc(doc(db, collection, id), data);
}

export async function writeDoc(collection, id, data) {
  const { db, doc, setDoc } = await store();
  await setDoc(doc(db, collection, id), data);
}

// Takes the next number and saves the link under it in one step, so the two can never disagree.
export async function addVideo(docId, link) {
  const { db, doc, runTransaction } = await store();
  return runTransaction(db, async (tx) => {
    const countRef = doc(db, 'videolink', 'count');
    const current = await tx.get(countRef);
    const next = (Number(current.data()?.count) || 0) + 1;
    tx.set(countRef, { count: next });
    tx.set(doc(db, 'videolink', docId), { [next]: link }, { merge: true });
    return next;
  });
}

export async function signIn(email, password) {
  const sdk = await auth();
  const { user } = await sdk.signInWithEmailAndPassword(sdk.auth, email, password);
  return { email: user.email };
}

export async function signOut() {
  const sdk = await auth();
  await sdk.signOut(sdk.auth);
}

export async function sendContact(form) {
  const { default: emailjs } = await import('@emailjs/browser');
  return emailjs.sendForm('service_plf4j0k', 'template_8bsg8gk', form, { publicKey: 'XI_R9T5Z7O3tdWEUo' });
}
