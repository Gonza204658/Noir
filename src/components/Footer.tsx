
import Image from "next/image";
import { WHATSAPP_NUMBER } from "@/data/business";

const whatsappMessage = encodeURIComponent(
  "Hola, quiero asesoría en escoger mi fragancia."
);

export default function Footer() {
  return (
    <footer className="site-footer" id="contacto">

      {/* BENEFICIOS SUPERIORES */}
      <section className="footer-benefits">

        <div className="footer-benefit">
          <span className="footer-icon">📦︎</span>
          <div>
            <h3>ENVÍOS LOCALES</h3>
            <p>Barranquilla y Soledad</p>
          </div>
        </div>

        <div className="footer-benefit">
          <span className="footer-icon">⛟</span>
          <div>
            <h3>PAGO CONTRA ENTREGA</h3>
            <p>Paga al recibir tu pedido</p>
          </div>
        </div>

        <div className="footer-benefit">
          <span className="footer-icon">$</span>
          <div>
            <h3>TRANSFERENCIAS</h3>
            <p>Opciones de pago disponibles</p>
          </div>
        </div>

        <div className="footer-benefit">
          <span className="footer-icon">✦</span>
          <div>
            <h3>FRAGANCIAS DE 30 ML</h3>
            <p>Tu aroma, tu esencia</p>
          </div>
        </div>

      </section>

      {/* INFORMACIÓN INFERIOR */}
      <section className="footer-content">

        {/* COLUMNA 1: MARCA Y CONTACTO */}
        <div className="footer-column footer-brand-column">

          <div className="footer-brand">
            <Image
              src="/imagenes/logo/logo_noir.webp"
              alt="Logo NOIR PARFUMS"
              width={40}
              height={50}
              sizes="40px"
              loading="lazy"
              style={{
                width: "40px",
                height: "auto",
                objectFit: "contain",
              }}
            />

            <div>
              <h2>NOIR</h2>
              <span>PARFUMS</span>
            </div>
          </div>

          <p className="footer-description">
            Tu esencia deja huella.
            <br />
            Descubre fragancias que hablan de ti.
          </p>

          <h3>CONTÁCTANOS</h3>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contact-link"
          >
            <span>✆</span>
            +57 311 706 5527
          </a>
        </div>

        {/* COLUMNA 2: NAVEGACIÓN */}
        <div className="footer-column">
          <h3>EXPLORA NOIR</h3>

          <a href="#inicio">Inicio</a>
          <a href="#catalogo">Catálogo de fragancias</a>
          <a href="#marcas">Nuestras marcas</a>
          <a href="#contacto">Contacto</a>
        </div>

        {/* COLUMNA 3: INFORMACIÓN */}
        <div className="footer-column">
          <h3>INFORMACIÓN</h3>

          <p>Envíos a Barranquilla y Soledad</p>
          <p>Pago contra entrega</p>
          <p>Pago por transferencia</p>
          <p>Presentaciones de 30 ml</p>
        </div>

        {/* COLUMNA 4: WHATSAPP */}
        <div className="footer-column footer-newsletter">
          <h3>ENCUENTRA TU ESENCIA</h3>

          <p>
            ¿Buscas una fragancia especial?
            Escríbenos y conoce las opciones disponibles.
          </p>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-whatsapp"
          >
            HABLAR POR WHATSAPP
          </a>

          <span className="footer-phone">
            Atención y pedidos
          </span>
        </div>

      </section>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>
          © 2026 NOIR PARFUMS. Todos los derechos reservados.
        </p>

        <span>TU ESENCIA DEJA HUELLA.</span>
      </div>

    </footer>
  );
}
