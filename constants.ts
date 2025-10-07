
import { License, LicenseType } from './types';

export const BASE_FEES = {
    ctl: 100000, // Simplified for demo purposes
    prsl: 2000,
};

export const INITIAL_LICENSES: License[] = [
    {
        id: 'ctl-1',
        companyName: 'Global Connect Inc.',
        licenseType: LicenseType.CTL,
        issueDate: '2010-05-20',
        gps: { lat: -17.8252, lng: 31.0335 },
        email: 'contact@globalconnect.com',
        applicationFeePaid: 100000,
        licenseFeePaid: 500000,
        validityPeriodYears: 15,
        annualFrequencyFee: 0,
        annualUSFContribution: 25000,
    },
    {
        id: 'prsl-1',
        companyName: 'Capital Radio FM',
        licenseType: LicenseType.PRSL,
        issueDate: '2022-01-15',
        gps: { lat: -17.8294, lng: 31.0475 },
        email: 'info@capitalradio.fm',
        applicationFeePaid: 2000,
        licenseFeePaid: 10000,
        validityPeriodYears: 5,
        annualFrequencyFee: 3000,
        annualUSFContribution: 0,
    },
    {
        id: 'ctl-2',
        companyName: 'Future Link',
        licenseType: LicenseType.CTL,
        issueDate: '2018-11-01',
        gps: { lat: -20.1544, lng: 28.5833 },
        email: 'support@futurelink.co',
        applicationFeePaid: 100000,
        licenseFeePaid: 550000,
        validityPeriodYears: 15,
        annualFrequencyFee: 0,
        annualUSFContribution: 30000,
    },
];
   