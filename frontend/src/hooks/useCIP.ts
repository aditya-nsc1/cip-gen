import { useState, useEffect } from 'react';
import { generateCIP } from '../services/api';

const useCIP = (problemStatement) => {
    const [cip, setCIP] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (problemStatement) {
            const fetchCIP = async () => {
                setLoading(true);
                setError(null);
                try {
                    const response = await generateCIP(problemStatement);
                    setCIP(response.data);
                } catch (err) {
                    setError(err.message);
                } finally {
                    setLoading(false);
                }
            };

            fetchCIP();
        }
    }, [problemStatement]);

    return { cip, loading, error };
};

export default useCIP;