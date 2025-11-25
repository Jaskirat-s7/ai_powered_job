import React from 'react';
import { Building, MapPin, DollarSign, Calendar } from 'lucide-react';

const JobCard = ({ job, onDelete, onEdit }) => {
    const statusColors = {
        saved: 'bg-gray-100 text-gray-800',
        applied: 'bg-blue-100 text-blue-800',
        interviewing: 'bg-yellow-100 text-yellow-800',
        offer: 'bg-green-100 text-green-800',
        rejected: 'bg-red-100 text-red-800'
    };

    return (
        <div className="bg-white shadow rounded-lg p-6 mb-4 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-lg font-medium text-gray-900">{job.title}</h3>
                    <div className="flex items-center mt-1">
                        <Building className="h-4 w-4 text-gray-400 mr-1" />
                        <span className="text-sm text-gray-500">{job.company}</span>
                    </div>
                </div>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColors[job.status]}`}>
                    {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
                {job.location && (
                    <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="h-4 w-4 mr-1" />
                        {job.location}
                    </div>
                )}
                {job.salary && (
                    <div className="flex items-center text-sm text-gray-500">
                        <DollarSign className="h-4 w-4 mr-1" />
                        {job.salary}
                    </div>
                )}
            </div>

            <div className="mt-4">
                <div className="flex flex-wrap gap-2">
                    {job.requiredSkills.map((skill, index) => (
                        <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                            {skill}
                        </span>
                    ))}
                </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
                <button
                    onClick={() => onEdit(job)}
                    className="text-sm text-indigo-600 hover:text-indigo-900 font-medium"
                >
                    Edit
                </button>
                <button
                    onClick={() => onDelete(job._id)}
                    className="text-sm text-red-600 hover:text-red-900 font-medium"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default JobCard;
