import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaHome, FaClock } from 'react-icons/fa';
import '../styles/component/footer.scss';


const Footer = () => {
    return (
        <footer className="footer">
        <div className="footer-section">
            <h4><FaHome /> Minimercado local</h4>
            <p>Tu minimercado de confianza,<br />siempre a tu lado.</p>
        </div>

        <div className="footer-section">
            <h4>Contacto</h4>
            <div className="contact-item"><FaPhone /> <p>+57 300 123 4567</p></div>
            <div className="contact-item"><FaEnvelope /> <p>minimercado@gmail.com</p></div>
            <div className="contact-item"><FaMapMarkerAlt /> <p>Mitre 877</p></div>
        </div>

        <div className="footer-section">
            <h4><FaClock /> Horarios de Atención</h4>
            <p>Lun - Sáb: 8:00 AM - 10:00 PM</p>
            <p>Domingo: 9:00 AM - 6:00 PM</p>
        </div>

        <div className="footer-bottom">
            <p>© 2025 Minimercado. Todos los derechos reservados.</p>
        </div>
        </footer>
    );
};

export default Footer;

