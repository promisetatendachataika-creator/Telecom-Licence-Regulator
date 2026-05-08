
import React from 'react';
import { PlusIcon, CogIcon, DownloadIcon } from './Icons';

interface HeaderProps {
    onAddNew: () => void;
    onAdjustFees: () => void;
    onExport: () => void;
    onGenerateReport: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAddNew, onAdjustFees, onExport, onGenerateReport }) => {
    return (
        <header className="bg-white shadow-md">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center">
                        <svg className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                        </svg>
                        <h1 className="ml-3 text-2xl font-bold text-gray-800">
                            Telecom License Regulator
                        </h1>
                    </div>
                    <div className="flex items-center space-x-2">
                         <button
                            onClick={onGenerateReport}
                            className="flex items-center bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg shadow-sm transition duration-150 ease-in-out"
                        >
                            <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                            AI Report
                        </button>
                        <button
                            onClick={onExport}
                            className="flex items-center bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg shadow-sm transition duration-150 ease-in-out"
                        >
                            <DownloadIcon className="h-5 w-5 mr-2" />
                            Export CSV
                        </button>
                        <button
                            onClick={onAdjustFees}
                            className="flex items-center bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg shadow-sm transition duration-150 ease-in-out"
                        >
                            <CogIcon className="h-5 w-5 mr-2" />
                            Adjust Fees
                        </button>
                        <button
                            onClick={onAddNew}
                            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-sm transition duration-150 ease-in-out"
                        >
                            <PlusIcon className="h-5 w-5 mr-2" />
                            Add License
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
   