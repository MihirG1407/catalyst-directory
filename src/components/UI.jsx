import React from 'react';

import { Mail, Star, X, Copy } from 'lucide-react';

export const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[80vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between p-4 border-b border-slate-100">
                    <h2 className="text-lg font-bold text-slate-900">{title}</h2>
                    <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-full transition-colors">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>
                <div className="overflow-y-auto p-4">
                    {children}
                </div>
            </div>
        </div>
    );
};

export const Badge = ({ children, className = "" }) => {
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200 ${className}`}>
            {children}
        </span>
    );
};

export const Card = ({ title, subtitle, email, tags, children, meta, type, isSaved, onToggleSave, onClick }) => {
    return (
        <div
            onClick={onClick}
            className={`bg-white rounded-lg border border-slate-200 shadow-sm flex flex-col h-full group ${onClick ? 'cursor-pointer hover:shadow-md transition-shadow duration-200' : ''}`}
        >
            <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-2">
                    <div className="pr-4">
                        <h3 className="text-lg font-bold text-slate-900 leading-tight">{title}</h3>
                        {subtitle && <p className="text-sm text-slate-500 font-medium mt-1">{subtitle}</p>}
                    </div>

                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggleSave();
                        }}
                        className="p-1.5 -mt-1 -mr-1 rounded-full hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20 shrink-0"
                    >
                        <Star
                            size={22}
                            className={`transition-colors ${isSaved ? "fill-yellow-400 text-yellow-400" : "text-slate-300 hover:text-slate-400"}`}
                        />
                    </button>
                </div>

                <div className="mb-4">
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
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-center w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors"
                >
                    Send Mail
                </a>
            </div>
        </div>
    );
};
