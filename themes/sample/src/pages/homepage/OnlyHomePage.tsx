import React, { useEffect, useState } from "react";
import "./LandingPage.scss";
import "./HideOriginalHeader.scss";
import { ShoppingCart, Leaf, Recycle, MapPin, Phone, Mail, Instagram, Facebook, MessageCircle } from 'lucide-react';

// Tipo para las categorías
interface Category {
  categoryId: number;
  name: string;
  description: string | null;
  urlKey: string;
  status?: number;
  image: {
    url: string;
    alt: string;
  } | null;
}

interface CategoriesResponse {
  items: Category[];
}

interface OnlyHomePageProps {
  categories: CategoriesResponse;
}

// Imágenes placeholder para categorías sin imagen
const defaultCategoryImages = [
  "https://images.unsplash.com/photo-1758346972605-5261ac0409b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  "https://images.unsplash.com/photo-1609255792418-24d0c20c217b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  "https://images.unsplash.com/photo-1577193120905-21e0c301d5d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  "https://images.unsplash.com/photo-1763688459566-32c3d53f724b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
];

// Función para obtener imagen por defecto
function getCategoryImage(category: Category, index: number): string {
  if (category.image?.url) {
    return category.image.url;
  }
  return defaultCategoryImages[index % defaultCategoryImages.length];
}

export default function OnlyHomePage({ categories }: OnlyHomePageProps) {
  // Acceder a categories.items y filtrar solo las activas
  const categoryList = categories?.items?.filter(cat => cat.status === 1) || [];
  
  const [isVisible, setIsVisible] = useState(false);
  const [currentDot, setCurrentDot] = useState(0);

  useEffect(() => {
    setIsVisible(true);

    // Intersection Observer para animaciones al hacer scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
            
            // Para secciones, agregar clase section-visible
            if (entry.target.classList.contains('ml-categories') || 
                entry.target.classList.contains('ml-sost') ||
                entry.target.classList.contains('ml-carne') ||
                entry.target.classList.contains('ml-contact')) {
              entry.target.classList.add("section-visible");
            }
          }
        });
      },
      { 
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px" // Activa antes de llegar al borde inferior
      }
    );

    // Observar todos los elementos que necesitan animación
    const elementsToAnimate = document.querySelectorAll(`
      .animate-on-scroll,
      .ml-category-card,
      .ml-categories__header,
      .ml-sost__card,
      .ml-sost__header,
      .ml-carne__content,
      .ml-contact__content,
      .ml-contact__image,
      .ml-categories,
      .ml-sost,
      .ml-carne,
      .ml-contact
    `);
    
    elementsToAnimate.forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Calcular los dots según las categorías
  const totalPages = Math.ceil((categoryList?.length || 0) / 4);

  return (
    <div className={`marias-landing ${isVisible ? "visible" : ""}`}>
      {/* ========== HEADER ========== */}
      <header className="ml-header">
        <div className="ml-header__container">
          <div className="ml-header__logo">
            <span className="ml-header__logo-text">MARIA'S MEAT MARKET</span>
            <span className="ml-header__logo-subtext">DISTRIBUIDORA DE CARNES</span>
          </div>
          <nav className="ml-header__nav">
            <a href="#inicio" className="ml-header__nav-link">HOME</a>
            <a href="#categorias" className="ml-header__nav-link ml-header__nav-link--active">COMPRAR</a>
            <a href="#nuestra-carne" className="ml-header__nav-link">NUESTRA CARNE</a>
            <a href="#sostenibilidad" className="ml-header__nav-link">SOSTENIBILIDAD</a>
            <a href="#contacto" className="ml-header__nav-link">CONTACTO</a>
          </nav>
          <a href="/cart" className="ml-header__cart">
            <ShoppingCart size={24} />
          </a>
        </div>
      </header>

      {/* ========== HERO SECTION ========== */}
      <section id="inicio" className="ml-hero">
        <div className="ml-hero__content animate-on-scroll">
          <span className="ml-hero__tagline">CALIDAD PREMIUM</span>
          <h1 className="ml-hero__title">
            Carnes de Alta<br />
            Calidad para<br />
            Paladares Exigentes
          </h1>
          <p className="ml-hero__desc">
            Distribuidora de carnes premium para restaurantes y hogares de alto 
            estándar. Seleccionamos los mejores cortes con dedicación artesanal.
          </p>
          <a href="#categorias" className="ml-hero__cta">
            VER PRODUCTOS
          </a>
        </div>
        <div className="ml-hero__image animate-on-scroll">
          <img 
            src="https://images.unsplash.com/photo-1690983323501-66dd0049181f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080" 
            alt="Cortes de carne premium"
          />
        </div>
      </section>

      {/* ========== CATEGORIES SECTION ========== */}
      <section id="categorias" className="ml-categories">
        <div className="ml-categories__header animate-on-scroll">
          <span className="ml-categories__title-word">NUESTRAS</span>
          <Leaf size={32} className="ml-categories__icon" />
          <span className="ml-categories__title-word">CATEGORÍAS</span>
        </div>

        <div className="ml-categories__grid">
          {categoryList && categoryList.length > 0 ? (
            categoryList.map((cat, index) => (
              <div key={cat.categoryId} className="ml-category-card animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="ml-category-card__image">
                  <img 
                    src={getCategoryImage(cat, index)} 
                    alt={cat.name}
                  />
                </div>
                <div className="ml-category-card__info">
                  <h3 className="ml-category-card__name">{cat.name.toUpperCase()}</h3>
                  <a href={`/${cat.urlKey}`} className="ml-category-card__btn">
                    VER CATEGORÍA
                  </a>
                </div>
              </div>
            ))
          ) : (
            // Categorías placeholder si no hay datos
            ["CARNES", "EMBUTIDOS", "MARISCOS", "BEBIDAS"].map((name, index) => (
              <div key={index} className="ml-category-card animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="ml-category-card__image">
                  <img 
                    src={defaultCategoryImages[index]} 
                    alt={name}
                  />
                </div>
                <div className="ml-category-card__info">
                  <h3 className="ml-category-card__name">{name}</h3>
                  <a href={`/${name.toLowerCase()}`} className="ml-category-card__btn">
                    VER CATEGORÍA
                  </a>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="ml-categories__dots">
          {[...Array(Math.max(totalPages, 5))].map((_, i) => (
            <span 
              key={i} 
              className={`ml-categories__dot ${i === currentDot ? 'ml-categories__dot--active' : ''}`}
              onClick={() => setCurrentDot(i)}
            />
          ))}
        </div>
      </section>

      {/* ========== NUESTRA CARNE SECTION ========== */}
      <section id="nuestra-carne" className="ml-carne">
        <div className="ml-carne__image">
          <img 
            src="https://images.unsplash.com/photo-1765295218807-2d58d3b01123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080" 
            alt="Proceso de carnes"
          />
        </div>
        <div className="ml-carne__content animate-on-scroll">
          <span className="ml-carne__tagline">NUESTRA CARNE</span>
          <h2 className="ml-carne__title">
            Tradición y<br />
            Calidad en<br />
            Cada Corte
          </h2>
          <p className="ml-carne__desc">
            Trabajamos directamente con los mejores ganaderos de la región, 
            garantizando carnes de primera calidad con trazabilidad completa. 
            Nuestro proceso de maduración en seco realza el sabor y la terneza 
            de cada pieza.
          </p>
          <a href="#categorias" className="ml-carne__btn">
            CONOCER MÁS
          </a>
        </div>
      </section>

      {/* ========== SOSTENIBILIDAD SECTION ========== */}
      <section id="sostenibilidad" className="ml-sost">
        <div className="ml-sost__header animate-on-scroll">
          <span className="ml-sost__tagline">COMPROMISO AMBIENTAL</span>
          <h2 className="ml-sost__title">Sostenibilidad</h2>
          <p className="ml-sost__desc">
            Creemos en una producción responsable que respeta el medio ambiente y el bienestar animal.
          </p>
        </div>

        <div className="ml-sost__grid">
          <div className="ml-sost__card animate-on-scroll">
            <Leaf size={40} className="ml-sost__card-icon" />
            <h3 className="ml-sost__card-title">
              Ganadería<br />Responsable
            </h3>
            <p className="ml-sost__card-desc">
              Trabajamos con productores que practican ganadería regenerativa y bienestar animal.
            </p>
          </div>

          <div className="ml-sost__card animate-on-scroll" style={{ animationDelay: '0.1s' }}>
            <Recycle size={40} className="ml-sost__card-icon" />
            <h3 className="ml-sost__card-title">
              Empaque<br />Ecológico
            </h3>
            <p className="ml-sost__card-desc">
              Utilizamos materiales biodegradables y reciclables en todos nuestros empaques.
            </p>
          </div>

          <div className="ml-sost__card animate-on-scroll" style={{ animationDelay: '0.2s' }}>
            <MapPin size={40} className="ml-sost__card-icon" />
            <h3 className="ml-sost__card-title">
              Producción<br />Local
            </h3>
            <p className="ml-sost__card-desc">
              Apoyamos a productores locales reduciendo la huella de carbono en el transporte.
            </p>
          </div>
        </div>
      </section>

      {/* ========== CONTACT SECTION ========== */}
      <section id="contacto" className="ml-contact">
        <div className="ml-contact__content animate-on-scroll">
          <span className="ml-contact__tagline">CONTACTO</span>
          <h2 className="ml-contact__title">
            ¿Listo para<br />Probar lo Mejor?
          </h2>
          <p className="ml-contact__desc">
            Contáctanos para pedidos mayoristas, consultas sobre nuestros 
            productos o para conocer más sobre nuestro proceso.
          </p>
          <div className="ml-contact__info">
            <div className="ml-contact__info-item">
              <Phone size={18} />
              <span>+57 300 123 4567</span>
            </div>
            <div className="ml-contact__info-item">
              <Mail size={18} />
              <span>pedidos@mariasmeat.com</span>
            </div>
            <div className="ml-contact__info-item">
              <MapPin size={18} />
              <span>Bogotá, Colombia</span>
            </div>
          </div>
          <a href="mailto:pedidos@mariasmeat.com" className="ml-contact__btn">
            ENVIAR MENSAJE
          </a>
        </div>
        <div className="ml-contact__image">
          <img 
            src="https://images.unsplash.com/photo-1564068358866-3f1ccefcfbc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080" 
            alt="Nuestro local"
          />
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="ml-footer">
        <div className="ml-footer__main">
          <div className="ml-footer__brand">
            <span className="ml-footer__logo">MARIA'S MEAT MARKET</span>
            <p className="ml-footer__tagline">
              Distribuidora de carnes premium para los paladares más exigentes desde 1985.
            </p>
            <div className="ml-footer__social">
              <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" aria-label="WhatsApp"><MessageCircle size={20} /></a>
            </div>
          </div>

          <div className="ml-footer__links">
            <div className="ml-footer__col">
              <h4 className="ml-footer__col-title">NAVEGACIÓN</h4>
              <a href="#inicio">Home</a>
              <a href="#categorias">Comprar</a>
              <a href="#nuestra-carne">Nuestra Carne</a>
              <a href="#sostenibilidad">Sostenibilidad</a>
            </div>
            <div className="ml-footer__col">
              <h4 className="ml-footer__col-title">PRODUCTOS</h4>
              <a href="#">Cortes Premium</a>
              <a href="#">Hamburguesas</a>
              <a href="#">Embutidos</a>
              <a href="#">Ofertas</a>
            </div>
          </div>
        </div>

        <div className="ml-footer__bottom">
          <span className="ml-footer__copy">
            © 2024 Maria's Meat Market. Todos los derechos reservados.
          </span>
          <div className="ml-footer__legal">
            <a href="#">Términos y Condiciones</a>
            <a href="#">Política de Privacidad</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Query GraphQL para obtener las categorías del sistema
export const query = `
  query Query {
    categories(filters: []) {
      items {
        categoryId
        name
        description
        urlKey
        status
        image {
          url
          alt
        }
      }
    }
  }
`;

export const layout = {
  areaId: "content",
  sortOrder: 1,
};
