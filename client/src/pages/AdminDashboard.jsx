import { useState, useEffect } from 'react';
import api from '../api/axios';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('users');
    const [users, setUsers] = useState([]);
    const [vendors, setVendors] = useState([]);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    
    useEffect(() => {
        if (activeTab === 'users') fetchUsers();
        if (activeTab === 'vendors') fetchVendors();
        if (activeTab === 'products') fetchProducts();
        if (activeTab === 'orders') fetchOrders();
    }, [activeTab]);

    const fetchUsers = async () => { try { const { data } = await api.get('/admin/users'); setUsers(data); } catch (e) { console.error(e); } };
    const fetchVendors = async () => { try { const { data } = await api.get('/admin/vendors'); setVendors(data); } catch (e) { console.error(e); } };
    const fetchProducts = async () => { try { const { data } = await api.get('/admin/products'); setProducts(data); } catch (e) { console.error(e); } };
    const fetchOrders = async () => { try { const { data } = await api.get('/orders/admin/all'); setOrders(data); } catch (e) { console.error(e); } };

    const toggleUserStatus = async (id, currentStatus) => {
        try { await api.put(`/admin/users/${id}/status`, { isActive: !currentStatus }); fetchUsers(); } catch (e) { console.error(e); }
    };

    const updateVendorStatus = async (id, status) => {
        try { await api.put(`/admin/vendors/${id}/status`, { status }); fetchVendors(); } catch (e) { console.error(e); }
    };

    const updateProductStatus = async (id, status) => {
        try { await api.put(`/admin/products/${id}/status`, { approvalStatus: status }); fetchProducts(); } catch (e) { console.error(e); }
    };

    return (
        <div className="flex flex-col md:flex-row gap-6">
            <aside className="w-full md:w-1/4 bg-white p-4 rounded shadow">
                <h2 className="text-xl font-bold mb-4">Admin Console</h2>
                <div className="mb-4">
                    <h3 className="text-sm font-bold text-gray-500 uppercase mb-2">Maintenance</h3>
                    <nav className="flex flex-col gap-1">
                        <button onClick={() => setActiveTab('users')} className={`p-2 text-left rounded ${activeTab === 'users' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}>User Management</button>
                        <button onClick={() => setActiveTab('vendors')} className={`p-2 text-left rounded ${activeTab === 'vendors' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}>Vendor Approvals</button>
                        <button onClick={() => setActiveTab('products')} className={`p-2 text-left rounded ${activeTab === 'products' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}>Product Approvals</button>
                    </nav>
                </div>
                <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase mb-2">Reports</h3>
                    <nav className="flex flex-col gap-1">
                        <button onClick={() => setActiveTab('orders')} className={`p-2 text-left rounded ${activeTab === 'orders' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}>Transactions</button>
                    </nav>
                </div>
            </aside>

            <main className="flex-1 bg-white p-6 rounded shadow">
                {activeTab === 'users' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Maintenance - Users</h2>
                        <table className="min-w-full text-left">
                            <thead className="border-b">
                                <tr>
                                    <th className="p-2">Name</th>
                                    <th className="p-2">Email</th>
                                    <th className="p-2">Role</th>
                                    <th className="p-2">Status</th>
                                    <th className="p-2">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u._id} className="border-b hover:bg-gray-50">
                                        <td className="p-2">{u.name}</td>
                                        <td className="p-2">{u.email}</td>
                                        <td className="p-2">{u.role}</td>
                                        <td className={`p-2 ${u.isActive ? 'text-green-600' : 'text-red-600'}`}>{u.isActive ? 'Active' : 'Inactive'}</td>
                                        <td className="p-2">
                                            {u.role !== 'admin' && (
                                                <button 
                                                    onClick={() => toggleUserStatus(u._id, u.isActive)}
                                                    className={`px-3 py-1 rounded text-white ${u.isActive ? 'bg-red-500' : 'bg-green-500'}`}
                                                >
                                                    {u.isActive ? 'Deactivate' : 'Activate'}
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'vendors' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Maintenance - Vendors</h2>
                        <table className="min-w-full text-left">
                            <thead className="border-b">
                                <tr>
                                    <th className="p-2">Company</th>
                                    <th className="p-2">User</th>
                                    <th className="p-2">Status</th>
                                    <th className="p-2">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {vendors.map(v => (
                                    <tr key={v._id} className="border-b hover:bg-gray-50">
                                        <td className="p-2">{v.companyName}</td>
                                        <td className="p-2">{v.user?.name}</td>
                                        <td className={`p-2 ${v.status === 'approved' ? 'text-green-600' : v.status === 'rejected' ? 'text-red-600' : 'text-yellow-600'}`}>{v.status}</td>
                                        <td className="p-2 flex gap-2">
                                            {v.status !== 'approved' && (
                                                <button onClick={() => updateVendorStatus(v._id, 'approved')} className="bg-green-500 text-white px-2 py-1 rounded text-sm">Approve</button>
                                            )}
                                            {v.status !== 'rejected' && (
                                                <button onClick={() => updateVendorStatus(v._id, 'rejected')} className="bg-red-500 text-white px-2 py-1 rounded text-sm">Reject</button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'products' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Maintenance - Products</h2>
                        <table className="min-w-full text-left">
                            <thead className="border-b">
                                <tr>
                                    <th className="p-2">Product</th>
                                    <th className="p-2">Vendor</th>
                                    <th className="p-2">Price</th>
                                    <th className="p-2">Status</th>
                                    <th className="p-2">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(p => (
                                    <tr key={p._id} className="border-b hover:bg-gray-50">
                                        <td className="p-2">{p.name}</td>
                                        <td className="p-2">{p.vendor?.companyName}</td>
                                        <td className="p-2">${p.price}</td>
                                        <td className={`p-2 ${p.approvalStatus === 'approved' ? 'text-green-600' : p.approvalStatus === 'rejected' ? 'text-red-600' : 'text-yellow-600'}`}>{p.approvalStatus}</td>
                                        <td className="p-2 flex gap-2">
                                            {p.approvalStatus !== 'approved' && (
                                                <button onClick={() => updateProductStatus(p._id, 'approved')} className="bg-green-500 text-white px-2 py-1 rounded text-sm">Approve</button>
                                            )}
                                            {p.approvalStatus !== 'rejected' && (
                                                <button onClick={() => updateProductStatus(p._id, 'rejected')} className="bg-red-500 text-white px-2 py-1 rounded text-sm">Reject</button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                 {activeTab === 'orders' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Transactions Report</h2>
                        <table className="min-w-full text-left">
                            <thead className="border-b">
                                <tr>
                                    <th className="p-2">Order ID</th>
                                    <th className="p-2">User</th>
                                    <th className="p-2">Amount</th>
                                    <th className="p-2">Status</th>
                                    <th className="p-2">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(o => (
                                    <tr key={o._id} className="border-b hover:bg-gray-50">
                                        <td className="p-2">#{o._id.slice(-6)}</td>
                                        <td className="p-2">{o.user?.name}</td>
                                        <td className="p-2">${o.totalAmount}</td>
                                        <td className="p-2">{o.status}</td>
                                        <td className="p-2">{new Date(o.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminDashboard;
