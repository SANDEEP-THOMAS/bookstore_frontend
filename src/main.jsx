import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import Contextshare from './context/Contextshare.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Contextshare>
      
      <GoogleOAuthProvider clientId='1088991135045-cr1c18ggmukocevtm4aup8nn58ad4r7l.apps.googleusercontent.com' >
        <App/>
        </GoogleOAuthProvider>
      
    
    </Contextshare>
    </BrowserRouter>
  </StrictMode>,
)
