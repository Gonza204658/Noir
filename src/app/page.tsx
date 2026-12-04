
import Image from "next/image";
import Brands from "@/components/Brands";
import Catalog from "@/components/Catalog";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="inicio">
      {/* ENCABEZADO */}
      <header className="site-header">
        <a
          href="#inicio"
          className="brand"
          aria-label="Volver al inicio - NOIR Parfums"
        >
          <Image
            src="/imagenes/logo/logo_noir.webp"
            alt="Logo NOIR PARFUMS"
            width={40}
            height={50}
            className="brand-symbol"
            priority
            style={{
              width: "40px",
              height: "auto",
              objectFit: "contain",
            }}
          />

          <div>
            <div className="brand-name">NOIR</div>
            <span className="brand-subtitle">PARFUMS</span>
          </div>
        </a>

        {/* NAVEGACIÓN */}
        <nav className="main-nav">
          <a href="#catalogo">CATÁLOGO</a>
          <a href="#marcas">MARCAS</a>
          <a href="#contacto">CONTACTO</a>
        </nav>

        <a href="#catalogo" className="header-contact">
          DESCUBRIR
        </a>
      </header>

      {/* PORTADA PRINCIPAL */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-eyebrow">
            EL ARTE DE LA ESENCIA
          </span>

          <h1>
            Tu esencia
            <br />
            deja <span>huella.</span>
          </h1>

          <p className="hero-description">
            Descubre fragancias que expresan tu personalidad.
          </p>

          <a href="#catalogo" className="hero-button">
            EXPLORAR FRAGANCIAS
          </a>
        </div>

        <div
          className="hero-visual"
          role="img"
          aria-label="Fotografía de una fragancia elegante"
        />
      </section>

      {/* SECCIÓN DE MARCAS */}
      <Brands />

      {/* CATÁLOGO DE FRAGANCIAS */}
      <Catalog />

      {/* INFORMACIÓN Y PIE DE PÁGINA */}
      <Footer />
    </main>
  );
}
