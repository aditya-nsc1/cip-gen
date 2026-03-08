import React, { useState } from 'react';

const Editor: React.FC<{ onGenerateCIP: (content: string) => void }> = ({ onGenerateCIP }) => {
    const [content, setContent] = useState<string>('');

    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setContent(event.target.value);
    };

    const handleGenerate = () => {
        onGenerateCIP(content);
    };

    return (
        <div className="editor">
            <h2>Edit Change Implementation Plan</h2>
            <textarea
                value={content}
                onChange={handleChange}
                rows={10}
                cols={50}
                placeholder="Enter your change implementation plan here..."
            />
            <button onClick={handleGenerate}>Generate CIP</button>
        </div>
    );
};

export default Editor;