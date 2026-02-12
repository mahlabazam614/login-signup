"use client";

import React, { useState } from 'react';

const Signup = () => {
    const [role, setRole] = useState(null);

    // Form State
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        gender: 'male',
        phoneNumber: '',
        cnic: '',
        company: '',
        experience: '',
        service: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        console.log('Signup attempt:', { role, ...formData });
    };

    return (
        <div className="w-full space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Core Identity Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-700">Full Name</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <input
                                name="fullName"
                                type="text"
                                required
                                value={formData.fullName}
                                onChange={handleInputChange}
                                className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-[#E53935] focus:border-[#E53935] text-gray-900 bg-[#F5F5F5] transition-all"
                                placeholder="John Doe"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <input
                                name="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={handleInputChange}
                                className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-[#E53935] focus:border-[#E53935] text-gray-900 bg-[#F5F5F5] transition-all"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <input
                                name="password"
                                type="password"
                                required
                                value={formData.password}
                                onChange={handleInputChange}
                                className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-[#E53935] focus:border-[#E53935] text-gray-900 bg-[#F5F5F5] transition-all"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <input
                                name="confirmPassword"
                                type="password"
                                required
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-[#E53935] focus:border-[#E53935] text-gray-900 bg-[#F5F5F5] transition-all"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>
                </div>

                {/* Improved Role Selection */}
                <div className="space-y-3 pt-2">
                    <label className="block text-sm font-semibold text-gray-700">I am joining as a:</label>
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            type="button"
                            onClick={() => setRole('customer')}
                            className={`relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all cursor-pointer ${role === 'customer'
                                ? 'border-[#E53935] bg-red-50 text-[#E53935]'
                                : 'border-gray-200 bg-white text-gray-500 hover:border-red-200 hover:bg-gray-50'
                                }`}
                        >
                            <span className="font-bold text-lg">Customer</span>
                            <span className="text-xs opacity-75">I need roofing services</span>
                            {role === 'customer' && (
                                <div className="absolute top-2 right-2 text-[#E53935]">
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => setRole('provider')}
                            className={`relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all cursor-pointer ${role === 'provider'
                                ? 'border-[#E53935] bg-red-50 text-[#E53935]'
                                : 'border-gray-200 bg-white text-gray-500 hover:border-red-200 hover:bg-gray-50'
                                }`}
                        >
                            <span className="font-bold text-lg">Provider</span>
                            <span className="text-xs opacity-75">I offer roofing services</span>
                            {role === 'provider' && (
                                <div className="absolute top-2 right-2 text-[#E53935]">
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            )}
                        </button>
                    </div>
                </div>

                {/* Dynamic Fields */}
                {role && (
                    <div className="p-5 bg-gray-50 rounded-xl border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-5 animate-in fade-in slide-in-from-top-4 duration-500">
                        <div className="space-y-1">
                            <label className="block text-sm font-medium text-gray-700">Gender</label>
                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleInputChange}
                                className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-[#E53935] focus:border-[#E53935] text-gray-900 bg-white"
                            >
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div className="space-y-1">
                            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <input
                                    name="phoneNumber"
                                    type="tel"
                                    required
                                    value={formData.phoneNumber}
                                    onChange={handleInputChange}
                                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-[#E53935] focus:border-[#E53935] text-gray-900 bg-white"
                                    placeholder="+1 (555) 000-0000"
                                />
                            </div>
                        </div>

                        <div className={`space-y-1 ${role === 'customer' ? 'md:col-span-2' : ''}`}>
                            <label className="block text-sm font-medium text-gray-700">CNIC</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                                    </svg>
                                </div>
                                <input
                                    name="cnic"
                                    type="text"
                                    required
                                    value={formData.cnic}
                                    onChange={handleInputChange}
                                    placeholder="42201-0000000-0"
                                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-[#E53935] focus:border-[#E53935] text-gray-900 bg-white"
                                />
                            </div>
                        </div>

                        {role === 'provider' && (
                            <>
                                <div className="space-y-1 md:col-span-2">
                                    <div className="border-t border-gray-200 my-2"></div>
                                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Professional Details</h4>
                                </div>

                                <div className="space-y-1">
                                    <label className="block text-sm font-medium text-gray-700">Company Name</label>
                                    <input
                                        name="company"
                                        type="text"
                                        required
                                        value={formData.company}
                                        onChange={handleInputChange}
                                        className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-[#E53935] focus:border-[#E53935] text-gray-900 bg-white"
                                        placeholder="Top Roofers Ltd."
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="block text-sm font-medium text-gray-700">Experience (Years)</label>
                                    <input
                                        name="experience"
                                        type="number"
                                        required
                                        value={formData.experience}
                                        onChange={handleInputChange}
                                        className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-[#E53935] focus:border-[#E53935] text-gray-900 bg-white"
                                        placeholder="5"
                                    />
                                </div>
                                <div className="space-y-1 md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700">Service Providing</label>
                                    <input
                                        name="service"
                                        type="text"
                                        required
                                        value={formData.service}
                                        onChange={handleInputChange}
                                        placeholder="e.g. Roof Repair, Installation, Waterproofing"
                                        className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-[#E53935] focus:border-[#E53935] text-gray-900 bg-white"
                                    />
                                </div>
                            </>
                        )}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={!role}
                    className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-[#E53935] hover:bg-[#C62828] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#E53935] disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-0.5"
                >
                    Create Account
                </button>
            </form>
        </div>
    );
};

export default Signup;
