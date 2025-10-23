import { IonContent, IonPage, IonToast } from '@ionic/react';
import { useState } from 'react';
import NavBar from '../components/NavBar';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Contact.css';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastColor, setToastColor] = useState<'success' | 'danger'>('success');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedForms, setSubmittedForms] = useState<FormData[]>([]);

  const handleChange = (fieldName: keyof FormData, value: string | number | null | undefined) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value || ''
    }));
    // Clear error for this field when user starts typing
    if (formErrors[fieldName]) {
      setFormErrors(prev => ({
        ...prev,
        [fieldName]: undefined
      }));
    }
  };

  const validateForm = (): boolean => {
    const errors: FormErrors = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        errors.email = 'Please enter a valid email address';
      }
    }

    if (!formData.subject.trim()) {
      errors.subject = 'Subject is required';
    } else if (formData.subject.trim().length < 5) {
      errors.subject = 'Subject must be at least 5 characters';
    }

    if (!formData.message.trim()) {
      errors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      setToastMessage('Please fix the errors in the form');
      setToastColor('danger');
      setShowToast(true);
      return;
    }

    // Store submitted form
    setSubmittedForms([...submittedForms, { ...formData }]);

    // Success message
    setToastMessage(`Thank you, ${formData.name}! Your message has been sent successfully.`);
    setToastColor('success');
    setShowToast(true);
    setIsSubmitted(true);

    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });

    // Reset submitted state after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleClear = () => {
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setFormErrors({});
  };

  return (
    <IonPage>
      <NavBar title="ShopEase" />
      <IonContent fullscreen>

        <div className="contact-container container mt-5 mb-5">
          {/* Info Card */}
          <div className="row mb-4">
            <div className="col-md-8 offset-md-2">
              <div className="card contact-info-card">
                <div className="card-header">
                  <h5 className="card-title mb-0">Get In Touch</h5>
                </div>
                <div className="card-body">
                  <p>Have a question or feedback? We'd love to hear from you. Fill out the form below and we'll get back to you as soon as possible.</p>
                  {submittedForms.length > 0 && (
                    <span className="badge bg-success">
                      ✓ {submittedForms.length} message(s) sent
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="contact-form row mb-4">
            <div className="col-md-8 offset-md-2">
              <div className="card">
                <div className="card-header">
                  <h5 className="card-title mb-0">Send us a Message</h5>
                </div>
                <div className="card-body">
                  {/* Name Field */}
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input
                      id="name"
                      type="text"
                      className={`form-control ${formErrors.name ? 'is-invalid' : ''}`}
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      required
                      minLength={2}
                    />
                    {formErrors.name && (
                      <div className="invalid-feedback d-block">{formErrors.name}</div>
                    )}
                  </div>

                  {/* Email Field */}
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      id="email"
                      type="email"
                      className={`form-control ${formErrors.email ? 'is-invalid' : ''}`}
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      required
                    />
                    {formErrors.email && (
                      <div className="invalid-feedback d-block">{formErrors.email}</div>
                    )}
                  </div>

                  {/* Subject Field */}
                  <div className="mb-3">
                    <label htmlFor="subject" className="form-label">Subject</label>
                    <input
                      id="subject"
                      type="text"
                      className={`form-control ${formErrors.subject ? 'is-invalid' : ''}`}
                      value={formData.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      required
                      minLength={5}
                    />
                    {formErrors.subject && (
                      <div className="invalid-feedback d-block">{formErrors.subject}</div>
                    )}
                  </div>

                  {/* Message Field */}
                  <div className="mb-3">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea
                      id="message"
                      className={`form-control ${formErrors.message ? 'is-invalid' : ''}`}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      rows={6}
                      required
                      minLength={10}
                    />
                    {formErrors.message && (
                      <div className="invalid-feedback d-block">{formErrors.message}</div>
                    )}
                  </div>

                  {/* Form Buttons */}
                  <div className="form-buttons d-grid gap-2">
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={isSubmitted}
                    >
                      {isSubmitted ? '✓ Message Sent!' : 'Send Message'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={handleClear}
                    >
                      Clear Form
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </form>

          {/* Submitted Forms History (Optional) */}
          {submittedForms.length > 0 && (
            <div className="row">
              <div className="col-md-8 offset-md-2">
                <div className="card submitted-history-card">
                  <div className="card-header">
                    <h5 className="card-title mb-0">
                      Submission History ({submittedForms.length})
                    </h5>
                  </div>
                  <div className="card-body">
                    {submittedForms.map((form, index) => (
                      <div key={index} className="submitted-item mb-3 pb-3 border-bottom">
                        <strong>{index + 1}. {form.name}</strong>
                        <p className="submitted-email text-muted">{form.email}</p>
                        <p className="submitted-subject text-muted">Subject: {form.subject}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={3000}
          position="bottom"
          color={toastColor === 'danger' ? 'danger' : 'success'}
        />
      </IonContent>
    </IonPage>
  );
};

export default Contact;
