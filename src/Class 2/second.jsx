import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { Link } from "react-router-dom";


export default function ProductsListings() {
     let [current, setCurrent] = useState(0);
     let [totalCount, setTotalCount] = useState(0)
     let PAGE_SIZE = 33;
     let url = `https://demohotelsapi.pythonanywhere.com/hotels?limit=${PAGE_SIZE}&skip=${PAGE_SIZE * current}`
     let [data, setData] = useState([]);
     async function dataFetch() {
          let res = await fetch(url)
          let hotelsData = await res.json()
          // console.log(hotelsData.count)
          setTotalCount(hotelsData.count)
          setData(hotelsData.data);
     }
     useEffect(() => {
          dataFetch()
     }, [current])
     console.log(data);
     console.log(totalCount)

     let no_of_pages = Math.ceil(totalCount / PAGE_SIZE)
     console.log(no_of_pages)

     let start = current * PAGE_SIZE;
     let end = start + PAGE_SIZE
     return (
          <>
               <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
                    {
                         data.map((el) => (
                              <Product all={el} id={el.id} name={el.name} thumbnail={el.thumbnail} des={el.description} location={el.location} rating={el.rating} price={el.price} />
                         ))
                    }
               </div>

               <div
                    style={{
                         display: "flex",
                         justifyContent: "center",
                         alignItems: "center",
                         gap: "8px",
                         marginTop: "20px",
                    }}
               >
                    {/* Previous */}
                    <button
                         disabled={current === 0}
                         onClick={() => setCurrent(current - 1)}
                    >
                         Previous
                    </button>

                    {/* First Page */}
                    <button
                         onClick={() => setCurrent(0)}
                         style={{
                              backgroundColor: current === 0 ? "blue" : "white",
                              color: current === 0 ? "white" : "black",
                         }}
                    >
                         1
                    </button>

                    {/* Left Dots */}
                    {current > 2 && <span>...</span>}

                    {/* Previous Page */}
                    {current > 1 && (
                         <button onClick={() => setCurrent(current - 1)}>
                              {current}
                         </button>
                    )}

                    {/* Current Page */}
                    {current !== 0 && current !== no_of_pages - 1 && (
                         <button
                              style={{
                                   backgroundColor: "blue",
                                   color: "white",
                              }}
                         >
                              {current + 1}
                         </button>
                    )}

                    {/* Next Page */}
                    {current < no_of_pages - 2 && (
                         <button onClick={() => setCurrent(current + 1)}>
                              {current + 2}
                         </button>
                    )}

                    {/* Right Dots */}
                    {current < no_of_pages - 3 && <span>...</span>}

                    {/* Last Page */}
                    {no_of_pages > 1 && (
                         <button
                              onClick={() => setCurrent(no_of_pages - 1)}
                              style={{
                                   backgroundColor:
                                        current === no_of_pages - 1 ? "blue" : "white",
                                   color:
                                        current === no_of_pages - 1 ? "white" : "black",
                              }}
                         >
                              {no_of_pages}
                         </button>
                    )}

                    {/* Next */}
                    <button
                         disabled={current === no_of_pages - 1}
                         onClick={() => setCurrent(current + 1)}
                    >
                         Next
                    </button>
               </div>

               {/* <div>
                    {
                         Array(no_of_pages).keys().map((el) => (
                              <button onClick={() => {
                                   setCurrent(el)
                              }}>{el + 1}</button>
                         ))
                    }
               </div> */}
          </>
     )
}

export function Product({ all, id, name, thumbnail, des, location, rating, price }) {
     const navigate = useNavigate()

     function toDetail(id) {
          navigate(`/detail/${id}`)
     }
     let dispatch = useDispatch()
     return (
          <div style={{ display: "flex", gap: "20px", border: "2px solid white", padding: "30px", borderRadius: "30px" }}>
               <div onClick={() => { toDetail(id) }}>
                    <img width="300px" height="250px" src={thumbnail} alt="" />
               </div>
               <div style={{ display: "flex", gap: "20px", flexDirection: "column", textAlign: "left" }}>
                    <h2 onClick={() => { toDetail(id) }}>{name}</h2>
                    <p onClick={() => { toDetail(id) }}>{des.slice(0, 200)}...</p>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                         <p>Location : {location}</p>
                         <p><StarRating rating={rating} /></p>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                         <p>Price :{price}</p>
                         <button style={{ backgroundColor: "white", color: "black", border: "none", padding: "10px 20px" }}
                              onClick={() => {
                                   dispatch(addToWish(all))
                              }}
                         >Move to WishList</button>
                    </div>
               </div>
          </div>
     )
}

import { IoStarSharp } from "react-icons/io5";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { addToWish } from "./Redux/Slicer/wishlistSlicer";
function StarRating({ rating }) {
     let stars = [];
     for (let i = 1; i <= Math.ceil(rating); i++) {
          stars.push(<IoStarSharp color="yellow" />)
     }

     return stars;
}

export function SearchHotel() {
     const { state } = useLocation();

     const [hotels, setHotels] = useState([]);

     useEffect(() => {
          async function searchFetch() {
               const res = await fetch(
                    "https://demohotelsapi.pythonanywhere.com/hotels"
               );

               const data = await res.json();

               const filteredHotels = data.data.filter((hotel) =>
                    hotel.location
                         .toLowerCase()
                         .includes(state.location.toLowerCase())
               );
               console.log("User Search :", state.location);

               console.log(
                    "API Locations :",
                    data.data.map((hotel) => hotel.location)
               );
               console.log(state.location);

               setHotels(filteredHotels);
          }

          searchFetch();
     }, [state.location]);
     console.log("Search :", state.location);


     return (
          <>
               <h1>Hotels in {state.location}</h1>

               <div
                    style={{
                         display: "flex",
                         flexWrap: "wrap",
                         justifyContent: "center",
                         gap: "25px",
                         padding: "20px",
                    }}
               >
                    {hotels.map((hotel) => (
                         <div
                              key={hotel.id}
                              style={{
                                   width: "30%",
                                   minWidth: "320px",
                                   backgroundColor: "#1e293b",
                                   color: "white",
                                   borderRadius: "15px",
                                   overflow: "hidden",
                                   boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
                                   transition: "0.3s",
                                   cursor: "pointer",
                              }}
                         >
                              <img
                                   src={hotel.thumbnail}
                                   alt={hotel.name}
                                   style={{
                                        width: "100%",
                                        height: "220px",
                                        objectFit: "cover",
                                   }}
                              />

                              <div style={{ padding: "20px" }}>
                                   <h2>{hotel.name}</h2>

                                   <p
                                        style={{
                                             color: "#94a3b8",
                                             fontSize: "14px",
                                        }}
                                   >
                                        Location :  {hotel.location}
                                   </p>

                                   <p
                                        style={{
                                             margin: "15px 0",
                                             lineHeight: "24px",
                                        }}
                                   >
                                        {hotel.description.slice(0, 120)}...
                                   </p>

                                   <div
                                        style={{
                                             display: "flex",
                                             justifyContent: "space-between",
                                             alignItems: "center",
                                        }}
                                   >
                                        <h3
                                             style={{
                                                  color: "#22c55e",
                                                  margin: 0,
                                             }}
                                        >
                                             ₹ {hotel.price}
                                        </h3>

                                        <button
                                             style={{
                                                  background: "#2563eb",
                                                  color: "white",
                                                  border: "none",
                                                  padding: "10px 18px",
                                                  borderRadius: "8px",
                                                  cursor: "pointer",
                                             }}
                                        >
                                             <Link
                                                  to={`/detail/${hotel.id}`}
                                                  style={{ color: "white", textDecoration: "none" }}
                                             >
                                                  Details
                                             </Link>


                                        </button>
                                   </div>
                              </div>
                         </div>
                    ))}
               </div>
          </>
     );
}
