"use client";
import { useEffect, useState } from "react";

const ITEMS = [
  {
    quote: "Planning from abroad felt overwhelming, but Aurelia made everything feel simple and calm. Walking into our reception without a single worry is something we will always be grateful for.",
    name: "Kavya & S.",
  },
  {
    quote: "They brought calm when we needed it most and handled every detail with so much care. Our celebration felt magical because of how genuinely they treated it.",
    name: "Chris & M.",
  },
  {
    quote: "Aurelia impressed us with their knowledge, their range of options, and the stunning décor. The final result exceeded every expectation — memorable and highly recommended.",
    name: "Gokul A.",
  },
  {
    quote: "We booked them ten months ahead and knew immediately we had made the right choice. From planning to flawless execution, the supportive team handled every detail.",
    name: "Alka R.",
  },
  {
    quote: "They took over everything with less worry for us. Every dream came true — hats off to the amazing team for making it perfect.",
    name: "Ben & J.",
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const go = (d) => setI((v) => (v + d + ITEMS.length) % ITEMS.length);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % ITEMS.length), 7000);
    return () => clearInterval(t);
  }, []);
  return (
    <div>
      <div className="testi__stage" aria-live="polite">
        {ITEMS.map((it, idx) => (
          <blockquote className={`tcard ${idx === i ? "is-active" : ""}`} key={it.name}>
            <p className="quote">“{it.quote}”</p>
            <div className="stars" aria-hidden="true">★★★★★</div>
            <div className="who">{it.name}</div>
          </blockquote>
        ))}
      </div>
      <div className="testi__ctrl">
        <button onClick={() => go(-1)} aria-label="Previous testimonial">❮</button>
        <button onClick={() => go(1)} aria-label="Next testimonial">❯</button>
      </div>
    </div>
  );
}
