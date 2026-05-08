import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export const aiService = {
  async analyzeLicenseCompliance(licenseData: any): Promise<string> {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

      const prompt = `Analyze this telecom license application for compliance and potential issues:

Company: ${licenseData.companyName}
License Type: ${licenseData.licenseType}
Location: ${licenseData.gps.lat}, ${licenseData.gps.lng}
Fees Paid: Application $${licenseData.applicationFeePaid}, License $${licenseData.licenseFeePaid}
Validity: ${licenseData.validityPeriodYears} years

Please provide:
1. Compliance status
2. Potential red flags
3. Recommendations for approval/denial
4. Any regulatory concerns

Keep the response concise and professional.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error analyzing license:', error);
      return 'Unable to analyze license at this time. Please check your API key configuration.';
    }
  },

  async generateLicenseReport(licenses: any[]): Promise<string> {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

      const licensesSummary = licenses.map(l =>
        `${l.companyName} (${l.licenseType}): $${l.licenseFeePaid} - ${l.issueDate}`
      ).join('\n');

      const prompt = `Generate a summary report for these telecom licenses:

${licensesSummary}

Please provide:
1. Total licenses by type
2. Revenue summary
3. Geographic distribution insights
4. Any trends or patterns

Format as a professional report.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating report:', error);
      return 'Unable to generate report at this time.';
    }
  }
};