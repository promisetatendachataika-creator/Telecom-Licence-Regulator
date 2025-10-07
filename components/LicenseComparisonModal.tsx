
import React from 'react';
import { License } from '../types';
import Modal from './Modal';

interface LicenseComparisonModalProps {
    isOpen: boolean;
    onClose: () => void;
    licenses: [License, License];
}

const ComparisonRow: React.FC<{ label: string; value1: any; value2: any }> = ({ label, value1, value2 }) => {
    const areEqual = JSON.stringify(value1) === JSON.stringify(value2);
    return (
        <tr className={areEqual ? 'bg-white' : 'bg-yellow-50'}>
            <td className="px-4 py-2 font-semibold text-sm text-gray-600 border-r">{label}</td>
            <td className={`px-4 py-2 text-sm ${areEqual ? 'text-gray-800' : 'text-red-700 font-bold'}`}>{value1}</td>
            <td className={`px-4 py-2 text-sm ${areEqual ? 'text-gray-800' : 'text-red-700 font-bold'}`}>{value2}</td>
        </tr>
    );
};

const LicenseComparisonModal: React.FC<LicenseComparisonModalProps> = ({ isOpen, onClose, licenses }) => {
    const [license1, license2] = licenses;
    const formatCurrency = (val: number) => `$${val.toLocaleString()}`;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Compare Licenses"
            footer={
                <div className="flex justify-end">
                    <button onClick={onClose} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">Close</button>
                </div>
            }
        >
            <div className="border rounded-lg overflow-hidden">
                <table className="w-full text-left table-fixed">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-4 py-3 font-bold text-gray-700 w-1/3 border-r">Attribute</th>
                            <th className="px-4 py-3 font-bold text-blue-800 truncate">{license1.companyName}</th>
                            <th className="px-4 py-3 font-bold text-blue-800 truncate">{license2.companyName}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        <ComparisonRow label="License Type" value1={license1.licenseType} value2={license2.licenseType} />
                        <ComparisonRow label="Issue Date" value1={license1.issueDate} value2={license2.issueDate} />
                        <ComparisonRow label="GPS Coordinates" value1={`${license1.gps.lat}, ${license1.gps.lng}`} value2={`${license2.gps.lat}, ${license2.gps.lng}`} />
                        <ComparisonRow label="Email" value1={license1.email} value2={license2.email} />
                        <ComparisonRow label="Application Fee Paid" value1={formatCurrency(license1.applicationFeePaid)} value2={formatCurrency(license2.applicationFeePaid)} />
                        <ComparisonRow label="License Fee Paid" value1={formatCurrency(license1.licenseFeePaid)} value2={formatCurrency(license2.licenseFeePaid)} />
                        <ComparisonRow label="Validity Period (Years)" value1={`${license1.validityPeriodYears} years`} value2={`${license2.validityPeriodYears} years`} />
                        <ComparisonRow label="Annual Frequency Fee" value1={formatCurrency(license1.annualFrequencyFee)} value2={formatCurrency(license2.annualFrequencyFee)} />
                        <ComparisonRow label="Annual USF Contribution" value1={formatCurrency(license1.annualUSFContribution)} value2={formatCurrency(license2.annualUSFContribution)} />
                    </tbody>
                </table>
            </div>
        </Modal>
    );
};

export default LicenseComparisonModal;
   