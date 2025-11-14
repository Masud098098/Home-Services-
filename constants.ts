
import React from 'react';
import { Category, Provider, Service, User, Booking, Review } from './types';

// SVG Icons for categories
// FIX: Converted JSX to React.createElement to be valid in a .ts file.
const PaintBrushIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  React.createElement('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" },
    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" })
  )
);

// FIX: Converted JSX to React.createElement to be valid in a .ts file.
const WrenchScrewdriverIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  React.createElement('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor" },
    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.472-2.472a3.375 3.375 0 00-4.773-4.773L6.75 5.25l-2.472 2.472a3.375 3.375 0 004.773 4.773z" })
  )
);

// FIX: Converted JSX to React.createElement to be valid in a .ts file.
const BoltIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    React.createElement('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor" },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" })
    )
);

// FIX: Converted JSX to React.createElement to be valid in a .ts file.
const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  React.createElement('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor" },
    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.408 3 3 0 00-1.128 5.78 2.25 2.25 0 012.4 2.408 3 3 0 005.78 1.128 2.25 2.25 0 012.4-2.408 3 3 0 001.128-5.78 2.25 2.25 0 01-2.4-2.408zM15 4.5c.535 0 .954.444.862 1.018l-.942 5.653a1.5 1.5 0 01-2.844 0L10.27 5.518A.954.954 0 0111.135 4.5H15z" })
  )
);

// FIX: Converted JSX to React.createElement to be valid in a .ts file.
const HomeModernIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    React.createElement('svg', { ...props, xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor" },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m-3-1l-3-1m-3 1l-3 1m12-4.272l-3-1m-3 1l-3-1m12 4.272l-3-1m-3 1l-3 1M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.75" })
    )
);


export const categories: Category[] = [
  { id: '1', name: 'Painter', icon: PaintBrushIcon },
  { id: '2', name: 'Plumber', icon: WrenchScrewdriverIcon },
  { id: '3', name: 'Electrician', icon: BoltIcon },
  { id: '4', name: 'House Cleaning', icon: SparklesIcon },
  { id: '5', name: 'AC Repair', icon: WrenchScrewdriverIcon },
  { id: '6', name: 'Carpenter', icon: HomeModernIcon },
  { id: '7', name: 'Pest Control', icon: SparklesIcon },
  { id: '8', name: 'Appliance Repair', icon: WrenchScrewdriverIcon },
];

const mockReviews: Review[] = [
    { id: 'r1', userName: 'Alice', rating: 5, comment: 'Excellent work, very professional and on time.' },
    { id: 'r2', userName: 'Bob', rating: 4, comment: 'Good service, but arrived a bit late.' },
    { id: 'r3', userName: 'Charlie', rating: 5, comment: 'Fixed the issue quickly. Highly recommend!' },
];

export const providers: Provider[] = [
  {
    id: 'p1', name: 'John Doe', experience: 10, skills: ['Interior Painting', 'Exterior Painting', 'Wallpapers'],
    phone: '123-456-7890', rating: 4.8, reviews: mockReviews, imageUrl: 'https://picsum.photos/seed/provider1/200'
  },
  {
    id: 'p2', name: 'Mike Miles', experience: 15, skills: ['Pipe Fitting', 'Drain Cleaning', 'Fixture Installation'],
    phone: '123-456-7891', rating: 4.9, reviews: mockReviews, imageUrl: 'https://picsum.photos/seed/provider2/200'
  },
  {
    id: 'p3', name: 'Eleanor Vance', experience: 8, skills: ['Wiring', 'Lighting', 'Panel Upgrades'],
    phone: '123-456-7892', rating: 4.7, reviews: mockReviews, imageUrl: 'https://picsum.photos/seed/provider3/200'
  },
  {
    id: 'p4', name: 'Clean Sweep Co.', experience: 5, skills: ['Deep Cleaning', 'Standard Cleaning', 'Window Cleaning'],
    phone: '123-456-7893', rating: 4.9, reviews: mockReviews, imageUrl: 'https://picsum.photos/seed/provider4/200'
  },
];

export const services: Service[] = [
  // Painters
  {
    id: 's1', name: 'Interior Wall Painting', description: 'Professional painting for your home interiors. Includes walls and ceiling.',
    startingPrice: 50, estimatedTime: '4-6 hours', categoryId: '1', provider: providers[0],
    priceList: [
      { type: '1 Room (up to 12x12 ft)', price: 150, unit: 'per room' },
      { type: 'Accent Wall', price: 80, unit: 'per wall' },
      { type: 'Full Home (2BHK)', price: 700, unit: 'package' }
    ]
  },
  // Plumbers
  {
    id: 's2', name: 'Leaky Faucet Repair', description: 'Fixing all types of leaky faucets in kitchens and bathrooms.',
    startingPrice: 40, estimatedTime: '1-2 hours', categoryId: '2', provider: providers[1],
     priceList: [
      { type: 'Standard Faucet Repair', price: 40, unit: 'per faucet' },
      { type: 'Faucet Replacement', price: 90, unit: 'per faucet' },
      { type: 'Emergency Call-out', price: 120, unit: 'flat fee' }
    ]
  },
  // Electricians
  {
    id: 's3', name: 'Ceiling Fan Installation', description: 'Safe and secure installation of ceiling fans.',
    startingPrice: 60, estimatedTime: '1-2 hours', categoryId: '3', provider: providers[2],
     priceList: [
      { type: 'Standard Installation', price: 60, unit: 'per fan' },
      { type: 'Installation with new wiring', price: 110, unit: 'per fan' },
    ]
  },
  // Cleaning
  {
    id: 's4', name: 'Full Home Deep Cleaning', description: 'Comprehensive cleaning service for your entire home.',
    startingPrice: 120, estimatedTime: '3-5 hours', categoryId: '4', provider: providers[3],
     priceList: [
      { type: '1 BHK Apartment', price: 120, unit: 'flat fee' },
      { type: '2 BHK Apartment', price: 180, unit: 'flat fee' },
      { type: '3 BHK Apartment', price: 250, unit: 'flat fee' },
    ]
  },
   // AC Repair
  {
    id: 's5', name: 'AC Service & Maintenance', description: 'Regular service to keep your AC running smoothly.',
    startingPrice: 35, estimatedTime: '1 hour', categoryId: '5', provider: providers[1],
     priceList: [
      { type: 'Split AC Service', price: 35, unit: 'per unit' },
      { type: 'Window AC Service', price: 30, unit: 'per unit' },
      { type: 'Gas Refill', price: 80, unit: 'per unit' },
    ]
  },
  // Carpenter
  {
    id: 's6', name: 'Furniture Assembly', description: 'Professional assembly for flat-pack furniture.',
    startingPrice: 50, estimatedTime: '1-3 hours', categoryId: '6', provider: providers[0],
     priceList: [
      { type: 'Small Item (Chair, Table)', price: 50, unit: 'per item' },
      { type: 'Medium Item (Bookshelf)', price: 80, unit: 'per item' },
      { type: 'Large Item (Wardrobe)', price: 150, unit: 'per item' },
    ]
  }
];

export const mockUser: User = {
  id: 'u1',
  name: 'Jane Smith',
  email: 'jane.smith@example.com',
  phone: '555-123-4567',
  address: '123 Main St, Anytown, USA'
};

export const mockBookings: Booking[] = [
    { 
        id: 'b1', userId: 'u1', serviceId: 's1', serviceName: 'Interior Wall Painting', providerName: 'John Doe',
        address: '123 Main St, Anytown, USA', date: '2024-08-15', time: '10:00 AM', status: 'Upcoming'
    },
    { 
        id: 'b2', userId: 'u1', serviceId: 's4', serviceName: 'Full Home Deep Cleaning', providerName: 'Clean Sweep Co.',
        address: '123 Main St, Anytown, USA', date: '2024-07-20', time: '02:00 PM', status: 'Completed'
    },
    { 
        id: 'b3', userId: 'u1', serviceId: 's2', serviceName: 'Leaky Faucet Repair', providerName: 'Mike Miles',
        address: '123 Main St, Anytown, USA', date: '2024-06-10', time: '09:00 AM', status: 'Completed'
    },
];