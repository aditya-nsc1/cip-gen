import axios from 'axios';

class AIAdapter {
    private apiUrl: string;

    constructor(apiUrl: string) {
        this.apiUrl = apiUrl;
    }

    public async generateCIP(problemStatement: string): Promise<string> {
        try {
            const response = await axios.post(`${this.apiUrl}/generate-cip`, {
                problemStatement,
            });

            return response.data.cip;
        } catch (error) {
            console.error('Error generating CIP:', error);
            throw new Error('Failed to generate Change Implementation Plan');
        }
    }
}

export default AIAdapter;