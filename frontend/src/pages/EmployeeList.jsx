import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { employeeService } from '../services/api';
import toast from 'react-hot-toast';
import { Search, Filter, Sparkles, Trash2, Award, Briefcase } from 'lucide-react';

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('');

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const res = await employeeService.getAll();
            setEmployees(res.data);
        } catch (error) {
            toast.error('Failed to fetch employees');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            if (departmentFilter) {
                const res = await employeeService.search(departmentFilter);
                setEmployees(res.data);
            } else {
                fetchEmployees();
            }
        } catch (error) {
            toast.error('Search failed');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            try {
                await employeeService.delete(id);
                setEmployees(employees.filter(emp => emp._id !== id));
                toast.success('Employee deleted');
            } catch (error) {
                toast.error('Failed to delete employee');
            }
        }
    };

    const filteredEmployees = employees.filter(emp => 
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
    ).sort((a, b) => b.performanceScore - a.performanceScore); // Ranking logic

    if (isLoading && employees.length === 0) {
        return <div className="flex justify-center items-center h-64 text-white">Loading employees...</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">Employee Directory</h1>
                    <p className="text-gray-400 mt-1">Manage and analyze your workforce</p>
                </div>
                <div className="flex bg-gray-800 p-2 rounded-lg border border-gray-700">
                    <div className="flex items-center px-3 text-yellow-400 font-semibold text-sm">
                        <Award className="w-4 h-4 mr-1" />
                        Ranked by Performance
                    </div>
                </div>
            </div>

            <form onSubmit={handleSearch} className="bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-700 flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search by name or skills..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2 relative">
                    <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <select
                        className="pl-10 pr-8 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none"
                        value={departmentFilter}
                        onChange={(e) => setDepartmentFilter(e.target.value)}
                    >
                        <option value="">All Departments</option>
                        <option value="Engineering">Engineering</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Sales">Sales</option>
                        <option value="HR">HR</option>
                        <option value="Design">Design</option>
                    </select>
                </div>
                <button 
                    type="submit"
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
                >
                    Apply Filter
                </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredEmployees.map((employee, index) => (
                    <div key={employee._id} className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg hover:border-blue-500/50 transition-colors group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                                    {employee.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                        {employee.name}
                                        {index === 0 && <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 text-xs rounded-full border border-yellow-500/30">#1</span>}
                                        {index === 1 && <span className="px-2 py-0.5 bg-gray-300/20 text-gray-300 text-xs rounded-full border border-gray-300/30">#2</span>}
                                        {index === 2 && <span className="px-2 py-0.5 bg-amber-700/20 text-amber-500 text-xs rounded-full border border-amber-700/30">#3</span>}
                                    </h3>
                                    <p className="text-gray-400 text-sm flex items-center gap-1">
                                        <Briefcase className="w-3 h-3" />
                                        {employee.department}
                                    </p>
                                </div>
                            </div>
                            <button 
                                onClick={() => handleDelete(employee._id)}
                                className="text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                                title="Delete Employee"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 mb-4 bg-gray-900/50 p-3 rounded-lg border border-gray-700/50">
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Performance</p>
                                <div className="flex items-end gap-1">
                                    <span className={`text-2xl font-bold ${employee.performanceScore >= 80 ? 'text-green-400' : employee.performanceScore >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                                        {employee.performanceScore}
                                    </span>
                                    <span className="text-sm text-gray-500 mb-1">/100</span>
                                </div>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Experience</p>
                                <p className="text-lg font-medium text-white">{employee.experience} <span className="text-sm text-gray-500">years</span></p>
                            </div>
                        </div>

                        <div className="mb-6">
                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Top Skills</p>
                            <div className="flex flex-wrap gap-2">
                                {employee.skills.slice(0, 4).map((skill, i) => (
                                    <span key={i} className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded-md border border-gray-600">
                                        {skill}
                                    </span>
                                ))}
                                {employee.skills.length > 4 && (
                                    <span className="px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded-md border border-gray-700">
                                        +{employee.skills.length - 4} more
                                    </span>
                                )}
                            </div>
                        </div>

                        <Link 
                            to={`/recommend/${employee._id}`}
                            state={{ employee }}
                            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white py-2.5 rounded-lg transition-all shadow-lg hover:shadow-indigo-500/25 font-medium"
                        >
                            <Sparkles className="w-4 h-4" />
                            Get AI Recommendation
                        </Link>
                    </div>
                ))}
            </div>
            
            {filteredEmployees.length === 0 && !isLoading && (
                <div className="text-center py-12 bg-gray-800 rounded-xl border border-gray-700">
                    <p className="text-gray-400 text-lg">No employees found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default EmployeeList;
