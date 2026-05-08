import React, { useState } from 'react';
import Modal from './Modal';
import { aiService } from '../services/aiService';
import { License } from '../types';

interface AIReportModalProps {
    isOpen: boolean;
    onClose: () => void;
    licenses: License[];
}

const AIReportModal: React.FC<AIReportModalProps> = ({ isOpen, onClose, licenses }) => {
    const [report, setReport] = useState<string>('');
    const [loading, setLoading] = useState(false);

    const generateReport = async () => {
        if (licenses.length === 0) {
            alert('No licenses to analyze');
            return;
        }

        setLoading(true);
        try {
            const aiReport = await aiService.generateLicenseReport(licenses);
            setReport(aiReport);
        } catch (error) {
            setReport('Failed to generate AI report. Please check your Gemini API key.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="AI License Analysis Report">
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <p className="text-sm text-gray-600">
                        Generate an AI-powered analysis of your license portfolio
                    </p>
                    <button
                        onClick={generateReport}
                        disabled={loading}
                        className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white px-4 py-2 rounded-lg transition duration-150 ease-in-out"
                    >
                        {loading ? 'Generating...' : 'Generate Report'}
                    </button>
                </div>

                {report && (
                    <div className="border rounded-lg p-4 bg-gray-50">
                        <h3 className="font-semibold mb-2">AI Analysis Report</h3>
                        <div className="whitespace-pre-wrap text-sm text-gray-700 max-h-96 overflow-y-auto">
                            {report}
                        </div>
                    </div>
                )}

                <div className="flex justify-end">
                    <button
                        onClick={onClose}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg transition duration-150 ease-in-out"
                    >
                        Close
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default AIReportModal;