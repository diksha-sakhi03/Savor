import React from 'react'
import '../styles/profile.css'
import {useParams} from "react-router-dom"
import {useState} from "react"
import {useEffect} from "react"
import axios from "axios"

// const foodItems = [
//   { id: 1, name: 'Podi dosa', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80' },
//   { id: 2, name: 'Fresh pasta', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80' },
//   { id: 3, name: 'Sunday thali', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80' },
//   { id: 4, name: 'House special', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80' },
//   { id: 5, name: 'Seasonal bowl', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80' },
//   { id: 6, name: 'Warm dessert', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80' },
//   { id: 7, name: 'Kitchen stories', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80' },
//   { id: 8, name: 'Fresh from today', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80' },
//   { id: 9, name: 'A little treat', image: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=600&q=80' },
// ]

const Profile = () => {
  const id= useParams().id;
  const [foodItems, setfoodItems]= useState([]);
  const [partner, setPartner]= useState({})

  useEffect(()=>{
    async function getProfile(){
      try{
      const response= await axios.get(`http://localhost:3000/api/view_profile/foodPartner/profile/${id}`,{
        withCredentials: true
      });
      const partnerDetails= response.data.partner;
      setPartner(partnerDetails);

      const foodItemDetails= response.data.foodreels;
      setfoodItems(foodItemDetails);
      
    }catch(err){
      console.log(err.message);
    }


    }
    getProfile()
    

  },[id]);

  useEffect(()=>{
    console.log(partner);
    console.log(foodItems);

  },[id]);
  


  return(
  <main className="partner-profile-page">
    <header className="profile-site-header">
      <a className="profile-brand" href="#profile" aria-label="Savor home">
        <span className="profile-brand-mark" aria-hidden="true">s</span>
        <span>Savor</span>
      </a>
      <span className="profile-header-label">FOOD PARTNER</span>
      <button className="profile-menu-button" type="button" aria-label="More options">•••</button>
    </header>

    <section className="partner-profile" id="profile" aria-label="Food partner profile">
      <div className="partner-profile-card">
        <div className="partner-profile-main">
          <div className="partner-profile-avatar" aria-label="Business profile photo">S</div>
          <div className="partner-profile-details">
            <h1>{partner.name}</h1>
            <p><span aria-hidden="true">⌖</span>{partner.email}</p>
          </div>
          <span className="partner-profile-badge" aria-label="Verified partner">✓</span>
        </div>

        <div className="partner-profile-stats">
          <div><span>Total meals</span><strong>{foodItems.length}</strong></div>
          <span className="profile-stats-divider" aria-hidden="true" />
          <div><span>Customers served</span><strong>{Math.floor(Math.random() * 100) + 1}K</strong></div>
        </div>

        <div className="partner-profile-footer">
          <span>Made with care, shared with you.</span>
          <span className="profile-open-label"><i /> OPEN TODAY</span>
        </div>
      </div>

      <div className="profile-grid-heading">
        <div>
          <span className="profile-grid-overline">FROM OUR KITCHEN</span>
          <h2>Food & stories</h2>
        </div>
        <span className="profile-post-count">{String(foodItems.length).padStart(2, '0')} POSTS</span>
      </div>

      <section className="partner-food-grid" aria-label="Food partner videos">
        {foodItems.map((item) => (
          <article className="partner-food-item" key={item._id} aria-label={item.name}>
            <video src={item.video} aria-label={item.name} autoPlay muted loop playsInline preload="metadata" />
            <div className="partner-food-item-shade" />
            <span className="partner-food-video-icon" aria-hidden="true">▶</span>
            <span className="partner-food-item-label">{item.name}</span>
            <span className="partner-food-item-type"><i aria-hidden="true" /> VIDEO</span>
          </article>
        ))}
      </section>

      <footer className="profile-page-footer">GOOD FOOD, GOOD PEOPLE <span>✳</span></footer>
    </section>
  </main>
)}

export default Profile
