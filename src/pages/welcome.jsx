
import { useEffect, useRef, useState } from "react";

function Welcome() {
  const [currentImage, setCurrentImage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const images = [
    "/saree.png",
    "/welcome-1.png",
    "/welcome-2.png",
    "/welcome-3.png",
  ];

  // Automatically change images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  // Try autoplay music
  useEffect(() => {
    audioRef.current?.play()
      .then(() => setIsPlaying(true))
      .catch(() => console.log("Click Play Music to start audio"));
  }, []);

  // Play and pause music
  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.log("Audio could not play", error);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center
                    justify-center overflow-hidden
                    bg-gradient-to-br from-pink-200 via-purple-100 to-rose-200">

      <style>
        {`
          @keyframes photoChange {
            from {
              opacity: 0;
              transform: scale(0.85);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          @keyframes titleMove {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }

          @keyframes heartFloat {
            0% {
              transform: translateY(100vh) rotate(0deg);
              opacity: 0;
            }
            20%, 80% { opacity: 0.8; }
            100% {
              transform: translateY(-120px) rotate(360deg);
              opacity: 0;
            }
          }

          .slideshow-image {
            animation: photoChange 1.2s ease-in-out;
            box-shadow: 0 0 30px #ec4899, 0 0 55px #c084fc;
          }

          .main-title {
            animation: titleMove 2s ease-in-out infinite;
          }

          .heart {
            position: absolute;
            bottom: -50px;
            animation: heartFloat 7s linear infinite;
          }

          .heart-1 { left: 10%; }
          .heart-2 { left: 30%; animation-delay: 2s; }
          .heart-3 { left: 70%; animation-delay: 1s; }
          .heart-4 { left: 90%; animation-delay: 3s; }
        `}
      </style>

      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/welcome.mp3"
        loop
        autoPlay
      />

      {/* Floating Hearts */}
      <div className="heart heart-1 text-3xl">❤️</div>
      <div className="heart heart-2 text-4xl">💗</div>
      <div className="heart heart-3 text-2xl">💕</div>
      <div className="heart heart-4 text-3xl">💖</div>

      <h1 className="main-title text-4xl md:text-6xl font-bold
                     text-rose-700 mb-8 text-center">
        Welcome ❤️
      </h1>

      {/* Image Slideshow */}
      <img
        key={currentImage}
        src={images[currentImage]}
        alt="Welcome slideshow"
        className="slideshow-image w-[85%] md:w-auto
                   max-w-[90%] h-[55vh] md:h-[65vh]
                   object-contain rounded-3xl"
      />

      {/* Image Counter */}
      <p className="mt-4 text-purple-800 font-semibold">
        {currentImage + 1} / {images.length} ✨
      </p>

      <p className="text-xl md:text-2xl font-semibold
                    text-purple-800 mt-4 animate-pulse">
        ✨ A Beautiful Beginning ✨
      </p>

      {/* Music Button */}
      <button
        onClick={toggleMusic}
        className="mt-6 px-7 py-3 rounded-full
                   bg-rose-600 text-white font-semibold
                   shadow-lg hover:bg-rose-700 transition"
      >
        {isPlaying ? "⏸ Pause Music" : "🎵 Play Music"}
      </button>

    </div>
  );
}

export default Welcome;
