import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const UserDashboard = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');
    const [membership, setMembership] = useState(null);
    const [orders, setOrders] = useState([]);
    const [requestedItems, setRequestedItems] = useState([]);
    const [loading, setLoading] = useState(true);

    // Forms
    const [membershipDuration, setMembershipDuration] = useState('6months');
    const [requestItemData, setRequestItemData] = useState({ itemName: '', description: '' });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [memRes, orderRes, reqRes] = await Promise.all([
                api.get('/users/membership').catch(e => ({ data: null })), // Might be 404 or empty
                api.get('/orders'),
                api.get('/users/request-item')
            ]);
            setMembership(memRes.data);
            setOrders(orderRes.data);
            setRequestedItems(reqRes.data);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleMembershipSubmit = async (e) => {
        e.preventDefault();
        try {
            // Generate a random membership number for demo or ask user? 
            // Prompt says "Membership Number is mandatory, based on which...". 
            // I'll auto-generate one or ask user. Let's ask user to be safe or auto-gen.
            // Prompt says "Update Membership: Membership Number is mandatory". 
            // Add Membership: "All fields mandatory".
            const memNum = 'MEM' + Math.floor(Math.random() * 10000);
            await api.post('/users/membership', { duration: membershipDuration, membershipNumber: memNum });
            alert('Membership purchased successfully!');
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to purchase membership');
        }
    };

    const handleRequestItemSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/users/request-item', requestItemData);
            alert('Item requested successfully!');
            setRequestItemData({ itemName: '', description: '' });
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to request item');
        }
    };

    if (loading) return <div className="p-4">Loading...</div>;

    return (
        <div className="flex flex-col md:flex-row gap-6">
            <aside className="w-full md:w-1/4 bg-white p-4 rounded shadow">
                <h2 className="text-xl font-bold mb-4">Dashboard</h2>
                <nav className="flex flex-col gap-2">
                    <button onClick={() => setActiveTab('overview')} className={`p-2 text-left rounded ${activeTab === 'overview' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}>Overview</button>
                    <button onClick={() => setActiveTab('orders')} className={`p-2 text-left rounded ${activeTab === 'orders' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}>Transactions</button>
                    <button onClick={() => setActiveTab('membership')} className={`p-2 text-left rounded ${activeTab === 'membership' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}>Membership</button>
                    <button onClick={() => setActiveTab('requests')} className={`p-2 text-left rounded ${activeTab === 'requests' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}>Reports</button>
                </nav>
            </aside>

            <main className="flex-1 bg-white p-6 rounded shadow">
                {activeTab === 'overview' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Welcome, {user.name}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-blue-50 p-4 rounded">
                                <h3 className="font-bold text-gray-700">Membership Status</h3>
                                <p className={membership?.status === 'active' ? 'text-green-600 font-bold' : 'text-red-500'}>
                                    {membership ? membership.status.toUpperCase() : 'NO ACTIVE MEMBERSHIP'}
                                </p>
                                {membership && <p className="text-sm text-gray-500">Expires: {new Date(membership.expiryDate).toLocaleDateString()}</p>}
                            </div>
                            <div className="bg-green-50 p-4 rounded">
                                <h3 className="font-bold text-gray-700">Total Transactions</h3>
                                <p className="text-2xl">{orders.length}</p>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'orders' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">My Transactions</h2>
                        {orders.length === 0 ? <p>No transactions found.</p> : (
                            <div className="space-y-4">
                                {orders.map(order => (
                                    <div key={order._id} className="border p-4 rounded">
                                        <div className="flex justify-between border-b pb-2 mb-2">
                                            <span className="font-bold">Order #{order._id.slice(-6)}</span>
                                            <span className={`px-2 py-1 rounded text-sm ${order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                                    order.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                                }`}>{order.status}</span>
                                        </div>
                                        {order.items.map((item, idx) => (
                                            <div key={idx} className="flex justify-between text-sm py-1">
                                                <span>{item.product?.name || 'Unknown Product'} x {item.quantity}</span>
                                                <span>${item.price * item.quantity}</span>
                                            </div>
                                        ))}
                                        <div className="mt-2 pt-2 border-t font-bold text-right">
                                            Total: ${order.totalAmount}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'membership' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Membership Management</h2>
                        {membership ? (
                            <div className="space-y-6">
                                <div className="bg-blue-50 p-4 rounded">
                                    <h3 className="font-bold text-lg">Current Membership</h3>
                                    <p>Number: <span className="font-mono">{membership.membershipNumber}</span></p>
                                    <p>Status: <span className={`font-bold ${membership.status === 'active' ? 'text-green-600' : 'text-red-600'}`}>{membership.status.toUpperCase()}</span></p>
                                    <p>Type: {membership.duration}</p>
                                    <p>Expires: {new Date(membership.expiryDate).toLocaleDateString()}</p>
                                </div>

                                {/* Extend Membership Section */}
                                {membership.status !== 'cancelled' && (
                                    <div className="border p-4 rounded">
                                        <h3 className="font-bold text-lg mb-2">Extend Membership</h3>
                                        <div className="flex flex-col gap-2 mb-4">
                                            {['6months', '1year', '2years'].map(opt => (
                                                <label key={opt} className="flex items-center gap-2">
                                                    <input
                                                        type="radio"
                                                        name="extendDuration"
                                                        value={opt}
                                                        checked={membershipDuration === opt}
                                                        onChange={(e) => setMembershipDuration(e.target.value)}
                                                    />
                                                    {opt === '6months' ? '6 Months' : opt === '1year' ? '1 Year' : '2 Years'}
                                                </label>
                                            ))}
                                        </div>
                                        <button
                                            onClick={async () => {
                                                try {
                                                    await api.post('/users/membership/extend', {
                                                        duration: membershipDuration,
                                                        membershipNumber: membership.membershipNumber
                                                    });
                                                    alert('Membership extended successfully!');
                                                    fetchData();
                                                } catch (e) { alert(e.response?.data?.message || 'Failed to extend'); }
                                            }}
                                            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                                        >
                                            Extend Membership
                                        </button>
                                    </div>
                                )}

                                {/* Cancel Membership Section */}
                                {membership.status === 'active' && (
                                    <div className="border p-4 rounded border-red-200 bg-red-50">
                                        <h3 className="font-bold text-lg mb-2 text-red-700">Danger Zone</h3>
                                        <p className="text-sm text-gray-600 mb-4">Cancelling your membership is irreversible.</p>
                                        <button
                                            onClick={async () => {
                                                if (confirm('Are you sure you want to cancel your membership?')) {
                                                    try {
                                                        await api.post('/users/membership/cancel', {
                                                            membershipNumber: membership.membershipNumber
                                                        });
                                                        alert('Membership cancelled.');
                                                        fetchData();
                                                    } catch (e) { alert(e.response?.data?.message || 'Failed to cancel'); }
                                                }
                                            }}
                                            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                                        >
                                            Cancel Membership
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <form onSubmit={handleMembershipSubmit} className="space-y-4 max-w-md">
                                <h3 className="font-bold">Purchase Membership</h3>
                                <div>
                                    <label className="block mb-2">Select Duration</label>
                                    <div className="space-y-2">
                                        {['6months', '1year', '2years'].map(opt => (
                                            <label key={opt} className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name="duration"
                                                    value={opt}
                                                    checked={membershipDuration === opt}
                                                    onChange={(e) => setMembershipDuration(e.target.value)}
                                                />
                                                {opt === '6months' ? '6 Months' : opt === '1year' ? '1 Year' : '2 Years'}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
                                    Purchase Membership
                                </button>
                            </form>
                        )}
                    </div>
                )}

                {activeTab === 'requests' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Reports - Request New Item</h2>
                        <form onSubmit={handleRequestItemSubmit} className="mb-8 space-y-4 max-w-md">
                            <div>
                                <label className="block mb-1">Item Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full border p-2 rounded"
                                    value={requestItemData.itemName}
                                    onChange={(e) => setRequestItemData({ ...requestItemData, itemName: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block mb-1">Description</label>
                                <textarea
                                    required
                                    className="w-full border p-2 rounded"
                                    value={requestItemData.description}
                                    onChange={(e) => setRequestItemData({ ...requestItemData, description: e.target.value })}
                                />
                            </div>
                            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
                                Submit Request
                            </button>
                        </form>

                        <h3 className="font-bold mb-2">My Requests</h3>
                        {requestedItems.length === 0 ? <p className="text-gray-500">No requests made.</p> : (
                            <ul className="space-y-2">
                                {requestedItems.map(req => (
                                    <li key={req._id} className="border p-3 rounded flex justify-between items-center">
                                        <div>
                                            <p className="font-bold">{req.itemName}</p>
                                            <p className="text-sm text-gray-600">{req.description}</p>
                                        </div>
                                        <span className={`px-2 py-1 text-xs rounded ${req.status === 'approved' ? 'bg-green-100 text-green-700' :
                                                req.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                            }`}>{req.status}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
};

export default UserDashboard;
