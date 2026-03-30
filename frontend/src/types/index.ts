// src/types/index.ts

// User interface
export interface User {
    id: string;
    username: string;
    email: string;
    passwordHash: string;
    createdAt: Date;
    updatedAt: Date;
}

// Product interface
export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    shopId: string;
    createdAt: Date;
    updatedAt: Date;
}

// Shop interface
export interface Shop {
    id: string;
    name: string;
    ownerId: string;
    createdAt: Date;
    updatedAt: Date;
}

// Order interface
export interface Order {
    id: string;
    userId: string;
    productId: string;
    quantity: number;
    totalPrice: number;
    status: 'pending' | 'completed' | 'canceled';
    createdAt: Date;
    updatedAt: Date;
}

// Authentication Types
export type AuthToken = { 
    token: string;
    expiresAt: Date;
};

export interface LoginCredentials {
    username: string;
    password: string;
}

export interface RegisterCredentials {
    username: string;
    email: string;
    password: string;
}