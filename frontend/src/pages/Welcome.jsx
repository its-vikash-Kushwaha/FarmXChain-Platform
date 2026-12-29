import React from 'react';
import { Link } from 'react-router-dom';
import AuthService from '../services/AuthService';
import Logo from '../components/Logo';
import './Welcome.css';

const crops = [
  { name: 'Wheat', category: 'Grain', image: '/crops/wheat.jpg' },
  { name: 'Rice', category: 'Grain', image: '/crops/rice.jpg' },
  { name: 'Tomato', category: 'Vegetable', image: '/crops/tomato.jpg' },
  { name: 'Potato', category: 'Vegetable', image: '/crops/potato.jpg' }
];

const faqs = [
  ['Can I explore FarmXChain before signing in?', 'You can see sample crops and learn how the platform works here. Sign in to see current listings and use the marketplace.'],
  ['How do I list a crop?', 'Create a farmer account, complete your farm profile and open Crops to add your listing.'],
  ['Where can I track an order?', 'Open Orders after signing in and select the order to see its status and tracking details.']
];

const Welcome = () => {
  const signedIn = AuthService.isAuthenticated();
  const role = signedIn ? AuthService.getCurrentUser()?.role : undefined;
  const dashboard = role === 'ADMIN' ? '/admin-dashboard' : '/dashboard';
  const accountPath = signedIn ? dashboard : '/register';
  const browsePath = role === 'DISTRIBUTOR' ? '/farmer-list' : '/marketplace';

  return (
    <div className="welcome-page">
      {!signedIn && (
        <header className="welcome-header" id="top">
          <div className="home-container welcome-header-inner">
            <Link to="/" className="brand-link"><Logo className="brand-logo" /><span>FarmXChain</span></Link>
            <nav className="home-nav" aria-label="Homepage">
              <a href="#crops">Crops</a>
              <a href="#how-it-works">How it works</a>
              <a href="#faq">FAQ</a>
            </nav>
            <div className="welcome-actions">
              <Link className="welcome-signin" to="/login">Sign in</Link>
              <Link className="welcome-button primary" to="/register">Create account</Link>
            </div>
          </div>
        </header>
      )}
      <main>
        <section className="home-container welcome-hero" aria-labelledby="home-title">
          <div className="welcome-hero-copy">
            <p className="eyebrow">Agricultural marketplace</p>
            <h1 id="home-title">Buy and sell crops directly.</h1>
            <p>Find produce from farmers, manage crop listings, and track orders from the farm to delivery.</p>
            <div className="welcome-actions">
              <Link className="welcome-button primary" to={accountPath}>{signedIn ? 'Open dashboard' : 'Get started'} <span aria-hidden="true">→</span></Link>
              <a className="welcome-button secondary" href="#crops">Preview crops</a>
            </div>
          </div>
          <img className="welcome-hero-photo" src="/crops/wheat.jpg" alt="Ripening wheat heads in a field" fetchPriority="high" />
        </section>

        <section className="home-showcase" id="crops" aria-labelledby="crops-title">
          <div className="home-container home-section">
            <div className="home-section-heading">
              <div>
                <h2 id="crops-title">Explore sample crops</h2>
                <p>See the kinds of produce you can find on FarmXChain.</p>
              </div>
              <Link className="welcome-button secondary" to={signedIn ? browsePath : '/login'}>
                {signedIn ? (role === 'DISTRIBUTOR' ? 'Browse farmers' : 'Open marketplace') : 'Sign in to browse'}
              </Link>
            </div>
            <div className="home-crop-grid">
              {crops.map(crop => (
                <article className="home-crop" key={crop.name}>
                  <img src={crop.image} alt="" loading="lazy" width="400" height="250" />
                  <div><p>{crop.category}</p><h3>{crop.name}</h3></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="home-container home-section" id="how-it-works" aria-labelledby="guide-title">
          <h2 id="guide-title">How FarmXChain works</h2>
          <div className="home-guide-grid">
            <article className="home-guide">
              <h3>For farmers</h3>
              <ol>
                <li>Create your farm profile.</li>
                <li>Add crops with a price, quantity, and harvest date.</li>
                <li>Manage orders as they come in.</li>
              </ol>
            </article>
            <article className="home-guide">
              <h3>For buyers</h3>
              <ol>
                <li>Search available crops and compare listings.</li>
                <li>Review the farmer and crop details before ordering.</li>
                <li>Follow your order through delivery.</li>
              </ol>
            </article>
          </div>
        </section>

        <section className="home-container home-section home-faq" id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Frequently asked questions</h2>
          <div>
            {faqs.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>

        <section className="home-container home-section" aria-labelledby="start-title">
          <div className="home-cta">
            <h2 id="start-title">Ready to use FarmXChain?</h2>
            <Link className="welcome-button primary" to={accountPath}>{signedIn ? 'Open dashboard' : 'Create an account'} <span aria-hidden="true">→</span></Link>
          </div>
        </section>
      </main>
      <footer className="welcome-footer">
        <div className="home-container">
          <Link to="/" className="brand-link"><Logo className="brand-logo" /><span>FarmXChain</span></Link>
          <nav aria-label="Footer"><a href="#crops">Crops</a><a href="#how-it-works">How it works</a><a href="#faq">FAQ</a></nav>
        </div>
      </footer>
    </div>
  );
};

export default Welcome;
