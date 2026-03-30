// frontend/src/app/page.tsx

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Shop, Product } from '@/types';
import { apiClient } from '@/lib/api';
import { MapPin, Truck, DollarSign } from 'lucide-react';

export default function HomePage() {
  const [shops, setShops] = useState<Shop[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [shopsRes, productsRes] = await Promise.all([
          apiClient.getShops(),
          apiClient.getProducts(),
        ]);
        setShops(shopsRes.data || []);
        setFeaturedProducts(productsRes.data?.slice(0, 8) || []);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-2xl">
          <h1 className="text-5xl font-bold mb-4">🛒 Samba Market</h1>
          <p className="text-xl mb-8">Vos courses livrées rapidement à Dakar</p>
          <p className="text-lg text-green-100 mb-8">4 supérettes proches de vous</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition w-full sm:w-auto">
                🛍️ Commander maintenant
              </button>
            </Link>
            <Link href="/shops">
              <button className="bg-white text-green-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition w-full sm:w-auto">
                🏪 Voir les boutiques
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Pourquoi nous choisir</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <Truck className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">🚚 Livraison rapide</h3>
              <p className="text-gray-600">Recevez vos courses en moins de 1 heure</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <MapPin className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">🏪 4 supérettes à Dakar</h3>
              <p className="text-gray-600">Trouvez toujours une boutique près de vous</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <DollarSign className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">💰 Prix accessibles</h3>
              <p className="text-gray-600">Les meilleurs prix du marché garanti</p>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Boutiques */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">🏪 Nos Boutiques</h2>
          
          {loading ? (
            <div className="text-center text-gray-600">Chargement...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {shops.map((shop) => (
                <Link key={shop.id} href={`/shops/${shop.id}`}>
                  <div className="bg-gray-50 p-6 rounded-lg border-2 border-gray-200 hover:border-orange-500 hover:shadow-lg transition cursor-pointer">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <span className="text-2xl">🏪</span>
                    </div>
                    <h3 className="font-bold text-lg text-center mb-2">{shop.name}</h3>
                    <p className="text-sm text-gray-600 text-center mb-4">{shop.address}</p>
                    <div className="text-center">
                      <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition text-sm">
                        Voir les produits
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Catégories */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">📦 Catégories</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['🍎 Fruits', '🥕 Légumes', '🍞 Boulangerie', '🥛 Lait', '🥩 Viande', '🍝 Pâtes', '🥤 Boissons', '🧀 Produits frais'].map((cat) => (
              <div key={cat} className="bg-white p-6 rounded-lg shadow border-2 border-green-200 hover:border-orange-500 text-center cursor-pointer transition hover:shadow-lg">
                <p className="font-semibold text-lg">{cat}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Produits en vedette */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">⭐ Produits Populaires</h2>
          
          {loading ? (
            <div className="text-center text-gray-600">Chargement...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Link key={product.id} href={`/products/${product.id}`}>
                  <div className="bg-gray-50 rounded-lg overflow-hidden shadow hover:shadow-lg transition cursor-pointer">
                    <div className="h-48 bg-gray-200 flex items-center justify-center">
                      <span className="text-5xl">{product.images?.[0] || '📦'}</span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-green-600">{product.price.toLocaleString()} FCFA</span>
                        <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition text-sm">
                          Ajouter
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-gradient-to-r from-green-700 to-green-900 text-white py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Prêt à commander ?</h2>
          <p className="text-xl mb-8">Découvrez tous nos produits et profitez de la livraison rapide</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition w-full sm:w-auto">
                Commander maintenant
              </button>
            </Link>
            <a href="https://wa.me/221770000000" target="_blank" rel="noopener noreferrer">
              <button className="bg-white text-green-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition w-full sm:w-auto">
                💬 WhatsApp
              </button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}