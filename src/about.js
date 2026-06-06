import store from './image/store.webp';
import './about.css';
import './socialmedia.css';
// import { FaPhoneAlt } from "react-icons/fa";
import {
  FaWhatsapp,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";

function About()
{
    return(
        <>
        <div className='container'>
            <div className="text-center">
                <h1>About Us</h1>
            </div>

            <div className="container mt-5 text-center fw-bold">
                <h3> Vinit Mobile Private Limited<br/>
                Flat No. 1359, Block. 200, G.H. Board, MIG 324, Sukhi Nagar, Nem Nagar, Pandesara, Sardar Nagar, Surat, Gujarat 394210
                </h3>  
            </div>
        </div>

        <div className="container-fluid mt-5">
            <img src={store} width="100%" alt='' />
        </div>

        <div className='container mt-5 contact-info'>
            {/* <FaPhoneAlt style={styles.icon} />
            <span style={styles.text}>1800-208-3388</span> */}
                <i class="material-icons">&#xe0b0;</i>
                <span>1800-208-3388</span>
        </div>

        <div className='container mt-5'>
            <div className="social-icons">
      <a href="https://wa.me/911234567890" target="_blank" rel="noreferrer">
        <FaWhatsapp />
      </a>

      <a href="https://linkedin.com" target="_blank" rel="noreferrer">
        <FaLinkedin />
      </a>

      <a href="https://instagram.com" target="_blank" rel="noreferrer">
        <FaInstagram />
      </a>

      <a href="https://facebook.com" target="_blank" rel="noreferrer">
        <FaFacebook />
      </a>

      <a href="https://youtube.com" target="_blank" rel="noreferrer">
        <FaYoutube />
      </a>

      <a href="https://twitter.com" target="_blank" rel="noreferrer">
        <FaTwitter />
      </a>
    </div>
        </div>

    </>

    )
}

export default About;