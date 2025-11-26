import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 pt-16 pb-8">
       <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">Rino Ongkowijoyo</h2>
          <p className="text-slate-500 mb-8">UI/UX Designer | Fullstack Web Developer</p>
          
          <div className="flex justify-center gap-6 mb-8">
             {SOCIAL_LINKS.map(link => (
                <a key={link.name} href={link.href} className="text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
                  <link.icon size={24} />
                </a>
             ))}
          </div>

          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Rino Ongkowijoyo. All rights reserved.
          </p>
       </div>
    </footer>
  )
}
export default Footer;