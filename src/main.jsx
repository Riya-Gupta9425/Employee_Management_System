
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthProvider from './context/AuthProvider.jsx'


//localStorage.clear();(localstorage browswer ki space hai jo data store krne k kaam aati hai)
createRoot(document.getElementById('root')).render(
    
       <AuthProvider> 
        <App />
       </AuthProvider>
   
    
  
)
