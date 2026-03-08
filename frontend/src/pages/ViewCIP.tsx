import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getCIP } from '../services/api';

const ViewCIP: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [cipData, setCipData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCIP = async () => {
            try {
                const data = await getCIP(id);
                setCipData(data);
            } catch (err) {
                setError('Failed to fetch Change Implementation Plan');
            } finally {
                setLoading(false);
            }
        };

        fetchCIP();
    }, [id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h1>Change Implementation Plan</h1>
            <h2>{cipData.title}</h2>
            <p>{cipData.description}</p>
            {/* Render other CIP details as needed */}
        </div>
    );
};

export default ViewCIP;