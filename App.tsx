
import React, { useState, useEffect, useCallback } from 'react';
import { License, LicenseType } from './types';
import { INITIAL_LICENSES, BASE_FEES } from './constants';
import { licenseService } from './services/licenseService';
import Header from './components/Header';
import LicenseTable from './components/LicenseTable';
import LicenseFormModal from './components/LicenseFormModal';
import AdjustFeesModal from './components/AdjustFeesModal';
import LicenseComparisonModal from './components/LicenseComparisonModal';
import AIReportModal from './components/AIReportModal';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
    const [licenses, setLicenses] = useState<License[]>([]);
    const [filteredLicenses, setFilteredLicenses] = useState<License[]>([]);
    const [baseFees, setBaseFees] = useState(BASE_FEES);
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isFeesModalOpen, setIsFeesModalOpen] = useState(false);
    const [isComparisonModalOpen, setIsComparisonModalOpen] = useState(false);
    const [isAIReportModalOpen, setIsAIReportModalOpen] = useState(false);
    const [editingLicense, setEditingLicense] = useState<License | null>(null);
    const [comparingLicenses, setComparingLicenses] = useState<[License, License] | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadLicenses();
    }, []);

    useEffect(() => {
        if (searchTerm) {
            const filtered = licenses.filter(license =>
                license.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                license.licenseType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                license.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredLicenses(filtered);
        } else {
            setFilteredLicenses(licenses);
        }
    }, [licenses, searchTerm]);

    const loadLicenses = async () => {
        try {
            setLoading(true);
            const data = await licenseService.getAllLicenses();
            setLicenses(data);
            setError(null);
        } catch (err) {
            setError('Failed to load licenses');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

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

    const handleSaveLicense = async (license: License) => {
        try {
            if (editingLicense) {
                const success = await licenseService.updateLicense(license.id, license);
                if (!success) {
                    throw new Error('Unable to update license');
                }
                setLicenses(licenses.map(l => l.id === license.id ? license : l));
            } else {
                const newId = await licenseService.addLicense(license);
                if (!newId) {
                    throw new Error('Unable to create license');
                }
                setLicenses([...licenses, { ...license, id: newId }]);
            }
            handleCloseFormModal();
        } catch (error) {
            console.error('Error saving license:', error);
            alert('Failed to save license. Please try again.');
        }
    };

    const handleDeleteLicense = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this license?')) {
            try {
                const success = await licenseService.deleteLicense(id);
                if (success) {
                    setLicenses(licenses.filter(l => l.id !== id));
                }
            } catch (error) {
                console.error('Error deleting license:', error);
                alert('Failed to delete license. Please try again.');
            }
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
            <Header
                onAddNew={() => handleOpenFormModal(null)}
                onAdjustFees={() => setIsFeesModalOpen(true)}
                onExport={exportToCSV}
                onGenerateReport={() => setIsAIReportModalOpen(true)}
            />
            <main className="container mx-auto p-4 md:p-8">
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                        {error}
                    </div>
                )}

                <div className="mb-4">
                    <input
                        type="text"
                        placeholder="Search licenses by company, type, or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                {loading ? (
                    <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading licenses...</p>
                    </div>
                ) : (
                    <>
                        <Dashboard licenses={filteredLicenses} />
                        <LicenseTable
                            licenses={filteredLicenses}
                            onEdit={handleOpenFormModal}
                            onDelete={handleDeleteLicense}
                            onCompare={handleCompare}
                        />
                    </>
                )}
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

            {isAIReportModalOpen && (
                <AIReportModal
                    isOpen={isAIReportModalOpen}
                    onClose={() => setIsAIReportModalOpen(false)}
                    licenses={licenses}
                />
            )}
        </div>
    );
};

export default App;
   