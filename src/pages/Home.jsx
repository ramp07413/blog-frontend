import React, { useRef, useState } from "react";
import Navbar from "../components/Navbar";

const initialCards = [
  {
    title: "User Friendly",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium rerum similique aliquam, dicta, hic velit consequuntur perferendis tenetur fugit unde omnis aliquid provident debitis! Unde iste libero consequuntur et ea?",
  },
  {
    title: "Fast Performance",
    desc: "Our website loads extremely fast and ensures a smooth experience for all users across devices.",
  },
  {
    title: "Secure",
    desc: "We prioritize your security. Your data is protected with top-notch encryption and privacy standards.",
  },
];

const Home = () => {
  const [cards, setCards] = useState(initialCards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const threshold = 120; // drag range before removal
  const startX = useRef(0);
  const startY = useRef(0);

  // Drag start
  const handleDragStart = (x, y) => {
    startX.current = x;
    startY.current = y;
    setIsDragging(true);
  };

  // Drag move
  const handleDragMove = (x, y) => {
    if (!isDragging) return;
    setDrag({ x: x - startX.current, y: y - startY.current });
  };

  // Drag end
  const handleDragEnd = () => {
    if (Math.abs(drag.x) > threshold) {
      // Animate card out
      setDrag({
        x: drag.x > 0 ? window.innerWidth : -window.innerWidth,
        y: drag.y,
      });

      // Remove card after animation
      setTimeout(() => {
        setCards((prev) => prev.filter((_, idx) => idx !== currentIndex));
        setDrag({ x: 0, y: 0 });
        setCurrentIndex((prev) => (prev >= cards.length - 1 ? 0 : prev));
      }, 300);
    } else {
      // Snap back
      setDrag({ x: 0, y: 0 });
    }
    setIsDragging(false);
  };

  if (cards.length === 0) {
    return (
      <>
        <Navbar />
        <div className="h-[calc(100vh-64px)] flex items-center justify-center text-gray-700 text-xl">
          No more cards!
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="h-[calc(100vh-64px)] bg-gradient-to-br flex items-center justify-center from-slate-50 to-blue-50 px-4 relative overflow-hidden">
        {cards.map((card, idx) => {
          const isTop = idx === currentIndex;
          return (
            <div
              key={idx}
              className={`absolute max-w-[16rem] md:max-w-[25rem] h-3/6 mx-auto text-center ${
                isTop ? "cursor-grab" : ""
              }`}
              style={{
                transform: isTop
                  ? `translateX(${drag.x}px) translateY(${drag.y}px) rotate(${
                      drag.x * 0.05
                    }deg)`
                  : ``,
                zIndex: cards.length - idx,
                opacity: isTop && Math.abs(drag.x) > threshold ? 1 : 1,
                // transition: isDragging ? "none" : "transform 0.3s ease",
              }}
              onMouseDown={
                isTop ? (e) => handleDragStart(e.clientX, e.clientY) : undefined
              }
              onMouseMove={
                isTop ? (e) => handleDragMove(e.clientX, e.clientY) : undefined
              }
              onMouseUp={isTop ? handleDragEnd : undefined}
              onMouseLeave={isTop ? handleDragEnd : undefined}
              onTouchStart={
                isTop
                  ? (e) =>
                      handleDragStart(
                        e.touches[0].clientX,
                        e.touches[0].clientY
                      )
                  : undefined
              }
              onTouchMove={
                isTop
                  ? (e) =>
                      handleDragMove(
                        e.touches[0].clientX,
                        e.touches[0].clientY
                      )
                  : undefined
              }
              onTouchEnd={isTop ? handleDragEnd : undefined}
            >
              <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 h-full flex flex-col justify-center">
                <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Home;
