import Lightning from "./components/Lightning";
import TrueFocus from "./components/TrueFocus ";
import TextType from "./components/TextType ";
import ProfileCard from "./components/ProfileCard";
import Navbar from "./components/Navbar";
import Button from "./components/Button";

function App() {
  return (
    <div>
      <Navbar />
      <div
        style={{
          width: "100%",
          height: "100vh",
          position: "relative",
        }}
      >
        <Lightning hue={260} xOffset={0} speed={1} intensity={1} size={1} />

        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "20px",
            transform: "translateY(-50%)",
            zIndex: 10,
            display: "flex",
            flex: "wrap",
            alignItems: "center",
            width: "97%",
            justifyContent: "space-between",
            flexDirection: "row-reverse",
          }}
        >
          <ProfileCard
            name=""
            title=""
            handle="javicodes"
            status="Online"
            contactText="Contact Me"
            avatarUrl="/profile-image.jpeg"
            showUserInfo={true}
            miniAvatarUrl="/profile-image.jpeg"
            enableTilt={true}
            enableMobileTilt={false}
            onContactClick={() => console.log("Contact clicked")}
          />
          <div className="text-violet-700 text-3xl">
            <TrueFocus
              sentence="BASSEM AYMN"
              manualMode={false}
              blurAmount={5}
              borderColor="white"
              animationDuration={2}
              pauseBetweenAnimations={1}
            />

            <div>
              <TextType
                text={[
                  "I'm a Front-End Developer ",
                  "Skilled in HTML, CSS, JavaScript",
                  "focus on clean design",
                ]}
                typingSpeed={75}
                pauseDuration={1500}
                showCursor={true}
                cursorCharacter="|"
              />
            </div>
          </div>
        </div>
      </div>

      {/* New Section Below */}
      <div
        style={{
          width: "100%",
          height: "100vh",
          background: "#000000",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
        }}
      >
        <div
          style={{
            width: "50%",
            textAlign: "center",
            padding: "2rem",
            borderRadius: "15px",
            boxShadow: "0 0 40px 15px rgba(102, 0, 204, 0.5)",
            background: "rgba(0, 0, 0, 0.7)",
            backdropFilter: "blur(10px)",
          }}
        >
          <h2
            style={{
              background: "linear-gradient(45deg, #667eea, #764ba2)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontSize: "2.5rem",
              fontWeight: "700",
              marginBottom: "2rem",
              letterSpacing: "0.5px",
            }}
          >
            About Me
          </h2>

          <div
            style={{
              textAlign: "center",
              marginBottom: "3rem",
            }}
          >
            <p
              style={{
                color: "#f0f0f0",
                fontSize: "1.2rem",
                lineHeight: "1.8",
                marginBottom: "2.5rem",
                fontWeight: "300",
              }}
            >
              I am a passionate Front-End Developer with a focus on creating
              responsive and user-friendly interfaces. I specialize in modern
              web technologies and strive for clean design and exceptional user
              experiences.
            </p>
          </div>

          <div
            style={{
              textAlign: "center",
              padding: "2rem 0",
              borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <Button />
          </div>
        </div>
      </div>

      {/* New Section with Same Color Scheme */}
      <div
        style={{
          width: "100%",
          height: "100vh",
          background: "#000000",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
        }}
      >
        <div
          style={{
            width: "50%",
            textAlign: "center",
            padding: "2rem",
            borderRadius: "15px",
            boxShadow: "0 0 40px 15px rgba(102, 0, 204, 0.5)",
            background: "rgba(0, 0, 0, 0.7)",
            backdropFilter: "blur(10px)",
          }}
        >
          <h2
            style={{
              background: "linear-gradient(45deg, #667eea, #764ba2)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontSize: "2.5rem",
              fontWeight: "700",
              marginBottom: "2rem",
              letterSpacing: "0.5px",
            }}
          >
            My Projects
          </h2>

          <div
            style={{
              textAlign: "center",
              marginBottom: "3rem",
            }}
          >
            <p
              style={{
                color: "#f0f0f0",
                fontSize: "1.2rem",
                lineHeight: "1.8",
                marginBottom: "2.5rem",
                fontWeight: "300",
              }}
            >
              Explore my latest web development projects built with modern
              technologies. Each project showcases my skills in creating
              responsive and user-friendly applications.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "2rem",
                marginBottom: "2.5rem",
              }}
            >
              <div
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  padding: "2rem",
                  borderRadius: "15px",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  transition: "transform 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseOver={(e) =>
                  (e.target.style.transform = "translateY(-5px)")
                }
                onMouseOut={(e) => (e.target.style.transform = "translateY(0)")}
              >
                <h3
                  style={{
                    color: "#667eea",
                    fontSize: "1.3rem",
                    marginBottom: "1rem",
                    fontWeight: "600",
                  }}
                >
                  React Portfolio
                </h3>
                <p
                  style={{
                    color: "#e0e0e0",
                    fontSize: "1rem",
                    lineHeight: "1.6",
                  }}
                >
                  Modern portfolio built with React, featuring responsive design
                  and smooth animations.
                </p>
              </div>

              <div
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  padding: "2rem",
                  borderRadius: "15px",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  transition: "transform 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseOver={(e) =>
                  (e.target.style.transform = "translateY(-5px)")
                }
                onMouseOut={(e) => (e.target.style.transform = "translateY(0)")}
              >
                <h3
                  style={{
                    color: "#f5576c",
                    fontSize: "1.3rem",
                    marginBottom: "1rem",
                    fontWeight: "600",
                  }}
                >
                  E-commerce App
                </h3>
                <p
                  style={{
                    color: "#e0e0e0",
                    fontSize: "1rem",
                    lineHeight: "1.6",
                  }}
                >
                  Full-stack e-commerce platform with user authentication and
                  payment integration.
                </p>
              </div>
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
              padding: "2rem 0",
              borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <button
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                border: "none",
                padding: "1rem 2rem",
                borderRadius: "25px",
                fontSize: "1.1rem",
                fontWeight: "600",
                cursor: "pointer",
                transition: "transform 0.2s ease",
                boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)",
              }}
              onMouseOver={(e) =>
                (e.target.style.transform = "translateY(-2px)")
              }
              onMouseOut={(e) => (e.target.style.transform = "translateY(0)")}
            >
              View All Projects
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
