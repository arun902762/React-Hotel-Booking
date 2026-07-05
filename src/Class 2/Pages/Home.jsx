import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
     const navigate = useNavigate();

     const [status, setStatus] = useState(false);
     const [location, setLocation] = useState("");
     const [checkIn, setCheckIn] = useState("");
     const [checkOut, setCheckOut] = useState("");
     const [adult, setAdult] = useState(1);
     const [children, setChildren] = useState(0);

     function handleSearch() {
          if (!location.trim()) {
               alert("Please enter a location");
               return;
          }

          navigate("/search", {
               state: {
                    location,
                    checkIn,
                    checkOut,
                    adult,
                    children,
               },
          });
     }

     return (
          <>
               <h1>Our responsibility to provide you Better</h1>

               {/* <div
                    style={{
                         position: "relative",
                         top: "50px",
                         padding: "10px",
                    }}
               >
                    <input
                         type="text"
                         placeholder="Where to?"
                         value={location}
                         onChange={(e) => setLocation(e.target.value)}
                    />

                    <div>
                         <label>Check In</label>
                         <input
                              type="date"
                              value={checkIn}
                              onChange={(e) => setCheckIn(e.target.value)}
                         />
                    </div>

                    <div>
                         <label>Check Out</label>
                         <input
                              type="date"
                              value={checkOut}
                              onChange={(e) => setCheckOut(e.target.value)}
                         />
                    </div>

                    <div
                         style={{
                              border: "2px solid white",
                              width: "220px",
                              margin: "20px auto",
                              padding: "10px",
                              cursor: "pointer",
                         }}
                         onClick={() => setStatus(!status)}
                    >
                         Rooms, Guests

                         {status && (
                              <div
                                   style={{
                                        marginTop: "15px",
                                        border: "1px solid white",
                                        padding: "10px",
                                   }}
                              >
                                   <Counter
                                        title="Adults"
                                        value={adult}
                                        setValue={setAdult}
                                        min={1}
                                   />

                                   <Counter
                                        title="Children"
                                        value={children}
                                        setValue={setChildren}
                                        min={0}
                                   />
                              </div>
                         )}
                    </div>

                    <button onClick={handleSearch}>Search</button>
               </div> */}

               <div
                    style={{
                         display: "flex",
                         justifyContent: "space-between",
                         alignItems: "center",
                         gap: "20px",
                         padding: "20px",
                         // margin: "10px auto",
                         backgroundColor: "#fff",
                         borderRadius: "10px",
                         boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
                         width: "98%",
                         flexWrap: "wrap",
                    }}
               >
                    <input
                         type="text"
                         placeholder="Where to?"
                         value={location}
                         onChange={(e) => setLocation(e.target.value)}
                         style={{ padding: "10px", width: "220px", backgroundColor: "white", color: "black", borderRadius: "30px" }}
                    />

                    <div style={{ display: "flex", borderRadius: "30px" }}>
                         <label style={{
                              fontWeight: "bolder", display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                         }}>Check In- </label>
                         <br />
                         <input
                              type="date"
                              value={checkIn}
                              onChange={(e) => setCheckIn(e.target.value)}
                              style={{ padding: "8px", backgroundColor: "white", color: "black", borderRadius: "30px" }}
                         />
                    </div>

                    <div style={{
                         display: "flex", borderRadius: "30px", display: "flex",
                         justifyContent: "space-between",
                         alignItems: "center",
                    }}>
                         <label style={{ fontWeight: "bolder" }}>Check Out- </label>
                         <br />
                         <input
                              type="date"
                              value={checkOut}
                              onChange={(e) => setCheckOut(e.target.value)}
                              style={{ padding: "8px", backgroundColor: "white", color: "black", borderRadius: "30px" }}
                         />
                    </div>

                    <div
                         onClick={() => setStatus(!status)}
                         style={{
                              border: "1px solid gray",
                              padding: "10px",
                              cursor: "pointer",
                              minWidth: "180px",
                              position: "relative",
                              borderRadius: "30px"
                         }}
                    >
                         Adults: {adult} | Children: {children}

                         {status && (
                              <div
                                   style={{
                                        position: "absolute",
                                        top: "55px",
                                        left: "0",
                                        background: "white",
                                        border: "1px solid #ccc",
                                        padding: "10px",
                                        width: "220px",
                                        zIndex: 10,
                                        borderRadius: "30px"
                                   }}
                              >
                                   <Counter
                                        title="Adults"
                                        value={adult}
                                        setValue={setAdult}
                                        min={1}
                                   />

                                   <Counter
                                        title="Children"
                                        value={children}
                                        setValue={setChildren}
                                        min={0}
                                   />
                              </div>
                         )}
                    </div>

                    <button
                         onClick={handleSearch}
                         style={{
                              padding: "10px 25px",
                              backgroundColor: "#0d6efd",
                              color: "white",
                              border: "none",
                              borderRadius: "20px",
                              cursor: "pointer",
                         }}
                    >
                         Search
                    </button>
               </div>

               <img
                    src="https://images.pexels.com/photos/8283493/pexels-photo-8283493.jpeg"
                    alt="Hotel"
                    width="100%"
               />

               <h1>Here you will find the Best</h1>
          </>
     );
}

function Counter({ title, value, setValue, min }) {
     return (
          <div
               style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "10px",
               }}
          >
               <span>{title}</span>

               <div>
                    <button onClick={() => setValue(Math.max(min, value - 1))}>-</button>

                    <span style={{ margin: "0 10px" }}>{value}</span>

                    <button onClick={() => setValue(value + 1)}>+</button>
               </div>
          </div>
     );
}