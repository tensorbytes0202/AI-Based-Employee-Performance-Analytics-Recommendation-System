import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Users, PlusCircle, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    return (
        <nav className="bg-gray-800 border-b border-gray-700 p-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold text-white flex items-center gap-2">
                    <LayoutDashboard className="w-6 h-6 text-blue-500" />
                    AI HR Analytics
                </Link>
                
                <div className="flex items-center gap-6">
                    <Link to="/" className="text-gray-300 hover:text-white flex items-center gap-2 transition-colors">
                        <Users className="w-5 h-5" />
                        Employees
                    </Link>
                    <Link to="/add" className="text-gray-300 hover:text-white flex items-center gap-2 transition-colors">
                        <PlusCircle className="w-5 h-5" />
                        Add Employee
                    </Link>
                    <div className="h-6 w-px bg-gray-600 mx-2"></div>
                    <div className="text-sm text-gray-400">
                        Welcome, <span className="text-white font-medium">{user.name}</span>
                    </div>
                    <button 
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
