
import React, { useState, useEffect } from 'react';
import { License, LicenseType } from '../types';
import Modal from './Modal';

interface LicenseFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (license: License) => void;
    license: License | null;
    baseFees: { ctl: number; prsl: number };
}

const emptyLicense: Omit<License, 'id'> = {
    companyName: '',
    licenseType: LicenseType.CTL,
    issueDate: '',
    gps: { lat: 0, lng: 0 },
    email: '',
    applicationFeePaid: 0,
    licenseFeePaid: 0,
    validityPeriodYears: 15,
    annualFrequencyFee: 0,
    annualUSFContribution: 0,
};

const LicenseFormModal: React.FC<LicenseFormModalProps> = ({ isOpen, onClose, onSave, license, baseFees }) => {
    const [formData, setFormData] = useState(license ? { ...license } : { ...emptyLicense, id: '' });
    const [isLocating, setIsLocating] = useState(false);
    const [locationMessage, setLocationMessage] = useState<string>('');
    const [locationError, setLocationError] = useState<string>('');

    useEffect(() => {
        const newFormData = license ? { ...license } : { ...emptyLicense, id: '' };
        if (!license) {
            newFormData.applicationFeePaid = baseFees.ctl;
        }
        setFormData(newFormData);
        setLocationMessage('');
        setLocationError('');
    }, [license, isOpen, baseFees]);

    const parseFieldValue = (name: string, value: string) => {
        const numericFields = [
            'applicationFeePaid',
            'licenseFeePaid',
            'validityPeriodYears',
            'annualFrequencyFee',
            'annualUSFContribution'
        ];

        if (numericFields.includes(name)) {
            return parseFloat(value) || 0;
        }

        return value;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: parseFieldValue(name, value) }));
    };

    const handleGpsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            gps: { ...prev.gps, [name]: parseFloat(value) || 0 }
        }));
    };

    const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newType = e.target.value as LicenseType;
        setFormData(prev => ({
            ...prev,
            licenseType: newType,
            applicationFeePaid: newType === LicenseType.CTL ? baseFees.ctl : baseFees.prsl,
            validityPeriodYears: newType === LicenseType.CTL ? 15 : prev.validityPeriodYears === 15 ? 5 : prev.validityPeriodYears,
            annualFrequencyFee: newType === LicenseType.PRSL ? 3000 : 0,
            annualUSFContribution: newType === LicenseType.CTL ? (prev.annualUSFContribution || 25000) : 0,
        }));
    };

    const handleUseCurrentLocation = () => {
        if (!navigator.geolocation) {
            setLocationError('Geolocation is not supported by your browser.');
            return;
        }

        setIsLocating(true);
        setLocationError('');
        setLocationMessage('Requesting current location...');

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;

                setFormData(prev => ({
                    ...prev,
                    gps: {
                        lat,
                        lng
                    }
                }));

                setLocationMessage(`Location set to ${lat.toFixed(6)}, ${lng.toFixed(6)}`);
                setIsLocating(false);
            },
            (error) => {
                setLocationError(error.message || 'Unable to read current location.');
                setLocationMessage('');
                setIsLocating(false);
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 60000
            }
        );
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData as License);
    };
    
    const isCTL = formData.licenseType === LicenseType.CTL;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={license ? 'Edit License' : 'Add New License'}
            footer={
                <div className="flex justify-end space-x-3">
                    <button type="button" onClick={onClose} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg">Cancel</button>
                    <button type="submit" form="licenseForm" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">Save Changes</button>
                </div>
            }
        >
            <form id="licenseForm" onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">License Type</label>
                    <select name="licenseType" value={formData.licenseType} onChange={handleTypeChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                        <option value={LicenseType.CTL}>Cellular Telecommunications License</option>
                        <option value={LicenseType.PRSL}>Public Radio Station License</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Company Name</label>
                    <input type="text" name="companyName" value={formData.companyName} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Issue Date</label>
                        <input type="date" name="issueDate" value={formData.issueDate} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700">GPS Latitude</label>
                        <input type="number" step="any" name="lat" value={formData.gps.lat} onChange={handleGpsChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">GPS Longitude</label>
                        <input type="number" step="any" name="lng" value={formData.gps.lng} onChange={handleGpsChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p className="text-sm text-gray-600">Use browser geolocation to fill the coordinates automatically.</p>
                    <button
                        type="button"
                        onClick={handleUseCurrentLocation}
                        disabled={isLocating}
                        className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2 px-4 rounded-lg transition duration-150 ease-in-out"
                    >
                        {isLocating ? 'Locating…' : 'Use Current Location'}
                    </button>
                </div>

                {(locationMessage || locationError) && (
                    <div className="mt-3 text-sm">
                        {locationMessage && <p className="text-green-700">{locationMessage}</p>}
                        {locationError && <p className="text-red-700">{locationError}</p>}
                    </div>
                )}

                {(formData.gps.lat !== 0 || formData.gps.lng !== 0) && (
                    <div className="mt-4 rounded-lg overflow-hidden border border-gray-200">
                        <div className="bg-gray-50 p-2 text-sm text-gray-600">Live location preview</div>
                        <img
                            src={`https://staticmap.openstreetmap.de/staticmap.php?center=${formData.gps.lat},${formData.gps.lng}&zoom=12&size=600x300&markers=${formData.gps.lat},${formData.gps.lng},red-pushpin`}
                            alt="Map preview"
                            className="w-full h-64 object-cover"
                        />
                        <div className="p-3 bg-white text-sm text-gray-700">
                            <a
                                href={`https://www.openstreetmap.org/?mlat=${formData.gps.lat}&mlon=${formData.gps.lng}#map=14/${formData.gps.lat}/${formData.gps.lng}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-600 hover:underline"
                            >
                                Open location in OpenStreetMap
                            </a>
                        </div>
                    </div>
                )}

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Application Fee Paid (USD)</label>
                        <input type="number" name="applicationFeePaid" value={formData.applicationFeePaid} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">License Fee Paid (USD)</label>
                        <input type="number" name="licenseFeePaid" value={formData.licenseFeePaid} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                </div>
                
                 <div>
                    <label className="block text-sm font-medium text-gray-700">Validity Period (Years)</label>
                    <input type="number" name="validityPeriodYears" value={formData.validityPeriodYears} onChange={handleChange} required disabled={isCTL} className={`mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${isCTL ? 'bg-gray-100' : ''}`} />
                </div>

                {isCTL ? (
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Annual USF Contribution (USD)</label>
                        <input type="number" name="annualUSFContribution" value={formData.annualUSFContribution} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                ) : (
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Annual Frequency Fee (USD)</label>
                        <input type="number" name="annualFrequencyFee" value={formData.annualFrequencyFee} onChange={handleChange} required disabled className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-100 focus:outline-none" />
                    </div>
                )}
            </form>
        </Modal>
    );
};

export default LicenseFormModal;
   