import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Link } from 'react-router-dom';
import { Package, Eye } from 'lucide-react';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await api.get('/products');
                setProducts(data);
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    // Skeleton loader component
    const SkeletonCard = () => (
        <div className="border-2 border-gray-100 p-6 rounded-xl shadow-sm bg-white">
            <div className="skeleton h-6 w-3/4 mb-3"></div>
            <div className="skeleton h-4 w-full mb-2"></div>
            <div className="skeleton h-4 w-5/6 mb-4"></div>
            <div className="flex justify-between items-center mt-6">
                <div className="skeleton h-6 w-20"></div>
                <div className="skeleton h-10 w-28"></div>
            </div>
            <div className="skeleton h-4 w-32 mt-3"></div>
        </div>
    );

    if (loading) {
        return (
            <div>
                <h2 className="text-4xl font-bold mb-8 text-gray-800 animate-fade-in-up">Our Products</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <SkeletonCard key={i} />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div>
            <h2 className="text-4xl font-bold mb-8 text-gray-800 animate-fade-in-up flex items-center gap-3">
                <Package className="w-10 h-10 text-blue-600" />
                Our Products
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product, index) => (
                    <div 
                        key={product._id} 
                        className={`border-2 border-gray-100 p-6 rounded-xl shadow-md hover-lift bg-white transition-smooth card-interactive animate-fade-in-up stagger-${Math.min(index + 1, 6)}`}
                    >
                        {/* Product Image Placeholder */}
                        <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden group">
                            {product.imageUrl ? (
                                <img 
                                    src={`http://localhost:5000${product.imageUrl}`} 
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                            ) : (
                                <Package className="w-16 h-16 text-blue-400 group-hover:scale-110 transition-transform" />
                            )}
                        </div>

                        {/* Product Info */}
                        <h3 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-blue-600 transition-colors">
                            {product.name}
                        </h3>
                        <p className="text-gray-600 mb-4 line-clamp-2 text-sm">
                            {product.description}
                        </p>

                        {/* Price and Action */}
                        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                            <span className="text-2xl font-bold text-blue-600">
                                ${product.price}
                            </span>
                            <Link 
                                to={`/products/${product._id}`} 
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-smooth hover:scale-105 btn-press shadow-md hover:shadow-lg flex items-center gap-2 font-medium"
                            >
                                <Eye className="w-4 h-4" />
                                View
                            </Link>
                        </div>

                        {/* Vendor Info */}
                        <div className="mt-3 text-sm text-gray-500 flex items-center gap-1">
                            <span className="font-medium">Vendor:</span>
                            <span className="text-gray-700">{product.vendor?.companyName || 'N/A'}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {products.length === 0 && (
                <div className="text-center py-16 animate-fade-in">
                    <Package className="w-24 h-24 text-gray-300 mx-auto mb-4" />
                    <p className="text-xl text-gray-500">No products available at the moment.</p>
                    <p className="text-gray-400 mt-2">Check back soon for new items!</p>
                </div>
            )}
        </div>
    );
};

export default ProductList;

