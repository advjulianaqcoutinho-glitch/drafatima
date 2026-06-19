"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function MockupSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section
      style={{
        background: "#EDE4D8",
        padding: "120px 40px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle at 50% 50%, rgba(200,169,126,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div ref={ref} style={{ marginBottom: 72, textAlign: "center" }}>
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
            04 — Conceito visual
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
              marginBottom: 16,
              lineHeight: 1.15,
            }}
          >
            Como poderia ser a experiência
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 15,
              fontWeight: 300,
              color: "#3A322C",
              lineHeight: 1.8,
              maxWidth: 480,
              margin: "0 auto",
            }}
          >
            Uma visão inicial de como seria a página intermediária — conceito ainda não finalizado.
          </motion.p>
        </div>

        {/* Mockup container with 3D effect */}
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 8 }}
          animate={inView ? { opacity: 1, y: 0, rotateX: 3 } : {}}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          style={{
            perspective: "1200px",
            perspectiveOrigin: "50% 30%",
          }}
        >
          <motion.div style={{ y }}>
            <div
              style={{
                background: "#F7F3EE",
                borderRadius: 12,
                overflow: "hidden",
                boxShadow:
                  "0 4px 16px rgba(58,50,44,0.06), 0 20px 60px rgba(58,50,44,0.14), 0 60px 120px rgba(58,50,44,0.1)",
                border: "1px solid rgba(200,169,126,0.2)",
                transform: "rotateX(3deg)",
              }}
            >
              {/* Browser chrome */}
              <div
                style={{
                  background: "#3A322C",
                  padding: "14px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div style={{ display: "flex", gap: 7 }}>
                  {["#FF5F57", "#FFBD2E", "#28CA41"].map((c, i) => (
                    <div
                      key={i}
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        background: c,
                        opacity: 0.8,
                      }}
                    />
                  ))}
                </div>
                <div
                  style={{
                    flex: 1,
                    background: "rgba(255,255,255,0.08)",
                    borderRadius: 6,
                    padding: "6px 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      border: "1px solid rgba(255,255,255,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        width: 5,
                        height: 5,
                        background: "rgba(200,169,126,0.8)",
                        borderRadius: "50%",
                      }}
                    />
                  </div>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 11,
                      color: "rgba(247,243,238,0.5)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    institutobarrabarra.com.br
                  </span>
                </div>
              </div>

              {/* Mockup hero */}
              <div
                style={{
                  background: "linear-gradient(160deg, #1F1F1F 0%, #2D2520 50%, #3A322C 100%)",
                  padding: "72px 60px",
                  position: "relative",
                  overflow: "hidden",
                  minHeight: 340,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {/* BG texture */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "40%",
                    height: "100%",
                    background: "linear-gradient(135deg, transparent, rgba(200,169,126,0.06))",
                    pointerEvents: "none",
                  }}
                />
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      top: `${15 + i * 15}%`,
                      right: `${-5 + i * 8}%`,
                      width: `${200 + i * 60}px`,
                      height: `${200 + i * 60}px`,
                      borderRadius: "50%",
                      border: `1px solid rgba(200,169,126,${0.06 - i * 0.015})`,
                      pointerEvents: "none",
                    }}
                  />
                ))}

                <div style={{ maxWidth: 420, position: "relative", zIndex: 1 }}>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      background: "rgba(200,169,126,0.12)",
                      border: "1px solid rgba(200,169,126,0.25)",
                      borderRadius: 100,
                      padding: "6px 14px",
                      marginBottom: 24,
                    }}
                  >
                    <div
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        background: "#C8A97E",
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 9,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: "#C8A97E",
                      }}
                    >
                      Instituto Barrabarra
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: "clamp(28px, 3.5vw, 44px)",
                      fontWeight: 300,
                      color: "#F7F3EE",
                      lineHeight: 1.2,
                      marginBottom: 18,
                    }}
                  >
                    Beleza natural.
                    <br />
                    <em style={{ color: "#C8A97E" }}>Precisão cirúrgica.</em>
                  </h3>

                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14,
                      fontWeight: 300,
                      color: "rgba(247,243,238,0.6)",
                      lineHeight: 1.7,
                      marginBottom: 32,
                    }}
                  >
                    Avaliação personalizada para entender qual procedimento faz sentido para o seu caso.
                  </p>

                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <div
                      style={{
                        background: "#C8A97E",
                        color: "#1F1F1F",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 11,
                        fontWeight: 500,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        padding: "14px 24px",
                        borderRadius: 3,
                        cursor: "default",
                      }}
                    >
                      Agendar avaliação
                    </div>
                    <div
                      style={{
                        background: "transparent",
                        border: "1px solid rgba(200,169,126,0.35)",
                        color: "rgba(247,243,238,0.7)",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 11,
                        fontWeight: 400,
                        letterSpacing: "0.08em",
                        padding: "14px 24px",
                        borderRadius: 3,
                        cursor: "default",
                      }}
                    >
                      Conhecer procedimentos
                    </div>
                  </div>
                </div>
              </div>

              {/* Before & after strip */}
              <div
                style={{
                  background: "#F7F3EE",
                  padding: "48px 60px",
                  borderBottom: "1px solid #E6D5B8",
                }}
              >
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 10,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#C8A97E",
                    marginBottom: 24,
                    textAlign: "center",
                  }}
                >
                  Resultados — Antes & Depois
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: 16,
                  }}
                >
                  {[
                    { label: "Rinoplastia", sub: "Harmonização facial" },
                    { label: "Blefaroplastia", sub: "Rejuvenescimento do olhar" },
                    { label: "Ritidoplastia", sub: "Lifting facial" },
                  ].map((item, i) => (
                    <div key={i} style={{ position: "relative" }}>
                      <div
                        style={{
                          aspectRatio: "4/5",
                          background: `linear-gradient(${135 + i * 15}deg, #E6D5B8 0%, #C8A97E 100%)`,
                          borderRadius: 4,
                          display: "flex",
                          alignItems: "flex-end",
                          overflow: "hidden",
                          position: "relative",
                        }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            background:
                              "linear-gradient(to bottom, transparent 40%, rgba(31,31,31,0.6) 100%)",
                          }}
                        />
                        {/* Simulated face silhouette */}
                        <div
                          style={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -60%)",
                            width: "55%",
                            aspectRatio: "3/4",
                            borderRadius: "50% 50% 45% 45%",
                            background: "rgba(255,255,255,0.15)",
                            border: "1px solid rgba(255,255,255,0.2)",
                          }}
                        />
                        <div
                          style={{
                            position: "relative",
                            zIndex: 1,
                            padding: "12px 14px",
                          }}
                        >
                          <p
                            style={{
                              fontFamily: "'Cormorant Garamond', Georgia, serif",
                              fontSize: 14,
                              fontWeight: 500,
                              color: "#F7F3EE",
                              marginBottom: 2,
                            }}
                          >
                            {item.label}
                          </p>
                          <p
                            style={{
                              fontFamily: "'Inter', sans-serif",
                              fontSize: 10,
                              fontWeight: 300,
                              color: "rgba(247,243,238,0.65)",
                            }}
                          >
                            {item.sub}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonials strip */}
              <div
                style={{
                  background: "#3A322C",
                  padding: "48px 60px",
                  borderBottom: "1px solid rgba(200,169,126,0.15)",
                }}
              >
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 10,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "rgba(200,169,126,0.7)",
                    marginBottom: 28,
                    textAlign: "center",
                  }}
                >
                  Experiências — Pacientes
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: 20,
                  }}
                >
                  {[
                    {
                      text: "Desde a primeira consulta me senti completamente segura. A Dra. Fátima tem uma escuta excepcional e um resultado que superou minhas expectativas.",
                      name: "Ana Paula M.",
                      proc: "Rinoplastia",
                    },
                    {
                      text: "O cuidado e a atenção durante todo o processo foram únicos. Sinto que recuperei minha confiança e naturalidade ao mesmo tempo.",
                      name: "Carla S.",
                      proc: "Blefaroplastia",
                    },
                  ].map((t, i) => (
                    <div
                      key={i}
                      style={{
                        background: "rgba(247,243,238,0.05)",
                        border: "1px solid rgba(200,169,126,0.15)",
                        borderRadius: 6,
                        padding: "24px 22px",
                      }}
                    >
                      <div style={{ display: "flex", marginBottom: 12 }}>
                        {[...Array(5)].map((_, si) => (
                          <span key={si} style={{ color: "#C8A97E", fontSize: 12 }}>
                            ★
                          </span>
                        ))}
                      </div>
                      <p
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontSize: 16,
                          fontWeight: 300,
                          fontStyle: "italic",
                          color: "rgba(247,243,238,0.8)",
                          lineHeight: 1.6,
                          marginBottom: 16,
                        }}
                      >
                        "{t.text}"
                      </p>
                      <div>
                        <p
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 12,
                            fontWeight: 500,
                            color: "#F7F3EE",
                          }}
                        >
                          {t.name}
                        </p>
                        <p
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 10,
                            fontWeight: 300,
                            color: "rgba(200,169,126,0.7)",
                            letterSpacing: "0.08em",
                          }}
                        >
                          {t.proc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Authority + FAQ strip */}
              <div
                style={{
                  background: "#F7F3EE",
                  padding: "48px 60px",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 48,
                }}
              >
                {/* Authority */}
                <div>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 10,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "#C8A97E",
                      marginBottom: 16,
                    }}
                  >
                    Formação
                  </p>
                  {[
                    "Residência em Cirurgia Plástica",
                    "Especialização em Cirurgia Facial",
                    "Membro da SBCP",
                    "+10 anos de experiência",
                  ].map((item, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        marginBottom: 10,
                      }}
                    >
                      <div
                        style={{
                          width: 5,
                          height: 5,
                          borderRadius: "50%",
                          background: "#C8A97E",
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 13,
                          fontWeight: 300,
                          color: "#3A322C",
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                {/* FAQ */}
                <div>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 10,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "#C8A97E",
                      marginBottom: 16,
                    }}
                  >
                    Perguntas frequentes
                  </p>
                  {[
                    "Como é a primeira consulta?",
                    "Qual o tempo de recuperação?",
                    "Os resultados são permanentes?",
                  ].map((q, i) => (
                    <div
                      key={i}
                      style={{
                        borderBottom: "1px solid #E6D5B8",
                        padding: "10px 0",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 13,
                          fontWeight: 300,
                          color: "#1F1F1F",
                        }}
                      >
                        {q}
                      </span>
                      <span style={{ color: "#C8A97E", fontSize: 16 }}>+</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA strip */}
              <div
                style={{
                  background: "linear-gradient(135deg, #C8A97E 0%, #E6D5B8 100%)",
                  padding: "48px 60px",
                  textAlign: "center",
                }}
              >
                <h4
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 28,
                    fontWeight: 400,
                    color: "#1F1F1F",
                    marginBottom: 12,
                  }}
                >
                  Pronto para dar o próximo passo?
                </h4>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 14,
                    fontWeight: 300,
                    color: "rgba(31,31,31,0.7)",
                    marginBottom: 24,
                  }}
                >
                  Agende sua avaliação e descubra as possibilidades para o seu caso.
                </p>
                <div
                  style={{
                    display: "inline-block",
                    background: "#1F1F1F",
                    color: "#F7F3EE",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 12,
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    padding: "16px 32px",
                    borderRadius: 3,
                    cursor: "default",
                  }}
                >
                  Agendar avaliação
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Caption */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 12,
            fontWeight: 300,
            color: "rgba(58,50,44,0.45)",
            textAlign: "center",
            marginTop: 24,
            letterSpacing: "0.04em",
          }}
        >
          Conceito visual — não representa o produto final
        </motion.p>
      </div>
    </section>
  );
}
