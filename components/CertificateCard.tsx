import React from 'react';
import { Certificate } from '../types';

interface CertificateCardProps {
  data: Certificate;
}

const CertificateCard: React.FC<CertificateCardProps> = ({ data }) => {
  return (
    <div className="w-full max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden border border-slate-100 dark:border-slate-700">
      <div className="aspect-video w-full bg-slate-200 dark:bg-slate-700 relative overflow-hidden group">
        <img 
          src={data.image} 
          alt={data.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
      </div>
      <div className="p-6 text-center">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{data.title}</h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm">by {data.issuer}</p>
      </div>
    </div>
  );
};

export default CertificateCard;
