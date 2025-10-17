import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { MdHelpOutline, MdPolicy } from "react-icons/md";


const Footer = () => {
  return (
    <footer style={{ backgroundColor: "#2f2f2f", color: "#fff", padding: "50px 0", fontSize: "14px" }}>
      <div className="container">
        <div className="row">

          {/* ABOUT */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">ABOUT</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white footer-link">Contact Us</a></li>
              <li><a href="#" className="text-white footer-link">About Us</a></li>
              <li><a href="#" className="text-white footer-link">Careers</a></li>
            </ul>
          </div>

          {/* HELP */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">HELP</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white footer-link">Payments</a></li>
              <li><a href="#" className="text-white footer-link">Shipping</a></li>
              <li><a href="#" className="text-white footer-link">FAQ</a></li>
            </ul>
          </div>

          {/* POLICY */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">POLICY</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white footer-link">Return Policy</a></li>
              <li><a href="#" className="text-white footer-link">Privacy Policy</a></li>
              <li><a href="#" className="text-white footer-link">Terms of Use</a></li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">FOLLOW US</h6>
            <ul className="list-unstyled d-flex gap-2">
              <li><a href="#" className="text-white footer-link"><FaFacebookF size={20}/></a></li>
              <li><a href="#" className="text-white footer-link"><FaTwitter size={20}/></a></li>
              <li><a href="#" className="text-white footer-link"><FaInstagram size={20}/></a></li>
              <li><a href="#" className="text-white footer-link"><FaYoutube size={20}/></a></li>
            </ul>
          </div>

          {/* DOWNLOAD APP */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">DOWNLOAD APP</h6>
            <div className="d-flex flex-column gap-2">
              <img src="/footer/google-play.png" alt="Google Play" style={{ width: "20px" }}/>
              <img src="/footer/app-store.png" alt="App Store" style={{ width: "20px" }}/>
            </div>
          </div>

          {/* PAYMENT METHODS */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">PAYMENT</h6>
            <div className="d-flex flex-wrap gap-2 mt-2">
              <img src="/footer/visa.png" alt="Visa" style={{ width: "50px" }}/>
              <img src="/footer/logo.png" alt="MasterCard" style={{ width: "50px" }}/>
              <img src="/footer/payment.png" alt="Rupay" style={{ width: "50px" }}/>
            </div>
          </div>

        </div>

        <div className="text-center mt-4">
          <small>© 2025 Ecommerce. All Rights Reserved.</small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
