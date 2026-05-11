"use client";
/* eslint-disable @next/next/no-img-element */

import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minus,
  Plus,
  X,
} from "lucide-react";
import type { CSSProperties } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

type Demo = {
  src: string;
  badge: string;
};

type Feature = {
  title: string;
  copy: string;
  points: string[];
  demos: Demo[];
};

type ProductFeatureCarouselProps = {
  features: Feature[];
};

const getProductHash = (title: string) =>
  `#product-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;

export default function ProductFeatureCarousel({
  features,
}: ProductFeatureCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const [activeDemoIndex, setActiveDemoIndex] = useState(0);
  const [expandedImage, setExpandedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const [zoom, setZoom] = useState(1);

  const activeFeature = features[activeProductIndex] ?? features[0];
  const activeDemo = activeFeature?.demos[activeDemoIndex] ?? activeFeature?.demos[0];

  const showProduct = useCallback((productIndex: number, updateHash = true) => {
    const nextIndex = (productIndex + features.length) % features.length;
    const nextFeature = features[nextIndex];

    if (!nextFeature) {
      return;
    }

    setActiveProductIndex(nextIndex);
    setActiveDemoIndex(0);

    if (updateHash && window.location.hash !== getProductHash(nextFeature.title)) {
      window.history.pushState(null, "", getProductHash(nextFeature.title));
    }
  }, [features]);

  const showDemo = (demoIndex: number) => {
    if (!activeFeature) {
      return;
    }

    setActiveDemoIndex(
      (demoIndex + activeFeature.demos.length) % activeFeature.demos.length
    );
  };

  const closeModal = () => {
    setExpandedImage(null);
    setZoom(1);
  };

  useEffect(() => {
    const activateProductFromHash = () => {
      const hash = window.location.hash;

      if (!hash.startsWith("#product-")) {
        return;
      }

      const targetIndex = features.findIndex(
        (feature) => getProductHash(feature.title) === hash
      );

      if (targetIndex === -1) {
        return;
      }

      showProduct(targetIndex, false);
      carouselRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    };

    activateProductFromHash();
    window.addEventListener("hashchange", activateProductFromHash);
    window.addEventListener("popstate", activateProductFromHash);

    return () => {
      window.removeEventListener("hashchange", activateProductFromHash);
      window.removeEventListener("popstate", activateProductFromHash);
    };
  }, [features, showProduct]);

  useEffect(() => {
    if (!expandedImage) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [expandedImage]);

  if (!activeFeature || !activeDemo) {
    return null;
  }

  const imageAlt = `${activeFeature.title} - ${activeDemo.badge}`;
  const slidePosition = `${activeProductIndex + 1} / ${features.length}`;

  const expandActiveImage = () => {
    setExpandedImage({ src: activeDemo.src, alt: imageAlt });
  };

  return (
    <div className="product-feature-carousel" ref={carouselRef}>
      <div className="product-anchor-list" aria-hidden="true">
        {features.map((feature) => (
          <span id={getProductHash(feature.title).slice(1)} key={feature.title} />
        ))}
      </div>

      <div className="product-picker" aria-label="Choose product">
        {features.map((feature, index) => (
          <a
            key={feature.title}
            href={getProductHash(feature.title)}
            className={index === activeProductIndex ? "active" : ""}
            onClick={() => showProduct(index)}
            aria-current={index === activeProductIndex ? "true" : undefined}
          >
            {feature.title}
          </a>
        ))}
      </div>

      <article className="feature-showcase-card" aria-live="polite">
        <div className="feature-showcase-copy">
          <div className="feature-slide-meta">
            <span>{activeDemo.badge}</span>
            <strong>{slidePosition}</strong>
          </div>
          <h3>{activeFeature.title}</h3>
          <p>{activeFeature.copy}</p>
          <ul>
            {activeFeature.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="feature-showcase-media">
          <button
            type="button"
            className="feature-image-frame"
            style={
              {
                "--screenshot-url": `url(${activeDemo.src})`,
              } as CSSProperties
            }
            onClick={expandActiveImage}
            aria-label={`Expand screenshot for ${imageAlt}`}
          >
            <span className="feature-image-glow" aria-hidden="true" />
            <img
              key={activeDemo.src}
              src={activeDemo.src}
              alt={imageAlt}
              loading="eager"
              decoding="async"
              className="feature-screenshot"
            />
            <span className="expand-affordance">
              <Maximize2 size={15} />
              Click to expand
            </span>
          </button>
          <button
            type="button"
            className="mobile-expand-button"
            onClick={expandActiveImage}
          >
            <Maximize2 size={16} />
            Expand screenshot
          </button>
        </div>
      </article>

      <div className="feature-carousel-footer">
        <div className="mobile-product-jump">
          <a
            href={getProductHash(features[(activeProductIndex - 1 + features.length) % features.length].title)}
            onClick={() => showProduct(activeProductIndex - 1)}
          >
            <ChevronLeft size={18} />
            Previous product
          </a>
          <a
            href={getProductHash(features[(activeProductIndex + 1) % features.length].title)}
            onClick={() => showProduct(activeProductIndex + 1)}
          >
            Next product
            <ChevronRight size={18} />
          </a>
        </div>

        <div className="feature-carousel-dots" aria-label="Product screenshots">
          {activeFeature.demos.map((demo, index) => (
            <button
              key={`${activeFeature.title}-${demo.badge}`}
              type="button"
              className={index === activeDemoIndex ? "active" : ""}
              onClick={() => showDemo(index)}
              aria-label={`Show ${activeFeature.title} ${demo.badge}`}
              aria-current={index === activeDemoIndex ? "true" : undefined}
            />
          ))}
        </div>

        <div className="feature-carousel-controls">
          <a
            href={getProductHash(features[(activeProductIndex - 1 + features.length) % features.length].title)}
            onClick={() => showProduct(activeProductIndex - 1)}
            aria-label="Show previous product"
          >
            <ChevronLeft size={20} />
          </a>
          <a
            href={getProductHash(features[(activeProductIndex + 1) % features.length].title)}
            onClick={() => showProduct(activeProductIndex + 1)}
            aria-label="Show next product"
          >
            <ChevronRight size={20} />
          </a>
        </div>
      </div>

      {expandedImage && (
        <div
          className="image-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded product screenshot"
          onClick={closeModal}
        >
          <div
            className="image-modal-shell"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="image-modal-toolbar">
              <button
                type="button"
                onClick={() =>
                  setZoom((current) => Math.max(0.7, current - 0.15))
                }
                aria-label="Zoom out"
              >
                <Minus size={18} />
              </button>
              <span>{Math.round(zoom * 100)}%</span>
              <button
                type="button"
                onClick={() =>
                  setZoom((current) => Math.min(2.4, current + 0.15))
                }
                aria-label="Zoom in"
              >
                <Plus size={18} />
              </button>
              <button type="button" onClick={closeModal} aria-label="Close image">
                <X size={18} />
              </button>
            </div>
            <div className="image-modal-stage">
              <img
                src={expandedImage.src}
                alt={expandedImage.alt}
                className="image-modal-image"
                style={{ transform: `scale(${zoom})` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
