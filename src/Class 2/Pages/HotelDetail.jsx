
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function HotelDetail() {
      const { id } = useParams();

      const [hotel, setHotel] = useState(null);

      useEffect(() => {
            async function fetchHotel() {
                  const res = await fetch(
                        "https://demohotelsapi.pythonanywhere.com/hotels"
                  );

                  const data = await res.json();

                  const singleHotel = data.data.find(
                        (item) => item.id == id
                  );

                  setHotel(singleHotel);
            }

            fetchHotel();
      }, [id]);

      if (!hotel) {
            return <h2>Loading...</h2>;
      }

      return (
            <>
                  <h1>{hotel.name}</h1>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <div style={{ display: "flex", }}>
                              <img style={{ borderRadius: "30px" }} src={hotel.thumbnail} width="500" />
                        </div>
                        <div>
                              <p style={{ padding: "10px", margin: "10px" }}>Description :{hotel.description}</p>
                              <div style={{ display: "flex", justifyContent: "space-between", padding: "40px", margin: "40px" }}>
                                    <p>Location :{hotel.location}</p>
                                    <h2>Price $ :{hotel.price}</h2>
                              </div>
                              <button style={{
                                    backgroundColor: "#fbbf24", color: "black",
                                    fontWeight: "bolder", height: "50px", width: "400px", borderRadius: "40px"
                              }}>Book Now</button>
                        </div>
                  </div>
            </>
      );
}