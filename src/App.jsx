import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [displayedSpanishText, setDisplayedSpanishText] = useState("");
  const [displayedEnglishText, setDisplayedEnglishText] = useState("");
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [floatingImages, setFloatingImages] = useState([]);

  // Add initial image for testing
  useEffect(() => {
    const initialImage = createFloatingImage();
    setFloatingImages([initialImage]);
  }, []);

  // Image files from public folder
  const imageFiles = [
    "/IMG_8570.jpg",
    "/IMG_8585.jpg",
    "/IMG_8476.jpg",
    "/IMG_8523.jpg",
    "/IMG_8305.jpg",
    "/IMG_8436.jpg",
    "/IMG_8023.jpg",
    "/IMG_8083.jpg",
    "/IMG_9392.jpg",
    "/5f466d1f-c2d7-44ad-a6ef-7cba0a8db6de.jpg",
    "/A6C65CCB-EC19-403E-849C-C8077D3A2206.JPG",
  ];

  // Create floating image
  const createFloatingImage = () => {
    const randomImage =
      imageFiles[Math.floor(Math.random() * imageFiles.length)];
    const isHeart = Math.random() > 0.5; // 50% chance of being heart-shaped
    const size = Math.random() * 60 + 40; // Random size between 40-100px
    const x = Math.random() * (window.innerWidth - size);
    const y = Math.random() * (window.innerHeight - size);
    const rotation = Math.random() * 360;
    const duration = Math.random() * 3 + 2; // Random duration between 2-5s

    return {
      id: Date.now() + Math.random(),
      src: randomImage,
      x,
      y,
      size,
      rotation,
      duration,
      isHeart,
      opacity: 0,
    };
  };

  // Complete lyrics as specified in the prompt
  const spanishLyrics = [
    "Eres",
    "Lo que más quiero en este mundo, eso eres",
    "Mi pensamiento más profundo también eres",
    "Tan sólo dime lo que hago, aquí me tienes",
    "Eres",
    "Cuando despierto, lo primero, eso eres",
    "Lo que a mi vida le hace falta si no vienes",
    "Lo único, precioso, que en mi mente habita hoy",
    "¿Qué más puedo decirte?",
    "Tal vez puedo mentirte sin razón",
    "Pero lo que hoy siento",
    "Es que sin ti estoy muerto, pues eres",
    "Lo que más quiero en este mundo, eso eres",
    "Eres",
    "El tiempo que comparto, eso eres",
    "Lo que la gente promete cuando se quiere",
    "Mi salvación, mi esperanza y mi fe",
    "Soy",
    "El que quererte quiere como nadie, soy",
    "El que te llevaría el sustento día a día, día a día",
    "El que por ti daría la vida, ese soy",
    "Aquí estoy a tu lado",
    "Y espero aquí sentado hasta el final",
    "No te has imaginado",
    "Lo que por ti he esperado, pues eres",
    "Lo que yo amo en este mundo, eso eres",
    "Cada minuto en lo que pienso, eso eres",
    "Lo que más cuido en este mundo eso eres",
  ];

  const englishLyrics = [
    "You are",
    "What I want most in this world, that's what you are",
    "My deepest thought, that's what you are too",
    "Just tell me what to do, here I am",
    "You are",
    "When I wake up, the first thing, that's what you are",
    "What my life is missing if you don't come",
    "The only, precious one, who lives in my mind today",
    "What else can I tell you?",
    "Maybe I could lie to you without reason",
    "But what I feel today",
    "Is that without you I am dead, because you are",
    "What I want most in this world, that's what you are",
    "You are",
    "The time I share, that's what you are",
    "What people promise when they love each other",
    "My salvation, my hope and my faith",
    "I am",
    "The one who wants to love you like no one else, I am",
    "The one who would bring you sustenance day by day, day by day",
    "The one who would give his life for you, that's who I am",
    "Here I am by your side",
    "And I wait here seated until the end",
    "You can't imagine",
    "What I've waited for you, because you are",
    "What I love in this world, that's what you are",
    "Every minute what I think of, that's what you are",
    "What I most care for in this world, that's what you are",
  ];

  // Add floating images periodically
  useEffect(() => {
    const addImageInterval = setInterval(() => {
      if (floatingImages.length < 8) {
        // Max 8 images at once
        const newImage = createFloatingImage();
        setFloatingImages((prev) => [...prev, newImage]);
      }
    }, 1500); // Add new image every 1.5 seconds

    return () => clearInterval(addImageInterval);
  }, [floatingImages.length]);

  // Animate floating images
  useEffect(() => {
    const animationInterval = setInterval(() => {
      setFloatingImages((prev) =>
        prev.map((img) => ({
          ...img,
          opacity: Math.min(img.opacity + 0.02, 1), // Fade in
          y: img.y - 0.5, // Float upward
          rotation: img.rotation + 0.5, // Rotate slowly
        }))
      );
    }, 50);

    return () => clearInterval(animationInterval);
  }, []);

  // Remove images that are off-screen or too old
  useEffect(() => {
    const cleanupInterval = setInterval(() => {
      setFloatingImages((prev) =>
        prev.filter((img) => img.y > -100 && img.opacity > 0.1)
      );
    }, 1000);

    return () => clearInterval(cleanupInterval);
  }, []);

  useEffect(() => {
    if (!isTyping) return;

    const timer = setTimeout(() => {
      const currentSpanishLine = spanishLyrics[currentLineIndex];
      const currentEnglishLine = englishLyrics[currentLineIndex];

      if (currentCharIndex < currentSpanishLine.length) {
        // Type Spanish text
        setDisplayedSpanishText(
          currentSpanishLine.substring(0, currentCharIndex + 1)
        );
        setCurrentCharIndex((prev) => prev + 1);
      } else if (
        currentCharIndex <
        currentSpanishLine.length + currentEnglishLine.length
      ) {
        // Type English text
        const englishCharIndex = currentCharIndex - currentSpanishLine.length;
        setDisplayedEnglishText(
          currentEnglishLine.substring(0, englishCharIndex + 1)
        );
        setCurrentCharIndex((prev) => prev + 1);
      } else {
        // Move to next line
        setTimeout(() => {
          if (currentLineIndex < spanishLyrics.length - 1) {
            setCurrentLineIndex((prev) => prev + 1);
            setCurrentCharIndex(0);
            setDisplayedSpanishText("");
            setDisplayedEnglishText("");
          } else {
            // Restart from beginning
            setCurrentLineIndex(0);
            setCurrentCharIndex(0);
            setDisplayedSpanishText("");
            setDisplayedEnglishText("");
          }
        }, 2000); // 2 second delay between lines
      }
    }, 100); // Typing speed

    return () => clearTimeout(timer);
  }, [currentCharIndex, currentLineIndex, isTyping]);

  const toggleTyping = () => {
    setIsTyping(!isTyping);
  };

  const resetTyping = () => {
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
    setDisplayedSpanishText("");
    setDisplayedEnglishText("");
    setIsTyping(true);
  };

  return (
    <div className="App">
      {/* Floating Images */}
      {floatingImages.map((img) => (
        <div
          key={img.id}
          className={`floating-image ${img.isHeart ? "heart" : "circle"}`}
          style={{
            left: `${img.x}px`,
            top: `${img.y}px`,
            width: `${img.size}px`,
            height: `${img.size}px`,
            transform: `rotate(${img.rotation}deg)`,
            opacity: img.opacity,
            animationDuration: `${img.duration}s`,
          }}
        >
          <img
            src={img.src}
            alt="floating"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
      ))}

      <div className="container">
        <div className="lyrics-container">
          <div className="spanish-line">
            {displayedSpanishText}
            <span className="cursor">|</span>
          </div>
          <div className="english-line">{displayedEnglishText}</div>
        </div>

        <div className="controls">
          <button className="control-btn play-btn" onClick={toggleTyping}>
            {isTyping ? "⏸️ Pause" : "▶️ Play"}
          </button>
          <button className="control-btn reset-btn" onClick={resetTyping}>
            🔄 Reset
          </button>
        </div>

        <div className="progress">
          Line {currentLineIndex + 1} of {spanishLyrics.length}
        </div>
      </div>
    </div>
  );
}

export default App;
