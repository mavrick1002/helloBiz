"use client";

import React from 'react';

// Customer review data
const reviews = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc",
    review: "This platform has completely transformed how we manage our business. The intuitive interface and powerful features are unmatched!",
    rating: 5,
    color: "59, 130, 246", // blue
    image: "/restaurant.png",
    serviceType: "Restaurant Management System"
  },
  {
    name: "Michael Chen",
    role: "Product Manager, InnovateCo",
    review: "Outstanding service and support. Our team productivity increased by 300% within the first month. Highly recommended!",
    rating: 5,
    color: "168, 85, 247", // purple
    image: "/supershop.png",
    serviceType: "Supershop Management System"
  },
  {
    name: "Emily Rodriguez",
    role: "Founder, GrowthHub",
    review: "The best investment we've made for our company. The ROI was immediate and the features keep getting better.",
    rating: 5,
    color: "236, 72, 153", // pink
    image: "/pharmacy.png",
    serviceType: "Pharmacy Management System"
  },
  {
    name: "David Park",
    role: "CTO, DataFlow Systems",
    review: "Incredible platform with robust security and scalability. Perfect for enterprise-level operations.",
    rating: 5,
    color: "34, 197, 94", // green
    image: "/restaurant.png",
    serviceType: "Restaurant Management System"
  },
  {
    name: "Lisa Anderson",
    role: "Marketing Director, BrandWave",
    review: "Game-changer for our marketing team! The analytics and automation features are top-notch.",
    rating: 5,
    color: "251, 146, 60", // orange
    image: "/supershop.png",
    serviceType: "Supershop Management System"
  },
  {
    name: "James Wilson",
    role: "Operations Lead, Streamline Ltd",
    review: "Simplified our entire workflow. Customer support is exceptional and always ready to help!",
    rating: 5,
    color: "14, 165, 233", // cyan
    image: "/pharmacy.png",
    serviceType: "Pharmacy Management System"
  },
  {
    name: "Sophia Martinez",
    role: "VP of Sales, DealMakers",
    review: "Our sales team couldn't be happier. The integration capabilities and ease of use are fantastic.",
    rating: 5,
    color: "239, 68, 68", // red
    image: "/restaurant.png",
    serviceType: "Restaurant Management System"
  },
  {
    name: "Ryan Thompson",
    role: "Startup Founder, NextGen AI",
    review: "As a startup, we needed something reliable and scalable. This exceeded all our expectations!",
    rating: 5,
    color: "34, 211, 238", // light cyan
    image: "/supershop.png",
    serviceType: "Supershop Management System"
  }
];

export default function CustomerReviews() {
  return (
    <section className="py-16 md:py-24 border-b border-brand-border dark:border-brand-neon/30 transition-colors">
      <div className="w-full px-6 md:px-12 lg:px-16 xl:px-20">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-brand-primary to-brand-accent dark:from-brand-neon dark:to-brand-white-secondary bg-clip-text text-transparent">
            Reviews by Our Customers
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            See what our amazing customers have to say about their experience
          </p>
        </div>

        {/* 3D Rotating Carousel */}
        <div className="wrapper">
          <div className="inner" style={{ '--quantity': reviews.length } as React.CSSProperties}>
            {reviews.map((review, index) => (
              <div
                key={index}
                className="card"
                style={{
                  '--index': index,
                  '--color-card': review.color
                } as React.CSSProperties}
              >
                {/* Image Section - Top 65% */}
                <div className="tile-image" style={{ backgroundImage: `url(${review.image})` }}>
                  <div className="image-overlay" />
                  {/* Service Type Label */}
                  <div className="service-label">{review.serviceType}</div>
                </div>

                {/* Content Section - Bottom 35% */}
                <div className="tile-content">
                  {/* Star Rating */}
                  <div className="stars">
                    {[...Array(review.rating)].map((_, i) => (
                      <span key={i}>⭐</span>
                    ))}
                  </div>
                  
                  {/* Review Text */}
                  <p className="review-text">&quot;{review.review}&quot;</p>
                  
                  {/* Author Info */}
                  <div className="author-info">
                    <p className="author-name">{review.name}</p>
                    <p className="author-role">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .wrapper {
          width: 100%;
          height: 600px;
          position: relative;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: visible;
        }

        .inner {
          --w: 280px;
          --h: 350px;
          --translateZ: calc((var(--w) + var(--h)) / 2 + 50px);
          --rotateX: -15deg;
          --perspective: 1500px;
          position: absolute;
          width: var(--w);
          height: var(--h);
          top: 25%;
          left: calc(50% - (var(--w) / 2));
          z-index: 2;
          transform-style: preserve-3d;
          transform: perspective(var(--perspective));
          animation: rotating 25s linear infinite;
        }

        @keyframes rotating {
          from {
            transform: perspective(var(--perspective)) rotateX(var(--rotateX))
              rotateY(0);
          }
          to {
            transform: perspective(var(--perspective)) rotateX(var(--rotateX))
              rotateY(1turn);
          }
        }

        .card {
          position: absolute;
          border: 2px solid rgba(var(--color-card), 0.6);
          border-radius: 16px;
          overflow: hidden;
          inset: 0;
          transform: rotateY(calc((360deg / var(--quantity)) * var(--index)))
            translateZ(var(--translateZ));
          backdrop-filter: blur(10px);
          display: flex;
          flex-direction: column;
          background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.3) 100%);
        }

        .tile-image {
          width: 100%;
          height: 65%;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          position: relative;
        }

        .image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            transparent 0%,
            transparent 70%,
            rgba(0, 0, 0, 0.2) 100%
          );
          z-index: 1;
        }

        .service-label {
          position: absolute;
          top: 12px;
          left: 12px;
          padding: 6px 12px;
          background: rgba(0, 0, 0, 0.5);
          color: white;
          font-size: 10px;
          font-weight: 600;
          border-radius: 6px;
          z-index: 2;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          backdrop-filter: blur(4px);
        }

        .tile-content {
          height: 35%;
          padding: 12px 16px;
          background: rgba(var(--color-card), 0.9);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 8px;
          text-align: center;
          color: white;
        }

        .stars {
          font-size: 14px;
          margin-bottom: 4px;
        }

        .review-text {
          font-size: 11px;
          line-height: 1.4;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.95);
          margin: 0;
          padding: 0 8px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .author-info {
          margin-top: 4px;
        }

        .author-name {
          font-size: 13px;
          font-weight: 700;
          color: white;
          margin: 0;
          margin-bottom: 2px;
        }

        .author-role {
          font-size: 10px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.8);
          margin: 0;
        }


        /* Responsive adjustments */
        @media (max-width: 768px) {
          .wrapper {
            height: 550px;
          }

          .inner {
            --w: 240px;
            --h: 320px;
            --translateZ: calc((var(--w) + var(--h)) / 2 + 30px);
          }

          .review-text {
            font-size: 13px;
          }

          .author-name {
            font-size: 15px;
          }

          .author-role {
            font-size: 11px;
          }
        }
      `}</style>
    </section>
  );
}
