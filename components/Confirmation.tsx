
import React, { useState } from 'react';
import { Service, Appointment } from '../types';
import { BARBERSHOP_PHONE_NUMBER } from '../constants';

interface ConfirmationProps {
    service: Service;
    date: Date;
    time: string;
    clientName: string;
    onReset: () => void;
    onAppointmentBooked: (appointment: Omit<Appointment, 'id'>) => void;
}

const WhatsAppIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.613-1.476l-6.273 1.688zm7.412-8.981c-.379 1.353 2.051 3.515 3.431 2.132.89-1.392-.713-3.03-1.549-1.691-.502.823-1.465.135-1.882-.441z" /></svg>;


const Confirmation: React.FC<ConfirmationProps> = ({ service, date, time, clientName, onReset, onAppointmentBooked }) => {
    const [isConfirmed, setIsConfirmed] = useState(false);

    const formattedDate = date.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
    });

    const formattedPrice = `R$${service.price.toFixed(2).replace('.', ',')}`;

    const message = encodeURIComponent(
        `Olá! Meu nome é *${clientName}*.\n\nGostaria de agendar o serviço *${service.name}* para *${formattedDate}* às *${time}*.\n\nValor: ${formattedPrice}\n\nObrigado!`
    );

    const whatsappUrl = `https://wa.me/${BARBERSHOP_PHONE_NUMBER}?text=${message}`;
    
    const handleWhatsAppClick = () => {
        if (isConfirmed) return;

        onAppointmentBooked({
            clientName,
            service,
            date: date.toISOString(),
            time,
        });
        
        setIsConfirmed(true);
        window.open(whatsappUrl, '_blank');
    };

    return (
        <div className="animate-fade-in-up text-center">
            {isConfirmed ? (
                <>
                    <h2 className="text-3xl font-bold mb-4 text-green-600 dark:text-green-400">Agendamento Salvo!</h2>
                    <p className="text-slate-600 dark:text-slate-300 mb-8">
                        Sua mensagem no WhatsApp foi aberta em uma nova aba. Por favor, envie a mensagem para finalizar seu agendamento.
                    </p>
                </>
            ) : (
                 <>
                    <h2 className="text-3xl font-bold mb-4 text-slate-800 dark:text-white">Confirme seu Agendamento</h2>
                    <p className="text-slate-600 dark:text-slate-300 mb-8">Revise os detalhes abaixo e confirme seu horário via WhatsApp.</p>
                </>
            )}
            
            <div className="bg-slate-100/50 dark:bg-slate-700/50 p-6 rounded-lg border border-slate-300 dark:border-slate-600 text-left space-y-4 mb-8">
                <div>
                    <span className="text-slate-500 dark:text-slate-400 text-sm">Cliente:</span>
                    <p className="text-slate-800 dark:text-white text-xl font-semibold">{clientName}</p>
                </div>
                <div>
                    <span className="text-slate-500 dark:text-slate-400 text-sm">Serviço:</span>
                    <p className="text-amber-600 dark:text-amber-400 text-xl font-semibold">{service.name}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <span className="text-slate-500 dark:text-slate-400 text-sm">Data:</span>
                        <p className="text-slate-800 dark:text-white text-lg">{formattedDate}</p>
                    </div>
                    <div>
                        <span className="text-slate-500 dark:text-slate-400 text-sm">Hora:</span>
                        <p className="text-slate-800 dark:text-white text-lg">{time}</p>
                    </div>
                </div>
                 <div>
                    <span className="text-slate-500 dark:text-slate-400 text-sm">Preço:</span>
                    <p className="text-slate-800 dark:text-white text-lg font-bold">{formattedPrice}</p>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                 <button
                    onClick={onReset}
                    disabled={isConfirmed}
                    className="w-full sm:w-auto py-3 px-6 rounded-lg bg-slate-300 hover:bg-slate-400 dark:bg-slate-600 dark:hover:bg-slate-500 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Alterar Horário
                </button>
                <button
                    onClick={handleWhatsAppClick}
                    disabled={isConfirmed}
                    className="w-full sm:w-auto inline-flex items-center justify-center py-3 px-6 rounded-lg bg-green-500 hover:bg-green-600 text-white font-bold transition-all duration-300 text-lg shadow-lg hover:shadow-green-500/50 disabled:bg-green-700 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    <WhatsAppIcon />
                    {isConfirmed ? 'Mensagem Aberta!' : 'Agendar via WhatsApp'}
                </button>
            </div>
        </div>
    );
};

export default Confirmation;
