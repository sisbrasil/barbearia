
import { Service } from './types';

// IMPORTANT: Replace with your barbershop's real WhatsApp number including country code (e.g., 55 for Brazil)
export const BARBERSHOP_PHONE_NUMBER = '5511912345678';

// URL for the radio stream. You can replace this with your preferred stream.
export const RADIO_STREAM_URL = 'https://stream.zeno.fm/gqvvvaqtdiauv';


export const SERVICES: Service[] = [
  {
    id: 1,
    name: 'Corte de Cabelo',
    price: 50,
    duration: 45,
    description: 'Corte moderno ou clássico, finalizado com os melhores produtos do mercado.'
  },
  {
    id: 2,
    name: 'Barba Terapia',
    price: 40,
    duration: 30,
    description: 'Modelagem de barba com toalha quente, massagem e produtos especiais.'
  },
  {
    id: 3,
    name: 'Corte & Barba',
    price: 85,
    duration: 75,
    description: 'O pacote completo para um visual impecável, combinando corte e barba terapia.'
  },
  {
    id: 4,
    name: 'Pezinho',
    price: 20,
    duration: 15,
    description: 'Acabamento profissional para manter o corte em dia.'
  },
];

export const TIME_SLOTS: string[] = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00'
];