import { Link } from 'react-router-dom';
import { ShoppingBag, Sparkles, ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[85vh] text-center relative overflow-hidden">
            {/* Animated background gradient */}
            <div className="absolute inset-0 gradient-animated opacity-10 -z-10"></div>
            
            {/* Hero Content */}
            <div className="max-w-4xl mx-auto px-4 animate-fade-in-up">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-6 animate-bounce shadow-lg">
                    <Sparkles className="w-10 h-10 text-white" />
                </div>

                {/* Headline */}
                <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent animate-fade-in-up stagger-1">
                    Technical Event Management
                </h1>
                
                {/* Subheadline */}
                <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up stagger-2">
                    Your one-stop solution for tech event products and services.
                    Register as a vendor to sell, or browse our catalog as a user.
                </p>

                {/* CTA Buttons */}
                <div className="flex gap-4 justify-center flex-wrap animate-fade-in-up stagger-3">
                    <Link 
                        to="/products" 
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-smooth hover:scale-105 btn-press shadow-lg hover:shadow-xl flex items-center gap-2"
                    >
                        <ShoppingBag className="w-5 h-5" />
                        Browse Products
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link 
                        to="/register" 
                        className="bg-white text-gray-800 px-8 py-4 rounded-xl text-lg font-semibold border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-smooth hover:scale-105 btn-press shadow-md hover:shadow-lg"
                    >
                        Get Started
                    </Link>
                </div>

                {/* Feature highlights */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 animate-fade-in-up stagger-4">
                    <div className="p-6 bg-white rounded-xl shadow-md hover-lift transition-smooth">
                        <div className="text-4xl mb-3">🛍️</div>
                        <h3 className="font-bold text-lg mb-2 text-gray-800">Browse Products</h3>
                        <p className="text-gray-600 text-sm">Discover amazing event products from trusted vendors</p>
                    </div>
                    <div className="p-6 bg-white rounded-xl shadow-md hover-lift transition-smooth">
                        <div className="text-4xl mb-3">🏪</div>
                        <h3 className="font-bold text-lg mb-2 text-gray-800">Become a Vendor</h3>
                        <p className="text-gray-600 text-sm">Sell your products and reach more customers</p>
                    </div>
                    <div className="p-6 bg-white rounded-xl shadow-md hover-lift transition-smooth">
                        <div className="text-4xl mb-3">⚡</div>
                        <h3 className="font-bold text-lg mb-2 text-gray-800">Fast & Secure</h3>
                        <p className="text-gray-600 text-sm">Quick checkout with secure payment processing</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;

