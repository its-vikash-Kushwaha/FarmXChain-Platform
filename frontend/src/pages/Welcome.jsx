import React from 'react';
import { Link } from 'react-router-dom';
import AuthService from '../services/AuthService';
import Logo from '../components/Logo';

const features = [
  { title: 'Crop marketplace', text: 'Discover available produce and connect with farmers.', icon: 'M4 10l2-6h12l2 6M4 10v2a3 3 0 006 0 3 3 0 006 0 3 3 0 004-2H4zm2 5v5h12v-5' },
  { title: 'Farmer profiles', text: 'Explore farm details and the people behind each crop.', icon: 'M12 12a4 4 0 100-8 4 4 0 000 8zm-8 8a8 8 0 0116 0' },
  { title: 'Order tracking', text: 'Follow orders and their progress through the supply chain.', icon: 'M3 6h12v11H3zM15 10h4l3 4v3h-7M7 20a2 2 0 100-4 2 2 0 000 4zm11 0a2 2 0 100-4 2 2 0 000 4z' }
];

const Welcome = () => {
  const signedIn = AuthService.isAuthenticated();
  return (
    <div className="welcome-page">
      <header className="welcome-header">
        <div className="welcome-header-inner">
          <Link to="/" className="brand-link"><Logo className="brand-logo" /><span>FarmXChain</span></Link>
          <div className="welcome-actions">
            {signedIn ? <Link className="welcome-button primary" to="/dashboard">Dashboard</Link> : <>
              <Link className="welcome-signin" to="/login">Sign in</Link>
              <Link className="welcome-button primary" to="/register">Create account</Link>
            </>}
          </div>
        </div>
      </header>
      <main>
        <section className="welcome-hero" style={{ '--welcome-photo': "url(/crops/wheat.jpg)" }}>
          <div className="welcome-hero-inner">
            <div className="welcome-hero-copy">
              <span className="eyebrow light">Agricultural marketplace</span>
              <h1>Connecting farms<br />and markets.</h1>
              <p>FarmXChain brings farmers and buyers together to discover produce, manage orders and follow crop journeys.</p>
              <div className="welcome-hero-actions">
                <Link className="welcome-button primary" to={signedIn ? '/dashboard' : '/register'}>{signedIn ? 'Open dashboard' : 'Get started'} <span aria-hidden="true">→</span></Link>
                {!signedIn && <Link className="welcome-button outline" to="/login">Sign in</Link>}
              </div>
            </div>
          </div>
        </section>
        <section className="welcome-features" aria-labelledby="features-title">
          <span className="eyebrow">Explore the platform</span>
          <h2 id="features-title">Everything in one place</h2>
          <div className="welcome-feature-grid">
            {features.map(feature => <article className="welcome-feature" key={feature.title}>
              <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={feature.icon} /></svg></div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>)}
          </div>
        </section>
      </main>
      <footer className="welcome-footer">FarmXChain · Agricultural marketplace</footer>
    </div>
  );
};

export default Welcome;
