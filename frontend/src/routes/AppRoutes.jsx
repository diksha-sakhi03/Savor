import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from '../pages/HomePage.jsx'
import UserRegisterPage from '../pages/UserRegisterPage.jsx'
import UserLoginPage from '../pages/UserLoginPage.jsx'
import FoodPartnerRegisterPage from '../pages/FoodPartnerRegisterPage.jsx'
import FoodPartnerLoginPage from '../pages/FoodPartnerLoginPage.jsx'
import CreateFoodPartner from '../pages/CreateFoodPartner.jsx'
import FoodReelsPage from '../pages/FoodReelsPage.jsx'
import Profile from '../pages/Profile.jsx'

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/user/register" element={<UserRegisterPage />} />
    <Route path="/user/login" element={<UserLoginPage />} />
    <Route path="/foodPartner/register" element={<FoodPartnerRegisterPage />} />
    <Route path="/foodPartner/login" element={<FoodPartnerLoginPage />} />
    <Route path= "/create-food" element={<CreateFoodPartner/>}/>
    <Route path="/food-reels-page" element={<FoodReelsPage/>}/>
    <Route path="/view-profile/:id" element={<Profile/>}/>
  </Routes>
)

export default AppRoutes
