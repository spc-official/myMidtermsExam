import { IonContent, IonPage, IonToast } from '@ionic/react';
import { useState } from 'react';
import TestimonialItem from '../components/TestimonialItem';
import NavBar from '../components/NavBar';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Testimonials.css';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  comment: string;
}

const Testimonials: React.FC = () => {
  const initialTestimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Johnsons',
      role: 'Doctor',
      avatar: 'https://img.freepik.com/premium-vector/user-icon-icon_1076610-59410.jpg?w=360',
      rating: 5,
      comment: 'ShopEase has completely transformed how we shop online. The interface is intuitive and the checkout process is seamless!'
    },
    {
      id: 2,
      name: 'Rhian Chen',
      role: 'Endocrinologist',
      avatar: 'https://img.freepik.com/premium-vector/user-icon-icon_1076610-59410.jpg?w=360',
      rating: 5,
      comment: 'Fantastic experience! Fast shipping and excellent customer service. Will definitely be ordering again.'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Gender Therapist',
      avatar: 'https://img.freepik.com/premium-vector/user-icon-icon_1076610-59410.jpg?w=360',
      rating: 4,
      comment: 'Great selection of products and competitive prices. The mobile app is very user-friendly.'
    },
    {
      id: 4,
      name: 'Erika Caintic',
      role: 'Artist',
      avatar: 'https://img.freepik.com/premium-vector/user-icon-icon_1076610-59410.jpg?w=360',
      rating: 5,
      comment: 'Outstanding quality! Every purchase has exceeded my expectations. Highly recommended to all my friends and family.'
    },
    {
      id: 5,
      name: 'Jessica Lee',
      role: 'Musician',
      avatar: 'https://img.freepik.com/premium-vector/user-icon-icon_1076610-59410.jpg?w=360',
      rating: 4,
      comment: 'Love the variety of products and the quick delivery. Customer support is responsive and helpful.'
    },
    {
      id: 6,
      name: 'Valerie Roldan',
      role: 'Entrepreneur',
      avatar: 'https://img.freepik.com/premium-vector/user-icon-icon_1076610-59410.jpg?w=360',
      rating: 5,
      comment: 'Best online shopping experience I\'ve had! The platform is reliable, and products arrive in perfect condition.'
    },
  ];

  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [showForm, setShowForm] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    comment: '',
    rating: 5
  });

  const handleFormChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddTestimonial = () => {
    // Validation
    if (!formData.name || !formData.comment) {
      setToastMessage('Please fill in name and comment fields');
      setShowToast(true);
      return;
    }

    // Create new testimonial
    const newTestimonial: Testimonial = {
      id: Math.max(...testimonials.map(t => t.id), 0) + 1,
      name: formData.name,
      role: formData.role || 'Customer',
      avatar: `https://img.freepik.com/premium-vector/user-icon-icon_1076610-59410.jpg?w=360`,
      rating: formData.rating,
      comment: formData.comment
    };

    // Add to list
    setTestimonials([newTestimonial, ...testimonials]);

    // Show success message
    setToastMessage(`Thank you, ${formData.name}! Your testimonial has been added.`);
    setShowToast(true);

    // Reset form
    setFormData({
      name: '',
      role: '',
      comment: '',
      rating: 5
    });
    setShowForm(false);
  };

  const handleLikeTestimonial = (testimonialId: number) => {
    console.log(`Liked testimonial ${testimonialId}`);
  };

  return (
    <IonPage>
      <NavBar title="ShopEase" />
      <IonContent fullscreen>

        {/* Add Testimonial Button */}
        <div className="testimonials-header container mt-5 mb-4">
          <button 
            className="btn btn-primary w-100"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Share Your Experience'}
          </button>
        </div>

        {/* Add Testimonial Form */}
        {showForm && (
          <div className="container mb-4">
            <div className="card add-testimonial-card">
              <div className="card-header">
                <h5 className="card-title mb-0">Add Your Testimonial</h5>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    className="form-control"
                    value={formData.name}
                    onChange={(e) => handleFormChange('name', e.target.value)}
                    placeholder="Enter your name"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="role" className="form-label">Your Role (Optional)</label>
                  <input
                    id="role"
                    type="text"
                    className="form-control"
                    value={formData.role}
                    onChange={(e) => handleFormChange('role', e.target.value)}
                    placeholder="e.g., Software Engineer"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="rating" className="form-label">Rating</label>
                  <select
                    id="rating"
                    className="form-select"
                    value={formData.rating}
                    onChange={(e) => handleFormChange('rating', parseInt(e.target.value))}
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                    <option value={4}>⭐⭐⭐⭐ Very Good</option>
                    <option value={3}>⭐⭐⭐ Good</option>
                    <option value={2}>⭐⭐ Fair</option>
                    <option value={1}>⭐ Poor</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="comment" className="form-label">Your Testimonial</label>
                  <textarea
                    id="comment"
                    className="form-control"
                    value={formData.comment}
                    onChange={(e) => handleFormChange('comment', e.target.value)}
                    rows={4}
                    placeholder="Share your experience with us..."
                  />
                </div>

                <div className="d-grid gap-2">
                  <button
                    className="btn btn-primary"
                    onClick={handleAddTestimonial}
                  >
                    Submit Testimonial
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => {
                      setShowForm(false);
                      setFormData({ name: '', role: '', comment: '', rating: 5 });
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Testimonials List */}
        <div className="testimonials-container container mt-5 mb-5">
          <div className="row">
            {testimonials.map((testimonial) => (
              <div className="col-12 col-md-6 col-lg-4 mb-4" key={testimonial.id}>
                <TestimonialItem
                  id={testimonial.id}
                  name={testimonial.name}
                  role={testimonial.role}
                  photoUrl={testimonial.avatar}
                  testimonial={testimonial.comment}
                  rating={testimonial.rating}
                  onLike={handleLikeTestimonial}
                />
              </div>
            ))}
          </div>
        </div>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={3000}
          position="bottom"
        />
      </IonContent>
    </IonPage>
  );
};

export default Testimonials;
