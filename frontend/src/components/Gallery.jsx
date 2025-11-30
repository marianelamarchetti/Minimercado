import React from "react";
import '../styles/component/Gallery.scss';
import estanteriaYerba from "../assets/estanteriaYerba.jpg";
import estanteriaMasitas from "../assets/estanteriaMasitas.webp";
import mujerComprando from "../assets/mujercomprando.jpg";
import panaderia from "../assets/panaderia.jpg";
import verduleria from "../assets/verduleria.jpg";
import carrito from "../assets/carrito.jpg";

const images = [
  estanteriaYerba,
  estanteriaMasitas,
  mujerComprando,
  panaderia,
  verduleria,
  carrito,
];


const Gallery = () => {
  return (
    <div className="gallery">
      {images.map((src, index) => (
        <div key={index} className="gallery-item">
          <img src={src} alt={`Galería ${index + 1}`} />
        </div>
      ))}
    </div>
  );
};

export default Gallery;
