import { Link } from "react-router-dom";
import { useSelector } from "react-redux"

export default function Navbar() {
     const data = useSelector((state) => state.wishlist);
     console.log(data)

     return (
          <nav
               style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "15px 60px",
                    backgroundColor: "#0f172a",
                    color: "white",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
                    position: "sticky",
                    top: "0",
                    zIndex: "1000",
               }}
          >
               <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <img
                         src="https://template.canva.com/EAF1Ww405ZA/3/0/800w-bq1D2R2TfXE.jpg"
                         alt="Hotel Logo"
                         style={{
                              height: "70px",
                              width: "70px",
                              borderRadius: "50%",
                              objectFit: "cover",
                         }}
                    />
                    <h2 style={{ color: "#fbbf24", margin: 0 }}>Luxury Stay</h2>
               </div>

               <div
                    style={{
                         display: "flex",
                         gap: "35px",
                         fontSize: "18px",
                         fontWeight: "500",
                    }}
               >
                    <Link
                         to="/"
                         style={{ color: "white", textDecoration: "none" }}
                    >
                         Home
                    </Link>

                    <Link
                         to="/allHotels"
                         style={{ color: "white", textDecoration: "none" }}
                    >
                         Hotels
                    </Link>

                    <Link
                         to="/wishlist"
                         style={{ color: "white", textDecoration: "none" }}
                    >
                         Wishlist<span style={{ padding: "10px", borderRadius: "20px" }}>{data.length}</span>
                    </Link>

                    <Link
                         to="/contact"
                         style={{ color: "white", textDecoration: "none" }}
                    >
                         Contact
                    </Link>
               </div>

          </nav>
     );
}