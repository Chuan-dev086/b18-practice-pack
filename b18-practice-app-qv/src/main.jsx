import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.jsx'
import './App.css'

// This file is already set up for you — you do not need to change anything here.
// Bootstrap's CSS is loaded above, so you can use Bootstrap classes
// (container, form-control, form-select, list-group, pagination, ...) anywhere.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
