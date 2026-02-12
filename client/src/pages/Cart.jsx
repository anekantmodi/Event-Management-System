import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Cart = () => {
    const { cart, removeFromCart, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const calculateTotal = () => {
        if (!cart || !cart.items) return 0;
        return cart.items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    };

    const handleCheckout = async () => {
        try {
            await api.post('/orders');
            alert('Order placed successfully!');
            clearCart();
            navigate('/user/dashboard'); // Redirect to orders
        } catch (error) {
            alert(error.response?.data?.message || 'Checkout failed');
        }
    };

    if (!user) return <div className="p-4">Please login to view cart.</div>;
    if (!cart || !cart.items || cart.items.length === 0) return <div className="p-4 text-center">Your cart is empty.</div>;

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow">
            <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
            <div className="space-y-4">
                {cart.items.map(item => (
                    <div key={item._id} className="flex items-center justify-between border-b pb-4">
                        <div className="flex items-center gap-4">
                            {/* In a real app, product image here */}
                            <div>
                                <h3 className="font-bold text-lg">{item.product.name}</h3>
                                <p className="text-gray-600">Single: ${item.product.price}</p>
                                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <span className="font-bold text-lg">${item.product.price * item.quantity}</span>
                            <button
                                onClick={() => removeFromCart(item._id)}
                                className="text-red-500 hover:text-red-700"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 flex justify-between items-center bg-gray-50 p-6 rounded">
                <span className="text-2xl font-bold">Total: ${calculateTotal()}</span>
                <button
                    onClick={handleCheckout}
                    className="bg-green-600 text-white px-8 py-3 rounded text-lg hover:bg-green-700 shadow-md"
                >
                    Checkout
                </button>
            </div>
        </div>
    );
};

export default Cart;
