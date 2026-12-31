import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/auth.css'
import axios from 'axios'
import {useState} from 'react'
import {useNavigate} from 'react-router-dom'





const UserRegisterPage = ()=>{
  const navigate = useNavigate();

  const [username,setUsername]=useState("");
  const [email, setEmail]= useState("");
  const [phone, setPhone]= useState("");
  const [password, setPassword]= useState("");


  async function handleSubmit(e){
  e.preventDefault();
  
  try{
    const response= await axios.post("http://localhost:3000/api/auth/user/register",{
    username:username,
    email:email,
    phone:phone,
    password:password


  },{
    withCredentials: true 
  });
  console.log(response.data);
  navigate("/food-reels-page");

  setUsername("");
  setEmail("");
  setPhone("");
  setPassword("");
  }catch(err){
    console.log("entered into an error while gettign the response")
    
    console.log("Error:", err.message);
    console.log("Backend response:", err.response?.data);
    console.log("Status:", err.response?.status);
}
  
  
}


  

  return(
    <main className="auth-page">
    <section className="auth-panel" aria-labelledby="auth-title">
      <Link className="brand" to="/" aria-label="Savor home"><span className="brand-mark" aria-hidden="true">s</span><span>Savor</span></Link>
      <div className="auth-content">
        <div className="eyebrow"><span className="eyebrow-dot" /> A little more delicious</div>
        <h1 id="auth-title">Make room for good food.</h1>
        <p className="auth-intro">Create an account and find something wonderful to eat.</p>


        <form onSubmit= {(e)=>{
            handleSubmit(e);

          }} className="auth-form">


          <label className="field">
          <span>Username</span>
          <input onChange= {(e)=>{
            setUsername(e.target.value);

          }} value= {username} type="text" name="username" placeholder="Choose a username" autoComplete="username" /></label>



          <label className="field">
          <span>Email address</span>
          <input onChange= {(e)=>{
            setEmail(e.target.value);

          }} value= {email} type="email" name="email" placeholder="you@example.com" autoComplete="email" />
          </label>



          <label className="field">
          <span>Phone number</span>
          <input onChange= {(e)=>{
            setPhone(e.target.value);

          }} value= {phone} type="tel" name="phone" placeholder="10-digit phone number" autoComplete="tel" inputMode="numeric" maxLength={10} /></label>

          <label className="field">
          <span>Password</span>
          <input onChange= {(e)=>{
            setPassword(e.target.value);

          }}value= {password} type="password" name="password" placeholder="8+ characters, including a symbol" autoComplete="new-password" /></label>

          <button className="primary-button" type="submit">Create account <span aria-hidden="true">↗</span></button>
        </form>

        
        <p className="switch-copy">Already have an account? <Link to="/user/login">Sign in</Link></p>
        <div className="role-switch"><span>Have a food business?</span><Link to="/foodPartner/register">Join as a food partner <span aria-hidden="true">→</span></Link></div>
      </div>
      <p className="copyright">© 2026 Savor. Made for good days.</p>




    {/* // SECOND SIDE PANEL // */}
    </section>
    <aside className="story-panel" aria-label="Savor, made for good food">
      <div className="story-orbit story-orbit--one" /><div className="story-orbit story-orbit--two" />
      <div className="story-topline"><span className="story-leaf" aria-hidden="true">✳</span><span>Find your next favorite</span></div>
      <div className="story-message"><span className="story-kicker">A GOOD DAY STARTS HERE</span><h2>A little joy,<br />on the table.</h2><p>Discover local kitchens and the meals worth slowing down for.</p></div>
      <div className="food-card" aria-hidden="true"><div className="food-card-art"><span className="plate plate--outer"><span className="plate plate--inner"><span className="food-leaf">✦</span><span className="food-tomato" /><span className="food-herb">✳</span><span className="food-pasta">〰</span></span></span></div><div className="food-card-caption"><span><b>A fresh favorite</b><small>From a kitchen near you</small></span><span className="caption-arrow">↗</span></div></div>
      <div className="story-bottom"><span>Thoughtfully made, always.</span><span className="story-stars" aria-hidden="true">✳ &nbsp; ✳ &nbsp; ✳</span></div>
    </aside>
  </main>

);


}

  

  

export default UserRegisterPage
