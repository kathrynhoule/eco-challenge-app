import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Onboarding from './pages/Onboarding'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'
import Dashboard from './pages/Dashboard'
import ChallengeList from './pages/ChallengeList'
import ChallengeDetail from './pages/ChallengeDetail'
import Progress from './pages/Progress'
import Profile from './pages/Profile'

import { AuthProvider } from './context/AuthContext'
import { ChallengeProvider } from './context/ChallengeContext'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

const App = () => {
     return (
          <AuthProvider>
          <ChallengeProvider>
          <Router>
          <Navbar />
          <Routes>
               <Route path="/" element={<Onboarding />} />
               <Route path="/login" element={<Login />} />
               <Route path="/signup" element={<Signup />} />
               <Route path="/forgot-password" element={<ForgotPassword />} />

               <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
               <Route path="/challenges" element={<ProtectedRoute><ChallengeList /></ProtectedRoute>} />
               <Route path="/challenges/:id" element={<ProtectedRoute><ChallengeDetail /></ProtectedRoute>} />
               <Route path="/progress" element={<ProtectedRoute><Progress /></ProtectedRoute>} />
               <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
               <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />

               <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
          </Router>
          </ChallengeProvider>
          </AuthProvider>
     )
}

export default App