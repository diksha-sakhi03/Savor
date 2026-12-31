import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/create-food.css'
import {useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"

const CreateFoodPartner = () => {

  const[name,setName]=useState("");
  const[description,setDescription]=useState("");
  const[video,setVideo]=useState(null);
  const[uploading,setUploading]=useState(false);
  const[message,setMessage]=useState("");
  const navigate= useNavigate();
  

  async function handleSubmit(e){
    e.preventDefault();
    const form = e.currentTarget;
    setMessage("");
    if(!video){
      setMessage("Choose a video before sharing your reel.");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("video", video);

    try{
      setUploading(true);
      const response = await axios.post("http://localhost:3000/api/foodItem/", formData, { withCredentials: true });
      setMessage(response.data?.message || "Your reel was shared successfully.");
      setName("");
      setDescription("");
      setVideo(null);
      form.reset();
      navigate("/food-reels-page");
    }catch(err){
      setMessage(err.response?.data?.message || "Could not upload your reel. Please try again.");
    }finally{
      setUploading(false);
    }
  }

  return (
    <main className="create-food-page">
      <header className="create-food-header">
        <Link className="create-food-brand" to="/" aria-label="Savor home">
          <span className="create-food-brand-mark">s</span>
          <span>Savor</span>
        </Link>
        <Link className="create-food-back" to="/food-reels-page">
          <span aria-hidden="true">&larr;</span> Back to reels
        </Link>
      </header>

      <div className="create-food-layout">
        <section className="create-food-story" aria-label="Share your food">
          <div className="create-food-story-top">
            <span className="create-food-story-icon" aria-hidden="true">+</span>
            <span>GOOD FOOD DESERVES A STORY</span>
          </div>
          <div className="create-food-story-copy">
            <span className="create-food-kicker">A little kitchen inspiration</span>
            <h1>Make them<br /><em>hungry for more.</em></h1>
            <p>Share the flavors, the little details, and the dish you love making most.</p>
          </div>
          <div className="create-food-story-bottom">
            <span>FROM YOUR KITCHEN, WITH LOVE</span>
            <span aria-hidden="true">* &nbsp; * &nbsp; *</span>
          </div>
          <span className="create-food-orbit create-food-orbit-one" aria-hidden="true" />
          <span className="create-food-orbit create-food-orbit-two" aria-hidden="true" />
        </section>

        <section className="create-food-form-panel">
          <div className="create-food-form-heading">
            <span className="create-food-step">YOUR NEXT SIGNATURE DISH</span>
            <h2>Share a food reel</h2>
            <p>Show us what�s cooking. Add a video and tell us a little about it.</p>
          </div>

          <form className="create-food-form" onSubmit={handleSubmit}>
            <div className="create-food-field">
              <div className="create-food-label-row">
                <label htmlFor="food-video">Food reel</label>
                <span>VIDEO � MP4, MOV</span>
              </div>
              <input
                className="create-food-file-input"
                id="food-video"
                name="video"
                type="file"
                accept="video/*"
                onChange={(e)=>setVideo(e.target.files?.[0] || null)}
              />
              <label className={`create-food-upload${video ? ' has-video' : ''}`} htmlFor="food-video">
                <span className="create-food-upload-icon" aria-hidden="true">{video ? 'Selected' : '+'}</span>
                <strong>{video ? video.name : 'Choose a food reel'}</strong>
                <span className="create-food-upload-hint">{video ? `${(video.size / (1024 * 1024)).toFixed(1)} MB � Click to choose another video` : 'Browse video files from your device'}</span>
                <span className="create-food-upload-foot">VERTICAL VIDEO LOOKS BEST</span>
              </label>
            </div>

            <div className="create-food-field">
              <div className="create-food-label-row">
                <label htmlFor="dish-name">Name of the dish</label>
                <span>GIVE IT A NAME</span>
              </div>
              <input
                className="create-food-text-input"
                id="dish-name"
                name="name"
                type="text"
                placeholder="e.g. Sunday tomato gnocchi"
                maxLength={80}
                value={name}
                onChange={(e)=>{
                  setName(e.target.value);
                }}
              />
            </div>

            <div className="create-food-field">
              <div className="create-food-label-row">
                <label htmlFor="dish-description">Description of the dish</label>
                <span>THE STORY BEHIND IT</span>
              </div>
              <textarea
                className="create-food-textarea"
                id="dish-description"
                name="description"
                placeholder="What makes this dish special? Share the ingredients, inspiration, or a little kitchen secret�"
                maxLength={500}
                rows={4}
                value={description}
                onChange={(e)=>{
                  setDescription(e.target.value);
                }}
                
              />
              <span className="create-food-caption-hint">A few words can make someone�s day a little tastier.</span>
            </div>

            {message && <p className="create-food-privacy" role="status">{message}</p>}
            <button className="create-food-submit" type="submit" disabled={uploading}>
              <span>{uploading ? 'Uploading�' : 'Share your reel'}</span><span aria-hidden="true">&rarr;</span>
            </button>
            <p className="create-food-privacy">By sharing, your reel will be part of the Savor community.</p>
          </form>
        </section>
      </div>
    </main>
  )
}

export default CreateFoodPartner
