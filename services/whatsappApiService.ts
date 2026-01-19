
import { WhatsAppConfig, WhatsAppTemplate } from '../types';

export const sendOfficialWhatsAppMessage = async (
  config: WhatsAppConfig,
  to: string,
  templateName: string,
  parameters: string[]
): Promise<boolean> => {
  if (!config.accessToken || !config.phoneNumberId) {
    console.error('WhatsApp API credentials missing');
    return false;
  }

  const cleanPhone = to.replace(/\D/g, '');
  const url = `https://graph.facebook.com/v17.0/${config.phoneNumberId}/messages`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${config.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: cleanPhone,
        type: 'template',
        template: {
          name: templateName,
          language: { code: 'es' },
          components: [
            {
              type: 'body',
              parameters: parameters.map(p => ({ type: 'text', text: p })),
            },
          ],
        },
      }),
    });

    return response.ok;
  } catch (error) {
    console.error('Error sending Official WhatsApp Message:', error);
    return false;
  }
};
