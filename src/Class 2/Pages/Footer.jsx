export default function Footer() {
      return (
            <footer
                  style={{
                        backgroundColor: "#1f2937",
                        color: "white",
                        padding: "40px 20px",
                        marginTop: "40px",
                  }}
            >
                  <div
                        style={{
                              display: "grid",
                              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                              gap: "30px",
                              maxWidth: "1200px",
                              margin: "auto",
                        }}
                  >
                        <div>
                              <h2 style={{ color: "#fbbf24" }}>Luxury Stay</h2>
                              <p style={{ lineHeight: "1.8" }}>
                                    Experience comfort and elegance with our premium hotel services.
                                    Enjoy luxurious rooms, delicious cuisine, and unforgettable
                                    hospitality.
                              </p>
                        </div>

                        <div>
                              <h3 style={{ color: "#fbbf24" }}>Contact Us</h3>
                              <p>📍 Mathura, India</p>
                              <p>📞 +91 93897549XX</p>
                              <p>✉️ support@luxurystay.com</p>
                              <p>🕒 Open 24/7</p>
                        </div>

                        <div>
                              <h3 style={{ color: "#fbbf24" }}>Follow Us</h3>
                              <p>📘 Facebook</p>
                              <p>📷 Instagram</p>
                              <p>🐦 Twitter</p>
                              <p>💼 LinkedIn</p>
                        </div>
                  </div>

                  <hr
                        style={{
                              margin: "30px 0",
                              border: "1px solid #374151",
                        }}
                  />

                  <div style={{ textAlign: "center" }}>
                        <p>© 2026 Luxury Stay Hotel. All Rights Reserved.</p>
                        <p>Designed with ❤️ for a better travel experience.</p>
                  </div>
            </footer>
      );
}