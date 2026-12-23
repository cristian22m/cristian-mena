import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const root = document.getElementById('root')
if (!root) throw new Error('Missing portfolio root element')

const initialLanguage = document.documentElement.lang === 'en' ? 'en' : 'es'
const app = (
  <StrictMode>
    <App initialLanguage={initialLanguage} />
  </StrictMode>
)

if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
