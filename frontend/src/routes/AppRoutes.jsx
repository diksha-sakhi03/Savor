import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from '../pages/HomePage.jsx'
import UserRegisterPage from '../pages/UserRegisterPage.jsx'
import UserLoginPage from '../pages/UserLoginPage.jsx'
import FoodPartnerRegisterPage from '../pages/FoodPartnerRegisterPage.jsx'
import FoodPartnerLoginPage from '../pages/FoodPartnerLoginPage.jsx'

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/api/auth/user/register" element={<UserRegisterPage />} />
    <Route path="/api/auth/user/login" element={<UserLoginPage />} />
    <Route path="/api/auth/foodPartner/register" element={<FoodPartnerRegisterPage />} />
    <Route path="/api/auth/foodPartner/login" element={<FoodPartnerLoginPage />} />
  </Routes>
)

export default AppRoutes
