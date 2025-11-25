import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import api from '../services/api';
import { Sparkles, CheckCircle, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

const MatchResults = () => {
    const [selectedJobId, setSelectedJobId] = useState('');
    const [matchResult, setMatchResult] = useState(null);

    const { data: jobs } = useQuery({
        queryKey: ['jobs'],
        queryFn: async () => {
            const res = await api.get('/jobs');
            return res.data.data;
        }
    });

    const matchMutation = useMutation({
        mutationFn: async (jobId) => {
            const res = await api.post(`/match/job/${jobId}`);
            return res.data.data;
        },
        onSuccess: (data) => {
            setMatchResult(data);
        }
    });

    const handleMatch = () => {
        if (selectedJobId) {
            matchMutation.mutate(selectedJobId);
        }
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
                    </div>
                </div>
            </nav>

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        AI Job Matcher
                    </h1>
                    <p className="mt-4 text-lg text-gray-500">
                        Select a job to see how well your profile matches the requirements.
                    </p>
                </div>

                <div className="bg-white shadow sm:rounded-lg p-6">
                    <div className="mb-6">
                        <label htmlFor="job-select" className="block text-sm font-medium text-gray-700">
                            Select a Job
                        </label>
                        <select
                            id="job-select"
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                            value={selectedJobId}
                            onChange={(e) => {
                                setSelectedJobId(e.target.value);
                                setMatchResult(null);
                            }}
                        >
                            <option value="">-- Choose a job --</option>
                            {jobs?.map((job) => (
                                <option key={job._id} value={job._id}>
                                    {job.title} at {job.company}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        onClick={handleMatch}
                        disabled={!selectedJobId || matchMutation.isPending}
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                    >
                        {matchMutation.isPending ? 'Analyzing...' : 'Analyze Match'}
                    </button>
                </div>

                {matchResult && (
                    <div className="mt-8 bg-white shadow sm:rounded-lg overflow-hidden">
                        <div className={`px-4 py-5 sm:px-6 ${matchResult.score >= 70 ? 'bg-green-50' : 'bg-yellow-50'}`}>
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg leading-6 font-medium text-gray-900">
                                    Match Score
                                </h3>
                                <div className="flex items-center">
                                    <Sparkles className={`h-6 w-6 mr-2 ${matchResult.score >= 70 ? 'text-green-600' : 'text-yellow-600'}`} />
                                    <span className={`text-2xl font-bold ${matchResult.score >= 70 ? 'text-green-600' : 'text-yellow-600'}`}>
                                        {matchResult.score}%
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="border-t border-gray-200 px-4 py-5 sm:p-6">
                            <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
                                AI Analysis
                            </h4>
                            <p className="text-gray-900 text-lg">
                                {matchResult.explanation}
                            </p>

                            <div className="mt-6">
                                {matchResult.score >= 70 ? (
                                    <div className="flex items-center text-green-700">
                                        <CheckCircle className="h-5 w-5 mr-2" />
                                        <span>Great fit! You should apply immediately.</span>
                                    </div>
                                ) : (
                                    <div className="flex items-center text-yellow-700">
                                        <AlertTriangle className="h-5 w-5 mr-2" />
                                        <span>Consider highlighting your transferable skills.</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MatchResults;
