import { useState, useEffect } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

interface BannerSlide {
  image: string;
  title: string;
  subtitle: string;
  badge?: string;
  ctaText: string;
  ctaLink?: string;
  imageClassName?: string;
  buttonClassName?: string;
}

interface BannerCarouselProps {
  slides: BannerSlide[];
}

export function BannerCarousel({ slides }: BannerCarouselProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    pauseOnHover: true,
    arrows: false,
  };

  if (!isClient) {
    return (
      <div className="h-[600px] bg-gradient-to-br from-cyan-600 via-blue-600 to-blue-700" />
    );
  }

  return (
    <div className="banner-carousel relative h-[600px] overflow-hidden">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="relative h-[600px]">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/50 to-transparent z-10" />

            <img
              src={slide.image}
              alt={slide.title}
              className={`w-full h-full ${slide.imageClassName || 'object-cover'}`}
              loading="lazy"
            />

            <div className="absolute inset-0 z-20 flex items-center">
              <div className="max-w-7xl mx-auto px-6 w-full">
                <div className="max-w-2xl">
                  {slide.badge && (
                    <div className="inline-block bg-cyan-500/90 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
                      <span className="text-white">{slide.badge}</span>
                    </div>
                  )}

                  <h1 className="text-white mb-6 text-5xl md:text-7xl drop-shadow-2xl">
                    {slide.title}
                  </h1>

                  <p className="text-white/90 mb-8 text-xl md:text-2xl drop-shadow-lg">
                    {slide.subtitle}
                  </p>

                  {slide.ctaText && slide.ctaLink ? (
                    <a href={slide.ctaLink} target={slide.ctaLink.startsWith('http') ? "_blank" : "_self"} rel={slide.ctaLink.startsWith('http') ? "noopener noreferrer" : ""} className={`inline-block px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 ${slide.buttonClassName || ''}`}>
                      {slide.ctaText}
                    </a>
                  ) : slide.ctaText ? (
                    <button className={`px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 ${slide.buttonClassName || ''}`}>
                      {slide.ctaText}
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      <style>{`
        .banner-carousel .slick-dots {
          bottom: 30px;
          z-index: 30;
          display: flex !important;
          align-items: center;
          justify-content: center;
          gap: 20px;
        }

        .banner-carousel .slick-dots li {
          margin: 0 5px;
        }

        .banner-carousel .slick-dots li button:before {
          color: white;
          font-size: 12px;
          opacity: 0.5;
        }

        .banner-carousel .slick-dots li.slick-active button:before {
          opacity: 1;
          color: #06b6d4;
        }

        .banner-carousel .slick-prev,
        .banner-carousel .slick-next {
          z-index: 30;
          width: 45px;
          height: 45px;
          background: rgba(6, 182, 212, 0.9);
          border-radius: 50%;
          transition: all 0.3s ease;
          top: auto;
          bottom: 20px;
          transform: none;
        }

        .banner-carousel .slick-prev:hover,
        .banner-carousel .slick-next:hover {
          background: rgba(6, 182, 212, 1);
        }

        .banner-carousel .slick-prev {
          left: calc(50% - 150px);
        }

        .banner-carousel .slick-next {
          right: calc(50% - 150px);
        }

        .banner-carousel .slick-prev:before,
        .banner-carousel .slick-next:before {
          font-size: 24px;
          opacity: 1;
          color: white;
          line-height: 45px;
        }

        @media (max-width: 767px) {
          .banner-carousel .slick-prev {
            left: calc(50% - 120px);
          }

          .banner-carousel .slick-next {
            right: calc(50% - 120px);
          }

          .banner-carousel .slick-prev,
          .banner-carousel .slick-next {
            width: 40px;
            height: 40px;
          }

          .banner-carousel .slick-prev:before,
          .banner-carousel .slick-next:before {
            font-size: 20px;
            line-height: 40px;
          }
        }
      `}</style>
    </div>
  );
}
