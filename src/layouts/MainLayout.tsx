import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, LogOut, Dumbbell, Bell, Search, Menu } from 'lucide-react';

const MainLayout: React.FC = () => {
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="flex h-screen bg-gray-50 font-sans">
            {/* Sidebar */}
            <aside className="hidden lg:flex flex-col w-72 bg-gray-900 border-r border-gray-800 text-white transition-all duration-300">
                <div className="flex items-center px-8 h-20 border-b border-gray-800">
                    <div className="p-2 bg-primary-600 rounded-lg mr-3 shadow-lg shadow-primary-500/20">
                        <Dumbbell className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold font-heading tracking-wide">Gym Manager</span>
                </div>

                <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 mb-4">
                        Menu
                    </div>
                    <Link
                        to="/dashboard"
                        className={`flex items-center px-4 py-3.5 rounded-xl transition-all duration-200 group ${isActive('/dashboard')
                                ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/20'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                            }`}
                    >
                        <LayoutDashboard className={`w-5 h-5 mr-3 transition-colors ${isActive('/dashboard') ? 'text-white' : 'text-gray-500 group-hover:text-white'}`} />
                        <span className="font-medium">Dashboard</span>
                    </Link>
                    <Link
                        to="/members"
                        className={`flex items-center px-4 py-3.5 rounded-xl transition-all duration-200 group ${isActive('/members')
                                ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/20'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                            }`}
                    >
                        <Users className={`w-5 h-5 mr-3 transition-colors ${isActive('/members') ? 'text-white' : 'text-gray-500 group-hover:text-white'}`} />
                        <span className="font-medium">Members</span>
                    </Link>
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <button className="flex items-center w-full px-4 py-3 text-gray-400 rounded-xl hover:bg-red-500/10 hover:text-red-500 transition-all duration-200 group">
                        <LogOut className="w-5 h-5 mr-3 transition-colors group-hover:text-red-500" />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex flex-col flex-1 overflow-hidden relative">
                {/* Topbar */}
                <header className="flex items-center justify-between h-20 px-8 bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-30">
                    <div className="flex items-center lg:hidden">
                        <button className="p-2 -ml-2 text-gray-600 rounded-lg hover:bg-gray-100">
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="hidden md:flex items-center max-w-md flex-1 ml-4">
                        <div className="relative w-full">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <Search className="w-5 h-5 text-gray-400" />
                            </span>
                            <input
                                type="text"
                                placeholder="Search anything..."
                                className="w-full py-2.5 pl-10 pr-4 text-sm text-gray-700 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-primary-100 transition-all duration-200"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button className="p-2 text-gray-400 bg-transparent rounded-full hover:bg-gray-50 hover:text-primary-600 transition-colors relative">
                            <Bell className="w-6 h-6" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="h-8 w-px bg-gray-200 mx-2"></div>
                        <div className="flex items-center gap-3 cursor-pointer p-1.5 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-md">
                                A
                            </div>
                            <div className="hidden md:block">
                                <p className="text-sm font-semibold text-gray-800">Admin User</p>
                                <p className="text-xs text-gray-500">Manager</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
