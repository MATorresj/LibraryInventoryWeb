import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  Timestamp,
} from 'firebase/firestore';
import { db } from './config';
import type { Book, CreateBookInput, UpdateBookInput } from '@models/Book';

const COLLECTION = 'books';

export const getAllBooks = async (): Promise<Book[]> => {
  const snapshot = await getDocs(collection(db, COLLECTION));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Book));
};

export const getBookById = async (id: string): Promise<Book | null> => {
  const docSnap = await getDoc(doc(db, COLLECTION, id));
  if (!docSnap.exists()) return null;
  return { id: docSnap.id, ...docSnap.data() } as Book;
};

export const createBook = async (input: CreateBookInput): Promise<string> => {
  const bookData = {
    ...input,
    status: input.quantity > 0 ? 'Disponible' : 'No disponible',
    assignedTo: [],
    assignedWithNames: [],
    assignedToEmails: [],
    assignedDates: [],
    loanExpirationDates: [],
    createdDate: Timestamp.now(),
    lastEditedDate: Timestamp.now(),
  };
  const docRef = await addDoc(collection(db, COLLECTION), bookData);
  return docRef.id;
};

export const updateBook = async (id: string, input: UpdateBookInput): Promise<void> => {
  await updateDoc(doc(db, COLLECTION, id), {
    ...input,
    lastEditedDate: Timestamp.now(),
  });
};

export const deleteBook = async (id: string): Promise<void> => {
  await deleteDoc(doc(db, COLLECTION, id));
};

export const assignBookToUser = async (
  bookId: string,
  userId: string,
  userName: string,
  userEmail: string,
  expirationDays: number
): Promise<void> => {
  const book = await getBookById(bookId);
  if (!book) throw new Error('Libro no encontrado');
  if (book.quantity <= 0) throw new Error('No hay ejemplares disponibles');

  const now = Timestamp.now();
  const expirationDate = Timestamp.fromDate(
    new Date(Date.now() + expirationDays * 24 * 60 * 60 * 1000)
  );

  await updateDoc(doc(db, COLLECTION, bookId), {
    assignedTo: [...(book.assignedTo || []), userId],
    assignedWithNames: [...(book.assignedWithNames || []), userName],
    assignedToEmails: [...(book.assignedToEmails || []), userEmail],
    assignedDates: [...(book.assignedDates || []), now],
    loanExpirationDates: [...(book.loanExpirationDates || []), expirationDate],
    quantity: book.quantity - 1,
    status: book.quantity - 1 <= 0 ? 'No disponible' : 'Disponible',
    lastEditedDate: Timestamp.now(),
  });
};

export const unassignBookFromUser = async (bookId: string, userIndex: number): Promise<void> => {
  const book = await getBookById(bookId);
  if (!book) throw new Error('Libro no encontrado');

  const removeAtIndex = <T,>(arr: T[] | undefined, idx: number): T[] => {
    if (!arr) return [];
    return arr.filter((_, i) => i !== idx);
  };

  await updateDoc(doc(db, COLLECTION, bookId), {
    assignedTo: removeAtIndex(book.assignedTo, userIndex),
    assignedWithNames: removeAtIndex(book.assignedWithNames, userIndex),
    assignedToEmails: removeAtIndex(book.assignedToEmails, userIndex),
    assignedDates: removeAtIndex(book.assignedDates, userIndex),
    loanExpirationDates: removeAtIndex(book.loanExpirationDates, userIndex),
    quantity: book.quantity + 1,
    status: 'Disponible',
    lastEditedDate: Timestamp.now(),
  });
};
