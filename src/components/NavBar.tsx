import { IonHeader, IonToolbar, IonTitle } from '@ionic/react';
import React from 'react';
import { useLocation } from 'react-router-dom';
import './NavBar.css';

interface NavBarProps {
    title?: string;
}

const NavBar: React.FC<NavBarProps> = ({ title }) => {
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <IonHeader className="ion-no-border">
            <IonToolbar color="primary" className="navbar-toolbar">
                <div className="navbar-container">
                    <IonTitle className="navbar-brand">{title}</IonTitle>
                    <nav className="navbar-links">
                        <a 
                            href="/home" 
                            className={`navbar-link ${isActive('/home') ? 'active' : ''}`}
                        >
                            Home
                        </a>
                        <a 
                            href="/products" 
                            className={`navbar-link ${isActive('/products') ? 'active' : ''}`}
                        >
                            Products
                        </a>
                        <a 
                            href="/testimonials" 
                            className={`navbar-link ${isActive('/testimonials') ? 'active' : ''}`}
                        >
                            Testimonials
                        </a>
                        <a 
                            href="/contact" 
                            className={`navbar-link ${isActive('/contact') ? 'active' : ''}`}
                        >
                            Contact
                        </a>
                    </nav>
                </div>
            </IonToolbar>
        </IonHeader>
    );
}
export default NavBar;