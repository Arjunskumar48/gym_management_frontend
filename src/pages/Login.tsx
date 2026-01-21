import React from 'react';
import { Mail, Lock, ArrowRight, Dumbbell, Eye, EyeOff } from 'lucide-react';
import loginHero from '../assets/login_hero.png';

import { useState } from 'react';

const Login: React.FC = () => {
    const [showPassword, setShowPassword] = useState(false);
    return (
        <div className="flex min-h-screen bg-white">
            {/* Left Side - Hero Section */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gray-900">
                <div className="absolute inset-0 bg-primary-900/40 mix-blend-multiply z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent z-10" />
                <img
                    src={loginHero}
                    alt="Gym Atmosphere"
                    className="absolute inset-0 w-full h-full object-cover opacity-90"
                />

                <div className="relative z-20 flex flex-col justify-between h-full p-12 text-white">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
                            <Dumbbell className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight font-heading">Gym Manager Pro</span>
                    </div>

                    <div className="max-w-md mb-8">
                        <h1 className="text-5xl font-bold font-heading mb-6 leading-tight">
                            Elevate Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">Fitness Business</span>
                        </h1>
                        <p className="text-lg text-gray-300 leading-relaxed">
                            "The only bad workout is the one that didn't happen."
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="flex-1 flex items-center justify-center p-8 lg:p-12">
                <div className="w-full max-w-[420px] space-y-8">
                    <div className="text-center lg:text-left">
                        <div className="lg:hidden flex justify-center mb-6">
                            <div className="p-3 bg-primary-50 rounded-xl">
                                <Dumbbell className="w-8 h-8 text-primary-600" />
                            </div>
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 font-heading">Welcome back</h2>
                        <p className="mt-2 text-gray-500">Please enter your details to sign in.</p>
                    </div>

                    <form className="mt-8 space-y-6">
                        <div className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="email">
                                    Email address
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    </div>
                                    <input
                                        id="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        className="input-field pl-10"
                                        placeholder="admin@gym.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center justify-between mb-1.5">
                                    <label className="block text-sm font-medium text-gray-700" htmlFor="password">
                                        Password
                                    </label>
                                    <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-500">
                                        Forgot password?
                                    </a>
                                </div>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    </div>
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="current-password"
                                        required
                                        className="input-field pl-10 pr-10"
                                        placeholder="••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-5 w-5" />
                                        ) : (
                                            <Eye className="h-5 w-5" />
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>


                        <button
                            type="button"
                            className="btn-primary w-full flex items-center justify-center gap-2 group"
                        >
                            Sign In
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <p className="text-center text-sm text-gray-500">
                            Don't have an account?{' '}
                            <a href="#" className="font-semibold text-primary-600 hover:text-primary-500 transition-colors">
                                Contact Support
                            </a>
                        </p>
                    </form>
                </div>
            </div >
        </div >
    );
};

export default Login;
