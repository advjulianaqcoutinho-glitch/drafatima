"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #F7F3EE 0%, #EDE4D8 40%, #E6D5B8 100%)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Grain texture overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
          opacity: 0.4,
          pointerEvents: "none",
        }}
      />

      {/* Decorative circles */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.07, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        style={{
          position: "absolute",
          top: "-10%",
          right: "-5%",
          width: "60vw",
          height: "60vw",
          maxWidth: 700,
          maxHeight: 700,
          borderRadius: "50%",
          border: "1px solid #C8A97E",
          pointerEvents: "none",
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.05, scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut", delay: 0.3 }}
        style={{
          position: "absolute",
          top: "5%",
          right: "5%",
          width: "45vw",
          height: "45vw",
          maxWidth: 500,
          maxHeight: 500,
          borderRadius: "50%",
          border: "1px solid #C8A97E",
          pointerEvents: "none",
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.04, scale: 1 }}
        transition={{ duration: 3, ease: "easeOut", delay: 0.6 }}
        style={{
          position: "absolute",
          bottom: "-15%",
          left: "-10%",
          width: "50vw",
          height: "50vw",
          maxWidth: 600,
          maxHeight: 600,
          borderRadius: "50%",
          border: "1px solid #C8A97E",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1100,
          width: "100%",
          margin: "0 auto",
          padding: "120px 40px 80px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
        }}
        className="hero-grid"
      >
        {/* Left column — text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(200,169,126,0.12)",
              border: "1px solid rgba(200,169,126,0.35)",
              borderRadius: 100,
              padding: "8px 18px",
              marginBottom: 32,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#C8A97E",
                display: "block",
              }}
            />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#3A322C",
                fontWeight: 500,
              }}
            >
              Análise personalizada
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(32px, 4vw, 52px)",
              fontWeight: 400,
              lineHeight: 1.2,
              color: "#1F1F1F",
              marginBottom: 28,
              letterSpacing: "-0.01em",
            }}
          >
            Dra. Fátima, identifiquei algumas oportunidades que podem aumentar a{" "}
            <em style={{ color: "#C8A97E", fontStyle: "italic" }}>confiança dos pacientes</em>{" "}
            antes mesmo do primeiro contato.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(15px, 1.5vw, 17px)",
              fontWeight: 300,
              lineHeight: 1.8,
              color: "#3A322C",
              marginBottom: 44,
              maxWidth: 480,
            }}
          >
            Analisei sua presença digital atual e preparei algumas observações que podem
            contribuir para uma jornada mais completa para quem chega através do Instagram.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.45 }}
          >
            <a
              href="#analise"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                background: "#1F1F1F",
                color: "#F7F3EE",
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 400,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                padding: "18px 36px",
                borderRadius: 3,
                textDecoration: "none",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "#3A322C";
                el.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "#1F1F1F";
                el.style.transform = "translateY(0)";
              }}
            >
              Ver análise
              <ChevronDown size={16} />
            </a>
          </motion.div>
        </div>

        {/* Right column — photo placeholder */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, ease: "easeOut", delay: 0.2 }}
          style={{ position: "relative" }}
        >
          <div
            style={{
              position: "relative",
              borderRadius: 4,
              overflow: "hidden",
              aspectRatio: "3/4",
              background: "linear-gradient(135deg, #E6D5B8 0%, #C8A97E 100%)",
              boxShadow: "30px 30px 80px rgba(58,50,44,0.18)",
            }}
          >
            {/* Photo placeholder with elegant initials */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(160deg, #EDE4D8 0%, #D4BC98 60%, #C8A97E 100%)",
              }}
            >
              <div
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: "50%",
                  border: "1.5px solid rgba(255,255,255,0.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 16,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 32,
                    fontWeight: 400,
                    color: "rgba(255,255,255,0.85)",
                  }}
                >
                  F
                </span>
              </div>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.6)",
                }}
              >
                Dra. Fátima
              </span>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.4)",
                  marginTop: 6,
                }}
              >
                Cirurgia Facial
              </span>
            </div>

            {/* Decorative corner lines */}
            <div
              style={{
                position: "absolute",
                top: 20,
                left: 20,
                width: 40,
                height: 40,
                borderTop: "1px solid rgba(255,255,255,0.35)",
                borderLeft: "1px solid rgba(255,255,255,0.35)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 20,
                right: 20,
                width: 40,
                height: 40,
                borderBottom: "1px solid rgba(255,255,255,0.35)",
                borderRight: "1px solid rgba(255,255,255,0.35)",
              }}
            />
          </div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.9 }}
            style={{
              position: "absolute",
              bottom: -20,
              left: -24,
              background: "#F7F3EE",
              border: "1px solid #E6D5B8",
              borderRadius: 6,
              padding: "16px 22px",
              boxShadow: "0 20px 60px rgba(58,50,44,0.12)",
            }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 10,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#C8A97E",
                marginBottom: 4,
              }}
            >
              Instituto
            </p>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 20,
                fontWeight: 500,
                color: "#1F1F1F",
                lineHeight: 1,
              }}
            >
              Barrabarra
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        style={{
          position: "absolute",
          bottom: 36,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 10,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#C8A97E",
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: 1,
            height: 32,
            background: "linear-gradient(to bottom, #C8A97E, transparent)",
          }}
        />
      </motion.div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
            padding: 100px 24px 80px !important;
          }
        }
      `}</style>
    </section>
  );
}
