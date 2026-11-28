import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/auth.css'

const HomePage = () => (
  <main className="home-page">
    <header className="home-header">
      <Link className="brand" to="/" aria-label="Savor home">
        <span className="brand-mark" aria-hidden="true">s</span>
        <span>Savor</span>
      </Link>
      <span className="home-header-note">Thoughtfully made, always.</span>
    </header>

    <section className="home-content" aria-labelledby="home-title">
      <div className="eyebrow"><span className="eyebrow-dot" /> GOOD FOOD STARTS HERE</div>
      <h1 id="home-title">What brings you to Savor?</h1>
      <p className="home-intro">Choose how you’d like to be part of the table.</p>

      <div className="role-cards">
        <article className="role-card role-card--diner">
          <div className="role-card-icon" aria-hidden="true">✳</div>
          <span className="role-card-kicker">FOR DINERS</span>
          <h2>Find your next favorite.</h2>
          <p>Discover local kitchens and meals worth slowing down for.</p>
          <Link className="home-button" to="/user/register">Create a diner account <span aria-hidden="true">↗</span></Link>
          <div className="home-login">Already have an account? <Link to="/user/login">Sign in</Link></div>
        </article>

        <article className="role-card role-card--partner">
          <div className="role-card-icon" aria-hidden="true">↗</div>
          <span className="role-card-kicker">FOR FOOD PARTNERS</span>
          <h2>Share what you make.</h2>
          <p>Bring your kitchen to more people who love good food.</p>
          <Link className="home-button" to="/foodPartner/register">Join as a food partner <span aria-hidden="true">↗</span></Link>
          <div className="home-login">Already a partner? <Link to="/foodPartner/login">Sign in</Link></div>
        </article>
      </div>
    </section>

    <footer className="home-footer">© 2026 Savor. Made for good days.</footer>
  </main>
)

export default HomePage
