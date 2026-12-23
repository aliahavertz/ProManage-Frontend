
import { useState, type FormEvent } from "react";
import {
  FileText,
  CalendarDays,
  Wallet,
  Target,
  CheckCircle2,
  Send,
  RotateCcw,
} from "lucide-react";

import { Button, Label } from "ui-components";
import { useProjectRequestStore } from "../stores/projectRequestStore";
import "./FormSubmission.css";

export function FormSubmission() {
  const { formData, updateField, resetForm } =
    useProjectRequestStore();

  const [formError, setFormError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedId, setSubmittedId] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    setIsSubmitted(false);

    if (formData.endDate < formData.startDate) {
      setFormError(
        "Expected completion date cannot be earlier than the start date."
      );
      return;
    }

    if (Number(formData.estimatedBudget) <= 0) {
      setFormError("Estimated budget must be greater than zero.");
      return;
    }

    const requestId = `REQ-${Date.now().toString().slice(-6)}`;

    setSubmittedId(requestId);
    setIsSubmitted(true);
    resetForm();
  };

  const handleReset = () => {
    resetForm();
    setFormError("");
    setIsSubmitted(false);
  };

  return (
    <div className="form-submission-page">
      <div className="form-submission-header">
        <div>
          <p className="page-eyebrow">PROJECT MANAGEMENT</p>
          <h2>Project Request Form</h2>
          <p>
            Submit a new project proposal for organizational review.
          </p>
        </div>

        <div className="form-request-badge">
          <FileText size={16} />
          New Request
        </div>
      </div>

      {isSubmitted ? (
        <section className="request-success-card">
          <div className="request-success-icon">
            <CheckCircle2 size={34} />
          </div>

          <h3>Request Submitted Successfully!</h3>
          <p>
            Your project request has been recorded in this demo.
            You can use the reference number below for tracking.
          </p>

          <div className="request-reference">
            <span>REQUEST REFERENCE</span>
            <strong>{submittedId}</strong>
          </div>

          <Button type="button" onClick={() => setIsSubmitted(false)}>
            Submit Another Request
          </Button>
        </section>
      ) : (
        <form className="request-form" onSubmit={handleSubmit}>
          {/* Section 1: Project Information */}
          <section className="request-form-section">
            <div className="request-section-heading">
              <div className="request-section-icon">
                <FileText size={19} />
              </div>

              <div>
                <span>SECTION 01</span>
                <h3>Project Information</h3>
                <p>Provide the basic details of your proposed project.</p>
              </div>
            </div>

            <div className="request-form-grid">
              <div className="request-form-field full-width">
                <Label htmlFor="request-project-name" size="sm" required>
                  Project Name
                </Label>
                <input
                  id="request-project-name"
                  type="text"
                  placeholder="Enter your project name"
                  value={formData.projectName}
                  onChange={(e) =>
                    updateField("projectName", e.target.value)
                  }
                  required
                />
              </div>

              <div className="request-form-field full-width">
                <Label htmlFor="request-description" size="sm" required>
                  Project Description
                </Label>
                <textarea
                  id="request-description"
                  placeholder="Describe the purpose and scope of this project..."
                  rows={4}
                  value={formData.description}
                  onChange={(e) =>
                    updateField("description", e.target.value)
                  }
                  required
                />
              </div>

              <div className="request-form-field">
                <Label htmlFor="request-department" size="sm" required>
                  Requesting Department
                </Label>
                <select
                  id="request-department"
                  value={formData.department}
                  onChange={(e) =>
                    updateField("department", e.target.value)
                  }
                  required
                >
                  <option value="">Select department</option>
                  <option value="Software Engineering">
                    Software Engineering
                  </option>
                  <option value="Enterprise Solutions">
                    Enterprise Solutions
                  </option>
                  <option value="IT Infrastructure">
                    IT Infrastructure
                  </option>
                  <option value="Application Development">
                    Application Development
                  </option>
                  <option value="Business Intelligence">
                    Business Intelligence
                  </option>
                  <option value="Human Resources">Human Resources</option>
                  <option value="Finance">Finance</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="request-form-field">
                <Label htmlFor="request-manager" size="sm" required>
                  Project Manager
                </Label>
                <input
                  id="request-manager"
                  type="text"
                  placeholder="Enter project manager's name"
                  value={formData.projectManager}
                  onChange={(e) =>
                    updateField("projectManager", e.target.value)
                  }
                  required
                />
              </div>
            </div>
          </section>

          {/* Section 2: Project Timeline */}
          <section className="request-form-section">
            <div className="request-section-heading">
              <div className="request-section-icon">
                <CalendarDays size={19} />
              </div>

              <div>
                <span>SECTION 02</span>
                <h3>Project Timeline</h3>
                <p>Specify your proposed project duration.</p>
              </div>
            </div>

            <div className="request-form-grid">
              <div className="request-form-field">
                <Label htmlFor="request-start-date" size="sm" required>
                  Proposed Start Date
                </Label>
                <input
                  id="request-start-date"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) =>
                    updateField("startDate", e.target.value)
                  }
                  required
                />
              </div>

              <div className="request-form-field">
                <Label htmlFor="request-end-date" size="sm" required>
                  Expected Completion Date
                </Label>
                <input
                  id="request-end-date"
                  type="date"
                  min={formData.startDate || undefined}
                  value={formData.endDate}
                  onChange={(e) =>
                    updateField("endDate", e.target.value)
                  }
                  required
                />
              </div>
            </div>
          </section>

          {/* Section 3: Budget and Resources */}
          <section className="request-form-section">
            <div className="request-section-heading">
              <div className="request-section-icon">
                <Wallet size={19} />
              </div>

              <div>
                <span>SECTION 03</span>
                <h3>Budget & Resources</h3>
                <p>Outline the estimated financial and resource requirements.</p>
              </div>
            </div>

            <div className="request-form-grid">
              <div className="request-form-field">
                <Label htmlFor="request-budget" size="sm" required>
                  Estimated Budget (RM)
                </Label>
                <input
                  id="request-budget"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="e.g. 150000"
                  value={formData.estimatedBudget}
                  onChange={(e) =>
                    updateField("estimatedBudget", e.target.value)
                  }
                  required
                />
              </div>

              <div className="request-form-field">
                <Label htmlFor="request-resources" size="sm" required>
                  Required Resources
                </Label>
                <input
                  id="request-resources"
                  type="text"
                  placeholder="e.g. Developers, Designers, Software"
                  value={formData.requiredResources}
                  onChange={(e) =>
                    updateField("requiredResources", e.target.value)
                  }
                  required
                />
              </div>
            </div>
          </section>

          {/* Section 4: Objectives and Supporting Information */}
          <section className="request-form-section">
            <div className="request-section-heading">
              <div className="request-section-icon">
                <Target size={19} />
              </div>

              <div>
                <span>SECTION 04</span>
                <h3>Objectives & Supporting Information</h3>
                <p>Explain the goals and expected impact of your project.</p>
              </div>
            </div>

            <div className="request-form-grid">
              <div className="request-form-field full-width">
                <Label htmlFor="request-objectives" size="sm" required>
                  Project Objectives
                </Label>
                <textarea
                  id="request-objectives"
                  rows={3}
                  placeholder="What are the main objectives of this project?"
                  value={formData.objectives}
                  onChange={(e) =>
                    updateField("objectives", e.target.value)
                  }
                  required
                />
              </div>

              <div className="request-form-field full-width">
                <Label htmlFor="request-outcomes" size="sm" required>
                  Expected Outcomes
                </Label>
                <textarea
                  id="request-outcomes"
                  rows={3}
                  placeholder="What results or benefits do you expect?"
                  value={formData.expectedOutcomes}
                  onChange={(e) =>
                    updateField("expectedOutcomes", e.target.value)
                  }
                  required
                />
              </div>

              <div className="request-form-field full-width">
                <Label htmlFor="request-remarks" size="sm">
                  Additional Remarks
                </Label>
                <textarea
                  id="request-remarks"
                  rows={3}
                  placeholder="Add any additional information (optional)..."
                  value={formData.remarks}
                  onChange={(e) =>
                    updateField("remarks", e.target.value)
                  }
                />
              </div>
            </div>
          </section>

          {formError && (
            <p className="request-form-error" role="alert">
              {formError}
            </p>
          )}

          <div className="request-form-footer">
            <p>
              Please review all information before submitting your request.
            </p>

            <div className="request-form-actions">
              <Button
                type="button"
                variant="outline"
                onClick={handleReset}
              >
                <RotateCcw size={16} />
                Reset Form
              </Button>

              <Button type="submit">
                <Send size={16} />
                Submit Request
              </Button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
