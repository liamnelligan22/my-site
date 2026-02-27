import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Layout from './Layout.jsx'
import App from './App.jsx'
import Contact from './pages/Contact.jsx'
import Pictures from './pages/Pictures.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<App />} />
          <Route path="contact" element={<Contact />} />
          <Route path="pictures" element={<Pictures />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
