import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonImg, IonIcon, IonButton } from '@ionic/react';
import React, { useState } from 'react';
import { star, thumbsUp, thumbsUpOutline } from 'ionicons/icons';

interface TestimonialItemProps {
  id: number;
  name: string;
  role?: string;
  photoUrl: string;
  testimonial: string;
  rating?: number;
  onLike?: (testimonialId: number) => void;
}

const TestimonialItem: React.FC<TestimonialItemProps> = ({ 
  id,
  name, 
  role,
  photoUrl, 
  testimonial,
  rating = 5,
  onLike
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  const handleLike = () => {
    const newLikeState = !isLiked;
    setIsLiked(newLikeState);
    
    if (newLikeState) {
      setLikeCount(likeCount + 1);
    } else {
      setLikeCount(Math.max(0, likeCount - 1));
    }

    if (onLike) {
      onLike(id);
    }
  };

  const renderStars = (ratingValue: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <IonIcon
        key={index}
        icon={star}
        color={index < ratingValue ? 'warning' : 'medium'}
        style={{ marginRight: '2px' }}
      />
    ));
  };

  return (
    <IonCard className="testimonial-card-enhanced">
      <IonCardHeader>
        <div className="testimonial-header">
          <div className="testimonial-avatar-section">
            <IonImg 
              src={photoUrl} 
              alt={name}
              className="testimonial-avatar"
            />
            <div className="testimonial-info">
              <IonCardTitle className="testimonial-name">{name}</IonCardTitle>
              {role && <p className="testimonial-role">{role}</p>}
            </div>
          </div>
        </div>
      </IonCardHeader>

      <IonCardContent>
        <div className="testimonial-rating-section">
          <div className="testimonial-rating">
            {renderStars(rating)}
          </div>
          <div className="testimonial-like-area">
            <IonButton
              fill="clear"
              size="small"
              onClick={handleLike}
              className="like-button"
            >
              <IonIcon
                icon={isLiked ? thumbsUp : thumbsUpOutline}
                color={isLiked ? 'primary' : 'medium'}
                slot="icon-only"
              />
            </IonButton>
            {likeCount > 0 && (
              <span className="like-count">
                {likeCount} {likeCount === 1 ? 'like' : 'likes'}
              </span>
            )}
          </div>
        </div>

        <p className="testimonial-text">{testimonial}</p>
      </IonCardContent>
    </IonCard>
  );
}

export default TestimonialItem;