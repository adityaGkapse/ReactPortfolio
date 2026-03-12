import React, { Component } from "react";
// import YourAccount from "./YourAccount";
import { Link } from "react-router-dom";
import UserProfile from "./Account/Account";


class Footer extends Component {
  render() {
    return (
      <div className="container" style={{ padding: "0" }}>
        <footer
          className="text-center text-lg-start text-white"
          style={{ backgroundColor: "#0d0d1f" }} // Deep navy
        >

          {/* Footer Links */}
          <section>
            <div className="container text-center text-md-start mt-5">
              <div className="row mt-3">
                {/* Company Info */}
                <div className="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
                  <h6 className="text-uppercase fw-bold">Stake</h6>
                  <hr
                    className="mb-4 mt-0 d-inline-block mx-auto"
                    style={{
                      width: "60px",
                      backgroundColor: "#00ffe1",
                      height: "2px",
                    }}
                  />
                  <p>
                    Explore the world of movies and TV shows. Stay connected with your favorites — all in one place.
                  </p>
                </div>

                {/* Products */}
                <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
                  <h6 className="text-uppercase fw-bold">Products</h6>
                  <hr
                    className="mb-4 mt-0 d-inline-block mx-auto"
                    style={{
                      width: "60px",
                      backgroundColor: "#00ffe1",
                      height: "2px",
                    }}
                  />
                  <p><a href="/" className="text-white">Movies</a></p>
                  <p><a href="#!" className="text-white">TV Shows</a></p>
                  <p><a href="#!" className="text-white">Live TV</a></p>
                  <p><a href="#!" className="text-white">Subscriptions</a></p>
                </div>

                {/* Useful Links */}
                <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
                  <h6 className="text-uppercase fw-bold">Links</h6>
                  <hr
                    className="mb-4 mt-0 d-inline-block mx-auto"
                    style={{
                      width: "60px",
                      backgroundColor: "#00ffe1",
                      height: "2px",
                    }}
                  />
                  <p><Link to="/your-account" className="text-white">Your Account</Link></p>
                  <p><a href="#!" className="text-white">Support</a></p>
                  <p><a href="#!" className="text-white">Terms</a></p>
                  <p><a href="#!" className="text-white">Help</a></p>
                </div>

                {/* Contact */}
                <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
                  <h6 className="text-uppercase fw-bold">Contact</h6>
                  <hr
                    className="mb-4 mt-0 d-inline-block mx-auto"
                    style={{
                      width: "60px",
                      backgroundColor: "#00ffe1",
                      height: "2px",
                    }}
                  />
                  <p><i className="fas fa-home me-2"></i> Thane, Maharashtra, IN</p>
                  <p><i className="fas fa-envelope me-2"></i> adityakapse2503@gmail.com</p>
                  <p><i className="fas fa-phone me-2"></i> +91 8657 300411</p>
                </div>
              </div>
            </div>
          </section>

          {/* Footer Bottom Bar */}
          <div
            className="text-center p-3"
            style={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
          >
            © 2025 Stake | All Rights Reserved
          </div>
        </footer>
      </div>
    );
  }
}

export default Footer;
