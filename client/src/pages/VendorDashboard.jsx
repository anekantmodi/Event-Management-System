import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Upload, X, Image as ImageIcon, Package } from 'lucide-react';

const VendorDashboard = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('products');
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Add Product Form
    const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', stock: '' });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [dragActive, setDragActive] = useState(false);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const { data } = await api.get('/vendors/products');
            setProducts(data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    // Handle image file selection
    const handleImageChange = (file) => {
        if (file) {
            // Validate file type
            const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
            if (!validTypes.includes(file.type)) {
                alert('Please upload a valid image file (JPEG, PNG, GIF, or WebP)');
                return;
            }

            // Validate file size (5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('Image size should be less than 5MB');
                return;
            }

            setImageFile(file);
            
            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    // Handle drag events
    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleImageChange(e.dataTransfer.files[0]);
        }
    };

    const removeImage = () => {
        setImageFile(null);
        setImagePreview(null);
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        setUploading(true);
        
        try {
            const formData = new FormData();
            formData.append('name', newProduct.name);
            formData.append('description', newProduct.description);
            formData.append('price', newProduct.price);
            formData.append('stock', newProduct.stock);
            
            if (imageFile) {
                formData.append('image', imageFile);
            }

            await api.post('/vendors/products', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            
            alert('Product added successfully!');
            setNewProduct({ name: '', description: '', price: '', stock: '' });
            setImageFile(null);
            setImagePreview(null);
            fetchProducts();
            setActiveTab('products');
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to add product');
        } finally {
            setUploading(false);
        }
    };

    const handleUpdateStock = async (id, newStock) => {
        try {
            await api.put(`/vendors/products/${id}/stock`, { stock: newStock });
            fetchProducts();
        } catch (error) {
            alert('Failed to update stock');
        }
    };

    if (loading) return <div className="p-4 text-center">Loading...</div>;

    return (
        <div className="flex flex-col md:flex-row gap-6">
            <aside className="w-full md:w-1/4 bg-white p-4 rounded shadow">
                <h2 className="text-xl font-bold mb-4">Vendor Portal</h2>
                <nav className="flex flex-col gap-2">
                    <button onClick={() => setActiveTab('products')} className={`p-2 text-left rounded ${activeTab === 'products' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}>My Products</button>
                    <button onClick={() => setActiveTab('add')} className={`p-2 text-left rounded ${activeTab === 'add' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}>Add Product</button>
                    <button onClick={() => setActiveTab('profile')} className={`p-2 text-left rounded ${activeTab === 'profile' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}>Profile</button>
                </nav>
            </aside>

            <main className="flex-1 bg-white p-6 rounded shadow">
                {activeTab === 'products' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">My Products</h2>
                        <div className="overflow-x-auto">
                            <table className="min-w-full text-left">
                                <thead>
                                    <tr className="border-b">
                                        <th className="p-2">Image</th>
                                        <th className="p-2">Name</th>
                                        <th className="p-2">Price</th>
                                        <th className="p-2">Stock</th>
                                        <th className="p-2">Status</th>
                                        <th className="p-2">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map(product => (
                                        <tr key={product._id} className="border-b hover:bg-gray-50">
                                            <td className="p-2">
                                                {product.imageUrl ? (
                                                    <img 
                                                        src={`http://localhost:5000${product.imageUrl}`} 
                                                        alt={product.name}
                                                        className="w-12 h-12 object-cover rounded"
                                                    />
                                                ) : (
                                                    <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center">
                                                        <Package className="w-6 h-6 text-gray-400" />
                                                    </div>
                                                )}
                                            </td>
                                            <td className="p-2">{product.name}</td>
                                            <td className="p-2">${product.price}</td>
                                            <td className="p-2">
                                                <input 
                                                    type="number" 
                                                    className="w-16 border rounded p-1"
                                                    defaultValue={product.stock}
                                                    onBlur={(e) => handleUpdateStock(product._id, e.target.value)}
                                                />
                                            </td>
                                            <td className={`p-2 ${
                                                product.approvalStatus === 'approved' ? 'text-green-600' : 
                                                product.approvalStatus === 'rejected' ? 'text-red-600' : 'text-yellow-600'
                                            }`}>{product.approvalStatus}</td>
                                            <td className="p-2">
                                                <button className="text-blue-600 hover:underline">Edit</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'add' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Add New Product</h2>
                        <form onSubmit={handleAddProduct} className="max-w-2xl space-y-6">
                            {/* Image Upload Section */}
                            <div>
                                <label className="block mb-2 font-medium">Product Image</label>
                                {!imagePreview ? (
                                    <div
                                        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                                            dragActive 
                                                ? 'border-blue-500 bg-blue-50' 
                                                : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
                                        }`}
                                        onDragEnter={handleDrag}
                                        onDragLeave={handleDrag}
                                        onDragOver={handleDrag}
                                        onDrop={handleDrop}
                                    >
                                        <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                                        <p className="text-gray-600 mb-2">
                                            Drag and drop your image here, or
                                        </p>
                                        <label className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-700 transition">
                                            Browse Files
                                            <input
                                                type="file"
                                                className="hidden"
                                                accept="image/*"
                                                onChange={(e) => handleImageChange(e.target.files[0])}
                                            />
                                        </label>
                                        <p className="text-sm text-gray-500 mt-2">
                                            Supported: JPEG, PNG, GIF, WebP (Max 5MB)
                                        </p>
                                    </div>
                                ) : (
                                    <div className="relative border-2 border-gray-200 rounded-xl p-4">
                                        <img 
                                            src={imagePreview} 
                                            alt="Preview" 
                                            className="w-full h-64 object-contain rounded-lg"
                                        />
                                        <button
                                            type="button"
                                            onClick={removeImage}
                                            className="absolute top-6 right-6 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition shadow-lg"
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block mb-1 font-medium">Product Name</label>
                                <input 
                                    type="text" 
                                    required 
                                    className="w-full border-2 border-gray-200 p-3 rounded-lg focus:border-blue-500 focus:outline-none transition"
                                    value={newProduct.name}
                                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block mb-1 font-medium">Description</label>
                                <textarea 
                                    required 
                                    rows="4"
                                    className="w-full border-2 border-gray-200 p-3 rounded-lg focus:border-blue-500 focus:outline-none transition"
                                    value={newProduct.description}
                                    onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                                />
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block mb-1 font-medium">Price ($)</label>
                                    <input 
                                        type="number" 
                                        required 
                                        step="0.01"
                                        className="w-full border-2 border-gray-200 p-3 rounded-lg focus:border-blue-500 focus:outline-none transition"
                                        value={newProduct.price}
                                        onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="block mb-1 font-medium">Stock</label>
                                    <input 
                                        type="number" 
                                        required 
                                        className="w-full border-2 border-gray-200 p-3 rounded-lg focus:border-blue-500 focus:outline-none transition"
                                        value={newProduct.stock}
                                        onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                                    />
                                </div>
                            </div>
                            <button 
                                type="submit" 
                                disabled={uploading}
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-smooth hover:scale-105 btn-press shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {uploading ? (
                                    <>
                                        <div className="spinner"></div>
                                        <span>Creating Product...</span>
                                    </>
                                ) : (
                                    <>
                                        <ImageIcon className="w-5 h-5" />
                                        <span>Create Product</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                )}

                {activeTab === 'profile' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Vendor Profile</h2>
                        <p>Name: {user.name}</p>
                        <p>Email: {user.email}</p>
                        {/* Additional vendor info could be fetched if needed */}
                    </div>
                )}
            </main>
        </div>
    );
};

export default VendorDashboard;

