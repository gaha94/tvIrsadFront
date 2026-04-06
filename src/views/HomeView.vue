<template>
  <main class="home">
    <section class="hero">
      <div class="hero__content">
        <p class="hero__eyebrow">Repuestos para camiones americanos</p>
        <h1>Encuentra el repuesto que tu unidad necesita</h1>
        <p class="hero__text">
          Compra repuestos y autopartes con atención rápida, productos confiables
          y soporte para encontrar la pieza correcta.
        </p>

        <div class="hero__actions">
          <router-link to="/catalogo" class="btn btn--primary">
            Ver catálogo
          </router-link>
          <a href="https://wa.me/51999999999" target="_blank" class="btn btn--secondary">
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section__header">
        <h2>Categorías destacadas</h2>
        <router-link to="/catalogo">Ver todo</router-link>
      </div>

      <div class="categories">
        <article class="category-card">Motor</article>
        <article class="category-card">Frenos</article>
        <article class="category-card">Suspensión</article>
        <article class="category-card">Transmisión</article>
        <article class="category-card">Filtros</article>
        <article class="category-card">Accesorios</article>
      </div>
    </section>

    <section class="section">
      <div class="section__header">
        <h2>Productos destacados</h2>
        <router-link to="/catalogo">Explorar catálogo</router-link>
      </div>

      <div class="products">
        <article class="product-card">Producto 1</article>
        <article class="product-card">Producto 2</article>
        <article class="product-card">Producto 3</article>
        <article class="product-card">Producto 4</article>
      </div>
    </section>

    <section class="section">
      <div class="benefits">
        <article class="benefit-card">
          <h3>Stock actualizado</h3>
          <p>Consulta disponibilidad de productos de forma rápida.</p>
        </article>

        <article class="benefit-card">
          <h3>Atención rápida</h3>
          <p>Te ayudamos a encontrar la pieza correcta para tu unidad.</p>
        </article>

        <article class="benefit-card">
          <h3>Compra segura</h3>
          <p>Registra tu pedido fácilmente y coordinamos contigo el envío.</p>
        </article>
      </div>
    </section>

    <section class="cta">
      <div class="cta__content">
        <h2>¿No encuentras el repuesto que buscas?</h2>
        <p>
          Podemos ayudarte a ubicarlo por código, marca o modelo.
        </p>

        <div class="hero__actions">
          <router-link to="/catalogo" class="btn btn--primary">
            Ir al catálogo
          </router-link>
          <a href="https://wa.me/51999999999" target="_blank" class="btn btn--secondary">
            Pedir ayuda
          </a>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.home {
  background: #f8fafc;
}

.hero {
  padding: 72px 20px 56px;
  background: linear-gradient(135deg, #111827 0%, #1f2937 100%);
  color: #fff;
}

.hero__content {
  max-width: 1280px;
  margin: 0 auto;
}

.hero__eyebrow {
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #fca5a5;
}

.hero h1 {
  max-width: 760px;
  margin: 0 0 16px;
  font-size: 48px;
  line-height: 1.1;
}

.hero__text {
  max-width: 680px;
  margin: 0 0 24px;
  font-size: 18px;
  line-height: 1.6;
  color: #e5e7eb;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 18px;
  border-radius: 14px;
  text-decoration: none;
  font-weight: 800;
}

.btn--primary {
  background: #dc2626;
  color: #fff;
}

.btn--secondary {
  background: #fff;
  color: #111827;
}

.section {
  max-width: 1280px;
  margin: 0 auto;
  padding: 48px 20px;
}

.section__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.section__header h2 {
  margin: 0;
  font-size: 28px;
  color: #111827;
}

.section__header a {
  color: #dc2626;
  font-weight: 700;
  text-decoration: none;
}

.categories,
.products,
.benefits {
  display: grid;
  gap: 16px;
}

.categories {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.products {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.benefits {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.category-card,
.product-card,
.benefit-card,
.cta__content {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 20px;
  padding: 24px;
}

.category-card,
.product-card {
  min-height: 140px;
  font-weight: 700;
  color: #111827;
}

.benefit-card h3,
.cta__content h2 {
  margin: 0 0 10px;
  color: #111827;
}

.benefit-card p,
.cta__content p {
  margin: 0;
  color: #6b7280;
  line-height: 1.6;
}

.cta {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 20px 64px;
}

@media (max-width: 992px) {
  .hero h1 {
    font-size: 36px;
  }

  .categories,
  .products,
  .benefits {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .hero {
    padding: 56px 16px 40px;
  }

  .section,
  .cta {
    padding-left: 16px;
    padding-right: 16px;
  }

  .categories,
  .products,
  .benefits {
    grid-template-columns: 1fr;
  }

  .section__header {
    flex-direction: column;
    align-items: flex-start;
  }

  .hero h1 {
    font-size: 30px;
  }

  .hero__text {
    font-size: 16px;
  }
}
</style>