"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function ClosingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      style={{
        background: "linear-gradient(160deg, #1F1F1F 0%, #2D2520 60%, #3A322C 100%)",
        padding: "140px 40px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative elements */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: `${30 + i * 20}%`,
            right: `${-10 + i * 5}%`,
            width: `${300 + i * 100}px`,
            height: `${300 + i * 100}px`,
            borderRadius: "50%",
            border: `1px solid rgba(200,169,126,${0.07 - i * 0.02})`,
            pointerEvents: "none",
          }}
        />
      ))}

      <div
        style={{
          maxWidth: 760,
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(200,169,126,0.7)",
              marginBottom: 16,
            }}
          >
            06 — Considerações finais
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(30px, 4vw, 48px)",
              fontWeight: 400,
              color: "#F7F3EE",
              marginBottom: 36,
              lineHeight: 1.2,
            }}
          >
            Esta análise foi baseada apenas em{" "}
            <em style={{ color: "#C8A97E", fontStyle: "italic" }}>informações públicas.</em>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.25 }}
            style={{
              borderLeft: "1px solid rgba(200,169,126,0.35)",
              paddingLeft: 28,
              marginBottom: 52,
            }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                fontWeight: 300,
                color: "rgba(247,243,238,0.65)",
                lineHeight: 1.9,
              }}
            >
              Provavelmente existem outras oportunidades que só seriam identificadas através
              de uma análise mais profunda da operação, campanhas e comportamento dos pacientes.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.4 }}
            style={{
              background: "rgba(247,243,238,0.04)",
              border: "1px solid rgba(200,169,126,0.2)",
              borderRadius: 8,
              padding: "44px 48px",
              marginBottom: 52,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 1,
                background: "linear-gradient(90deg, transparent, rgba(200,169,126,0.4), transparent)",
              }}
            />

            <span
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 48,
                color: "rgba(200,169,126,0.15)",
                lineHeight: 1,
                display: "block",
                marginBottom: 12,
              }}
            >
              "
            </span>

            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(20px, 2.5vw, 26px)",
                fontWeight: 300,
                fontStyle: "italic",
                color: "rgba(247,243,238,0.85)",
                lineHeight: 1.75,
                marginBottom: 20,
              }}
            >
              Meu objetivo aqui não foi vender nada.
            </p>

            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(20px, 2.5vw, 26px)",
                fontWeight: 300,
                fontStyle: "italic",
                color: "rgba(247,243,238,0.85)",
                lineHeight: 1.75,
              }}
            >
              Apenas compartilhar algumas percepções que talvez possam contribuir para o
              crescimento do{" "}
              <em style={{ color: "#C8A97E" }}>Instituto Barrabarra.</em>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.55 }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 24,
            }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 300,
                color: "rgba(247,243,238,0.45)",
                lineHeight: 1.7,
              }}
            >
              Se alguma dessas ideias fizer sentido para você, fico à disposição para
              conversar com mais calma.
            </p>

            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                background: "transparent",
                border: "1px solid rgba(200,169,126,0.45)",
                color: "#C8A97E",
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 400,
                letterSpacing: "0.08em",
                padding: "16px 32px",
                borderRadius: 3,
                textDecoration: "none",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "rgba(200,169,126,0.1)";
                el.style.borderColor = "rgba(200,169,126,0.7)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "transparent";
                el.style.borderColor = "rgba(200,169,126,0.45)";
              }}
            >
              Conversar sobre essas ideias
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M2 7H12M8 3L12 7L8 11"
                  stroke="#C8A97E"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.9 }}
        style={{
          position: "absolute",
          bottom: 40,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 20,
        }}
      >
        <div style={{ width: 40, height: 1, background: "rgba(200,169,126,0.3)" }} />
        <span
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 13,
            color: "rgba(247,243,238,0.3)",
            letterSpacing: "0.08em",
          }}
        >
          Instituto Barrabarra — Análise Estratégica
        </span>
        <div style={{ width: 40, height: 1, background: "rgba(200,169,126,0.3)" }} />
      </motion.div>
    </section>
  );
}
