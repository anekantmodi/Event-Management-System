import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
            <Navbar />
            <main className="container mx-auto p-6 animate-fade-in-up">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;

