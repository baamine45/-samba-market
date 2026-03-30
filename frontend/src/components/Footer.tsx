// frontend/src/components/Footer.tsx

'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-green-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Infos */}
          <div>
            <h3 className="font-bold text-lg mb-4">📞 Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+221770000000" className="hover:text-orange-400">+221 77 000 00 00</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:support@sambaba.sn" className="hover:text-orange-400">support@sambaba.sn</a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <a href="https://wa.me/221770000000" className="hover:text-orange-400">WhatsApp</a>
              </li>
            </ul>
          </div>

          {/* Ressources */}
          <div>
            <h3 className="font-bold text-lg mb-4">📚 Ressources</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-orange-400">À propos</Link></li>
              <li><Link href="/faq" className="hover:text-orange-400">FAQ</Link></li>
              <li><Link href="/blog" className="hover:text-orange-400">Blog</Link></li>
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h3 className="font-bold text-lg mb-4">⚖️ Légal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/terms" className="hover:text-orange-400">Conditions d'utilisation</Link></li>
              <li><Link href="/privacy" className="hover:text-orange-400">Politique de confidentialité</Link></li>
              <li><Link href="/privacy#recording" className="hover:text-orange-400">Enregistrement d'appels</Link></li>
            </ul>
          </div>

          {/* Réseaux sociaux */}
          <div>
            <h3 className="font-bold text-lg mb-4">🌐 Suivez-nous</h3>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400">
                Facebook
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400">
                Instagram
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400">
                Twitter
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-green-700 pt-8 text-center text-sm">
          <p>&copy; 2026 Samba Market. Tous droits réservés.</p>
          <p className="text-green-300 mt-2">Les appels peuvent être enregistrés pour améliorer la qualité du service</p>
        </div>
      </div>
    </footer>
  );
};