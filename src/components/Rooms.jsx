"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Rooms.css';

const roomsData = [
  {
    id: 1,
    title: "Double Deluxe",
    subtitle: "Double room bedroom view",
    description: "Warm light, garden stillness, and a queen bed dressed for long mornings. Your private patio awaits just beyond the door.",
    image: "/images/image8.jpg",
    price: "Book"
  },
  {
    id: 2,
    title: "Junior Suite",
    subtitle: "",
    description: "Generous space, a king bed, and a sitting area made for unhurried evenings. Comfort elevated to something quietly luxurious.",
    image: "/images/image9.jpg",
    price: "Book"
  },
  {
    id: 3,
    title: "Family Suite",
    subtitle: "",
    description: "Two king bedrooms, a shared living space, and room to breathe. Everything a family needs, nothing they don't.",
    image: "/images/image10.jpg",
    price: "Book"
  }
];

const RoomCard = ({ room, index }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  // Parallax effect: even cards scroll one way, odd cards another (or all the same)
  const isEven = index % 2 === 0;
  const imageY = useTransform(scrollYProgress, [0, 1], [isEven ? "-20%" : "20%", isEven ? "20%" : "-20%"]);

  return (
    <div className="room-block" ref={cardRef}>
      <motion.div 
        className="room-img-wrapper" 
        style={{ overflow: 'hidden', backgroundColor: 'var(--color-gray-lighter)' }}
        whileHover="hover"
      >
        <motion.div 
          style={{ y: imageY, height: '120%', originX: 0.5, originY: 0.5 }}
          initial={{ filter: 'blur(10px)', scale: 1.1 }}
          whileInView={{ filter: 'blur(0px)', scale: 1 }}
          variants={{
            hover: { scale: 0.5, transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] } }
          }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, delay: index * 0.1 }}
        >
          <img src={room.image} alt={room.title} />
        </motion.div>
      </motion.div>
      <motion.div 
        className="room-info"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {room.subtitle && <p className="room-subtitle">{room.subtitle}</p>}
        <h3>{room.title}</h3>
        <p>{room.description}</p>
        <button className="btn btn-outline">{room.price}</button>
      </motion.div>
    </div>
  );
};

const Rooms = () => {
  return (
    <section className="rooms section-padding" id="rooms">
      <div className="container">
        <motion.div 
          className="rooms-header text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2>rooms</h2>
          <p>Each room is a sanctuary — designed with care, finished with character, and made to feel like yours from the moment you arrive.</p>
        </motion.div>
        
        <div className="rooms-grid">
          {roomsData.map((room, index) => (
            <RoomCard key={room.id} room={room} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
