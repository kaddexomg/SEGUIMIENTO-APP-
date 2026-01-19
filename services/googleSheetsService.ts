
import { Client, PortabilityStatus } from '../types';

// ID de la hoja de cálculo Movistar
const SPREADSHEET_ID = '1G-gdOtzreHCknpYdB-jnZluAnfYO1IYGJUZ6KsLzWg0';
const RANGE = 'Sheet1!A2:E100'; // Columnas: Nombre, Teléfono, Promo, Ventana, Estado

export const fetchSheetData = async (accessToken: string): Promise<Client[]> => {
  try {
    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${RANGE}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Error al conectar con Sheets: ${response.statusText}`);
    }

    const data = await response.json();
    const rows = data.values || [];

    return rows.map((row: any[], index: number) => {
      const promo = row[2] || '$0';
      const windowTime = row[3] || 'Pendiente';
      
      return {
        id: `client-${index + 1}`,
        name: row[0] || 'Sin Nombre',
        phone: row[1] || '',
        promotion: promo,
        window: windowTime,
        // Adaptadores para la UI existente
        equipment: `Plan ${promo}`,
        deadline: `Ventana ${windowTime}`,
        amount: parseFloat(promo.replace('$', '')) || 0,
        status: mapStatus(row[4] || 'PENDIENTE'),
        branch: 'Sucursal Digital',
        lastContact: undefined
      };
    });
  } catch (error) {
    console.error('Sheets Service Error:', error);
    throw error;
  }
};

const mapStatus = (rawStatus: string): PortabilityStatus => {
  const s = rawStatus.toUpperCase();
  if (s.includes('RIESGO')) return PortabilityStatus.AT_RISK;
  if (s.includes('OK') || s.includes('CONFIR')) return PortabilityStatus.CONFIRMED;
  if (s.includes('LISTO') || s.includes('COMPLE')) return PortabilityStatus.COMPLETED;
  return PortabilityStatus.PENDING;
};
