import { sendBrevoEmail, isEmailEnabled } from './brevoClient';
import {
  getUserAssignmentTemplate,
  getAdminAssignmentTemplate,
  getReminderTemplate,
} from './emailTemplates';

export { isEmailEnabled };

export const sendBookAssignmentEmails = async (params: {
  adminEmail: string;
  adminName: string;
  userEmail: string;
  userName: string;
  bookTitle: string;
  bookAuthor: string;
}): Promise<void> => {
  const { adminEmail, adminName, userEmail, userName, bookTitle, bookAuthor } = params;

  // Email al usuario
  await sendBrevoEmail(
    userEmail,
    userName,
    `Te han asignado un libro: ${bookTitle}`,
    getUserAssignmentTemplate(userName, bookTitle, bookAuthor, adminName)
  );

  // Email al admin
  await sendBrevoEmail(
    adminEmail,
    adminName,
    `Libro asignado exitosamente: ${bookTitle}`,
    getAdminAssignmentTemplate(adminName, userName, userEmail, bookTitle, bookAuthor)
  );
};

export const sendOverdueReminderEmail = async (params: {
  userEmail: string;
  userName: string;
  bookTitle: string;
  bookAuthor: string;
  expirationDate: string;
  daysOverdue: string;
}): Promise<void> => {
  const { userEmail, userName, bookTitle, bookAuthor, expirationDate, daysOverdue } = params;

  await sendBrevoEmail(
    userEmail,
    userName,
    `Recordatorio: Devolución de libro - ${bookTitle}`,
    getReminderTemplate(userName, bookTitle, bookAuthor, expirationDate, daysOverdue)
  );
};
