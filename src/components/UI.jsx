import React from 'react';

import { Mail } from 'lucide-react';

export const Badge = ({ children, className = "" }) => {
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200 ${className}`}>
            {children}
        </span>
    );
};

export const Card = ({ title, subtitle, email, tags, children, meta, type }) => {
    return (
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col h-full">
            <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 leading-tight">{title}</h3>
                        {subtitle && <p className="text-sm text-slate-500 font-medium mt-1">{subtitle}</p>}
                    </div>
                    {type === 'founder' && meta && (
                        <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-semibold ${meta === 'Ideation' ? 'bg-yellow-100 text-yellow-800' :
                            meta === 'MVP' ? 'bg-purple-100 text-purple-800' :
                                meta === 'Seed' ? 'bg-green-100 text-green-800' :
                                    'bg-gray-100 text-gray-800'
                            }`}>
                            {meta}
                        </span>
                    )}
                </div>

                {children}

                {tags && tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                        {tags.map((tag, i) => (
                            <Badge key={i}>{tag.trim()}</Badge>
                        ))}
                    </div>
                )}
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 rounded-b-lg flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm text-slate-600 overflow-hidden">
                    <Mail size={16} className="text-slate-400 shrink-0" />
                    <span className="truncate" title={email}>{email}</span>
                </div>
                <a
                    href={`mailto:${email}`}
                    className="flex items-center justify-center w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors"
                >
                    Send Mail
                </a>
            </div>
        </div>
    );
};
