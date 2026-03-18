import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const educationData = [
    {
        institution: "Shridevi Institute of Engineering and Technology",
        degree: "B.E. in Computer Science",
        period: "2022 – 2026",
        score: "CGPA: 8.71",
        location: "Tumkur, Karnataka",
        colors: {
            bg: "linear-gradient(135deg, #1e3a8a, #2563eb)",
            border: "rgba(96, 165, 250, 0.5)",
            accent: "#60a5fa",
            text: "#ffffff",
            year: "#bfdbfe",
            locationText: "#93c5fd"
        }
    },
    {
        institution: "AR-Rehan PU College",
        degree: "Pre-University (PCMB)",
        period: "2020 – 2022",
        score: "Percentage: 74%",
        location: "Sira",
        colors: {
            bg: "linear-gradient(135deg, #064e3b, #059669)",
            border: "rgba(52, 211, 153, 0.5)",
            accent: "#34d399",
            text: "#ffffff",
            year: "#a7f3d0",
            locationText: "#6ee7b7"
        }
    },
    {
        institution: "AR-Rehan High School",
        degree: "SSLC (Class X)",
        period: "2019 – 2020",
        score: "Percentage: 75%",
        location: "Sira",
        colors: {
            bg: "linear-gradient(135deg, #7f1d1d, #dc2626)",
            border: "rgba(252, 165, 165, 0.5)",
            accent: "#f87171",
            text: "#ffffff",
            year: "#fecaca",
            locationText: "#fca5a5"
        }
    }
];

const Meteors = ({ number = 10 }) => {
    const meteors = new Array(number).fill(true);
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
            {meteors.map((_, idx) => {
                const left = Math.floor(Math.random() * 100) + "%";
                const delay = Math.random() * 2 + 0.5 + "s";
                const duration = Math.floor(Math.random() * 8 + 2) + "s";
                return (
                    <div
                        key={idx}
                        className="absolute top-1/2 left-1/2 h-[1px] w-[50px] bg-gradient-to-r from-white to-transparent opacity-0 animate-[meteor_linear_infinite]"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: left,
                            animationDelay: delay,
                            animationDuration: duration,
                            transform: "rotate(215deg) translateX(0)"
                        }}
                    ></div>
                );
            })}
        </div>
    );
};

const Spotlight = ({ isHovered, mousePosition }) => {
    return (
        <div 
            className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300"
            style={{
                opacity: isHovered ? 1 : 0,
                background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.15), transparent 40%)`
            }}
        />
    );
};

const BorderBeam = ({ color }) => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[inherit]">
            <div 
                className="absolute w-[200%] h-[200%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-[spin_4s_linear_infinite]"
                style={{
                    background: `conic-gradient(from 0deg, transparent 70%, ${color} 100%)`,
                }}
            />
        </div>
    );
};

const ShinyText = ({ children }) => {
    return (
        <span className="bg-clip-text text-transparent bg-[linear-gradient(110deg,#fff,45%,#ffffffaa,55%,#fff)] bg-[length:200%_100%] animate-[shimmer_2s_infinite]">
            {children}
        </span>
    );
};

const EducationCard = ({ item, index }) => {
    const cardRef = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 60, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.2, type: "spring", stiffness: 100 }}
            className="relative pl-8 border-l border-white/10 pb-6 group"
        >
            <div 
                className="absolute left-[calc(-5px)] top-1 w-2.5 h-2.5 rounded-full z-20 group-hover:scale-150 transition-transform duration-300"
                style={{
                    backgroundColor: item.colors.accent,
                    boxShadow: `0 0 12px ${item.colors.accent}`,
                    animation: 'pulse-dot 2s infinite alternate'
                }}
            ></div>
            
            <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                whileHover={{ 
                    y: -5, 
                    boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
                    transition: { duration: 0.3, ease: "easeOut" }
                }}
                className="relative p-[1px] rounded-2xl overflow-hidden cursor-default w-full"
                style={{ background: item.colors.border }}
            >
                <BorderBeam color={item.colors.accent} />
                
                <div 
                    className="relative z-10 h-full w-full rounded-[15px] p-6 overflow-hidden"
                    style={{ background: item.colors.bg }}
                >
                    <Meteors number={12} />
                    <Spotlight isHovered={isHovered} mousePosition={mousePosition} />
                    
                    <div className="relative z-20">
                        <div className="text-xs font-bold mb-1" style={{ color: item.colors.year }}>{item.period}</div>
                        <h4 className="font-bold text-white mb-1 text-xl">
                            <ShinyText>{item.degree}</ShinyText>
                        </h4>
                        <p className="text-white/90 text-sm mb-3 font-medium">{item.institution}</p>
                        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                            <span className="text-white drop-shadow-md">{item.score}</span>
                            <span style={{ color: item.colors.locationText }} className="drop-shadow-md">{item.location}</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Education = () => {
    return (
        <div className="space-y-6">
            {educationData.map((edu, i) => (
                <EducationCard key={i} item={edu} index={i} />
            ))}
        </div>
    );
};

export default Education;
