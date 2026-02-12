import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Package, ShoppingCart, Minus, Plus } from 'lucide-react';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);
    const { user } = useAuth();
    const { addToCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await api.get(`/products/${id}`);
                setProduct(data);
            } catch (error) {
                console.error('Error fetching product:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        if (user.role !== 'user') {
            alert('Only users can purchase products.');
            return;
        }
        try {
            await addToCart(product._id, qty);
            alert('Added to cart!');
        } catch (error) {
            alert('Failed to add to cart.');
        }
    };

    const incrementQty = () => {
        if (qty < product.stock) setQty(qty + 1);
    };

    const decrementQty = () => {
        if (qty > 1) setQty(qty - 1);
    };

    if (loading) return <div className="p-4 text-center">Loading...</div>;
    if (!product) return <div className="p-4 text-center">Product not found.</div>;

    return (
        <div className="max-w-6xl mx-auto bg-white p-8 rounded-2xl shadow-xl animate-fade-in-up">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Product Image */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 flex items-center justify-center overflow-hidden group">
                    {product.imageUrl ? (
                        <img 
                            src={`http://localhost:5000${product.imageUrl}`} 
                            alt={product.name}
                            className="w-full h-96 object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                    ) : (
                        <Package className="w-48 h-48 text-blue-300" />
                    )}
                </div>

                {/* Product Info */}
                <div className="flex flex-col justify-between">
                    <div>
                        <h1 className="text-4xl font-bold mb-4 text-gray-800">{product.name}</h1>
                        
                        <div className="mb-6">
                            <span className="text-4xl font-bold text-blue-600">${product.price}</span>
                            <span className={`ml-4 px-3 py-1 rounded-full text-sm font-medium ${
                                product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                            }`}>
                                {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
                            </span>
                        </div>
                        
                        <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>
                        
                        <div className="border-t border-gray-200 pt-4 mb-6">
                            <p className="text-sm text-gray-500">
                                <span className="font-medium">Sold by:</span> {product.vendor?.companyName || 'N/A'}
                            </p>
                        </div>
                    </div>
                    
                    {/* Add to Cart Section */}
                    {product.stock > 0 ? (
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <label className="font-medium text-gray-700">Quantity:</label>
                                <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
                                    <button
                                        onClick={decrementQty}
                                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 transition"
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <input 
                                        type="number" 
                                        min="1" 
                                        max={product.stock}
                                        value={qty}
                                        onChange={(e) => {
                                            const val = parseInt(e.target.value);
                                            if (val >= 1 && val <= product.stock) setQty(val);
                                        }}
                                        className="w-16 text-center border-0 focus:outline-none font-medium"
                                    />
                                    <button
                                        onClick={incrementQty}
                                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 transition"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                            
                            <button 
                                onClick={handleAddToCart}
                                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-green-700 hover:to-emerald-700 transition-smooth hover:scale-105 btn-press shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                Add to Cart
                            </button>
                        </div>
                    ) : (
                        <div className="bg-red-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-lg font-bold text-center">
                            Out of Stock
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;

