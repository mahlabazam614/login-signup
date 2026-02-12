"use client";

import React, { useState } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('login');

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans flex flex-col">
      {/* Navbar / Header Area */}
      <header className="bg-[#E53935] text-white py-4 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Simple Roof Icon */}
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <h1 className="text-2xl font-bold tracking-tight">service management</h1>
          </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl w-full space-y-8">

          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-[#333333] sm:text-4xl">
              Welcome to Your Community
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Connect with top-rated service providers or find new customers today.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab('login')}
                className={`flex-1 py-4 text-center text-lg font-semibold transition-colors cursor-pointer ${activeTab === 'login'
                  ? 'text-[#E53935] border-b-2 border-[#E53935] bg-red-50/50'
                  : 'text-gray-500 hover:text-[#E53935] hover:bg-gray-50'
                  }`}
              >
                Login
              </button>
              <button
                onClick={() => setActiveTab('signup')}
                className={`flex-1 py-4 text-center text-lg font-semibold transition-colors cursor-pointer ${activeTab === 'signup'
                  ? 'text-[#E53935] border-b-2 border-[#E53935] bg-red-50/50'
                  : 'text-gray-500 hover:text-[#E53935] hover:bg-gray-50'
                  }`}
              >
                Sign Up
              </button>
            </div>

            {/* Content Tab */}
            <div className="p-8 sm:p-12 transition-all duration-300">
              {activeTab === 'login' ? (
                <div className="max-w-md mx-auto animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <div className="mb-6 text-center">
                    <h3 className="text-xl font-medium text-[#333333]">Welcome Back!</h3>
                    <p className="text-sm text-gray-500">Please enter your details to sign in.</p>
                  </div>
                  <Login />
                </div>
              ) : (
                <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <div className="mb-6 text-center">
                    <h3 className="text-xl font-medium text-[#333333]">Create an Account</h3>
                    <p className="text-sm text-gray-500">Join us as a customer or service provider.</p>
                  </div>
                  <Signup />
                </div>
              )}
            </div>
          </div>

        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} service provider Community. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
