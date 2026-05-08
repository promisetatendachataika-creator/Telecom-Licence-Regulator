
import React, { useState } from 'react';
import Modal from './Modal';

interface AdjustFeesModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (newFees: { ctl: number; prsl: number }) => void;
    currentFees: { ctl: number; prsl: number };
}

const AdjustFeesModal: React.FC<AdjustFeesModalProps> = ({ isOpen, onClose, onSave, currentFees }) => {
    const [percentage, setPercentage] = useState(0);

    const newCtlFee = currentFees.ctl * (1 + percentage / 100);
    const newPrslFee = currentFees.prsl * (1 + percentage / 100);

    const handleSubmit = () => {
        if (confirm(`This will update the base application fees. New CTL fee: ${newCtlFee.toFixed(2)}, New PRSL fee: ${newPrslFee.toFixed(2)}. Do you want to proceed?`)) {
            onSave({
                ctl: parseFloat(newCtlFee.toFixed(2)),
                prsl: parseFloat(newPrslFee.toFixed(2)),
            });
        }
    };
    
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Adjust Base Application Fees"
            footer={
                <div className="flex justify-end space-x-3">
                    <button type="button" onClick={onClose} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg">Cancel</button>
                    <button type="button" onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">Apply Adjustment</button>
                </div>
            }
        >
            <div className="space-y-4">
                <div>
                    <label htmlFor="percentage" className="block text-sm font-medium text-gray-700">Adjustment Percentage (%)</label>
                    <p className="text-xs text-gray-500 mb-1">Enter a positive value to increase, negative to decrease.</p>
                    <input
                        type="number"
                        id="percentage"
                        value={percentage}
                        onChange={(e) => setPercentage(parseFloat(e.target.value) || 0)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                <div className="space-y-2 pt-4 border-t">
                    <h4 className="font-semibold">Projected New Fees:</h4>
                    <div className="flex justify-between">
                        <span className="text-gray-600">CTL Application Fee:</span>
                        <span className="font-mono text-gray-800">${currentFees.ctl.toLocaleString()} &gt; <span className="font-bold text-green-600">${newCtlFee.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span></span>
                    </div>
                     <div className="flex justify-between">
                        <span className="text-gray-600">PRSL Application Fee:</span>
                        <span className="font-mono text-gray-800">${currentFees.prsl.toLocaleString()} &gt; <span className="font-bold text-green-600">${newPrslFee.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span></span>
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default AdjustFeesModal;
   