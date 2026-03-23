import React from 'react';
import { ExternalLink, Award, CheckCircle } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { BorderBeam } from './SkillAnimations';

const Pulse = ({ children }) => (
    <motion.div
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="rounded-[12px] w-full sm:w-fit"
    >
        {children}
    </motion.div>
);

const Tilt = ({ children, className }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(useSpring(y), [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(useSpring(x), [-0.5, 0.5], ["-15deg", "15deg"]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { x.set(0); y.set(0); }}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
            className={`w-full ${className || ''}`}
        >
            <div style={{ transform: "translateZ(10px)", height: '100%' }}>
                {children}
            </div>
        </motion.div>
    );
};

const SmallBorderBeam = ({ children, color = "#d4af37" }) => (
    <div className="relative overflow-hidden rounded-[12px] p-[1.5px] w-fit">
        <div className="absolute inset-0 z-0 overflow-hidden rounded-[inherit]">
             <div 
                 className="absolute w-[300%] h-[300%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-[spin_3s_linear_infinite]"
                 style={{
                     background: `conic-gradient(from 0deg, transparent 65%, ${color} 100%)`,
                 }}
             />
        </div>
        <div className="relative z-10 rounded-[10.5px] overflow-hidden">
            {children}
        </div>
    </div>
);

const Certificates = () => {
    const certificates = [
        {
            title: "Introduction to Python",
            issuer: "Infosys Springboard",
            logo: "/springboard-logo.avif",
            pdf: "/Introduction to python.pdf",
            boxBg: "#fb7185"
        },
        {
            title: "DSA in C++",
            issuer: "PrepInsta",
            logo: "/Prepinsta-logo.webp",
            pdf: "/certificate_DSA in C++_1451807.pdf",
            boxBg: "#a78bfa"
        },
        {
            title: "Full Stack Web Development MERN Stack",
            issuer: "PrepInsta",
            logo: "/Prepinsta-logo.webp",
            pdf: "/certificate_Full Stack Web development MERN Stack_1451807.pdf",
            boxBg: "#38bdf8"
        }
    ];

    const handleViewCertificate = (pdfPath) => {
        window.open(pdfPath, '_blank');
    };

    return (
        <section id="certifications" className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden bg-black/50">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[140px] pointer-events-none"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="flex flex-col items-center mb-16">
                    <Award className="text-gold mb-4" size={36} />
                    <h2 className="text-4xl md:text-5xl font-bold text-center">
                        Professional <span className="gold-text-gradient">Certifications</span>
                    </h2>
                    <div className="w-24 h-1 bg-gold/30 mt-6 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                    {certificates.map((cert, index) => (
                        <Tilt key={index} className="h-full">
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className="h-full"
                            >
                                <BorderBeam beamColor="#d4af37" className="rounded-[20px] shadow-[0_10px_30px_rgba(212,175,55,0.15)] h-full">
                                    <div
                                        style={{ background: 'linear-gradient(135deg, #1c2333, #0f1624)' }}
                                        className="rounded-[20px] p-8 group flex flex-col h-full border border-white/10"
                                    >
                            <div className="flex items-start justify-between mb-8">
                                <Pulse>
                                    <Tilt>
                                        <SmallBorderBeam color="#d4af37">
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                padding: '8px',
                                                background: cert.boxBg,
                                                borderRadius: '10px',
                                                border: 'none',
                                                width: 'fit-content'
                                            }}>
                                                <img src={cert.logo} alt="issuer" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
                                            </div>
                                        </SmallBorderBeam>
                                    </Tilt>
                                </Pulse>
                                <div className="bg-gold p-1 px-3 rounded-full flex items-center gap-1.5 shadow-sm">
                                    <CheckCircle size={10} className="text-black" />
                                    <span className="text-black text-[10px] font-bold uppercase tracking-wider">Verified</span>
                                </div>
                            </div>

                            <div className="flex-grow">
                                <h3 className="text-xl font-bold mb-3 leading-tight text-white group-hover:text-[#d4af37] transition-colors duration-300">
                                    {cert.title}
                                </h3>
                                <p className="text-white/70 text-sm mb-8 font-medium italic">
                                    Issued by {cert.issuer}
                                </p>
                            </div>

                            <button
                                onClick={() => handleViewCertificate(cert.pdf)}
                                className="w-full py-4 rounded-xl bg-white/5 text-[#d4af37] font-bold hover:bg-[#d4af37] hover:text-black transition-all duration-500 flex items-center justify-center gap-3 group/btn shadow-md border border-[#d4af37]/20"
                            >
                                View Certificate
                                <ExternalLink size={18} className="group-hover/btn:rotate-12 transition-transform duration-300" />
                            </button>
                                    </div>
                                </BorderBeam>
                            </motion.div>
                        </Tilt>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certificates;
