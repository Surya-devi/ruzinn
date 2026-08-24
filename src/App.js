import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ActivityDetailPage from './pages/ActivityDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/activity/:id" element={<ActivityDetailPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
           </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
