
import Brands from "@/components/Brands";
import Catalog from "@/components/Catalog";

export default function Home() {
  return (
    <main>
      {/* ENCABEZADO */}
      <header className="site-header">
        <a href="#" className="brand" aria-label="NOIR Parfums">
          <svg
            className="brand-symbol"
            viewBox="0 0 40 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 3 C38 19 29 35 20 46 C11 35 2 19 20 3Z"
              stroke="#C6A77B"
              strokeWidth="1.5"
            />
            <path
              d="M20 13 C29 24 25 34 20 40 C15 34 11 24 20 13Z"
              stroke="#C6A77B"
              strokeWidth="1.2"
            />
          </svg>

          <div>
            <div className="brand-name">NOIR</div>
            <span className="brand-subtitle">PARFUMS</span>
          </div>
        </a>

        <nav className="main-nav">
          <a href="#">INICIO</a>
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
            EL ARTE DE LA PERFUMERÍA
          </span>

          <h1>
            Tu esencia
            <br />
            deja <span>huella.</span>
          </h1>

          <p className="hero-description">
            Descubre fragancias que expresan tu personalidad.
            Aromas únicos, elegancia y distinción en cada detalle.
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

      {/* MARCAS */}
      <Brands />

      {/* CATÁLOGO */}
      <Catalog />
    </main>
  );
}
