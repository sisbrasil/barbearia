
import React from 'react';
import { Service } from '../types';

interface ServiceListProps {
    services: Service[];
    onSelectService: (service: Service) => void;
}

const ServiceCard: React.FC<{ service: Service; onSelect: () => void }> = ({ service, onSelect }) => (
    <button
        onClick={onSelect}
        className="w-full bg-slate-100 dark:bg-slate-800 rounded-lg p-6 text-left transition-all duration-300 ease-in-out hover:bg-slate-200/80 dark:hover:bg-slate-700/50 hover:shadow-lg hover:shadow-amber-500/10 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-amber-500 dark:focus:ring-amber-400 focus:border-amber-500 dark:focus:border-amber-400 transform hover:-translate-y-1"
    >
        <h3 className="text-xl font-semibold text-amber-600 dark:text-amber-500 mb-2">{service.name}</h3>
        <p className="text-slate-600 dark:text-slate-300 text-base mb-4">{service.description}</p>
        <div className="flex justify-between items-center border-t border-slate-200 dark:border-slate-700 pt-4">
             <p className="text-sm text-slate-500 dark:text-slate-400">{service.duration} min</p>
             <p className="text-2xl font-bold text-slate-900 dark:text-white">R${service.price.toFixed(2).replace('.', ',')}</p>
        </div>
    </button>
);

const ServiceList: React.FC<ServiceListProps> = ({ services, onSelectService }) => {
    return (
        <div className="animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center mb-6 text-slate-800 dark:text-white">Escolha um Serviço</h2>
            <div className="space-y-4">
                {services.map(service => (
                    <ServiceCard key={service.id} service={service} onSelect={() => onSelectService(service)} />
                ))}
            </div>
        </div>
    );
};

export default ServiceList;
