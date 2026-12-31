import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/auth.css'
import axios from "axios"
import {useState} from "react"
import {useNavigate} from "react-router-dom"

const FoodPartnerLoginPage = () => {

  const navigate=useNavigate();
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");

  async function handleSubmit(e){
    e.preventDefault();
    try{
      const response= await axios.post("http://localhost:3000/api/auth/foodpartner/login",{
        email:email,
        password:password
      },{
        withCredentials:true
      });
      console.log(response.data);
      navigate("/create-food")

    }catch(err){
      console.log(err.response?.data);
    }

  }
  
  
  return(
  <main className="auth-page auth-page--partner">
    <section className="auth-panel" aria-labelledby="auth-title">
      <Link className="brand" to="/" aria-label="Savor home"><span className="brand-mark" aria-hidden="true">s</span><span>Savor</span></Link>
      <div className="auth-content">
        <div className="eyebrow"><span className="eyebrow-dot" /> For food partners</div>
        <h1 id="auth-title">Welcome back.</h1>
        <p className="auth-intro">Sign in to manage your kitchen and reach your community.</p>


        <form onSubmit ={handleSubmit} className="auth-form">
          <label className="field">
            <span>Email address</span>
            <input onChange={(e)=>{
              setEmail(e.target.value);
            }} value={email} type="email" name="email" placeholder="you@example.com" autoComplete="email" />
          </label>


          <label className="field">
            <span>Password</span>
            <input onChange={(e)=>{
              setPassword(e.target.value);
            }} value={password} type="password" name="password" placeholder="Enter your password" autoComplete="current-password" />
            </label>


          <div className="form-options">


          <label className="check-label">
            <input type="checkbox" />
            <span>Remember me</span></label><a href="#forgot-password">Forgot password?</a></div>


          <button className="primary-button" type="submit">Sign in <span aria-hidden="true">↗</span></button>
        </form>
        <p className="switch-copy">New to Savor? <Link to="/foodPartner/register">Create a partner account</Link></p>
        <div className="role-switch"><span>Looking to order food?</span><Link to="/user/login">Continue as a diner <span aria-hidden="true">→</span></Link></div>
      </div>
      <p className="copyright">© 2026 Savor. Made for good days.</p>
    </section>
    <aside className="story-panel" aria-label="Savor, made for good food">
      <div className="story-orbit story-orbit--one" /><div className="story-orbit story-orbit--two" />
      <div className="story-topline"><span className="story-leaf" aria-hidden="true">✳</span><span>Made for independent kitchens</span></div>
      <div className="story-message"><span className="story-kicker">GOOD FOOD, MORE REACH</span><h2>Your craft.<br />More tables.</h2><p>A simpler way to share what you make with people who love it.</p></div>
      <div className="food-card" aria-hidden="true"><div className="food-card-art"><span className="plate plate--outer"><span className="plate plate--inner"><span className="food-leaf">✦</span><span className="food-tomato" /><span className="food-herb">✳</span><span className="food-pasta">〰</span></span></span></div><div className="food-card-caption"><span><b>Made with care</b><small>Your kitchen belongs here</small></span><span className="caption-arrow">↗</span></div></div>
      <div className="story-bottom"><span>Thoughtfully made, always.</span><span className="story-stars" aria-hidden="true">✳ &nbsp; ✳ &nbsp; ✳</span></div>
    </aside>
  </main>
)}

export default FoodPartnerLoginPage
