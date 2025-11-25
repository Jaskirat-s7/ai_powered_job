import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

const StatsCard = ({ title, value, icon: Icon, trend, trendValue, color }) => {
    return (
        <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
                <div className="flex items-center">
                    <div className="flex-shrink-0">
                        <div className={`rounded-md p-3 ${color}`}>
                            <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                        </div>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                        <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
                            <dd>
                                <div className="text-lg font-medium text-gray-900">{value}</div>
                            </dd>
                        </dl>
                    </div>
                </div>
            </div>
            <div className="bg-gray-50 px-5 py-3">
                <div className="text-sm">
                    <div className="font-medium text-cyan-700 hover:text-cyan-900">
                        {trend === 'up' ? (
                            <span className="text-green-600 flex items-center">
                                <ArrowUp className="h-4 w-4 mr-1" /> {trendValue}
                            </span>
                        ) : trend === 'down' ? (
                            <span className="text-red-600 flex items-center">
                                <ArrowDown className="h-4 w-4 mr-1" /> {trendValue}
                            </span>
                        ) : (
                            <span className="text-gray-500">{trendValue}</span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatsCard;
