import React from 'react';
import { ExternalLink, Award, CheckCircle } from 'lucide-react';

const Certificates = () => {
    const certificates = [
        {
            title: "Introduction to Python",
            issuer: "Infosys Springboard",
            logo: "/springboard-logo.avif",
            pdf: "/Introduction to python.pdf"
        },
        {
            title: "DSA in C++",
            issuer: "PrepInsta",
            logo: "/Prepinsta-logo.webp",
            pdf: "/certificate_DSA in C++_1451807.pdf"
        },
        {
            title: "Full Stack Web Development MERN Stack",
            issuer: "PrepInsta",
            logo: "/Prepinsta-logo.webp",
            pdf: "/certificate_Full Stack Web development MERN Stack_1451807.pdf"
        }
    ];

    const handleViewCertificate = (pdfPath) => {
        window.open(pdfPath, '_blank');
    };

    return (
        <section id="certifications" className="py-24 px-6 relative overflow-hidden bg-black/50">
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

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {certificates.map((cert, index) => (
                        <div
                            key={index}
                            style={{
                                background: 'linear-gradient(135deg, #ffffff, #f8f5ef)',
                                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)'
                            }}
                            className="rounded-[20px] p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)] group flex flex-col h-full border border-white/10"
                        >
                            <div className="flex items-start justify-between mb-8">
                                <div className="w-16 h-16 bg-black/5 rounded-2xl p-3 flex items-center justify-center border border-black/5 group-hover:bg-gold/10 transition-colors duration-500">
                                    <img
                                        src={cert.logo}
                                        alt={cert.issuer}
                                        className="max-w-full max-h-full object-contain"
                                    />
                                </div>
                                <div className="bg-gold p-1 px-3 rounded-full flex items-center gap-1.5 shadow-sm">
                                    <CheckCircle size={10} className="text-black" />
                                    <span className="text-black text-[10px] font-bold uppercase tracking-wider">Verified</span>
                                </div>
                            </div>

                            <div className="flex-grow">
                                <h3 className="text-xl font-bold mb-3 leading-tight text-[#1a1a1a] group-hover:text-gold transition-colors duration-300">
                                    {cert.title}
                                </h3>
                                <p className="text-[#4a4a4a] text-sm mb-8 font-medium italic">
                                    Issued by {cert.issuer}
                                </p>
                            </div>

                            <button
                                onClick={() => handleViewCertificate(cert.pdf)}
                                className="w-full py-4 rounded-xl bg-[#1a1a1a] text-gold font-bold hover:bg-gold hover:text-black transition-all duration-500 flex items-center justify-center gap-3 group/btn shadow-md border border-gold/10"
                            >
                                View Certificate
                                <ExternalLink size={18} className="group-hover/btn:rotate-12 transition-transform duration-300" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certificates;
