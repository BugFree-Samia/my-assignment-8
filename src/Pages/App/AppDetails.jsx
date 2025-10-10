// src/pages/App/AppDetails.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import toast, { Toaster } from 'react-hot-toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import AppsData from './AppsData';
import Loading from './../../Pages/Loading';

// --- Helper Functions ---
const formatDownloads = (num) => {
    return (num / 1000000).toFixed(1) + 'M';
};

const formatReviews = (num) => {
    return (num / 1000).toFixed(1) + 'K';
};

// --- AppDetails Component ---
function AppDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [app, setApp] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isInstalled, setIsInstalled] = useState(false);

    // Check if app is already installed
    useEffect(() => {
        const installedApps = JSON.parse(localStorage.getItem('installedApps') || '[]');
        const foundApp = AppsData.find(a => a.id === parseInt(id));
        
        if (foundApp) {
            setApp(foundApp);
            // Check if app is already installed
            if (installedApps.some(installedApp => installedApp.id === foundApp.id)) {
                setIsInstalled(true);
            }
        }
        setIsLoading(false);
    }, [id]);

    if (isLoading) {
        return <Loading message="Loading app details..." />;
    }

    if (!app) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center p-10 text-xl font-semibold">
                    App not found! <br />
                    <button 
                        onClick={() => navigate('/app')}
                        className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                        Back to Apps
                    </button>
                </div>
            </div>
        );
    }

    const handleInstall = () => {
        setIsInstalled(true);
        
        // Save to localStorage for Installation page
        const installedApps = JSON.parse(localStorage.getItem('installedApps') || '[]');
        const appToInstall = {
            id: app.id,
            title: app.title,
            companyName: app.companyName,
            image: app.image,
            downloads: app.downloads,
            ratingAvg: app.ratingAvg,
            size: app.size,
            description: app.description,
            reviews: app.reviews,
            ratings: app.ratings
        };
        
        // Check if app already installed
        if (!installedApps.some(installedApp => installedApp.id === app.id)) {
            const updatedApps = [...installedApps, appToInstall];
            localStorage.setItem('installedApps', JSON.stringify(updatedApps));
        }
        
        toast.success(`${app.title} Installed Successfully!`, {
            style: { 
                borderRadius: '10px', 
                background: '#10B981', 
                color: '#fff',
                padding: '12px 16px'
            },
            duration: 3000,
        });
    };

    const handleBack = () => {
        navigate(-1);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden">
                
                {/* Back Button */}
                <div className="p-6 border-b border-gray-200">
                    <button 
                        onClick={handleBack}
                        className="flex items-center text-blue-600 hover:text-blue-800 font-medium"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Apps
                    </button>
                </div>

                {/* --- App Header Section --- */}
                <div className="p-8">
                    <div className="flex flex-col lg:flex-row gap-8">
                        
                        {/* App Image - Left Side */}
                        <div className="lg:w-1/3 flex justify-center">
                            <div className="w-64 h-64 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
                                <img 
                                    src={app.image} 
                                    alt={`${app.title} logo`} 
                                    className="object-cover w-full h-full" 
                                />
                            </div>
                        </div>

                        {/* App Info - Right Side */}
                        <div className="lg:w-2/3">
                            <h1 className="text-4xl font-bold text-gray-800 mb-2">{app.title}</h1>
                            <p className="text-gray-600 text-lg mb-6">
                                Developed by <span className="font-semibold text-gray-800">{app.companyName}</span>
                            </p>
                            
                            {/* Stats Row */}
                            <div className="grid grid-cols-3 gap-6 mb-8">
                                <div className="text-center">
                                    <p className="text-2xl font-bold text-gray-800">{formatDownloads(app.downloads)}</p>
                                    <p className="text-gray-500 text-sm">Downloads</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-2xl font-bold text-yellow-500">{app.ratingAvg}</p>
                                    <p className="text-gray-500 text-sm">Average Ratings</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-2xl font-bold text-gray-800">{formatReviews(app.reviews)}</p>
                                    <p className="text-gray-500 text-sm">Total Reviews</p>
                                </div>
                            </div>

                            {/* Install Button */}
                            <div className="mb-8">
                                <button
                                    onClick={handleInstall}
                                    disabled={isInstalled}
                                    className={`w-full max-w-xs py-4 rounded-xl font-semibold text-lg transition-all duration-200 shadow-lg ${
                                        isInstalled
                                            ? 'bg-gray-400 cursor-not-allowed'
                                            : 'bg-green-500 hover:bg-green-600 transform hover:scale-105'
                                    }`}
                                >
                                    {isInstalled ? '✓ Installed' : `Install Now (${app.size} MB)`}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- Ratings Section --- */}
                <div className="px-8 py-6 border-t border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Ratings</h2>
                    
                    {/* Ratings Chart */}
                    <div className="h-64 w-full mb-8">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={app.ratings.map(r => ({ 
                                    star: r.name.replace(' star', ''), 
                                    reviews: r.count 
                                }))}
                                layout="vertical"
                                margin={{ top: 10, right: 30, left: 40, bottom: 10 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
                                
                                <YAxis 
                                    dataKey="star" 
                                    type="category" 
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#6b7280', fontSize: 14 }}
                                    width={40}
                                />
                                
                                <XAxis 
                                    type="number"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#6b7280', fontSize: 12 }}
                                    tickFormatter={(value) => value >= 1000 ? `${(value/1000).toFixed(0)}K` : value}
                                />
                                
                                <Tooltip 
                                    formatter={(value) => [`${value} reviews`, 'Count']}
                                    labelFormatter={(value) => `${value} star`}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                
                                <Bar 
                                    dataKey="reviews" 
                                    fill="#8b5cf6" 
                                    radius={[0, 4, 4, 0]}
                                    barSize={30}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* --- Description Section --- */}
                <div className="px-8 py-6 border-t border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Description</h2>
                    <div className="text-gray-700 leading-relaxed space-y-4">
                        {app.description.split('\n').map((paragraph, index) => (
                            <p key={index} className="text-justify">{paragraph}</p>
                        ))}
                    </div>
                </div>

                {/* --- Footer Section --- */}
                <div className="bg-gray-100 p-8 border-t border-gray-200">
                    <div className="text-center">
                        
                    </div>
                </div>

            </div>
            <Toaster 
                position="bottom-center" 
                reverseOrder={false}
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: '#10B981',
                        color: '#fff',
                        borderRadius: '8px',
                        padding: '12px 16px',
                        fontSize: '14px',
                        fontWeight: '500'
                    },
                }}
            />
        </div>
    );
}

export default AppDetails;