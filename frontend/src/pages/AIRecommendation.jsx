import { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { aiService } from '../services/api';
import toast from 'react-hot-toast';
import { Sparkles, BrainCircuit, TrendingUp, Target, MessageSquare, ArrowLeft, RefreshCw } from 'lucide-react';

const AIRecommendation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { id } = useParams();
    const [employee, setEmployee] = useState(location.state?.employee || null);
    const [recommendation, setRecommendation] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!employee) {
            navigate('/');
            return;
        }
        generateRecommendation();
    }, [employee]);

    const generateRecommendation = async () => {
        setIsLoading(true);
        try {
            const res = await aiService.recommend({
                name: employee.name,
                department: employee.department,
                skills: employee.skills,
                performanceScore: employee.performanceScore,
                experience: employee.experience
            });
            setRecommendation(res.data);
            toast.success('AI Analysis complete');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to generate recommendation');
        } finally {
            setIsLoading(false);
        }
    };

    if (!employee) return null;

    return (
        <div className="max-w-4xl mx-auto">
            <button 
                onClick={() => navigate('/')}
                className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" /> Back to Directory
            </button>

            <div className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 shadow-2xl mb-8">
                <div className="bg-gradient-to-r from-blue-900 to-indigo-900 p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-blue-900 font-bold text-2xl shadow-lg">
                            {employee.name.charAt(0)}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white">{employee.name}</h2>
                            <p className="text-blue-200">{employee.department} • {employee.experience} Years Experience</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-blue-200 text-sm uppercase tracking-wide mb-1">Performance Score</p>
                        <p className="text-4xl font-bold text-white">{employee.performanceScore}<span className="text-xl text-blue-300">/100</span></p>
                    </div>
                </div>
                <div className="p-4 bg-gray-800 border-t border-gray-700 flex flex-wrap gap-2">
                    <span className="text-sm text-gray-400 mr-2 flex items-center">Current Skills:</span>
                    {employee.skills.map((skill, i) => (
                        <span key={i} className="px-3 py-1 bg-gray-700 text-gray-200 text-sm rounded-full border border-gray-600">
                            {skill}
                        </span>
                    ))}
                </div>
            </div>

            {isLoading ? (
                <div className="bg-gray-800 rounded-xl border border-gray-700 p-12 flex flex-col items-center justify-center min-h-[400px]">
                    <div className="relative">
                        <div className="w-20 h-20 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
                        <BrainCircuit className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-blue-500 animate-pulse" />
                    </div>
                    <h3 className="text-xl font-bold text-white mt-6 mb-2">Analyzing Performance Data</h3>
                    <p className="text-gray-400 text-center max-w-md">
                        Our AI is currently evaluating skills, experience, and performance metrics to generate personalized recommendations...
                    </p>
                </div>
            ) : recommendation ? (
                <div className="space-y-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-purple-400" /> 
                            AI Analysis Results
                        </h3>
                        <button 
                            onClick={generateRecommendation}
                            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                        >
                            <RefreshCw className="w-4 h-4" /> Re-analyze
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Promotion Recommendation */}
                        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg relative overflow-hidden group hover:border-green-500/50 transition-colors">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <TrendingUp className="w-24 h-24 text-green-500" />
                            </div>
                            <div className="flex items-center gap-3 mb-4 relative z-10">
                                <div className="p-2 bg-green-500/20 rounded-lg">
                                    <TrendingUp className="w-6 h-6 text-green-400" />
                                </div>
                                <h4 className="text-lg font-semibold text-white">Promotion Status</h4>
                            </div>
                            <p className="text-gray-300 relative z-10 leading-relaxed">
                                {recommendation.promotionRecommendation}
                            </p>
                        </div>

                        {/* Skill Improvement */}
                        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg relative overflow-hidden group hover:border-blue-500/50 transition-colors">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Target className="w-24 h-24 text-blue-500" />
                            </div>
                            <div className="flex items-center gap-3 mb-4 relative z-10">
                                <div className="p-2 bg-blue-500/20 rounded-lg">
                                    <Target className="w-6 h-6 text-blue-400" />
                                </div>
                                <h4 className="text-lg font-semibold text-white">Skill Gap Analysis</h4>
                            </div>
                            <p className="text-gray-300 relative z-10 leading-relaxed">
                                {recommendation.skillImprovement}
                            </p>
                        </div>

                        {/* Training Suggestions */}
                        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg relative overflow-hidden group hover:border-purple-500/50 transition-colors md:col-span-2">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <BrainCircuit className="w-32 h-32 text-purple-500" />
                            </div>
                            <div className="flex items-center gap-3 mb-4 relative z-10">
                                <div className="p-2 bg-purple-500/20 rounded-lg">
                                    <BrainCircuit className="w-6 h-6 text-purple-400" />
                                </div>
                                <h4 className="text-lg font-semibold text-white">Recommended Training</h4>
                            </div>
                            <p className="text-gray-300 relative z-10 leading-relaxed">
                                {recommendation.trainingSuggestion}
                            </p>
                        </div>

                        {/* Performance Feedback */}
                        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg relative overflow-hidden group hover:border-yellow-500/50 transition-colors md:col-span-2">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <MessageSquare className="w-32 h-32 text-yellow-500" />
                            </div>
                            <div className="flex items-center gap-3 mb-4 relative z-10">
                                <div className="p-2 bg-yellow-500/20 rounded-lg">
                                    <MessageSquare className="w-6 h-6 text-yellow-400" />
                                </div>
                                <h4 className="text-lg font-semibold text-white">AI Feedback Synthesis</h4>
                            </div>
                            <p className="text-gray-300 relative z-10 leading-relaxed">
                                {recommendation.performanceFeedback}
                            </p>
                        </div>
                    </div>
                </div>
            ) : null}
        </div>
    );
};

export default AIRecommendation;
