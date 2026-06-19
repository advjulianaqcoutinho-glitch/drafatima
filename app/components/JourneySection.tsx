"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    icon: "◈",
    label: "Instagram",
    sublabel: "Primeiro contato",
    description: "A atenção é captada pelo conteúdo",
    active: true,
  },
  {
    icon: "◉",
    label: "Link da Bio",
    sublabel: "Redirecionamento",
    description: "Clique no link disponível no perfil",
    active: true,
  },
  {
    icon: "○",
    label: "Site em desenvolvimento",
    sublabel: "Lacuna crítica",
    description: "Sem destino definitivo para receber essa atenção",
    active: false,
    highlight: true,
  },
  {
    icon: "◈",
    label: "WhatsApp",
    sublabel: "Contato direto",
    description: "Paciente ainda não qualificado entra em contato",
    active: true,
  },
];

export default function JourneySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      style={{
        background: "#F7F3EE",
        padding: "120px 40px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle at 20% 80%, rgba(200,169,126,0.06) 0%, transparent 60%)",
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
            02 — Jornada atual
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(36px, 4.5vw, 56px)",
              fontWeight: 400,
              color: "#1F1F1F",
              marginBottom: 20,
              lineHeight: 1.15,
            }}
          >
            A possível experiência de um paciente hoje
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            style={{ maxWidth: 560 }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                fontWeight: 300,
                color: "#3A322C",
                lineHeight: 1.8,
                marginBottom: 12,
              }}
            >
              Parte dos pacientes pode não estar pronta para iniciar uma conversa imediatamente.
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                fontWeight: 300,
                color: "#3A322C",
                lineHeight: 1.8,
              }}
            >
              Alguns ainda precisam de mais confiança, esclarecimento e validação antes de tomar uma decisão.
            </p>
          </motion.div>
        </div>

        {/* Flow diagram */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0,
          }}
        >
          {steps.map((step, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 + i * 0.15 }}
                whileHover={{ scale: 1.015, transition: { duration: 0.2 } }}
                style={{
                  background: step.highlight
                    ? "linear-gradient(135deg, rgba(200,169,126,0.08) 0%, rgba(200,169,126,0.14) 100%)"
                    : "#F7F3EE",
                  border: step.highlight ? "1px solid rgba(200,169,126,0.5)" : "1px solid #E6D5B8",
                  borderRadius: 6,
                  padding: "24px 32px",
                  width: "100%",
                  maxWidth: 560,
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  position: "relative",
                  boxShadow: step.highlight ? "0 8px 32px rgba(200,169,126,0.12)" : "0 2px 12px rgba(58,50,44,0.04)",
                }}
              >
                {step.highlight && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 2,
                      background: "linear-gradient(90deg, transparent, #C8A97E, transparent)",
                      borderRadius: "6px 6px 0 0",
                    }}
                  />
                )}

                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: step.highlight
                      ? "rgba(200,169,126,0.2)"
                      : step.active
                      ? "rgba(58,50,44,0.07)"
                      : "rgba(200,169,126,0.1)",
                    border: `1px solid ${step.highlight ? "rgba(200,169,126,0.5)" : "rgba(58,50,44,0.12)"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontSize: 18,
                    color: step.highlight ? "#C8A97E" : "#3A322C",
                  }}
                >
                  <span>{step.icon}</span>
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <h3
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: 22,
                        fontWeight: 500,
                        color: step.highlight ? "#C8A97E" : "#1F1F1F",
                        lineHeight: 1,
                      }}
                    >
                      {step.label}
                    </h3>
                    {step.highlight && (
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 9,
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          color: "#C8A97E",
                          background: "rgba(200,169,126,0.15)",
                          border: "1px solid rgba(200,169,126,0.3)",
                          padding: "3px 8px",
                          borderRadius: 100,
                        }}
                      >
                        Lacuna
                      </span>
                    )}
                  </div>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 13,
                      fontWeight: 300,
                      color: "#3A322C",
                      lineHeight: 1.5,
                    }}
                  >
                    {step.description}
                  </p>
                </div>

                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 10,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: step.highlight ? "rgba(200,169,126,0.7)" : "rgba(58,50,44,0.35)",
                  }}
                >
                  {step.sublabel}
                </span>
              </motion.div>

              {i < steps.length - 1 && (
                <motion.div
                  initial={{ scaleY: 0, opacity: 0 }}
                  animate={inView ? { scaleY: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 + i * 0.15 + 0.2 }}
                  style={{
                    width: 1,
                    height: 28,
                    background: i === 1
                      ? "linear-gradient(to bottom, #E6D5B8, #C8A97E)"
                      : "linear-gradient(to bottom, #E6D5B8, #E6D5B8)",
                    transformOrigin: "top",
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
