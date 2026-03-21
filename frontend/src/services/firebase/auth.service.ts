import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
} from 'firebase/firestore';
import { auth, db } from './config';
import type { User } from '@models/User';

const googleProvider = new GoogleAuthProvider();

export const loginWithEmail = async (email: string, password: string): Promise<User> => {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const user = await getUserFromFirestore(credential.user.uid);
  if (!user) throw new Error('Usuario no encontrado en la base de datos');
  return user;
};

export const registerWithEmail = async (
  email: string,
  password: string,
  name: string,
  role: 'admin' | 'usuario'
): Promise<User> => {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const newUser: User = {
    uid: credential.user.uid,
    name,
    email,
    role,
  };
  await setDoc(doc(db, 'users', credential.user.uid), newUser);
  return newUser;
};

export const loginWithGoogle = async (): Promise<User> => {
  const credential = await signInWithPopup(auth, googleProvider);
  let user = await getUserFromFirestore(credential.user.uid);

  if (!user) {
    user = {
      uid: credential.user.uid,
      name: credential.user.displayName || 'Usuario',
      email: credential.user.email || '',
      role: 'usuario',
    };
    await setDoc(doc(db, 'users', credential.user.uid), user);
  }

  return user;
};

export const logout = async (): Promise<void> => {
  await signOut(auth);
};

export const resetPassword = async (email: string): Promise<void> => {
  await sendPasswordResetEmail(auth, email);
};

export const getUserFromFirestore = async (uid: string): Promise<User | null> => {
  const userDoc = await getDoc(doc(db, 'users', uid));
  if (!userDoc.exists()) return null;
  return userDoc.data() as User;
};

export const subscribeToAuthChanges = (
  callback: (firebaseUser: FirebaseUser | null) => void
) => {
  return onAuthStateChanged(auth, callback);
};
