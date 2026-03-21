import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from './config';

export const uploadBookImage = async (file: File, bookId: string): Promise<string> => {
  const extension = file.name.split('.').pop();
  const storageRef = ref(storage, `book_images/${bookId}.${extension}`);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
};

export const deleteBookImage = async (imageUrl: string): Promise<void> => {
  try {
    const storageRef = ref(storage, imageUrl);
    await deleteObject(storageRef);
  } catch (error) {
    console.error('Error deleting image:', error);
  }
};
