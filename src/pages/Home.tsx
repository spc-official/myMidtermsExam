import { IonContent, IonPage, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonGrid, IonRow, IonCol } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import NavBar from '../components/NavBar';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Home.css';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

const Home: React.FC = () => {
  const history = useHistory();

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

  const featuredProduct = products[0];

  return (
    <IonPage>
      <NavBar title="ShopEase" />
      <IonContent fullscreen>

        {/* Welcome Banner */}
        <div className="welcome-banner mt-5 pt-5" style={{ marginTop: '80px' }}>
          <div className="banner-content">
            <h1 className="display-4">Welcome to ShopEase</h1>
            <p className="lead">A mini eCommerce App solely for this midterms exam.</p>
          </div>
        </div>

        {/* Featured Product Section */}
        <div className="featured-section container mt-5 pt-5">
          <IonCard className="featured-card">
            <img alt={featuredProduct.name} src={featuredProduct.image} className="featured-image" />
            <IonCardHeader>
              <IonCardTitle className="text-dark">Featured Product: {featuredProduct.name}</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <p className="text-dark">{featuredProduct.description}</p>
              <div style={{ marginTop: '16px' }}>
                <strong className="text-dark">Price: ${featuredProduct.price.toFixed(2)}</strong>
              </div>
              <IonButton
                expand="block"
                color="primary"
                onClick={() => history.push('/products')}
                style={{ marginTop: '12px' }}
              >
                View All Products
              </IonButton>
            </IonCardContent>
          </IonCard>
        </div>

        {/* Quick Links Section */}
        <div className="quick-links-section">
          <h2>Quick Navigation</h2>
          <IonGrid>
            <IonRow>
              <IonCol size="12" sizeSm="6">
                <IonCard className="quick-link-card" button onClick={() => history.push('/products')}>
                  <IonCardContent className="quick-link-content">
                    <div className="quick-link-icon">🛍️</div>
                    <IonCardTitle>Products</IonCardTitle>
                    <p>Browse our collection</p>
                  </IonCardContent>
                </IonCard>
              </IonCol>
              <IonCol size="12" sizeSm="6">
                <IonCard className="quick-link-card" button onClick={() => history.push('/testimonials')}>
                  <IonCardContent className="quick-link-content">
                    <div className="quick-link-icon">⭐</div>
                    <IonCardTitle>Testimonials</IonCardTitle>
                    <p>What patrons say</p>
                  </IonCardContent>
                </IonCard>
              </IonCol>
            </IonRow>
            <IonRow>
              <IonCol size="12" sizeSm="6">
                <IonCard className="quick-link-card" button onClick={() => history.push('/contact')}>
                  <IonCardContent className="quick-link-content">
                    <div className="quick-link-icon">📧</div>
                    <IonCardTitle>Contact</IonCardTitle>
                    <p>Get in touch with us</p>
                  </IonCardContent>
                </IonCard>
              </IonCol>
              <IonCol size="12" sizeSm="6">
                <IonCard className="quick-link-card" button onClick={() => history.push('/home')}>
                  <IonCardContent className="quick-link-content">
                    <div className="quick-link-icon">🏠</div>
                    <IonCardTitle>Home</IonCardTitle>
                    <p>Back to home</p>
                  </IonCardContent>
                </IonCard>
              </IonCol>
            </IonRow>
          </IonGrid>
        </div>

        {/* About Section */}
        <IonCard className="about-card">
          <IonCardHeader>
            <IonCardTitle>About ShopEase</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p>ShopEase is committed to providing the highest quality products and customer service. With thousands of satisfied customers worldwide, we pride ourselves on reliability, innovation, and excellence.</p>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Home;
