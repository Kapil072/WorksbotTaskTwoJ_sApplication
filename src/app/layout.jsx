import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './globals.css';
import 'lenis/dist/lenis.css';

export const metadata = {
  title: 'Hotellia — A Boutique Hotel',
  description: 'Hotellia is a clean, minimal website template crafted for boutique hotels, luxury resorts, and serene hospitality experiences.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
