import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Building, Phone, UserPlus, AlertCircle, ShoppingBag, Store } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', role: 'user',
        companyName: '', contactNumber: ''
    });
    const { register } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await register(formData);
            if (formData.role === 'vendor') navigate('/vendor/dashboard');
            else navigate('/user/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[85vh] py-8">
            <div className="max-w-2xl w-full mx-4 p-8 bg-white rounded-2xl shadow-2xl animate-scale-up hover-lift">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-4 animate-bounce">
                        <UserPlus className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h2>
                    <p className="text-gray-600">Join our event management platform</p>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg mb-6 flex items-center gap-2 animate-shake">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <span>{error}</span>
                    </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Role Selection */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-3 text-sm">
                            I want to register as:
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                type="button"
                                onClick={() => setFormData({...formData, role: 'user'})}
                                className={`p-4 rounded-xl border-2 transition-smooth hover:scale-105 btn-press ${
                                    formData.role === 'user' 
                                        ? 'border-blue-500 bg-blue-50 shadow-lg' 
                                        : 'border-gray-200 hover:border-blue-300'
                                }`}
                            >
                                <ShoppingBag className={`w-8 h-8 mx-auto mb-2 ${formData.role === 'user' ? 'text-blue-600' : 'text-gray-400'}`} />
                                <div className={`font-semibold ${formData.role === 'user' ? 'text-blue-600' : 'text-gray-700'}`}>
                                    User
                                </div>
                                <div className="text-xs text-gray-500 mt-1">Browse & purchase</div>
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({...formData, role: 'vendor'})}
                                className={`p-4 rounded-xl border-2 transition-smooth hover:scale-105 btn-press ${
                                    formData.role === 'vendor' 
                                        ? 'border-purple-500 bg-purple-50 shadow-lg' 
                                        : 'border-gray-200 hover:border-purple-300'
                                }`}
                            >
                                <Store className={`w-8 h-8 mx-auto mb-2 ${formData.role === 'vendor' ? 'text-purple-600' : 'text-gray-400'}`} />
                                <div className={`font-semibold ${formData.role === 'vendor' ? 'text-purple-600' : 'text-gray-700'}`}>
                                    Vendor
                                </div>
                                <div className="text-xs text-gray-500 mt-1">Sell products</div>
                            </button>
                        </div>
                    </div>

                    {/* Name Input */}
                    <div className="relative">
                        <label className="block text-gray-700 font-medium mb-2 text-sm">
                            Full Name
                        </label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input 
                                type="text" 
                                required 
                                className="w-full border-2 border-gray-200 pl-11 pr-4 py-3 rounded-lg input-glow transition-smooth focus:border-blue-500"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                            />
                        </div>
                    </div>

                    {/* Email Input */}
                    <div className="relative">
                        <label className="block text-gray-700 font-medium mb-2 text-sm">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input 
                                type="email" 
                                required 
                                className="w-full border-2 border-gray-200 pl-11 pr-4 py-3 rounded-lg input-glow transition-smooth focus:border-blue-500"
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                            />
                        </div>
                    </div>

                    {/* Password Input */}
                    <div className="relative">
                        <label className="block text-gray-700 font-medium mb-2 text-sm">
                            Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input 
                                type="password" 
                                required 
                                minLength="6"
                                className="w-full border-2 border-gray-200 pl-11 pr-4 py-3 rounded-lg input-glow transition-smooth focus:border-blue-500"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                            />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">Minimum 6 characters</p>
                    </div>

                    {/* Vendor-specific fields with animation */}
                    {formData.role === 'vendor' && (
                        <div className="space-y-6 animate-fade-in-up border-t-2 border-purple-100 pt-6">
                            <div className="flex items-center gap-2 text-purple-600 font-semibold">
                                <Store className="w-5 h-5" />
                                <span>Vendor Information</span>
                            </div>
                            
                            {/* Company Name */}
                            <div className="relative">
                                <label className="block text-gray-700 font-medium mb-2 text-sm">
                                    Company Name
                                </label>
                                <div className="relative">
                                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input 
                                        type="text" 
                                        required 
                                        className="w-full border-2 border-gray-200 pl-11 pr-4 py-3 rounded-lg input-glow transition-smooth focus:border-purple-500"
                                        placeholder="Your Company Ltd."
                                        value={formData.companyName}
                                        onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                                    />
                                </div>
                            </div>

                            {/* Contact Number */}
                            <div className="relative">
                                <label className="block text-gray-700 font-medium mb-2 text-sm">
                                    Contact Number
                                </label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input 
                                        type="text" 
                                        required 
                                        className="w-full border-2 border-gray-200 pl-11 pr-4 py-3 rounded-lg input-glow transition-smooth focus:border-purple-500"
                                        placeholder="+1 (555) 000-0000"
                                        value={formData.contactNumber}
                                        onChange={(e) => setFormData({...formData, contactNumber: e.target.value})}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Submit Button */}
                    <button 
                        type="submit" 
                        disabled={loading}
                        className={`w-full text-white py-3 rounded-lg font-semibold transition-smooth hover:scale-105 btn-press shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${
                            formData.role === 'vendor' 
                                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700' 
                                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'
                        }`}
                    >
                        {loading ? (
                            <>
                                <div className="spinner"></div>
                                <span>Creating account...</span>
                            </>
                        ) : (
                            <>
                                <UserPlus className="w-5 h-5" />
                                <span>Create Account</span>
                            </>
                        )}
                    </button>
                </form>

                {/* Footer */}
                <p className="mt-6 text-center text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link 
                        to="/login" 
                        className="text-blue-600 hover:text-blue-700 font-semibold link-underline transition-smooth"
                    >
                        Sign In
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;

