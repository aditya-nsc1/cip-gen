import React, { useState } from 'react';
import { useCIP } from '../hooks/useCIP';
import Editor from '../components/Editor';
import CIPPreview from '../components/CIPPreview';

const CreateCIP: React.FC = () => {
    const { createCIP, cipData } = useCIP();
    const [problemStatement, setProblemStatement] = useState('');

    const handleGenerateCIP = async () => {
        await createCIP(problemStatement);
    };

    return (
        <div className="create-cip">
            <h1>Create Change Implementation Plan</h1>
            <textarea
                value={problemStatement}
                onChange={(e) => setProblemStatement(e.target.value)}
                placeholder="Describe the problem..."
                rows={5}
                cols={50}
            />
            <button onClick={handleGenerateCIP}>Generate CIP</button>
            <CIPPreview cipData={cipData} />
            <Editor cipData={cipData} />
        </div>
    );
};

export default CreateCIP;