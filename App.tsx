
import React, { useState, useMemo, useEffect } from 'react';
import { Service, Appointment } from './types';
import { SERVICES } from './constants';
import ServiceList from './components/ServiceList';
import Scheduler from './components/Scheduler';
import Confirmation from './components/Confirmation';
import AppointmentHistory from './components/AppointmentHistory';
import RadioPlayer from './components/RadioPlayer';

type Theme = 'light' | 'dark';

const backgroundImages = [
    'https://i.postimg.cc/YCjTyRXM/barber.jpg',
    'https://images.unsplash.com/photo-1536520002442-9979694b0124?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1622288432454-2075953b3164?q=80&w=1974&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1585749446330-e37a24c5de5a?q=80&w=2070&auto=format&fit=crop',
];

const ScissorsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-amber-500 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.622,18.001c-1.259,0-2.28,1.021-2.28,2.28c0,1.259,1.021,2.28,2.28,2.28c1.259,0,2.28-1.021,2.28-2.28 C9.902,19.022,8.882,18.001,7.622,18.001z M7.622,21.561c-0.706,0-1.28-0.574-1.28-1.28s0.574-1.28,1.28-1.28 c0.706,0,1.28,0.574,1.28,1.28S8.328,21.561,7.622,21.561z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.33,1.442l-9.018,9.018l-1.69-1.69c-0.492-0.492-1.289-0.492-1.781,0l-1.396,1.396c-0.492-0.492-0.492,1.289,0,1.781 l1.69,1.69l-1.898,1.898C4.586,16.186,4.24,17.2,4.603,18.09c0.362,0.889,1.216,1.467,2.18,1.467c0.233,0,0.469-0.043,0.695-0.133 l1.898-0.759l1.411,1.411L18.807,11.1l-0.34-0.34L19.5,9.725l1.895-1.895c0.492-0.492,0.492-1.289,0-1.781l-1.396-1.396 c-0.492-0.492-1.289-0.492-1.781,0l-1.895,1.895l-0.963-0.963L18.33,1.442z M18.118,9.808l-5.698,5.698l-1.131-1.131l-1.69,1.69 l-0.943,0.377c-0.36,0.144-0.693,0.03-0.803-0.08c-0.109-0.109-0.15-0.404,0.02-0.743l0.72-1.385l-1.69-1.69l1.131-1.131 l8.31-8.31l0.424,0.424l-1.895,1.895l0.963,0.963l1.895-1.895l0.424,0.424l-1.895,1.895l-0.34,0.34L18.118,9.808z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.622,1.441c-1.259,0-2.28,1.021-2.28,2.28s1.021,2.28,2.28,2.28c1.259,0,2.28-1.021,2.28-2.28S8.882,1.441,7.622,1.441z M7.622,5c-0.706,0-1.28-0.574-1.28-1.28s0.574-1.28,1.28-1.28c0.706,0,1.28,0.574,1.28,1.28S8.328,5,7.622,5z" />
    </svg>
);

const HistoryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);


const App: React.FC = () => {
    const [selectedService, setSelectedService] = useState<Service | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [clientName, setClientName] = useState<string>('');
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [showHistory, setShowHistory] = useState(false);
    const [theme, setTheme] = useState<Theme>(() => {
        try {
            const storedTheme = localStorage.getItem('theme');
            return (storedTheme === 'light' || storedTheme === 'dark') ? storedTheme : 'dark';
        } catch {
            return 'dark';
        }
    });

    const backgroundImage = useMemo(() => backgroundImages[Math.floor(Math.random() * backgroundImages.length)], []);

    useEffect(() => {
        try {
            const storedAppointments = localStorage.getItem('appointments');
            if (storedAppointments) {
                setAppointments(JSON.parse(storedAppointments));
            }
        } catch (error) {
            console.error("Failed to load appointments from localStorage", error);
        }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem('theme', theme);
            if (theme === 'dark') {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
        } catch (error) {
            console.error("Failed to update theme", error);
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'));
    };

    const addAppointment = (newAppointmentData: Omit<Appointment, 'id'>) => {
        const newAppointment: Appointment = {
            ...newAppointmentData,
            id: Date.now().toString()
        };
        setAppointments(prev => {
            const updatedAppointments = [...prev, newAppointment];
            try {
                localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
            } catch (error) {
                console.error("Failed to save appointments to localStorage", error);
            }
            return updatedAppointments;
        });
    };
    
    const removeAppointment = (appointmentId: string) => {
        setAppointments(prev => {
            const updatedAppointments = prev.filter(app => app.id !== appointmentId);
            try {
                localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
            } catch (error) {
                console.error("Failed to update appointments in localStorage", error);
            }
            return updatedAppointments;
        });
    };


    const handleSelectService = (service: Service) => {
        setSelectedService(service);
        setShowHistory(false);
    };

    const handleConfirmSchedule = (date: Date, time: string, name: string) => {
        setSelectedDate(date);
        setSelectedTime(time);
        setClientName(name);
    };
    
    const handleBackToServices = () => {
        setSelectedService(null);
        setSelectedDate(null);
        setSelectedTime(null);
        setClientName('');
    };

    const handleBackToScheduler = () => {
        setSelectedDate(null);
        setSelectedTime(null);
    };
    
    const resetToHome = () => {
        handleBackToServices();
        setShowHistory(false);
    }

    const currentStep = useMemo(() => {
        if (!selectedService) return 1;
        if (!selectedTime) return 2;
        return 3;
    }, [selectedService, selectedTime]);

    return (
        <div 
            className="min-h-screen w-full bg-cover bg-center bg-no-repeat bg-fixed text-slate-800 dark:text-white"
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <div className="min-h-screen w-full bg-white/60 dark:bg-slate-900/80 backdrop-blur-sm flex flex-col items-center p-4 sm:p-6 lg:p-8">
                <header className="w-full max-w-4xl text-center mb-8 animate-fade-in relative">
                     <button 
                        onClick={toggleTheme} 
                        className="absolute top-0 right-0 p-2 rounded-full text-slate-500 hover:text-amber-500 hover:bg-slate-200/50 dark:text-slate-400 dark:hover:text-amber-400 dark:hover:bg-slate-700/50 transition-colors"
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                    </button>
                    <div className="flex justify-center items-center gap-4 mb-4">
                        <ScissorsIcon />
                        <div>
                            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-amber-600 dark:text-amber-400 tracking-wider cursor-pointer" onClick={resetToHome}>
                                Barbearia Imperial
                            </h1>
                            <p className="text-slate-600 dark:text-slate-300 text-lg md:text-xl tracking-widest">ESTILO & TRADIÇÃO</p>
                        </div>
                    </div>
                    <button onClick={() => setShowHistory(!showHistory)} className="flex items-center justify-center mx-auto py-2 px-4 rounded-lg bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 transition-colors">
                        <HistoryIcon />
                        {showHistory ? 'Fazer Novo Agendamento' : 'Ver Histórico'}
                    </button>
                </header>

                <main className="w-full max-w-4xl bg-white/30 dark:bg-slate-800/50 rounded-2xl shadow-2xl shadow-slate-950/50 p-6 md:p-10 backdrop-blur-sm border border-slate-300 dark:border-slate-700">
                    {showHistory ? (
                        <AppointmentHistory appointments={appointments} onCancelAppointment={removeAppointment} />
                    ) : (
                        <>
                            <div className="w-full mb-6">
                                <ol className="flex items-center w-full">
                                    {[1, 2, 3].map(step => (
                                        <li key={step} className={`flex w-full items-center ${step < 3 ? "after:content-[''] after:w-full after:h-1 after:border-b after:border-2 after:inline-block" : ""} ${step < currentStep ? 'after:border-amber-400' : 'after:border-slate-300 dark:after:border-slate-600'} ${step === currentStep ? 'text-amber-500 dark:text-amber-400' : step < currentStep ? 'text-amber-400' : 'text-slate-400 dark:text-slate-500'}`}>
                                            <span className={`flex items-center justify-center w-10 h-10 rounded-full text-lg shrink-0 border-2 ${step === currentStep ? 'bg-amber-400 text-slate-900 border-amber-400 font-bold' : step < currentStep ? 'bg-amber-400 text-slate-900 border-amber-400' : 'border-slate-300 dark:border-slate-600'}`}>
                                                {step}
                                            </span>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                            
                            {!selectedService ? (
                                <ServiceList services={SERVICES} onSelectService={handleSelectService} />
                            ) : !selectedTime ? (
                                <Scheduler 
                                    service={selectedService} 
                                    onConfirmSchedule={handleConfirmSchedule}
                                    onBack={handleBackToServices} 
                                />
                            ) : (
                                <Confirmation 
                                    service={selectedService} 
                                    date={selectedDate!} 
                                    time={selectedTime}
                                    clientName={clientName}
                                    onReset={handleBackToScheduler}
                                    onAppointmentBooked={addAppointment}
                                />
                            )}
                        </>
                    )}
                </main>
                <footer className="text-center mt-8 text-slate-500 dark:text-slate-400">
                    <p>&copy; {new Date().getFullYear()} Barbearia Imperial. Todos os direitos reservados.</p>
                </footer>
                <RadioPlayer />
            </div>
        </div>
    );
};

export default App;