import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/auth.css'
import {useState} from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'



const UserLoginPage = () => {

  const navigate= useNavigate();
  const [email,setEmail]= useState("");
  const [password, setPassword]=useState("");

  async function handleSubmit(e){
    e.preventDefault();
    try{
      const response= await axios.post("http://localhost:3000/api/auth/user/login",{
      email:email,
      password:password

    },{
      withCredentials: true 
    });
    console.log(response.data);
    navigate("/food-reels-page");
  }catch(err){
    console.log(err.message);

  }
}
  
  return(
  <main className="auth-page">
    <section className="auth-panel" aria-labelledby="auth-title">
      <Link className="brand" to="/" aria-label="Savor home"><span className="brand-mark" aria-hidden="true">s</span><span>Savor</span></Link>
      <div className="auth-content">
        <div className="eyebrow"><span className="eyebrow-dot" /> A little more delicious</div>
        <h1 id="auth-title">Good to see you.</h1>
        <p className="auth-intro">Sign in to pick up where your next favorite meal begins.</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="field">
          <span>Email address</span>
          <input onChange={(e)=>{
            setEmail(e.target.value);

          }} value={email} type="email" name="email" placeholder="you@example.com" autoComplete="email" /></label>


          <label className="field">
          <span>Password</span>
          <input onChange={(e)=>{
            setPassword(e.target.value);

          }}value={password} type="password" name="password" placeholder="Enter your password" autoComplete="current-password" /></label>
        
          <div className="form-options"><label className="check-label"><input type="checkbox" /><span>Remember me</span></label><a href="#forgot-password">Forgot password?</a></div>
          <button className="primary-button" type="submit">Sign in <span aria-hidden="true">↗</span></button>


        </form>
        <p className="switch-copy">New to Savor? <Link to="/user/register">Create an account</Link></p>
        <div className="role-switch"><span>Have a food business?</span><Link to="/foodPartner/login">Join as a food partner <span aria-hidden="true">→</span></Link></div>
      </div>
      <p className="copyright">© 2026 Savor. Made for good days.</p>
    </section>
    <aside className="story-panel" aria-label="Savor, made for good food">
      <div className="story-orbit story-orbit--one" /><div className="story-orbit story-orbit--two" />
      <div className="story-topline"><span className="story-leaf" aria-hidden="true">✳</span><span>Find your next favorite</span></div>
      <div className="story-message"><span className="story-kicker">A GOOD DAY STARTS HERE</span><h2>A little joy,<br />on the table.</h2><p>Discover local kitchens and the meals worth slowing down for.</p></div>
      <div className="food-card" aria-hidden="true"><div className="food-card-art"><span className="plate plate--outer"><span className="plate plate--inner"><span className="food-leaf">✦</span><span className="food-tomato" /><span className="food-herb">✳</span><span className="food-pasta">〰</span></span></span></div><div className="food-card-caption"><span><b>A fresh favorite</b><small>From a kitchen near you</small></span><span className="caption-arrow">↗</span></div></div>
      <div className="story-bottom"><span>Thoughtfully made, always.</span><span className="story-stars" aria-hidden="true">✳ &nbsp; ✳ &nbsp; ✳</span></div>
    </aside>
  </main>
)}

export default UserLoginPage
