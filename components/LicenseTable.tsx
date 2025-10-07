
import React, { useState, useMemo } from 'react';
import { License, LicenseType } from '../types';
import { PencilIcon, TrashIcon, ClockIcon } from './Icons';

interface LicenseTableProps {
    licenses: License[];
    onEdit: (license: License) => void;
    onDelete: (id: string) => void;
    onCompare: (selectedLicenses: License[]) => void;
}

const calculateExpiry = (license: License): string => {
    const issueDate = new Date(license.issueDate);
    // Correctly add years. setFullYear handles month/day rollovers.
    const expiryDate = new Date(issueDate.getFullYear() + license.validityPeriodYears, issueDate.getMonth(), issueDate.getDate());
    const now = new Date();
    
    if (expiryDate < now) return 'Expired';

    const diffMillis = expiryDate.getTime() - now.getTime();
    const diffYears = diffMillis / (1000 * 60 * 60 * 24 * 365.25);
    return `${diffYears.toFixed(2)} years`;
};


const LicenseRow: React.FC<{ license: License, onEdit: (license: License) => void, onDelete: (id: string) => void, onSelect: (id: string, isSelected: boolean) => void, isSelected: boolean }> = ({ license, onEdit, onDelete, onSelect, isSelected }) => {
    const [expiry, setExpiry] = useState<string | null>(null);

    const handleCalculateExpiry = () => {
        setExpiry(calculateExpiry(license));
    };

    return (
        <tr className="border-b border-gray-200 hover:bg-blue-50 transition duration-150 ease-in-out">
            <td className="px-5 py-4 whitespace-nowrap text-sm">
                <input 
                    type="checkbox" 
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    checked={isSelected}
                    onChange={(e) => onSelect(license.id, e.target.checked)}
                />
            </td>
            <td className="px-5 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{license.companyName}</td>
            <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${license.licenseType === LicenseType.CTL ? 'bg-green-100 text-green-800' : 'bg-indigo-100 text-indigo-800'}`}>
                    {license.licenseType === LicenseType.CTL ? 'CTL' : 'PRSL'}
                </span>
            </td>
            <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600">{license.issueDate}</td>
            <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600">{license.email}</td>
            <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600">{license.validityPeriodYears} years</td>
            <td className="px-5 py-4 whitespace-nowrap text-sm font-medium">
                {expiry ? (
                     <span className="text-gray-700">{expiry}</span>
                ) : (
                    <button onClick={handleCalculateExpiry} className="text-blue-600 hover:text-blue-800 flex items-center">
                        <ClockIcon className="h-5 w-5 mr-1"/> Calculate
                    </button>
                )}
            </td>
            <td className="px-5 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button onClick={() => onEdit(license)} className="text-indigo-600 hover:text-indigo-900 mr-4">
                    <PencilIcon className="h-5 w-5" />
                </button>
                <button onClick={() => onDelete(license.id)} className="text-red-600 hover:text-red-900">
                     <TrashIcon className="h-5 w-5" />
                </button>
            </td>
        </tr>
    );
};

const LicenseTable: React.FC<LicenseTableProps> = ({ licenses, onEdit, onDelete, onCompare }) => {
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    
    const handleSelect = (id: string, isSelected: boolean) => {
        const newSelectedIds = new Set(selectedIds);
        if(isSelected) {
            newSelectedIds.add(id);
        } else {
            newSelectedIds.delete(id);
        }
        setSelectedIds(newSelectedIds);
    }
    
    const selectedLicenses = useMemo(() => {
        return licenses.filter(l => selectedIds.has(l.id));
    }, [licenses, selectedIds]);

    return (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-4 flex justify-between items-center border-b">
                 <h2 className="text-xl font-semibold text-gray-800">Issued Licenses</h2>
                 {selectedIds.size === 2 && (
                    <button 
                        onClick={() => onCompare(selectedLicenses)}
                        className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg transition duration-150 ease-in-out"
                    >
                        Compare Selected ({selectedIds.size})
                    </button>
                 )}
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Select</th>
                            <th scope="col" className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company Name</th>
                            <th scope="col" className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                            <th scope="col" className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Issue Date</th>
                            <th scope="col" className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                            <th scope="col" className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Validity</th>
                            <th scope="col" className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time to Expiry</th>
                            <th scope="col" className="relative px-5 py-3"><span className="sr-only">Actions</span></th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {licenses.length > 0 ? (
                            licenses.map(license => (
                                <LicenseRow key={license.id} license={license} onEdit={onEdit} onDelete={onDelete} onSelect={handleSelect} isSelected={selectedIds.has(license.id)} />
                            ))
                        ) : (
                            <tr>
                                <td colSpan={8} className="text-center py-10 text-gray-500">No licenses found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LicenseTable;
   