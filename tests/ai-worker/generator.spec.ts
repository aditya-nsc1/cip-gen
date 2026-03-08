import { CIPGenerator } from '../../ai-worker/src/processors/cipGenerator';

describe('CIPGenerator', () => {
    let cipGenerator: CIPGenerator;

    beforeEach(() => {
        cipGenerator = new CIPGenerator();
    });

    it('should generate a valid Change Implementation Plan based on the provided problem statement', async () => {
        const problemStatement = 'The system is experiencing downtime due to server overload.';
        const expectedOutput = 'Expected output format of the Change Implementation Plan';

        const result = await cipGenerator.generateCIP(problemStatement);

        expect(result).toBeDefined();
        expect(result).toContain(expectedOutput);
    });

    it('should handle empty problem statements gracefully', async () => {
        const problemStatement = '';

        const result = await cipGenerator.generateCIP(problemStatement);

        expect(result).toBe('Error: Problem statement cannot be empty.');
    });

    it('should throw an error for invalid input types', async () => {
        const problemStatement = 12345; // Invalid input type

        await expect(cipGenerator.generateCIP(problemStatement)).rejects.toThrow('Invalid input type');
    });
});