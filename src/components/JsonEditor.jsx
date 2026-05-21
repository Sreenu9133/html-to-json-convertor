import React from 'react';

const JsonEditor = ({ jsonInput, jsonError, onJsonChange }) => {
    return (
        <div className="engine-pane">
            <div className="pane-title-blue">Raw JSON Config Input</div>
            <textarea
                value={jsonInput}
                onChange={(e) => onJsonChange(e.target.value)}
                className={`json-textarea ${jsonError ? 'error-border' : ''}`}
                placeholder="Paste your JSON config array here..."
            />
            {jsonError && <div className="json-error-text">{jsonError}</div>}
        </div>
    );
};

export default JsonEditor;