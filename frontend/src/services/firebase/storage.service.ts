const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export const uploadBookImage = async (file: File, bookId: string): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  formData.append('public_id', `${bookId}_${Date.now()}`);
  formData.append('folder', 'biblioteca-iglesia');

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) throw new Error('Error al subir imagen');

  const data = await res.json();
  return data.secure_url as string;
};

export const deleteBookImage = async (_imageUrl: string): Promise<void> => {
  // Cloudinary unsigned presets no permiten borrar desde el cliente.
  // Las imágenes huérfanas se pueden limpiar manualmente desde el dashboard.
};
