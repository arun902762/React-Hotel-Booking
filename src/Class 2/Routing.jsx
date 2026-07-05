import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProductsListings, { SearchHotel } from './Second'
import Wishlist from './Pages/Wishlist'
import Navbar from './Pages/Navbar'
import Home from './Pages/Home'
import Contact from './Pages/Contact'
import HotelDetail from './Pages/HotelDetail'
import TP from './Pages/children/TP'
import IG from './Pages/children/IG'
import FB from './Pages/children/FB'
import NotFound from './Pages/NotFound'
import Footer from './Pages/Footer'
export default function Routing() {
     return (
          <>
               <BrowserRouter>
                    <Navbar />
                    <Routes>
                         <Route path='/' element={<Home />} />
                         <Route path='/allHotels' element={<ProductsListings />} />
                         <Route path='/wishlist' element={<Wishlist />} />
                         <Route path='/contact' element={<Contact />} >
                              <Route path="tp" element={<TP />} />
                              <Route path="ig" element={<IG />} />
                              <Route path="fb" element={<FB />} />
                         </Route>
                         <Route path='/detail/:id' element={<HotelDetail />} />
                         <Route path='*' element={<NotFound />} />

                         <Route path='/search' element={<SearchHotel />} />


                    </Routes>
                    <Footer />
               </BrowserRouter>
          </>
     )
}