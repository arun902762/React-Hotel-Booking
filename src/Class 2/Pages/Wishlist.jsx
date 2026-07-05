import { useDispatch, useSelector } from "react-redux"
import { removeFromWish } from "../Redux/Slicer/wishlistSlicer"

import { useNavigate } from "react-router-dom";

export default function Wishlist() {
     const navigate = useNavigate();
     const wishlist = useSelector((state) => state.wishlist)
     console.log(wishlist)
     const dispatch = useDispatch()

     function toDetail(id) {
          navigate(`/detail/${id}`);
     }

     return (
          <>
               <h1>Wish list</h1>
               {
                    wishlist.length == 0 ? <h1>No Hotel At WishList</h1> :
                         <div style={{ display: "flex", gap: "30px", flexWrap: "wrap", justifyContent: "space-between" }}>
                              {
                                   wishlist.map((el) => (
                                        <div style={{
                                             border: "2px solid white",
                                             width: "300px",
                                             padding: "40px 10px",
                                             borderRadius: "50px",
                                             display: "flex",
                                             flexDirection: "column",
                                             gap: "40px",
                                             justifyContent: "center",
                                             alignItems: "center",

                                        }}>
                                             <img onClick={() => { toDetail(el.id) }}
                                                  // onClick={() => {
                                                  //      Navigate(`/detail/${el.id}`)
                                                  // }}
                                                  style={{
                                                       borderRadius: "20px",
                                                       display: "flex",

                                                  }} width="250px" src={el.thumbnail} alt="" />
                                             <h2
                                                  onClick={() => navigate(`/detail/${el.id}`)}
                                             >
                                                  {el.name}
                                             </h2>
                                             <div style={{
                                                  display: "flex",
                                                  justifyContent: "space-between"
                                             }}>
                                                  <p>Price : {el.price}</p>
                                                  <p>Location : {el.location}</p>
                                             </div>
                                             <button
                                                  style={{
                                                       padding: "10px",
                                                       backgroundColor: "red",
                                                       fontWeight: "bolder",
                                                       border: "none",
                                                       borderRadius: "30px",
                                                       width: "280px"
                                                  }}
                                                  onClick={() => {
                                                       dispatch(removeFromWish(el.id))
                                                  }}
                                             >Remove from wishlist</button>
                                        </div>
                                   ))
                              }
                         </div>
               }
          </>
     )
}
