import { IonContent, IonPage, IonToast } from '@ionic/react';
import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import NavBar from '../components/NavBar';
import './Products.css';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

const Products: React.FC = () => {
  const products: Product[] = [
    {
      id: 1,
      name: 'Estrogen Vial',
      price: 29.99,
      image: 'https://www.grxstatic.com/d4fuqqd5l3dbz/products/Package_29121.JPG',
      description: 'High-quality estrogen vial for hormone therapy'
    },
    {
      id: 2,
      name: 'Bloodworks Package',
      price: 499.99,
      image: 'https://welzo.com/cdn/shop/files/hrt-blood-test-welzo-6.png?v=1698949698&width=1445',
      description: 'Comprehensive blood testing and analysis package for gender non-conforming individuals'
    },
    {
      id: 3,
      name: 'Cat Ears Headband',
      price: 15.99,
      image: 'https://ph-test-11.slatic.net/p/6700f3212741c10409423c5f141287e9.jpg',
      description: 'Cute cat ears headband for cosplay and parties'
    },
    {
      id: 4,
      name: 'Chokers Necklace',
      price: 44.99,
      image: 'https://id-test-11.slatic.net/p/f27630033a8d576e8df4ccc2ce3c5922.jpg',
      description: 'Stylish choker necklace for a trendy look'
    },
    {
      id: 5,
      name: 'Skirt',
      price: 20.99,
      image: 'https://cdn-images.farfetch-contents.com/25/59/37/22/25593722_55984822_600.jpg',
      description: 'Stylish skirt for a trendy look'
    },
    {
      id: 6,
      name: 'Programmer Socks',
      price: 29.99,
      image: 'https://sockdreams.com/cdn/shop/files/DRS-PGMS-XL-Foot-Pink-White-Longer-Programmer-Socks-Dragon-OT-1_bf973b6b-7311-41d5-bd3c-d310d8cd6c17.jpg?v=1751493847&width=500',
      description: 'Comfortable socks for programmers'
    },
  ];

  const [cart, setCart] = useState<number[]>([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleAddToCart = (productId: number) => {
    const product = products.find(p => p.id === productId);
    setCart([...cart, productId]);
    setToastMessage(`${product?.name} added to cart!`);
    setShowToast(true);
  };

  const cartTotal = cart.reduce((total, productId) => {
    const product = products.find(p => p.id === productId);
    return total + (product?.price || 0);
  }, 0);

  return (
    <IonPage>
      <NavBar title="ShopEase" />
      <IonContent fullscreen>

        {cart.length > 0 && (
          <div className="cart-summary">
            <div className="cart-info">
              <strong>Cart Items: {cart.length}</strong>
              <span className="cart-total">${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        )}

        <div className="products-container">
          <div className="products-grid">
            {products.map((product) => (
              <div className="product-grid-item" key={product.id}>
                <ProductCard
                  id={product.id}
                  title={product.name}
                  imageUrl={product.image}
                  description={product.description}
                  price={product.price}
                  onAddToCart={handleAddToCart}
                />
              </div>
            ))}
          </div>
        </div>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={2000}
          position="bottom"
        />
      </IonContent>
    </IonPage>
  );
};

export default Products;
