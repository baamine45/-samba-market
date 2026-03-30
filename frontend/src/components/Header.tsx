// frontend/src/components/Header.tsx

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { Menu, X, ShoppingCart, User, LogOut } from 'lucide-react';

export const Header: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { items } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">🛒</span>
            </div>
            <span className="font-bold text-green-900 hidden sm:inline">Samba Market</span>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex gap-6">
            <Link href="/products" className="text-gray-700 hover:text-green-600 transition">
              Produits
            </Link>
            <Link href="/shops" className="text-gray-700 hover:text-green-600 transition">
              Boutiques
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Panier */}
            <Link href="/cart" className="relative">
              <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-green-600 transition" />
              {items.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </Link>

            {/* Authentification */}
            {isAuthenticated && user ? (
              <div className="hidden md:flex items-center gap-2">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-gray-700" />
                  <span className="text-sm text-gray-700">{user.firstName}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-red-600 transition"
                  title="Déconnexion"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="hidden md:flex gap-2">
                <Link href="/login" className="text-green-600 font-semibold hover:text-green-700">
                  Connexion
                </Link>
                <Link href="/register" className="bg-orange-500 text-white px-4 py-1 rounded hover:bg-orange-600 transition text-sm">
                  S'inscrire
                </Link>
              </div>
            )}

            {/* Menu Mobile */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-gray-700"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t pt-4 space-y-3">
            <Link href="/products" className="block text-gray-700 hover:text-green-600">
              Produits
            </Link>
            <Link href="/shops" className="block text-gray-700 hover:text-green-600">
              Boutiques
            </Link>
            {isAuthenticated && user ? (
              <>
                <div className="border-t pt-3">
                  <p className="text-sm text-gray-600">Connecté: {user.firstName}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left text-red-600 font-semibold"
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <div className="border-t pt-3 space-y-2">
                <Link href="/login" className="block text-green-600 font-semibold">
                  Connexion
                </Link>
                <Link href="/register" className="block bg-orange-500 text-white px-4 py-2 rounded text-center">
                  S'inscrire
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};