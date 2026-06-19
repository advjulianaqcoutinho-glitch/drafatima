"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const flow = [
  { label: "Instagram", sub: "Atenção captada", color: "#3A322C" },
  { label: "Página Premium", sub: "Destino estratégico", color: "#C8A97E", main: true },
  { label: "Autoridade", sub: "Especialização visível", color: "#3A322C" },
  { label: "Educação", sub: "Dúvidas respondidas", color: "#3A322C" },
  { label: "Confiança", sub: "Decisão amadurecida", color: "#3A322C" },
  { label: "WhatsApp", sub: "Contato qualificado", color: "#1F1F1F" },
];

export default function OpportunitySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      style={{
        background: "#1F1F1F",
        padding: "120px 40px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative background elements */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          right: "-10%",
          width: "50vw",
          height: "50vw",
          maxWidth: 600,
          maxHeight: 600,
          borderRadius: "50%",
          border: "1px solid rgba(200,169,126,0.08)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-20%",
          left: "-10%",
          width: "40vw",
          height: "40vw",
          maxWidth: 500,
          maxHeight: 500,
          borderRadius: "50%",
          border: "1px solid rgba(200,169,126,0.06)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div ref={ref} style={{ marginBottom: 80 }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#C8A97E",
              marginBottom: 16,
            }}
          >
            03 — A oportunidade
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(36px, 4.5vw, 56px)",
              fontWeight: 400,
              color: "#F7F3EE",
              marginBottom: 20,
              lineHeight: 1.15,
            }}
          >
            O que poderia existir entre o{" "}
            <em style={{ color: "#C8A97E", fontStyle: "italic" }}>Instagram</em> e o WhatsApp?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 16,
              fontWeight: 300,
              color: "rgba(247,243,238,0.65)",
              lineHeight: 1.8,
              maxWidth: 520,
            }}
          >
            Uma experiência capaz de responder dúvidas, reforçar autoridade e aumentar a
            segurança antes do primeiro contato.
          </motion.p>
        </div>

        {/* Flow diagram — dark version */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          {flow.map((step, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 + i * 0.12 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                style={{
                  background: step.main
                    ? "linear-gradient(135deg, rgba(200,169,126,0.18) 0%, rgba(200,169,126,0.08) 100%)"
                    : "rgba(247,243,238,0.04)",
                  border: step.main ? "1px solid rgba(200,169,126,0.45)" : "1px solid rgba(247,243,238,0.1)",
                  borderRadius: 6,
                  padding: step.main ? "28px 36px" : "20px 36px",
                  width: "100%",
                  maxWidth: 480,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  boxShadow: step.main ? "0 12px 48px rgba(200,169,126,0.12)" : "none",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: step.main ? 26 : 21,
                      fontWeight: step.main ? 500 : 400,
                      color: step.main ? "#C8A97E" : "#F7F3EE",
                      marginBottom: 4,
                    }}
                  >
                    {step.label}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 12,
                      fontWeight: 300,
                      color: step.main ? "rgba(200,169,126,0.7)" : "rgba(247,243,238,0.4)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {step.sub}
                  </p>
                </div>

                {step.main && (
                  <div
                    style={{
                      background: "rgba(200,169,126,0.15)",
                      border: "1px solid rgba(200,169,126,0.3)",
                      borderRadius: 100,
                      padding: "6px 14px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 9,
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        color: "#C8A97E",
                      }}
                    >
                      Oportunidade
                    </span>
                  </div>
                )}
              </motion.div>

              {i < flow.length - 1 && (
                <motion.div
                  initial={{ scaleY: 0, opacity: 0 }}
                  animate={inView ? { scaleY: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.3, ease: "easeOut", delay: 0.2 + i * 0.12 + 0.15 }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    padding: "4px 0",
                    transformOrigin: "top",
                  }}
                >
                  <div
                    style={{
                      width: 1,
                      height: 20,
                      background: i === 0
                        ? "linear-gradient(to bottom, rgba(247,243,238,0.2), rgba(200,169,126,0.6))"
                        : i === flow.length - 2
                        ? "linear-gradient(to bottom, rgba(200,169,126,0.6), rgba(247,243,238,0.2))"
                        : "rgba(200,169,126,0.5)",
                    }}
                  />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
