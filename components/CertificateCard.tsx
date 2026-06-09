import React from 'react';
import { Certificate } from '../types';
import { Award } from 'lucide-react';

interface CertificateCardProps {
  data: Certificate;
}

const CertificateCard: React.FC<CertificateCardProps> = ({ data }) => {
  return (
    <div className="w-full max-w-2xl mx-auto group">
      <div className="relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-xl border border-slate-200/60 dark:border-slate-700/60 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">

        {/* Image Section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700">
          {/* Decorative corner accent */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-[4rem] z-10 pointer-events-none" />
          <div className="absolute top-3 right-3 z-20">
            <div className="flex items-center gap-1.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-slate-100 dark:border-slate-700">
              <Award size={13} className="text-primary" />
              <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">Certified</span>
            </div>
          </div>

          <div className="flex items-center justify-center p-6 md:p-8 min-h-[220px] md:min-h-[260px]">
            <img
              src={data.image}
              alt={data.title}
              className="w-full h-auto object-contain max-h-[200px] md:max-h-[240px] transition-transform duration-500 group-hover:scale-[1.03] drop-shadow-md"
            />
          </div>
        </div>

        {/* Info Section */}
        <div className="px-6 py-5">
          <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white leading-snug">
            {data.title}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Issued by <span className="text-primary font-medium">{data.issuer}</span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default CertificateCard;