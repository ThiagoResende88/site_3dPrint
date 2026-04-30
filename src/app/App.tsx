import { useState, useEffect } from "react";
import {
  Box,
  Palette,
  Settings,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Masonry from "react-responsive-masonry";
import { ServiceCard } from "./components/ServiceCard";
import { UploadSection } from "./components/UploadSection";
import { BannerCarousel } from "./components/BannerCarousel";
import logo from "../imports/logo2-removebg-preview.png";
import banner from "../imports/banner2.png";
import banner_dragon from "../imports/banner_dragon.png";
import banner_colorido from "../imports/banner_colorido.png";
import banner_actions from "../imports/banner_actions.jpeg";
import banguela from "../imports/banguela2.jpeg";
import banguela1 from "../imports/banguela.jpeg";
import bonecoStorm from "../imports/boneco_storm2.jpeg";
import chaveiroFuria from "../imports/chaveiro_furia2.jpeg";
import cubo from "../imports/cubo2.jpeg";
import dragon from "../imports/dragon.jpeg";
import dragon3 from "../imports/dragon3.jpeg";
import dragon35 from "../imports/dragon35.jpeg";
import gatos from "../imports/gatos3.jpeg";
import gatos1 from "../imports/gatos.jpeg";
import zipperMarcapagina from "../imports/zipper_marcapagina4.jpeg";

export default function App() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false); // Rolando para baixo
      } else {
        setIsVisible(true);  // Rolando para cima
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const bannerSlides = [
    {
      image: banner_dragon,
      title: "",
      subtitle: "",
      badge: "",
      ctaText: "Solicitar Orçamento",
      ctaLink: "https://wa.me/5511993640436",
      buttonClassName: "mt-[330px]",
    },
    {
      image: banner_colorido,
      title: "",
      subtitle:"",
      ctaText: "Ver Portfólio",
      ctaLink: "#portfolio",
      buttonClassName: "mt-[330px]",
    },
    {
      image: banner_actions,
      title: "",
      subtitle: "",
      ctaText: "Faça Seu Pedido",
      ctaLink: "https://wa.me/5511993640436",
      buttonClassName: "mt-[330px]",
    },
  ];

  const portfolioImages = [
    {
      url: dragon3,
      alt: "Dragão impresso em 3D",
    },
    {
      url: gatos,
      alt: "Gatos decorativos impressos em 3D",
    },
    {
      url: bonecoStorm,
      alt: "Boneco Storm Trooper impresso em 3D",
    },
    {
      url: dragon,
      alt: "Dragão vermelho impresso em 3D",
    },
    {
      url: dragon35,
      alt: "Dragão dourado impresso em 3D",
    },
    {
      url: chaveiroFuria,
      alt: "Chaveiro Fúria da Noite impresso em 3D",
    },
    {
      url: gatos1,
      alt: "Conjunto de gatos decorativos impressos em 3D",
    },
    {
      url: cubo,
      alt: "Cubo articulado impresso em 3D",
    },
    {
      url: banguela,
      alt: "Banguela - Como Treinar Seu Dragão impresso em 3D",
    },
    {
      url: banguela1,
      alt: "Banguela impresso em 3D - vista alternativa",
    },
    {
      url: zipperMarcapagina,
      alt: "Marcador de página zíper impresso em 3D",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <header className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <img
            src={logo}
            alt="3D Print Franca"
            className="h-20"
          />
          <nav className="hidden md:flex gap-8 text-gray-700">
            <a
              href="#services"
              className="hover:text-cyan-600 transition-colors"
            >
              Serviços
            </a>
            <a
              href="#portfolio"
              className="hover:text-cyan-600 transition-colors"
            >
              Portfólio
            </a>
            <a
              href="#orcamento"
              className="hover:text-cyan-600 transition-colors"
            >
              Orçamento
            </a>
            <a
              href="#contact"
              className="hover:text-cyan-600 transition-colors"
            >
              Contato
            </a>
          </nav>
        </div>
      </header>

      <div className="mt-[72px]">
        <BannerCarousel slides={bannerSlides} />
      </div>

      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">
              Nossos Serviços
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              De prototipagem rápida a peças industriais,
              entregamos impressões de qualidade para todas as
              necessidades
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              icon={Box}
              title="Protótipos Personalizados"
              description="Prototipagem rápida para desenvolvimento de produtos, validação de engenharia e iteração de design com tolerâncias precisas."
            />
            <ServiceCard
              icon={Palette}
              title="Impressão Multicolorida"
              description="Impressões vibrantes e detalhadas com capacidade de cores completas. Perfeito para miniaturas, peças de arte e modelos de apresentação."
            />
            <ServiceCard
              icon={Settings}
              title="Peças Industriais"
              description="Componentes de qualidade industrial com materiais de alta resistência. Peças funcionais para fabricação e montagem."
            />
          </div>
        </div>
      </section>

      <section id="portfolio" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">
              Nossos Trabalhos
            </h2>
            <p className="text-gray-600">
              Explore nosso portfólio de impressões 3D de alta
              precisão
            </p>
          </div>

          <Masonry
            columnsCount={3}
            gutter="20px"
            className="masonry-grid"
          >
            {portfolioImages.map((image, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-lg border border-gray-200 hover:border-cyan-500 transition-all duration-300 group shadow-sm hover:shadow-md"
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </Masonry>
        </div>
      </section>

      <div id="orcamento">
        <UploadSection />
      </div>

      <footer
        id="contact"
        className="bg-gray-900 border-t border-gray-800 py-16 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <img
                src={logo}
                alt="3D Print Franca"
                className="h-36 w-36 object-contain bg-white rounded-full p-0 mb-6 shadow-md"
              />
              <p className="text-gray-400 mb-6">
                Seu parceiro de confiança para serviços
                profissionais de impressão 3D em Franca, Brasil.
                Impressões de qualidade, entrega rápida e preços
                competitivos.
              </p>
            </div>

            <div>
              <h3 className="text-white mb-6">
                Entre em Contato
              </h3>
              <div className="space-y-4 text-gray-300">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                  <span>Franca, São Paulo, Brasil</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-cyan-400" />
                  <span>+55 (11) 99364-0426</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-cyan-400" />
                  <span>thiagod.resende15@gmail.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
            <p>
              &copy; 2026 3D Print Franca. Todos os direitos
              reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}