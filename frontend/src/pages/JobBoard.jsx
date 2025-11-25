import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';
import JobCard from '../components/JobCard';
import { Plus, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const JobBoard = () => {
    const queryClient = useQueryClient();
    const [statusFilter, setStatusFilter] = useState('');
    const [search, setSearch] = useState('');

    const { data: jobsData, isLoading } = useQuery({
        queryKey: ['jobs', statusFilter, search],
        queryFn: async () => {
            const params = {};
            if (statusFilter) params.status = statusFilter;
            if (search) params.search = search;

            const res = await api.get('/jobs', { params });
            return res.data;
        }
    });

    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            await api.delete(`/jobs/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['jobs']);
        }
    });

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this job?')) {
            deleteMutation.mutate(id);
        }
    };

    const handleEdit = (job) => {
        // Navigate to edit page or open modal (simplified for now)
        console.log('Edit job', job);
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex">
                            <div className="flex-shrink-0 flex items-center">
                                <Link to="/dashboard" className="text-xl font-bold text-indigo-600">AI Job Tracker</Link>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <button className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 flex items-center">
                                <Plus className="h-4 w-4 mr-2" /> Add Job
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                    <h1 className="text-2xl font-bold text-gray-900">My Jobs</h1>

                    <div className="flex gap-4 w-full sm:w-auto">
                        <div className="relative flex-1 sm:flex-none">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                placeholder="Search jobs..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <select
                            className="block w-full sm:w-auto pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="">All Status</option>
                            <option value="saved">Saved</option>
                            <option value="applied">Applied</option>
                            <option value="interviewing">Interviewing</option>
                            <option value="offer">Offer</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </div>
                </div>

                {isLoading ? (
                    <div className="text-center py-10">Loading jobs...</div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {jobsData?.data?.map((job) => (
                            <JobCard
                                key={job._id}
                                job={job}
                                onDelete={handleDelete}
                                onEdit={handleEdit}
                            />
                        ))}
                        {jobsData?.data?.length === 0 && (
                            <div className="col-span-full text-center py-10 text-gray-500">
                                No jobs found. Start by adding one!
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default JobBoard;
