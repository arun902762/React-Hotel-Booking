import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { wishlistSlice } from './Class 2/Redux/Slicer/wishlistSlicer.jsx'
import { wishlistStore } from './Class 2/Redux/Slicer/Store/WishlistStore.js'
import { ToastContainer, Bounce } from 'react-toastify';

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <Provider store={wishlistStore}>
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
      transition={Bounce}
    />
    <App />
  </Provider>

  // </StrictMode>,
)