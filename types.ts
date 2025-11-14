
import React from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface Provider {
  id: string;
  name:string;
  experience: number; // in years
  skills: string[];
  phone: string;
  rating: number;
  reviews: Review[];
  imageUrl: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
}

export interface ServicePrice {
  type: string;
  price: number;
  unit: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  startingPrice: number;
  estimatedTime: string; // e.g., "2-3 hours"
  categoryId: string;
  provider: Provider;
  priceList: ServicePrice[];
}

export interface Category {
  id: string;
  name: string;
  icon: React.ElementType;
}

export interface Booking {
  id: string;
  userId: string;
  serviceId: string;
  serviceName: string;
  providerName: string;
  address: string;
  date: string;
  time: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
}

export type Theme = 'light' | 'dark';

export type View = 'home' | 'serviceList' | 'serviceDetail' | 'booking' | 'dashboard' | 'auth' | 'providerDashboard' | 'adminDashboard';