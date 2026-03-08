import React from 'react';

interface CIPPreviewProps {
    title: string;
    description: string;
    implementationSteps: string[];
    impactAssessment: string;
}

const CIPPreview: React.FC<CIPPreviewProps> = ({ title, description, implementationSteps, impactAssessment }) => {
    return (
        <div className="cip-preview">
            <h2>{title}</h2>
            <p>{description}</p>
            <h3>Implementation Steps</h3>
            <ul>
                {implementationSteps.map((step, index) => (
                    <li key={index}>{step}</li>
                ))}
            </ul>
            <h3>Impact Assessment</h3>
            <p>{impactAssessment}</p>
        </div>
    );
};

export default CIPPreview;