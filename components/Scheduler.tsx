
import React, { useState, useEffect } from 'react';
import { Service } from '../types';
import { TIME_SLOTS } from '../constants';

interface SchedulerProps {
    service: Service;
    onConfirmSchedule: (date: Date, time: string, name: string) => void;
    onBack: () => void;
}

const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const CalendarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const ClockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;


const Scheduler: React.FC<SchedulerProps> = ({ service, onConfirmSchedule, onBack }) => {
    const [days, setDays] = useState<Date[]>([]);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [name, setName] = useState('');

    useEffect(() => {
        const today = new Date();
        const availableDays: Date[] = [];
        for (let i = 0; i < 7; i++) {
            const nextDay = new Date(today);
            nextDay.setDate(today.getDate() + i);
            availableDays.push(nextDay);
        }
        setDays(availableDays);
    }, []);

    const handleConfirmation = () => {
        if (selectedDate && selectedTime && name.trim()) {
            onConfirmSchedule(selectedDate, selectedTime, name.trim());
        }
    };
    
    const formatDate = (date: Date) => {
        return date.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit' }).replace('.', '').toUpperCase();
    }

    return (
        <div className="animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center mb-2 text-slate-800 dark:text-white">Escolha o Horário</h2>
            <p className="text-center text-amber-600 dark:text-amber-400 mb-6">{service.name}</p>

            <div className="mb-8">
                <h3 className="text-xl font-semibold mb-3 flex items-center"><UserIcon />Seu Nome</h3>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Digite seu nome completo"
                    className="w-full p-3 bg-slate-100 dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 dark:focus:ring-amber-400 focus:border-amber-500 dark:focus:border-amber-400 transition-colors placeholder:text-slate-500 dark:placeholder:text-slate-400"
                    aria-label="Seu Nome"
                    required
                />
            </div>

            <div className="mb-8">
                <h3 className="text-xl font-semibold mb-3 flex items-center"><CalendarIcon />Selecione o Dia</h3>
                <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
                    {days.map(day => (
                        <button 
                            key={day.toISOString()}
                            onClick={() => setSelectedDate(day)}
                            className={`p-2 rounded-lg transition-colors duration-200 text-center ${selectedDate?.toDateString() === day.toDateString() ? 'bg-amber-500 text-slate-900 font-bold' : 'bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600'}`}
                        >
                            <p className="font-semibold">{formatDate(day).split(' ')[0]}</p>
                            <p className="text-sm">{formatDate(day).split(' ')[1]}</p>
                        </button>
                    ))}
                </div>
            </div>

            {selectedDate && (
                <div className="animate-fade-in-up">
                    <h3 className="text-xl font-semibold mb-3 flex items-center"><ClockIcon />Selecione a Hora</h3>
                    <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2">
                        {TIME_SLOTS.map(time => (
                            <button
                                key={time}
                                onClick={() => setSelectedTime(time)}
                                className={`p-3 rounded-lg transition-colors duration-200 ${selectedTime === time ? 'bg-amber-500 text-slate-900 font-bold' : 'bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600'}`}
                            >
                                {time}
                            </button>
                        ))}
                    </div>
                </div>
            )}
            
            <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                <button 
                    onClick={onBack}
                    className="w-full sm:w-auto py-3 px-6 rounded-lg bg-slate-300 hover:bg-slate-400 dark:bg-slate-600 dark:hover:bg-slate-500 transition-colors duration-300"
                >
                    Voltar
                </button>
                <button
                    onClick={handleConfirmation}
                    disabled={!selectedDate || !selectedTime || !name.trim()}
                    className="w-full sm:w-auto py-3 px-6 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold transition-all duration-300 disabled:bg-slate-300 disabled:text-slate-500 dark:disabled:bg-slate-500 dark:disabled:cursor-not-allowed dark:disabled:text-slate-400"
                >
                    Confirmar Horário
                </button>
            </div>
        </div>
    );
};

export default Scheduler;
