import React from 'react';

const FormPreview = ({ formFields, formData, onInputChange, onSubmit, submittedData }) => {
  return (
    <div className="engine-pane">
      <div>
        <span className="pane-title-amber">Live Rendered Preview</span>

        {formFields.length === 0 ? (
          <p className="form-empty-text">Form is empty, please fill the correct json.</p>
        ) : (
          <form onSubmit={onSubmit} className="dynamic-form">
            {formFields.map((field, idx) => {
              if (!field.type || !field.name) return null;

              return (
                <div key={idx} className="form-group">
                  <label className="form-label">{field.label || field.name}</label>

                  {field.type === 'select' ? (
                    <select
                      onChange={(e) => onInputChange(field.name, e.target.value)}
                      className="form-select"
                    >
                      <option value="">Select an option...</option>
                      {field.options?.map((opt, i) => (
                        <option key={i} value={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : field.type === 'textarea' ? (
                    <textarea
                      placeholder={field.placeholder || ''}
                      onChange={(e) => onInputChange(field.name, e.target.value)}
                      className="form-textarea"
                    />
                  ) : (
                    <input
                      type={field.type}
                      placeholder={field.placeholder || ''}
                      onChange={(e) => onInputChange(field.name, e.target.value)}
                      className="form-input"
                    />
                  )}
                </div>
              );
            })}

            <button type="submit" className="form-submit-btn">
              Submit Form Data
            </button>
          </form>
        )}
      </div>

      {submittedData && (
        <div className="output-box">
          <span className="output-title">Captured State Object (Ready for DB):</span>
          <pre className="output-pre">
            {JSON.stringify(submittedData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default FormPreview;