import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import StatsCard from '../components/StatsCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Briefcase, CheckCircle, XCircle, Clock, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { data: analytics, isLoading } = useQuery({
        queryKey: ['dashboardAnalytics'],
        queryFn: async () => {
            const res = await api.get('/analytics/dashboard');
            return res.data.data;
        }
    });

    if (isLoading) {
        return <div className="p-8">Loading dashboard...</div>;
    }

    const { kpis, applicationsOverTime, statusStats } = analytics;

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex">
                            <div className="flex-shrink-0 flex items-center">
                                <h1 className="text-xl font-bold text-indigo-600">AI Job Tracker</h1>
                            </div>
                            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                                <Link to="/dashboard" className="border-indigo-500 text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                                    Dashboard
                                </Link>
                                <Link to="/jobs" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                                    Jobs
                                </Link>
                                <Link to="/match" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                                    AI Match
                                </Link>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <Link to="/jobs" className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 flex items-center">
                                <Plus className="h-4 w-4 mr-2" /> Add Job
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="py-10">
                <main>
                    <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                            <StatsCard
                                title="Total Applications"
                                value={kpis.totalApplications}
                                icon={Briefcase}
                                color="bg-blue-500"
                                trend="up"
                                trendValue="12% from last month"
                            />
                            <StatsCard
                                title="Interviews"
                                value={kpis.interviews}
                                icon={CheckCircle}
                                color="bg-green-500"
                                trend="up"
                                trendValue={`${kpis.interviewRate}% rate`}
                            />
                            <StatsCard
                                title="Pending"
                                value={statusStats.find(s => s._id === 'applied')?.count || 0}
                                icon={Clock}
                                color="bg-yellow-500"
                                trend="neutral"
                                trendValue="Waiting for response"
                            />
                            <StatsCard
                                title="Rejected"
                                value={statusStats.find(s => s._id === 'rejected')?.count || 0}
                                icon={XCircle}
                                color="bg-red-500"
                                trend="down"
                                trendValue="Keep going!"
                            />
                        </div>

                        {/* Charts Section */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">Applications Over Time</h3>
                                <div className="h-72">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={applicationsOverTime}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="_id.month" />
                                            <YAxis />
                                            <Tooltip />
                                            <Bar dataKey="count" fill="#4F46E5" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">Status Distribution</h3>
                                <div className="h-72 flex items-center justify-center">
                                    {/* Simple list for now, could be a Pie Chart */}
                                    <ul className="w-full">
                                        {statusStats.map((stat) => (
                                            <li key={stat._id} className="flex justify-between items-center py-2 border-b last:border-0">
                                                <span className="capitalize text-gray-700">{stat._id}</span>
                                                <span className="font-semibold text-gray-900">{stat.count}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
