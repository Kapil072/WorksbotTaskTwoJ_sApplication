import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../index.css';
import '../App.css'; // Just in case there are styles here

export const metadata = {
  title: 'Hotellia - A Boutique Hotel',
  description: 'Hotellia is a beautiful boutique hotel.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
