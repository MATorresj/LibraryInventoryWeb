export const getUserAssignmentTemplate = (
  userName: string,
  bookTitle: string,
  bookAuthor: string,
  adminName: string
): string => `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f8fafc; line-height: 1.6;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff;">
        <div style="text-align: center; padding: 30px 0; background: linear-gradient(135deg, #5EC9FF 0%, #2B6CB0 100%); border-radius: 12px; margin-bottom: 30px; color: white;">
            <h1 style="margin: 0; font-size: 28px; font-weight: 600;">&#128218; ¡Nuevo Libro Asignado!</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9; font-size: 16px;">Sistema de Biblioteca Digital</p>
        </div>
        <div style="text-align: center; margin-bottom: 25px;">
            <h2 style="color: #2d3748; margin: 0 0 10px 0; font-size: 24px; font-weight: 500;">Hola ${userName} &#128075;</h2>
            <p style="color: #4a5568; margin: 0; font-size: 16px;">Te informamos que tienes un nuevo libro esperándote:</p>
        </div>
        <div style="background-color: #f7fafc; padding: 25px; border-radius: 12px; border: 1px solid #e2e8f0; box-shadow: 0 2px 4px rgba(0,0,0,0.05); margin: 25px 0;">
            <div style="background-color: white; padding: 20px; border-radius: 8px; border-left: 4px solid #5EC9FF;">
                <div style="text-align: center; margin-bottom: 15px;">
                    <span style="display: inline-block; background-color: #e3f2fd; color: #1976d2; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; margin-bottom: 8px;">T&Iacute;TULO</span>
                    <p style="margin: 0; color: #2d3748; font-size: 16px; font-weight: 500;">${bookTitle}</p>
                </div>
                <div style="text-align: center; margin-bottom: 15px;">
                    <span style="display: inline-block; background-color: #f3e5f5; color: #7b1fa2; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; margin-bottom: 8px;">AUTOR</span>
                    <p style="margin: 0; color: #2d3748; font-size: 16px;">${bookAuthor}</p>
                </div>
                <div style="text-align: center;">
                    <span style="display: inline-block; background-color: #e8f5e8; color: #388e3c; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; margin-bottom: 8px;">ASIGNADO POR</span>
                    <p style="margin: 0; color: #2d3748; font-size: 16px;">${adminName}</p>
                </div>
            </div>
        </div>
        <div style="background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%); padding: 20px; border-radius: 12px; text-align: center; margin: 25px 0;">
            <h3 style="margin: 0 0 10px 0; color: #e65100; font-size: 18px;">&#127775; ¡Disfruta tu lectura! &#127775;</h3>
            <p style="margin: 0; color: #bf360c; font-size: 14px; font-style: italic;">Que este libro enriquezca tu conocimiento y fortalezca tu fe</p>
        </div>
        <div style="margin-top: 40px; padding-top: 30px; border-top: 2px solid #e2e8f0; text-align: center;">
            <p style="margin: 0 0 5px 0; color: #2d3748; font-weight: 600; font-size: 16px;">Iglesia Hermanos en Cristo Bello</p>
            <p style="margin: 0; color: #718096; font-size: 14px;">Sistema de Biblioteca Digital</p>
        </div>
    </div>
</body>
</html>`;

export const getAdminAssignmentTemplate = (
  adminName: string,
  userName: string,
  userEmail: string,
  bookTitle: string,
  bookAuthor: string
): string => `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f8fafc; line-height: 1.6;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff;">
        <div style="text-align: center; padding: 30px 0; background: linear-gradient(135deg, #2196F3 0%, #42A5F5 100%); border-radius: 12px; margin-bottom: 30px; color: white;">
            <h1 style="margin: 0; font-size: 28px; font-weight: 600;">&#9989; Confirmaci&oacute;n de Asignaci&oacute;n</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9; font-size: 16px;">Sistema de Biblioteca Digital</p>
        </div>
        <div style="text-align: center; margin-bottom: 25px;">
            <h2 style="color: #2d3748; margin: 0 0 10px 0; font-size: 24px;">Hola ${adminName} &#128075;</h2>
            <p style="color: #4a5568; margin: 0; font-size: 16px;">Se ha asignado exitosamente el libro:</p>
        </div>
        <div style="background-color: #e3f2fd; padding: 25px; border-radius: 12px; margin: 20px 0; border-left: 4px solid #2196F3; text-align: center;">
            <div style="margin-bottom: 15px;">
                <span style="display: inline-block; background-color: #1976d2; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px;">T&Iacute;TULO</span>
                <p style="margin: 5px 0 0; color: #2d3748; font-size: 16px; font-weight: 500;">${bookTitle}</p>
            </div>
            <div style="margin-bottom: 15px;">
                <span style="display: inline-block; background-color: #7b1fa2; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px;">AUTOR</span>
                <p style="margin: 5px 0 0; color: #2d3748; font-size: 16px;">${bookAuthor}</p>
            </div>
            <div style="margin-bottom: 15px;">
                <span style="display: inline-block; background-color: #388e3c; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px;">USUARIO</span>
                <p style="margin: 5px 0 0; color: #2d3748; font-size: 16px;">${userName}</p>
            </div>
            <div>
                <span style="display: inline-block; background-color: #e65100; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px;">EMAIL</span>
                <p style="margin: 5px 0 0; color: #2d3748; font-size: 16px;">${userEmail}</p>
            </div>
        </div>
        <div style="margin-top: 40px; padding-top: 30px; border-top: 2px solid #e2e8f0; text-align: center;">
            <p style="margin: 0 0 5px 0; color: #2d3748; font-weight: 600;">Iglesia Hermanos en Cristo Bello</p>
            <p style="margin: 0; color: #718096; font-size: 14px;">Sistema de Biblioteca Digital</p>
        </div>
    </div>
</body>
</html>`;

export const getReminderTemplate = (
  userName: string,
  bookTitle: string,
  bookAuthor: string,
  expirationDate: string,
  daysOverdue: string
): string => {
  const isOverdue = daysOverdue.includes('Vencido');
  const isToday = daysOverdue.includes('hoy');
  const headerColor = isOverdue ? '#f44336' : isToday ? '#ff9800' : '#4caf50';
  const statusIcon = isOverdue ? '&#128680;' : isToday ? '&#9888;&#65039;' : '&#128218;';
  const urgencyLevel = isOverdue ? 'URGENTE' : isToday ? 'HOY' : 'RECORDATORIO';

  return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f8fafc; line-height: 1.6;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff;">
        <div style="text-align: center; padding: 30px 0; background: linear-gradient(135deg, ${headerColor} 0%, ${headerColor}cc 100%); border-radius: 12px; margin-bottom: 30px; color: white;">
            <h1 style="margin: 0; font-size: 28px; font-weight: 600;">${statusIcon} Recordatorio de Devoluci&oacute;n</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9; font-size: 16px;">Sistema de Biblioteca Digital</p>
        </div>
        <div style="text-align: center; margin-bottom: 25px;">
            <h2 style="color: #2d3748; margin: 0 0 10px 0; font-size: 24px;">Hola ${userName} &#128075;</h2>
            <p style="color: #4a5568; margin: 0; font-size: 16px;">Te recordamos sobre la devoluci&oacute;n del siguiente libro:</p>
        </div>
        <div style="background-color: #f7fafc; padding: 25px; border-radius: 12px; border: 1px solid #e2e8f0; margin: 25px 0;">
            <div style="background-color: white; padding: 20px; border-radius: 8px; border-left: 4px solid ${headerColor};">
                <div style="text-align: center; margin-bottom: 15px;">
                    <span style="display: inline-block; background-color: #e3f2fd; color: #1976d2; padding: 4px 12px; border-radius: 20px; font-size: 12px;">T&Iacute;TULO</span>
                    <p style="margin: 5px 0 0; color: #2d3748; font-size: 16px; font-weight: 500;">${bookTitle}</p>
                </div>
                <div style="text-align: center; margin-bottom: 15px;">
                    <span style="display: inline-block; background-color: #f3e5f5; color: #7b1fa2; padding: 4px 12px; border-radius: 20px; font-size: 12px;">AUTOR</span>
                    <p style="margin: 5px 0 0; color: #2d3748; font-size: 16px;">${bookAuthor}</p>
                </div>
                <div style="text-align: center;">
                    <span style="display: inline-block; background-color: #fff3e0; color: #ef6c00; padding: 4px 12px; border-radius: 20px; font-size: 12px;">FECHA DEVOLUCI&Oacute;N</span>
                    <p style="margin: 5px 0 0; color: #2d3748; font-size: 16px; font-weight: 500;">${expirationDate}</p>
                </div>
            </div>
        </div>
        <div style="background-color: ${headerColor}15; padding: 20px; border-radius: 12px; text-align: center; margin: 25px 0; border: 2px solid ${headerColor}44;">
            <h3 style="margin: 0 0 10px 0; color: ${headerColor}; font-size: 18px;">${statusIcon} Estado: ${daysOverdue}</h3>
            <p style="margin: 0; color: #555; font-size: 14px;">Nivel de prioridad: ${urgencyLevel}</p>
        </div>
        <div style="background-color: #f0f4f8; padding: 20px; border-radius: 12px; text-align: center; margin: 25px 0;">
            <p style="margin: 0 0 10px 0; color: #2d3748; font-size: 16px; font-weight: 500;">Por favor, devuelve el libro a la mayor brevedad posible.</p>
            <p style="margin: 0; color: #4a5568; font-size: 14px;">Si ya lo devolviste, puedes ignorar este mensaje.</p>
        </div>
        <div style="margin-top: 40px; padding-top: 30px; border-top: 2px solid #e2e8f0; text-align: center;">
            <p style="margin: 0 0 5px 0; color: #2d3748; font-weight: 600;">Iglesia Hermanos en Cristo Bello</p>
            <p style="margin: 0; color: #718096; font-size: 14px;">Sistema de Biblioteca Digital</p>
        </div>
    </div>
</body>
</html>`;
};
