"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const strengths = [
  {
    label: "Especialização clara",
    description: "Cirurgia facial como área de excelência bem comunicada.",
  },
  {
    label: "Forte autoridade visual",
    description: "Identidade que transmite sofisticação e confiança.",
  },
  {
    label: "Conteúdo baseado em transformação",
    description: "Casos reais que geram identificação e desejo.",
  },
  {
    label: "Boa percepção de confiança",
    description: "Presença que passa segurança para novos pacientes.",
  },
  {
    label: "Identidade consistente",
    description: "Coerência visual em todos os pontos de contato.",
  },
];

function StrengthCard({ item, index }: { item: typeof strengths[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.3 } }}
      style={{
        background: "#F7F3EE",
        border: "1px solid #E6D5B8",
        borderRadius: 4,
        padding: "28px 28px 24px",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Gold accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 + 0.3 }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: "linear-gradient(90deg, #C8A97E, transparent)",
          transformOrigin: "left",
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 14,
          marginBottom: 10,
        }}
      >
        <div
          style={{
            width: 22,
            height: 22,
            borderRadius: "50%",
            background: "rgba(200,169,126,0.15)",
            border: "1px solid rgba(200,169,126,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginTop: 2,
          }}
        >
          <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
            <path d="M1 3.5L3.2 6L8 1" stroke="#C8A97E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 20,
            fontWeight: 500,
            color: "#1F1F1F",
            lineHeight: 1.2,
          }}
        >
          {item.label}
        </h3>
      </div>

      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          fontWeight: 300,
          color: "#3A322C",
          lineHeight: 1.7,
          paddingLeft: 36,
        }}
      >
        {item.description}
      </p>
    </motion.div>
  );
}

export default function FoundationSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="analise"
      style={{
        background: "#EDE4D8",
        padding: "120px 40px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle background pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle at 80% 20%, rgba(200,169,126,0.08) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div ref={ref} style={{ marginBottom: 72 }}>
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
            01 — O que já funciona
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
            Uma base muito bem construída
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 17,
              fontWeight: 300,
              color: "#3A322C",
              lineHeight: 1.8,
              maxWidth: 560,
            }}
          >
            O posicionamento atual transmite profissionalismo, especialização e confiança.
          </motion.p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
          }}
        >
          {strengths.map((item, i) => (
            <StrengthCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
