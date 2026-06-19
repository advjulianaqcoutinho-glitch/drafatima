"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const benefits = [
  {
    number: "01",
    title: "Maior percepção de valor",
    description:
      "Uma presença digital premium eleva a percepção do serviço antes mesmo do contato direto.",
  },
  {
    number: "02",
    title: "Mais confiança antes do contato",
    description:
      "Pacientes chegam ao WhatsApp com dúvidas já respondidas e decisão mais amadurecida.",
  },
  {
    number: "03",
    title: "Melhor aproveitamento da atenção",
    description:
      "A atenção gerada pelo Instagram tem um destino estratégico ao invés de se perder.",
  },
  {
    number: "04",
    title: "Experiência mais completa",
    description:
      "O paciente percorre uma jornada de educação e confiança antes de iniciar o processo.",
  },
  {
    number: "05",
    title: "Maior qualificação",
    description:
      "Quem entra em contato já entende o perfil de atendimento, os procedimentos e os valores.",
  },
];

export default function BenefitsSection() {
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
          backgroundImage:
            "radial-gradient(circle at 85% 50%, rgba(200,169,126,0.07) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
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
            05 — Possíveis ganhos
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
              lineHeight: 1.15,
              maxWidth: 480,
            }}
          >
            O que essa mudança pode trazer
          </motion.h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 + i * 0.1 }}
              whileHover={{
                backgroundColor: "rgba(200,169,126,0.04)",
                transition: { duration: 0.3 },
              }}
              style={{
                display: "grid",
                gridTemplateColumns: "80px 1fr",
                gap: 32,
                padding: "32px 0",
                borderBottom: "1px solid #E6D5B8",
                alignItems: "start",
                cursor: "default",
              }}
            >
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 13,
                  fontWeight: 400,
                  color: "#C8A97E",
                  letterSpacing: "0.06em",
                  paddingTop: 3,
                }}
              >
                {benefit.number}
              </span>

              <div>
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "clamp(22px, 2.2vw, 28px)",
                    fontWeight: 500,
                    color: "#1F1F1F",
                    marginBottom: 8,
                    lineHeight: 1.2,
                  }}
                >
                  {benefit.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 15,
                    fontWeight: 300,
                    color: "#3A322C",
                    lineHeight: 1.7,
                    maxWidth: 540,
                  }}
                >
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
