"use client";

/* eslint-disable @next/next/no-img-element */

import { ChevronLeft, ChevronRight, Maximize2, Minus, Plus, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { featureCards, getProductId } from "./sectionData";

export default function ProductsSection() {
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [expandedImage, setExpandedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const [zoom, setZoom] = useState(1);
  const activeProduct = featureCards[activeProductIndex];
  const activeDemo = activeProduct.demos[activeImageIndex];

  const selectProduct = useCallback((index: number) => {
    setActiveProductIndex(index);
    setActiveImageIndex(0);
  }, []);

  const selectProductById = useCallback((productId: string) => {
    const productIndex = featureCards.findIndex(
      (feature) => getProductId(feature.title) === productId
    );

    if (productIndex === -1) {
      return false;
    }

    selectProduct(productIndex);
    return true;
  }, [selectProduct]);

  const showPreviousImage = () => {
    setActiveImageIndex((current) =>
      current === 0 ? activeProduct.demos.length - 1 : current - 1
    );
  };

  const showNextImage = () => {
    setActiveImageIndex((current) =>
      current === activeProduct.demos.length - 1 ? 0 : current + 1
    );
  };

  const openImage = (src: string, alt: string) => {
    setExpandedImage({ src, alt });
    setZoom(1);
  };

  const closeImage = () => {
    setExpandedImage(null);
    setZoom(1);
  };

  useEffect(() => {
    if (!expandedImage) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeImage();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [expandedImage]);

  useEffect(() => {
    if (activeProduct.demos.length < 2 || expandedImage) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveImageIndex((current) =>
        current === activeProduct.demos.length - 1 ? 0 : current + 1
      );
    }, 4200);

    return () => window.clearInterval(interval);
  }, [activeProduct.demos.length, activeProductIndex, expandedImage]);

  useEffect(() => {
    const handleProductNavigation = (productId: string) => {
      if (!selectProductById(productId)) {
        return;
      }

      window.requestAnimationFrame(() => {
        document
          .getElementById("products")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };

    const handleHashChange = () => {
      const productId = window.location.hash.replace("#", "");

      if (productId.startsWith("product-")) {
        handleProductNavigation(productId);
      }
    };

    const handleProductSelect = (event: Event) => {
      const productId = (event as CustomEvent<string>).detail;

      if (productId) {
        handleProductNavigation(productId);
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("aidece:product-select", handleProductSelect);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("aidece:product-select", handleProductSelect);
    };
  }, [selectProductById]);

  return (
    <section className="feature-rail" id="products" aria-label="AI.DECE products">
      <div className="product-heading">
        <p className="eyebrow">Our Products</p>
        <h2>AI Solutions Built Around Your Business</h2>
        <p>
          Comprehensive AI solutions designed to transform your financial
          operations and enhance customer experiences
        </p>
      </div>

      <div className="product-tabs" aria-label="Choose product">
        {featureCards.map((feature, index) => (
          <button
            type="button"
            className="product-tab"
            aria-pressed={activeProductIndex === index}
            onClick={() => selectProduct(index)}
            key={feature.title}
          >
            {feature.title}
          </button>
        ))}
      </div>

      <article
        className="product-detail-card product-carousel-card"
        id={getProductId(activeProduct.title)}
        key={activeProduct.title}
      >
        <div className="product-detail-copy">
          <div className="feature-slide-meta">
            <span>{String(activeProductIndex + 1).padStart(2, "0")}</span>
            <strong>{activeProduct.demos.length} views</strong>
          </div>
          <h3>{activeProduct.title}</h3>
          <p>{activeProduct.copy}</p>
          <ul>
            {activeProduct.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="product-detail-media">
          <div className="product-image-carousel">
            <button
              type="button"
              className="product-carousel-arrow previous"
              onClick={showPreviousImage}
              aria-label={`Show previous ${activeProduct.title} image`}
              disabled={activeProduct.demos.length < 2}
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              className="product-primary-shot"
              onClick={() =>
                openImage(activeDemo.src, `${activeProduct.title} - ${activeDemo.badge}`)
              }
              aria-label={`Open ${activeProduct.title} ${activeDemo.badge} screenshot`}
            >
              <img
                src={activeDemo.src}
                alt={`${activeProduct.title} - ${activeDemo.badge}`}
                loading={activeProductIndex === 0 ? "eager" : "lazy"}
                decoding="async"
              />
              <span>
                <Maximize2 size={15} />
                {activeDemo.badge}
              </span>
            </button>

            <button
              type="button"
              className="product-carousel-arrow next"
              onClick={showNextImage}
              aria-label={`Show next ${activeProduct.title} image`}
              disabled={activeProduct.demos.length < 2}
            >
              <ChevronRight size={22} />
            </button>
          </div>

          <div className="product-carousel-status" aria-label={`${activeProduct.title} image selector`}>
            {activeProduct.demos.map((demo, index) => (
              <button
                type="button"
                className="product-carousel-dot"
                aria-label={`Show ${demo.badge}`}
                aria-current={activeImageIndex === index}
                onClick={() => setActiveImageIndex(index)}
                key={`${activeProduct.title}-${demo.badge}`}
              >
                <span>{demo.badge}</span>
              </button>
            ))}
          </div>
        </div>
      </article>

      {expandedImage && (
        <div
          className="product-zoom-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded product image"
          onClick={closeImage}
        >
          <div
            className="product-zoom-shell"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="product-zoom-toolbar">
              <button
                type="button"
                onClick={() => setZoom((current) => Math.max(0.65, current - 0.15))}
                aria-label="Zoom out"
              >
                <Minus size={18} />
              </button>
              <span>{Math.round(zoom * 100)}%</span>
              <button
                type="button"
                onClick={() => setZoom((current) => Math.min(2.6, current + 0.15))}
                aria-label="Zoom in"
              >
                <Plus size={18} />
              </button>
              <button type="button" onClick={closeImage} aria-label="Close image">
                <X size={18} />
              </button>
            </div>
            <div className="product-zoom-stage">
              <img
                src={expandedImage.src}
                alt={expandedImage.alt}
                style={{
                  width: `${zoom * 100}%`,
                  maxWidth: zoom > 1 ? "none" : "100%",
                  maxHeight: zoom > 1 ? "none" : "100%",
                }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
