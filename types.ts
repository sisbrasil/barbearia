export interface Service {
  id: number;
  name: string;
  price: number;
  duration: number; // in minutes
  description: string;
}

export interface Appointment {
  id: string;
  clientName: string;
  service: Service;
  date: string; // Stored as ISO string
  time: string;
}
