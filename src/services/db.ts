import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  setDoc, 
  addDoc, 
  query, 
  where,
  orderBy
} from 'firebase/firestore';
import { db } from './firebase';
import { 
  seedPracticeAreas, 
  seedFAQ, 
  seedCategories, 
  seedPosts, 
  seedSettings
} from './seedData';
import type {
  PracticeArea,
  FAQItem,
  BlogPost,
  GeneralSettings
} from './seedData';

export type { PracticeArea, FAQItem, BlogPost, GeneralSettings };

// Estado global para verificar se estamos rodando em modo Demo Offline
let isOfflineDemo = false;

export function setOfflineDemoMode(value: boolean) {
  isOfflineDemo = value;
}

export function getOfflineDemoStatus() {
  return isOfflineDemo;
}

// Helper para executar chamadas com fallback para dados locais
async function safeFirestoreCall<T>(firestorePromise: Promise<T>, fallbackData: T): Promise<T> {
  if (isOfflineDemo) {
    return fallbackData;
  }
  try {
    return await firestorePromise;
  } catch (error: any) {
    console.warn("Firebase Firestore não responde ou não está ativo no console. Usando dados locais de demonstração.", error);
    isOfflineDemo = true;
    return fallbackData;
  }
}

// ----------------------------------------------------
// SETTINGS
// ----------------------------------------------------
export async function getGeneralSettings(): Promise<GeneralSettings> {
  const settingsDocRef = doc(db, 'settings', 'general');
  const firestoreCall = getDoc(settingsDocRef).then(snapshot => {
    if (snapshot.exists()) {
      return snapshot.data() as GeneralSettings;
    } else {
      // Se a conexão funciona mas o doc não existe, tentamos criar ou retornamos seed
      return seedSettings;
    }
  });
  return safeFirestoreCall(firestoreCall, seedSettings);
}

export async function saveGeneralSettings(settings: GeneralSettings): Promise<void> {
  if (isOfflineDemo) {
    // Apenas atualiza na semente local em memória
    Object.assign(seedSettings, settings);
    return;
  }
  const settingsDocRef = doc(db, 'settings', 'general');
  await setDoc(settingsDocRef, settings);
}

// ----------------------------------------------------
// PRACTICE AREAS
// ----------------------------------------------------
export async function getPracticeAreas(): Promise<PracticeArea[]> {
  const collectionRef = collection(db, 'practice_areas');
  const firestoreCall = getDocs(collectionRef).then(snapshot => {
    if (snapshot.empty) return seedPracticeAreas;
    return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as PracticeArea));
  });
  return safeFirestoreCall(firestoreCall, seedPracticeAreas);
}

export async function getPracticeAreaById(id: string): Promise<PracticeArea | undefined> {
  const docRef = doc(db, 'practice_areas', id);
  const firestoreCall = getDoc(docRef).then(snapshot => {
    if (snapshot.exists()) {
      return { id: snapshot.id, ...snapshot.data() } as PracticeArea;
    }
    return seedPracticeAreas.find(area => area.id === id);
  });
  return safeFirestoreCall(firestoreCall, seedPracticeAreas.find(area => area.id === id));
}

export async function savePracticeArea(area: PracticeArea): Promise<void> {
  if (isOfflineDemo) {
    const idx = seedPracticeAreas.findIndex(a => a.id === area.id);
    if (idx > -1) seedPracticeAreas[idx] = area;
    else seedPracticeAreas.push(area);
    return;
  }
  const docRef = doc(db, 'practice_areas', area.id);
  await setDoc(docRef, area);
}

// ----------------------------------------------------
// FAQ
// ----------------------------------------------------
export async function getFAQs(): Promise<FAQItem[]> {
  const collectionRef = collection(db, 'faq');
  const firestoreCall = getDocs(collectionRef).then(snapshot => {
    if (snapshot.empty) return seedFAQ;
    return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as FAQItem));
  });
  return safeFirestoreCall(firestoreCall, seedFAQ);
}

export async function saveFAQ(faq: FAQItem): Promise<void> {
  if (isOfflineDemo) {
    const idx = seedFAQ.findIndex(f => f.id === faq.id);
    if (idx > -1) seedFAQ[idx] = faq;
    else seedFAQ.push(faq);
    return;
  }
  const docRef = doc(db, 'faq', faq.id);
  await setDoc(docRef, faq);
}

// ----------------------------------------------------
// BLOG CATEGORIES
// ----------------------------------------------------
export async function getCategories(): Promise<{ id: string; name: string }[]> {
  const collectionRef = collection(db, 'categories');
  const firestoreCall = getDocs(collectionRef).then(snapshot => {
    if (snapshot.empty) return seedCategories;
    return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as { id: string; name: string }));
  });
  return safeFirestoreCall(firestoreCall, seedCategories);
}

// ----------------------------------------------------
// BLOG POSTS
// ----------------------------------------------------
export async function getBlogPosts(): Promise<BlogPost[]> {
  const collectionRef = collection(db, 'posts');
  // Ordena por data de criação decrescente
  const q = query(collectionRef, orderBy('createdAt', 'desc'));
  const firestoreCall = getDocs(q).then(snapshot => {
    if (snapshot.empty) return seedPosts;
    return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as BlogPost));
  });
  return safeFirestoreCall(firestoreCall, seedPosts);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  if (isOfflineDemo) {
    return seedPosts.find(p => p.slug === slug);
  }
  try {
    const collectionRef = collection(db, 'posts');
    const q = query(collectionRef, where('slug', '==', slug));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      const d = snapshot.docs[0];
      return { id: d.id, ...d.data() } as BlogPost;
    }
    return seedPosts.find(p => p.slug === slug);
  } catch (e) {
    console.warn("Erro ao buscar post por slug, usando dados offline", e);
    isOfflineDemo = true;
    return seedPosts.find(p => p.slug === slug);
  }
}

export async function saveBlogPost(post: BlogPost): Promise<void> {
  if (isOfflineDemo) {
    const idx = seedPosts.findIndex(p => p.id === post.id);
    if (idx > -1) seedPosts[idx] = post;
    else seedPosts.push(post);
    return;
  }
  const docRef = doc(db, 'posts', post.id);
  await setDoc(docRef, post);
}

// ----------------------------------------------------
// CONTACTS AND LGPD FORM SUBMISSIONS
// ----------------------------------------------------
export interface ContactSubmission {
  name: string;
  email: string;
  phone: string;
  message: string;
  lgpdConsent: boolean;
  createdAt: string;
}

export async function submitContactForm(data: Omit<ContactSubmission, 'createdAt'>): Promise<void> {
  const submission = {
    ...data,
    createdAt: new Date().toISOString()
  };
  if (isOfflineDemo) {
    console.log("[Demo Offline] Formulário de Contato enviado:", submission);
    return;
  }
  const collectionRef = collection(db, 'contacts');
  await addDoc(collectionRef, submission);
}

export interface LgpdRequestSubmission {
  name: string;
  email: string;
  requestType: 'delete' | 'access' | 'rectify';
  message: string;
  lgpdConsent: boolean;
  createdAt: string;
}

export async function submitLgpdRequest(data: Omit<LgpdRequestSubmission, 'createdAt'>): Promise<void> {
  const submission = {
    ...data,
    createdAt: new Date().toISOString()
  };
  if (isOfflineDemo) {
    console.log("[Demo Offline] Solicitação LGPD enviada:", submission);
    return;
  }
  const collectionRef = collection(db, 'lgpd_requests');
  await addDoc(collectionRef, submission);
}

// ----------------------------------------------------
// SEED DATABASE ON DEMAND (Ex: Chamado ao criar primeiro Admin)
// ----------------------------------------------------
export async function seedDatabase(): Promise<void> {
  if (isOfflineDemo) return;
  try {
    // 1. Salvar configurações gerais
    await saveGeneralSettings(seedSettings);

    // 2. Salvar áreas de atuação
    for (const area of seedPracticeAreas) {
      await savePracticeArea(area);
    }

    // 3. Salvar FAQs
    for (const faq of seedFAQ) {
      await saveFAQ(faq);
    }

    // 4. Salvar Categorias
    for (const cat of seedCategories) {
      await setDoc(doc(db, 'categories', cat.id), cat);
    }

    // 5. Salvar Posts
    for (const post of seedPosts) {
      await saveBlogPost(post);
    }
    
    console.log("Banco de dados semeado com sucesso no Firestore!");
  } catch (error) {
    console.error("Erro ao semear banco de dados:", error);
    throw error;
  }
}
