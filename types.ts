
export enum LicenseType {
    CTL = 'Cellular Telecommunications License',
    PRSL = 'Public Radio Station License',
}

export interface License {
    id: string;
    companyName: string;
    licenseType: LicenseType;
    issueDate: string; // ISO string format YYYY-MM-DD
    gps: { lat: number; lng: number };
    email: string;
    applicationFeePaid: number;
    licenseFeePaid: number;
    validityPeriodYears: number;
    annualFrequencyFee: number; // Only for PRSL
    annualUSFContribution: number; // Only for CTL
}
   