import React, { useState } from 'react';
import JsonEditor from './JsonEditor.jsx';
import FormPreview from './FormPreview.jsx';
import './FormEngine.css';

const FormEngine = () => {
    const defaultJSON = `[
  { "type": "text", "name": "username", "label": "Username", "placeholder": "e.g., Sreenu9133" },
  { "type": "email", "name": "email", "label": "Email Address", "placeholder": "enter your email" },
  { "type": "select", "name": "role", "label": "Primary Role", "options": ["MERN Stack Intern", "Android Developer", "UI/UX Designer"] },
  { "type": "textarea", "name": "bio", "label": "Short Bio", "placeholder": "Tell us about your tech stack..." }
]`;

    const [jsonInput, setJsonInput] = useState(defaultJSON);
    const [formFields, setFormFields] = useState(JSON.parse(defaultJSON));
    const [formData, setFormData] = useState({});
    const [jsonError, setJsonError] = useState('');
    const [submittedData, setSubmittedData] = useState(null);

    const handleJsonChange = (val) => {
        setJsonInput(val);
        if (!val.trim()) {
            setFormFields([]);
            setJsonError('');
            return;
        }
        try {
            const parsed = JSON.parse(val);
            if (Array.isArray(parsed)) {
                setFormFields(parsed);
                setJsonError('');
            } else {
                setJsonError('JSON must be an Array of objects!');
            }
        } catch (err) {
            setJsonError('Invalid JSON syntax... type karte raho');
        }
    };

    const handleInputChange = (name, value) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmittedData(formData);
    };

    return (
        <div className="engine-container">
            <header className="engine-header">
                <h1 className="engine-title">Live JSON to UI Form Engine</h1>
                <p className="engine-subtitle">
                    Paste JSON config array on the left, see live working HTML form on the right.
                </p>
            </header>

            <div className="engine-split-grid">
                <JsonEditor
                    jsonInput={jsonInput}
                    jsonError={jsonError}
                    onJsonChange={handleJsonChange}
                />

                <FormPreview
                    formFields={formFields}
                    formData={formData}
                    onInputChange={handleInputChange}
                    onSubmit={handleSubmit}
                    submittedData={submittedData}
                />
            </div>
        </div>
    );
};

export default FormEngine;