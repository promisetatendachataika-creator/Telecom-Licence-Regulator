
import React, { useState, useEffect, useCallback } from 'react';
import { License, LicenseType } from './types';
import { INITIAL_LICENSES, BASE_FEES } from './constants';
import Header from './components/Header';
import LicenseTable from './components/LicenseTable';
import LicenseFormModal from './components/LicenseFormModal';
import AdjustFeesModal from './components/AdjustFeesModal';
import LicenseComparisonModal from './components/LicenseComparisonModal';

const App: React.FC = () => {
    const [licenses, setLicenses] = useState<License[]>([]);
    const [baseFees, setBaseFees] = useState(BASE_FEES);
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isFeesModalOpen, setIsFeesModalOpen] = useState(false);
    const [isComparisonModalOpen, setIsComparisonModalOpen] = useState(false);
    const [editingLicense, setEditingLicense] = useState<License | null>(null);
    const [comparingLicenses, setComparingLicenses] = useState<[License, License] | null>(null);

    useEffect(() => {
        try {
            const storedLicenses = localStorage.getItem('licenses');
            if (storedLicenses) {
                setLicenses(JSON.parse(storedLicenses));
            } else {
                setLicenses(INITIAL_LICENSES);
            }
        } catch (error) {
            console.error("Failed to parse licenses from localStorage:", error);
            setLicenses(INITIAL_LICENSES);
        }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem('licenses', JSON.stringify(licenses));
        } catch (error) {
            console.error("Failed to save licenses to localStorage:", error);
        }
    }, [licenses]);

    const handleOpenFormModal = (license: License | null) => {
        setEditingLicense(license);
        setIsFormModalOpen(true);
    };

    const handleCloseFormModal = () => {
        setEditingLicense(null);
        setIsFormModalOpen(false);
    };

    const handleSaveLicense = (license: License) => {
        if (editingLicense) {
            setLicenses(licenses.map(l => l.id === license.id ? license : l));
        } else {
            setLicenses([...licenses, { ...license, id: new Date().toISOString() }]);
        }
        handleCloseFormModal();
    };

    const handleDeleteLicense = (id: string) => {
        if (window.confirm('Are you sure you want to delete this license?')) {
            setLicenses(licenses.filter(l => l.id !== id));
        }
    };

    const handleAdjustFees = (newFees: { ctl: number; prsl: number }) => {
        setBaseFees(newFees);
        setIsFeesModalOpen(false);
    };
    
    const handleCompare = (selectedLicenses: License[]) => {
        if(selectedLicenses.length === 2) {
            setComparingLicenses(selectedLicenses as [License, License]);
            setIsComparisonModalOpen(true);
        } else {
            alert("Please select exactly two licenses to compare.");
        }
    };
    
    const exportToCSV = useCallback(() => {
        const headers = [
            "ID", "Company Name", "License Type", "Issue Date", "GPS Latitude", "GPS Longitude",
            "Email", "Application Fee Paid", "License Fee Paid", "Validity (Years)",
            "Annual Frequency Fee", "Annual USF Contribution"
        ];
        const rows = licenses.map(l => [
            l.id,
            `"${l.companyName.replace(/"/g, '""')}"`,
            l.licenseType,
            l.issueDate,
            l.gps.lat,
            l.gps.lng,
            l.email,
            l.applicationFeePaid,
            l.licenseFeePaid,
            l.validityPeriodYears,
            l.annualFrequencyFee,
            l.annualUSFContribution
        ].join(','));

        const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "licenses.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [licenses]);

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800">
            <Header onAddNew={() => handleOpenFormModal(null)} onAdjustFees={() => setIsFeesModalOpen(true)} onExport={exportToCSV} />
            <main className="container mx-auto p-4 md:p-8">
                <LicenseTable 
                    licenses={licenses} 
                    onEdit={handleOpenFormModal} 
                    onDelete={handleDeleteLicense}
                    onCompare={handleCompare}
                />
            </main>

            {isFormModalOpen && (
                <LicenseFormModal
                    isOpen={isFormModalOpen}
                    onClose={handleCloseFormModal}
                    onSave={handleSaveLicense}
                    license={editingLicense}
                    baseFees={baseFees}
                />
            )}

            {isFeesModalOpen && (
                <AdjustFeesModal
                    isOpen={isFeesModalOpen}
                    onClose={() => setIsFeesModalOpen(false)}
                    onSave={handleAdjustFees}
                    currentFees={baseFees}
                />
            )}
            
            {isComparisonModalOpen && comparingLicenses && (
                <LicenseComparisonModal
                    isOpen={isComparisonModalOpen}
                    onClose={() => setIsComparisonModalOpen(false)}
                    licenses={comparingLicenses}
                />
            )}
        </div>
    );
};

export default App;
   