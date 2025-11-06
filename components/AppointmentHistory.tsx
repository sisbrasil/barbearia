
import React from 'react';
import { Appointment } from '../types';

interface AppointmentHistoryProps {
    appointments: Appointment[];
    onCancelAppointment: (id: string) => void;
}

interface AppointmentCardProps {
    appointment: Appointment;
    isFuture: boolean;
    onCancel: (id: string) => void;
}

const AppointmentCard: React.FC<AppointmentCardProps> = ({ appointment, isFuture, onCancel }) => {
    const appointmentDate = new Date(appointment.date);
    appointmentDate.setHours(Number(appointment.time.split(':')[0]));
    appointmentDate.setMinutes(Number(appointment.time.split(':')[1]));

    const formattedDate = appointmentDate.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
    });
    
    const handleCancel = () => {
        if (window.confirm(`Tem certeza que deseja cancelar o agendamento de "${appointment.service.name}" para ${formattedDate} às ${appointment.time}?`)) {
            onCancel(appointment.id);
        }
    }

    const now = new Date();
    const isWithin24Hours = isFuture && (appointmentDate.getTime() - now.getTime()) < 24 * 60 * 60 * 1000;

    const reminderMessage = encodeURIComponent(
        `Olá, *${appointment.clientName}*! Apenas um lembrete amigável sobre seu agendamento na Barbearia Imperial.\n\nServiço: *${appointment.service.name}*\nData: *${formattedDate}*\nHora: *${appointment.time}*\n\nEstamos ansiosos para recebê-lo!`
    );
    const whatsappReminderUrl = `https://wa.me/?text=${reminderMessage}`;


    return (
        <div className="bg-slate-100/50 dark:bg-slate-700/50 rounded-lg p-4 border border-slate-300 dark:border-slate-600 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
                <p className="text-amber-600 dark:text-amber-400 font-bold text-lg">{appointment.service.name}</p>
                <p className="text-slate-600 dark:text-slate-300"><span className="font-semibold">Cliente:</span> {appointment.clientName}</p>
                <p className="text-slate-600 dark:text-slate-300"><span className="font-semibold">Data:</span> {formattedDate}</p>
                <p className="text-slate-600 dark:text-slate-300"><span className="font-semibold">Hora:</span> {appointment.time}</p>
            </div>
            {isFuture && (
                 <div className="flex items-center gap-2 self-end sm:self-center w-full sm:w-auto">
                    {isWithin24Hours && (
                        <a
                            href={whatsappReminderUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold transition-colors duration-300"
                            aria-label={`Enviar lembrete para ${appointment.service.name}`}
                        >
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10 2a6 6 0 00-6 6v3.586l-1.707 1.707A1 1 0 003 15h14a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                           </svg>
                        </a>
                    )}
                    <button
                        onClick={handleCancel}
                        className="flex-grow sm:flex-grow-0 py-2 px-4 rounded-lg bg-red-600 hover:bg-red-500 text-white font-semibold transition-colors duration-300 text-sm"
                        aria-label={`Cancelar agendamento de ${appointment.service.name}`}
                    >
                        Cancelar
                    </button>
                 </div>
            )}
        </div>
    );
};

const AppointmentHistory: React.FC<AppointmentHistoryProps> = ({ appointments, onCancelAppointment }) => {
    const now = new Date();

    const futureAppointments = appointments
        .filter(app => new Date(`${app.date.slice(0,10)}T${app.time}`) > now)
        .sort((a, b) => new Date(`${a.date.slice(0,10)}T${a.time}`).getTime() - new Date(`${b.date.slice(0,10)}T${b.time}`).getTime());

    const pastAppointments = appointments
        .filter(app => new Date(`${app.date.slice(0,10)}T${app.time}`) <= now)
        .sort((a, b) => new Date(`${b.date.slice(0,10)}T${b.time}`).getTime() - new Date(`${a.date.slice(0,10)}T${a.time}`).getTime());

    return (
        <div className="animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center mb-6 text-slate-800 dark:text-white">Histórico de Agendamentos</h2>
            
            {appointments.length === 0 ? (
                 <p className="text-center text-slate-500 dark:text-slate-400">Nenhum agendamento encontrado.</p>
            ) : (
                <div className="space-y-12">
                    {futureAppointments.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-bold text-amber-600 dark:text-amber-500 mb-6 border-b-2 border-amber-600/30 dark:border-amber-500/30 pb-3 tracking-wide">Próximos Agendamentos</h3>
                            <div className="space-y-4">
                                {futureAppointments.map(app => <AppointmentCard key={app.id} appointment={app} isFuture={true} onCancel={onCancelAppointment} />)}
                            </div>
                        </section>
                    )}

                    {pastAppointments.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-bold text-slate-500 dark:text-slate-400 mb-6 border-b-2 border-slate-300 dark:border-slate-600/50 pb-3 tracking-wide">Agendamentos Passados</h3>
                            <div className="space-y-4">
                                {pastAppointments.map(app => <AppointmentCard key={app.id} appointment={app} isFuture={false} onCancel={() => {}} />)}
                            </div>
                        </section>
                    )}
                </div>
            )}
        </div>
    );
};

export default AppointmentHistory;
