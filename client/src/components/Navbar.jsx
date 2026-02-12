import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User, LogOut, Package } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cart } = useCart();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const cartItemCount = cart?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0;

    return (
        <nav className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white shadow-lg sticky top-0 z-50 animate-fade-in-down">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Logo with animation */}
                    <Link 
                        to="/" 
                        className="text-2xl font-bold flex items-center gap-2 transition-smooth hover:scale-105 group"
                    >
                        <Package className="w-7 h-7 group-hover:rotate-12 transition-all duration-300" />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
                            Event Manager
                        </span>
                    </Link>
                    
                    {/* Navigation Links */}
                    <div className="flex gap-6 items-center">
                        <Link 
                            to="/products" 
                            className="link-underline hover:text-blue-100 transition-smooth font-medium"
                        >
                            Products
                        </Link>
                        
                        {user ? (
                            <>
                                {/* Role-based navigation */}
                                {user.role === 'admin' && (
                                    <Link 
                                        to="/admin/dashboard" 
                                        className="link-underline hover:text-blue-100 transition-smooth font-medium"
                                    >
                                        Admin
                                    </Link>
                                )}
                                {user.role === 'vendor' && (
                                    <Link 
                                        to="/vendor/dashboard" 
                                        className="link-underline hover:text-blue-100 transition-smooth font-medium"
                                    >
                                        Vendor
                                    </Link>
                                )}
                                {user.role === 'user' && (
                                    <Link 
                                        to="/user/dashboard" 
                                        className="link-underline hover:text-blue-100 transition-smooth font-medium"
                                    >
                                        Dashboard
                                    </Link>
                                )}

                                {/* Cart Link for Users with animated badge */}
                                {user.role === 'user' && (
                                    <Link 
                                        to="/cart" 
                                        className="relative hover:text-blue-100 transition-smooth group"
                                        aria-label={`Shopping cart with ${cartItemCount} items`}
                                    >
                                        <ShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform" />
                                        {cartItemCount > 0 && (
                                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center badge-pulse animate-scale-up">
                                                {cartItemCount}
                                            </span>
                                        )}
                                    </Link>
                                )}

                                {/* User info badge */}
                                <div className="flex items-center gap-2 bg-blue-800/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-blue-400/30 transition-smooth hover:bg-blue-800/70">
                                    <User className="w-4 h-4" />
                                    <span className="text-sm font-medium">
                                        {user.name}
                                    </span>
                                    <span className="text-xs bg-blue-900/60 px-2 py-0.5 rounded-full">
                                        {user.role}
                                    </span>
                                </div>

                                {/* Logout button */}
                                <button 
                                    onClick={handleLogout} 
                                    className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-medium transition-smooth hover:scale-105 btn-press flex items-center gap-2 shadow-md hover:shadow-lg"
                                    aria-label="Logout"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link 
                                    to="/login" 
                                    className="hover:text-blue-100 transition-smooth font-medium px-3 py-2 rounded-lg hover:bg-blue-700/50"
                                >
                                    Login
                                </Link>
                                <Link 
                                    to="/register" 
                                    className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-smooth hover:scale-105 btn-press shadow-md hover:shadow-lg"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

