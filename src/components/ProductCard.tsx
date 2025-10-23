import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonImg, IonButton, IonIcon } from '@ionic/react';
import React, { useState } from 'react';
import { heart, heartOutline } from 'ionicons/icons';

interface ProductCardProps {
  id: number;
  title: string;
  imageUrl: string;
  description: string;
  price: number;
  onAddToCart?: (productId: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  id,
  title, 
  imageUrl, 
  description, 
  price,
  onAddToCart
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    setIsAdded(true);
    if (onAddToCart) {
      onAddToCart(id);
    }
    // Reset after 2 seconds
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleToggleLike = () => {
    setIsLiked(!isLiked);
  };

  return (
    <IonCard className="product-card-enhanced">
      <div className="card-image-container">
        <IonImg src={imageUrl} alt={title} className="product-image" />
        <IonButton
          fill="clear"
          className="like-button"
          onClick={handleToggleLike}
        >
          <IonIcon
            icon={isLiked ? heart : heartOutline}
            color={isLiked ? 'danger' : 'medium'}
            style={{ fontSize: '24px' }}
          />
        </IonButton>
      </div>
      
      <IonCardHeader>
        <IonCardTitle className="product-title">{title}</IonCardTitle>
      </IonCardHeader>
      
      <IonCardContent>
        <p className="product-description">{description}</p>
        
        <div className="product-price-section">
          <span className="product-price">${price.toFixed(2)}</span>
          {isLiked && <span className="liked-badge">♥ Liked</span>}
        </div>

        <IonButton
          expand="block"
          color={isAdded ? 'success' : 'primary'}
          onClick={handleAddToCart}
          className="add-to-cart-btn"
        >
          {isAdded ? '✓ Added!' : 'Add to Cart'}
        </IonButton>
      </IonCardContent>
    </IonCard>
  );
};

export default ProductCard;
