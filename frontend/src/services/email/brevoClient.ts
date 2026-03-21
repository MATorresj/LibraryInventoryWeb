import axios from 'axios';

const BREVO_URL = 'https://api.brevo.com/v3/smtp/email';
const FROM_EMAIL = 'hermanosencristobello@gmail.com';
const FROM_NAME = 'Sistema de Biblioteca';

const getApiKey = (): string | null => {
  const key = import.meta.env.VITE_BREVO_API_KEY;
  if (!key || key === 'TU_API_KEY_DE_BREVO_AQUI') return null;
  return key;
};

export const isEmailEnabled = (): boolean => !!getApiKey();

export const sendBrevoEmail = async (
  toEmail: string,
  toName: string,
  subject: string,
  htmlContent: string
): Promise<void> => {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.log('[Email DEMO] Para:', toEmail, '| Asunto:', subject);
    return;
  }

  await axios.post(
    BREVO_URL,
    {
      sender: { email: FROM_EMAIL, name: FROM_NAME },
      to: [{ email: toEmail, name: toName }],
      subject,
      htmlContent,
    },
    {
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
      },
    }
  );
};
