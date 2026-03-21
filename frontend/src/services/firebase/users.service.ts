import { collection, getDocs, doc, getDoc, query, orderBy } from 'firebase/firestore';
import { db } from './config';
import type { User } from '@models/User';

const COLLECTION = 'users';

export const getAllUsers = async (): Promise<User[]> => {
  const q = query(collection(db, COLLECTION), orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ uid: doc.id, ...doc.data() } as User));
};

export const getUserById = async (uid: string): Promise<User | null> => {
  const docSnap = await getDoc(doc(db, COLLECTION, uid));
  if (!docSnap.exists()) return null;
  return { uid: docSnap.id, ...docSnap.data() } as User;
};
