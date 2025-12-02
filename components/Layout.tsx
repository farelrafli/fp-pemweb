// components/Layout.tsx

import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

interface LayoutProps {
  title: string;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ title, children }) => {
  return (
    <>
      <Head>
        <title>{title} | WordIT</title>
      </Head>
      
      {/* HEADER (Simulasi Navigasi Utama) */}
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-extrabold text-indigo-600">
             WordIT 🧠
          </Link>
          <nav className="space-x-4 text-sm font-medium">
            <Link href="/" className="text-gray-600 hover:text-indigo-600">
              Discovery
            </Link>
            <Link href="/pair-no-pair/create" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition shadow-sm">
              Buat Aktivitas
            </Link>
          </nav>
        </div>
      </header>
      
      {/* MAIN CONTENT AREA */}
      <main className="min-h-screen bg-gray-100 pb-16">
        {children}
      </main>
    </>
  );
};

export default Layout;