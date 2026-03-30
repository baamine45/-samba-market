// frontend/src/app/(marketplace)/products/page.tsx

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Product, Shop } from '@/types';
import { apiClient } from '@/lib/api';
import { useCart } from '@/context/CartContext';
import { Search, Filter, Star } from 'lucide-react';

export default function ProductsPage() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [shops, setShops] = useState<Shop[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedShop, setSelectedShop] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  const categories = ['Fruits', 'Légumes', 'Boulangerie', 'Lait', 'Viande', 'Pâtes', 'Boissons', 'Produits frais'];

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productsRes, shopsRes] = await Promise.all([
          apiClient.getProducts(),
          apiClient.getShops(),
        ]);
        setProducts(productsRes.data || []);
        setShops(shopsRes.data || []);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Filtrer les produits
  useEffect(() => {
    let filtered = products;

    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (selectedShop) {
      filtered = filtered.filter(p => p.shopId === selectedShop);
    }

    setFilteredProducts(filtered);
  }, [products, searchQuery, selectedCategory, selectedShop]);

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1);
    alert(`${product.name} ajouté au panier!`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      {/* En-tête */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold mb-8">🛍️ Catalogue Produits</h1>

          {/* Barre de recherche */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="container mx-auto px-4 py-12 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filtres Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-20">
              <h2 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Filter className="w-5 h-5" /> Filtres
              </h2>

              {/* Catégories */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-3">📦 Catégories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={`block w-full text-left px-3 py-2 rounded ${
                      selectedCategory === '' ? 'bg-green-100 text-green-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    Toutes les catégories
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`block w-full text-left px-3 py-2 rounded ${
                        selectedCategory === cat ? 'bg-green-100 text-green-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Boutiques */}
              <div>
                <h3 className="font-semibold text-gray-700 mb-3">🏪 Boutiques</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedShop('')}
                    className={`block w-full text-left px-3 py-2 rounded ${
                      selectedShop === '' ? 'bg-green-100 text-green-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    Toutes les boutiques
                  </button>
                  {shops.map((shop) => (
                    <button
                      key={shop.id}
                      onClick={() => setSelectedShop(shop.id)}
                      className={`block w-full text-left px-3 py-2 rounded text-sm ${
                        selectedShop === shop.id ? 'bg-green-100 text-green-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {shop.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Produits */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="text-center text-gray-600 py-12">⏳ Chargement...</div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center text-gray-600 py-12">
                <p className="text-lg">Aucun produit trouvé 😞</p>
                <p className="text-sm mt-2">Essayez d'ajuster vos filtres</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
                    {/* Image */}
                    <div className="h-48 bg-gray-200 flex items-center justify-center relative">
                      <span className="text-5xl">{product.images?.[0] || '📦'}</span>
                      {product.originalPrice && (
                        <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                          -30%
                        </div>
                      )}
                    </div>

                    {/* Contenu */}
                    <div className="p-4">
                      <p className="text-xs text-gray-500 mb-1">{product.shopName || product.category}</p>
                      <h3 className="font-bold text-lg mb-2 line-clamp-2">{product.name}</h3>
                      
                      {/* Rating */}
                      {product.rating && (
                        <div className="flex items-center gap-1 mb-3">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm text-gray-600">
                            {product.rating.toFixed(1)} ({product.reviewCount || 0})
                          </span>
                        </div>
                      )}

                      {/* Prix */}
                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-2xl font-bold text-green-600">
                          {product.price.toLocaleString()} FCFA
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            {product.originalPrice.toLocaleString()} FCFA
                          </span>
                        )}
                      </div>

                      {/* Stock */}
                      <div className="mb-4">
                        {product.stock > 0 ? (
                          <p className="text-sm text-green-600 font-semibold">✅ En stock</p>
                        ) : (
                          <p className="text-sm text-red-600 font-semibold">❌ Rupture</p>
                        )}
                      </div>

                      {/* Bouton */}
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock === 0}
                        className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white font-bold py-2 rounded transition"
                      >
                        {product.stock > 0 ? '🛒 Ajouter au panier' : 'Rupture de stock'}
                      </button>

                      {/* Lien détail */}
                      <Link href={`/products/${product.id}`} className="text-xs text-green-600 hover:text-green-700 mt-2 block text-center">
                        Voir les détails →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}