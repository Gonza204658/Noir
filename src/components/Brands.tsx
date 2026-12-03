
const brands = [
  "DIOR",
  "CHANEL",
  "VERSACE",
  "PACO RABANNE",
  "CAROLINA HERRERA",
  "GIORGIO ARMANI",
];

export default function Brands() {
  return (
    <section className="brands-section" id="marcas">
      <p>FRAGANCIAS DE GRANDES CASAS</p>

      <div className="brands-list">
        {brands.map((brand) => (
          <span key={brand}>{brand}</span>
        ))}
      </div>
    </section>
  );
}
