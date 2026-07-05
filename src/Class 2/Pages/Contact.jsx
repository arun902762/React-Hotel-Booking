import { Outlet, useNavigate } from "react-router-dom"

export default function Contact() {
      let navigate = useNavigate()
      return (
            <>
                  <h1>Contact Details</h1>
                  <div style={{ display: "flex", justifyContent: "center", gap: "50px", fontSize: "1.8rem", padding: "100px" }}>
                        <button style={{ height: "40px", width: "250px", fontWeight: "bolder", borderRadius: "10px" }} onClick={() => { navigate("tp") }}>Via Telephone No</button>
                        <button style={{ height: "40px", width: "200px", fontWeight: "bolder", borderRadius: "20px" }} onClick={() => { navigate("ig") }}>Via Instagram Id</button>
                        <button style={{ height: "40px", width: "300px", fontWeight: "bolder", borderRadius: "30px" }} onClick={() => { navigate("fb") }}>Via Facebook Id</button>
                  </div>
                  <Outlet />
            </>
      )
}