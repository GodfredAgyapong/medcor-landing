import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { RouterProvider } from './router.jsx'
import { WaitlistProvider } from './shared/waitlist.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider>
      <WaitlistProvider>
        <App />
      </WaitlistProvider>
    </RouterProvider>
  </StrictMode>,
)
