import React from 'react'
import ReactDOM from 'react-dom/client'
import About from './pages/About.jsx'
import CustomCursor from './components/site/CustomCursor.jsx'
import ConsentBanner from './components/site/ConsentBanner.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <About />
    <CustomCursor />
    <ConsentBanner />
  </React.StrictMode>,
)
