import React, { useState } from 'react';

const Editor: React.FC = () => {
    const [content, setContent] = useState<string>('');

    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setContent(event.target.value);
    };

    const handleSave = () => {
        // Logic to save content goes here
        console.log('Content saved:', content);
    };

    return (
        <div>
            <h2>Content Editor</h2>
            <textarea
                value={content}
                onChange={handleChange}
                rows={10}
                cols={50}
                placeholder="Write your content here..."
            />
            <br />
            <button onClick={handleSave}>Save</button>
        </div>
    );
};

export default Editor;