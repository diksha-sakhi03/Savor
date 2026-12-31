import React from 'react'
import '../styles/reels.css'
import axios from 'axios'
import {useState} from 'react'
import {useEffect} from 'react'
import {useNavigate} from 'react-router-dom'




const FoodReelsPage = () =>{ 
  
  const [reels, setReels]= useState([]);
  const navigate= useNavigate();

  async function getReels(){
    try{
      const response= await axios.get("http://localhost:3000/api/foodItem/",{
      withCredentials: true
    });
    
    setReels(response.data.fooditems)
    
    }catch(err){
      console.log("error fetching the reels:", err.message);
    }
  }

  useEffect(()=>{
    console.log("executing getReels() ");
    getReels();
  }, []);

  useEffect(()=>{
    console.log(reels)
  },[reels])


  return (
    <main className="reels-page">

        <header className="reels-header">
            <a className="reels-brand" href="#top" aria-label="Savor home">
                <span className="reels-brand-mark" aria-hidden="true">s</span>
                <span>Savor</span>
            </a>

            <div className="reels-heading">
                <span className="reels-live-dot" />
                <span>FROM THE KITCHEN</span>
            </div>

            <button className="reels-search" type="button" aria-label="Search">
                ⌕
            </button>
        </header>

        <div className="reels-layout" id="top">

            <aside className="reels-intro">
                <span className="reels-overline">
                    A taste of somewhere good
                </span>

                <h1>
                    Made with care.<br />
                    <em>Shared with you.</em>
                </h1>

                <p>
                    Little windows into the kitchens and people behind your next favorite bite.
                </p>

                <div className="reels-scroll-hint">
                    <span aria-hidden="true">↓</span> SCROLL TO EXPLORE
                </div>
            </aside>

            <section className="reels-feed" aria-label="Food partner reels">

                {reels.map((reel, index) => (

                    <article
                        className="reel"
                        key={reel._id}
                        aria-label={reel.name}
                    >

                        {/* Food video */}
                        <video
                            className="reel-image"
                            src={reel.video}
                            autoPlay
                            muted
                            loop
                            playsInline
                        />

                        <div className="reel-shade" />

                        {/* Reel information */}
                        <div className="reel-top-meta">
                            <span className="reel-index">
                                REEL&nbsp; {index + 1}
                            </span>

                            <span className="reel-sound">
                                <span aria-hidden="true">♫</span> ORIGINAL AUDIO
                            </span>
                        </div>

                        {/* Reel actions
                        <div className="reel-actions" aria-label="Reel actions">

                            <button type="button" aria-label="Like this reel">
                                <span aria-hidden="true">♡</span>
                                <small>Like</small>
                            </button>

                            <button type="button" aria-label="Comment on this reel">
                                <span aria-hidden="true">◯</span>
                                <small>Comment</small>
                            </button>

                            <button type="button" aria-label="Save this reel">
                                <span aria-hidden="true">⌑</span>
                                <small>Save</small>
                            </button>

                        </div> */}

                        {/* Food caption */}
                        <div className="reel-caption">

                            <div className="reel-kitchen">
                                <span className="reel-avatar">
                                    {reel.name?.charAt(0).toUpperCase()}
                                </span>

                                <span>
                                    <b>{reel.name}</b>
                                    <small>Freshly prepared</small>
                                </span>

                                <button type="button" className="reel-follow" onClick ={()=>{ navigate(`/view-profile/${reel.foodPartner}`)}}>
                                    VIEW STORE
                                </button>
                            </div>

                            <h2>{reel.name}</h2>

                            <p>{reel.description}</p>

                            <span className="reel-dish">
                                ✦ &nbsp;{reel.name}
                            </span>

                        </div>

                        <div className="reel-progress" aria-hidden="true">
                            <span />
                        </div>

                    </article>

                ))}

            </section>

            <aside className="reels-side-note">
                <span className="side-note-line" />
                <span>GOOD FOOD, GOOD PEOPLE</span>
                <span className="side-note-count">
                    {String(reels.length).padStart(2, '0')} REELS
                </span>
            </aside>

        </div>
    </main>
);}

export default FoodReelsPage
