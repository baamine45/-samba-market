// frontend/src/lib/api.ts

import axios, { AxiosInstance, AxiosError } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: `${API_URL}/api`,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Intercepteur pour ajouter le token JWT
    this.client.interceptors.request.use(
      (config) => {
        if (typeof window !== 'undefined') {
          const token = localStorage.getItem('token');
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Intercepteur pour gérer les erreurs
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Token expiré ou invalide
          if (typeof window !== 'undefined') {
            localStorage.removeItem('token');
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  // AUTH
  async register(data: RegisterRequest) {
    return this.client.post('/auth/register', data);
  }

  async login(data: LoginRequest) {
    return this.client.post('/auth/login', data);
  }

  // PRODUCTS
  async getProducts(shopId?: string) {
    return this.client.get('/products', { params: { shopId } });
  }

  async getProductById(id: string) {
    return this.client.get(`/products/${id}`);
  }

  async searchProducts(query: string) {
    return this.client.get('/products/search', { params: { q: query } });
  }

  // SHOPS
  async getShops() {
    return this.client.get('/shops');
  }

  async getShopById(id: string) {
    return this.client.get(`/shops/${id}`);
  }

  async getNearbyShops(lat: number, lng: number) {
    return this.client.get('/shops/nearby', { params: { lat, lng } });
  }

  // ORDERS
  async createOrder(data: any) {
    return this.client.post('/orders', data);
  }

  async getOrders() {
    return this.client.get('/orders');
  }

  async getOrderById(id: string) {
    return this.client.get(`/orders/${id}`);
  }

  // USER
  async getUserProfile() {
    return this.client.get('/users/profile');
  }

  async updateUserProfile(data: Partial<User>) {
    return this.client.put('/users/profile', data);
  }

  async addAddress(address: Address) {
    return this.client.post('/users/addresses', address);
  }
}

export const apiClient = new ApiClient();