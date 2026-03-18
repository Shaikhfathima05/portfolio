import React, { useState, useEffect } from 'react';
import {
    Download,
    ChevronRight,
    Mail,
    MapPin,
    Github,
    Linkedin,
    Code2,
    Database,
    Wrench,
    Cpu,
    ExternalLink,
    Send,
    User,
    GraduationCap,
    Briefcase
} from 'lucide-react';
import Certificates from './components/Certificates';
import MagicRings from './components/MagicRings';
import Education from './components/Education';
import { ShinyText, BorderBeam, Meteors } from './components/SkillAnimations';
import { motion } from 'framer-motion';

const Typewriter = ({ phrases, typingSpeed = 100, deletingSpeed = 50, delay = 2000 }) => {
    const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentPhrase = phrases[currentPhraseIndex];
        let timeout;

        if (isDeleting) {
            timeout = setTimeout(() => {
                setDisplayText(currentPhrase.substring(0, displayText.length - 1));
                if (displayText.length === 0) {
                    setIsDeleting(false);
                    setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
                }
            }, deletingSpeed);
        } else {
            timeout = setTimeout(() => {
                setDisplayText(currentPhrase.substring(0, displayText.length + 1));
                if (displayText.length === currentPhrase.length) {
                    timeout = setTimeout(() => setIsDeleting(true), delay);
                }
            }, typingSpeed);
        }

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, phrases, currentPhraseIndex, typingSpeed, deletingSpeed, delay]);

    return (
        <span className="gold-text-gradient font-bold">
            {displayText}
            <span className="cursor"></span>
        </span>
    );
};

const Portfolio = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const roles = ["Full Stack Developer", "AI/ML Enthusiast", "Python Programmer"];

    const education = [
        {
            institution: "Shridevi Institute of Engineering and Technology",
            degree: "B.E. in Computer Science",
            period: "2022 – 2026",
            score: "CGPA: 8.71",
            location: "Tumkur, Karnataka"
        },
        {
            institution: "AR-Rehan PU College",
            degree: "Pre-University (PCMB)",
            period: "2020 – 2022",
            score: "Percentage: 74%",
            location: "Sira"
        },
        {
            institution: "AR-Rehan High School",
            degree: "SSLC (Class X)",
            period: "2019 – 2020",
            score: "Percentage: 75%",
            location: "Sira"
        }
    ];

    const projects = [
        {
            title: "Chatbot Web Application",
            description: "An AI-powered chatbot handling real-time conversations with NLP-based intent recognition and contextual responses.",
            tech: ["Python", "Flask", "HTML", "CSS", "JavaScript"],
            github: "#",
            features: ["NLP Integration", "Flask REST API", "Responsive UI"]
        },
        {
            title: "HerSupport Hub",
            description: "A women's health platform featuring menstrual tracking, AI counselling, SOS support, and ML-based cycle prediction.",
            tech: ["React.js", "Node.js", "MongoDB", "TensorFlow.js", "Twilio"],
            github: "#",
            features: ["Emergency Alerts", "AI Counselling", "Cycle Prediction"]
        }
    ];

    const skillCategories = [
        {
            title: "Languages",
            icon: <Code2 />,
            skills: ["Python", "HTML5", "CSS3", "JavaScript (ES6+)"],
            bg: 'linear-gradient(135deg, #1e3a8a, #2563eb)',
            accent: '#60a5fa',
            iconBg: 'rgba(255,255,255,0.1)',
            iconColor: '#ffffff',
            bulletColor: '#60a5fa',
        },
        {
            title: "Web & DB",
            icon: <Database />,
            skills: ["React.js", "Node.js", "MongoDB", "Next.js"],
            bg: 'linear-gradient(135deg, #064e3b, #059669)',
            accent: '#34d399',
            iconBg: 'rgba(255,255,255,0.1)',
            iconColor: '#ffffff',
            bulletColor: '#34d399',
        },
        {
            title: "Tools & Focus",
            icon: <Wrench />,
            skills: ["VS Code", "Git & GitHub", "Jupyter", "Full Stack", "AI/ML"],
            bg: 'linear-gradient(135deg, #7f1d1d, #dc2626)',
            accent: '#f87171',
            iconBg: 'rgba(255,255,255,0.1)',
            iconColor: '#ffffff',
            bulletColor: '#f87171',
        }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Message sent successfully! (Demo)');
    };

    return (
        <div className="bg-black text-white min-h-screen selection:bg-gold/30 selection:text-gold">

            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300">
                <div className="text-2xl font-bold gold-text-gradient tracking-tighter">Bi Bi Fathima</div>
                <div className="hidden md:flex gap-10 text-sm font-medium tracking-wide uppercase text-white/70">
                    <a href="#home" className="hover:text-gold transition-colors">Home</a>
                    <a href="#about" className="hover:text-gold transition-colors">About</a>
                    <a href="#projects" className="hover:text-gold transition-colors">Projects</a>
                    <a href="#skills" className="hover:text-gold transition-colors">Skills</a>
                    <a href="#certifications" className="hover:text-gold transition-colors">Certifications</a>
                    <a href="#contact" className="hover:text-gold transition-colors text-gold">Contact</a>
                </div>
                <button className="md:hidden text-gold"><Cpu size={24} /></button>
            </nav>

            {/* Hero Section */}
            <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden px-6">
                <div className="absolute top-1/4 -left-20 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[150px] animate-pulse"></div>
                <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-gold/10 rounded-full blur-[150px] animate-pulse delay-1000"></div>

                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
                    <div className="flex-1 text-center md:text-left animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-gold text-gold text-xs font-bold uppercase tracking-widest mb-8 border border-gold/20">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
                            </span>
                            Aspiring Full Stack Developer
                        </div>

                        <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight tracking-tight">
                            Bi Bi <br />
                            <span className="gold-text-gradient">Fathima</span>
                        </h1>

                        <div className="text-2xl md:text-4xl font-semibold mb-12 min-h-[48px] flex items-center whitespace-nowrap">
                            I am a&nbsp;<Typewriter phrases={roles} />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6 mt-8">
                            <a
                                href="/BibiFathima (1).pdf"
                                download
                                className="group relative px-10 py-5 bg-gold text-black font-bold rounded-2xl overflow-hidden shadow-[0_15px_30px_rgba(212,175,55,0.2)] hover:shadow-[0_20px_40px_rgba(212,175,55,0.4)] transition-all duration-300 animate-float-subtle"
                            >
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                <div className="relative flex items-center justify-center gap-3">
                                    <Download size={20} />
                                    Download Resume
                                </div>
                            </a>

                            <div className="flex items-center gap-6 px-4">
                                <a href="https://github.com/Shaikhfathima05" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-gold transition-colors"><Github size={24} /></a>
                                <a href="https://www.linkedin.com/in/shaikh-fathima-1114b8261" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-gold transition-colors"><Linkedin size={24} /></a>
                                <a href="mailto:shaikhfathima0943@gmail.com" className="text-white/40 hover:text-gold transition-colors"><Mail size={24} /></a>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 relative animate-float">
                        <div className="relative w-72 h-72 md:w-[450px] md:h-[450px]">
                            {/* MagicRings animated border overlay */}
                            <div className="absolute inset-0 z-10 pointer-events-none" style={{ margin: '-10%', width: '120%', height: '120%' }}>
                                <MagicRings
                                    color="#d4af37"
                                    colorTwo="#f5e08a"
                                    ringCount={5}
                                    speed={0.8}
                                    baseRadius={0.38}
                                    radiusStep={0.06}
                                    lineThickness={1.8}
                                    opacity={0.9}
                                    attenuation={8}
                                    followMouse={true}
                                    hoverScale={1.1}
                                    clickBurst={true}
                                />
                            </div>
                            <div className="relative w-full h-full rounded-[40px] overflow-hidden border-2 border-gold/30 gold-border p-4 shadow-2xl">
                                <div className="absolute inset-0 bg-gold/10 mix-blend-overlay"></div>
                                <img
                                    src="/my-pic.jpeg"
                                    alt="Bi Bi Fathima"
                                    className="w-full h-full object-cover rounded-[30px]"
                                />
                            </div>
                        </div>
                        <div className="mt-8 mx-auto w-fit glass-gold p-6 rounded-3xl border border-gold/20 backdrop-blur-xl text-center shadow-[0_10px_30px_rgba(212,175,55,0.1)]">
                            <div className="text-gold font-bold text-3xl">Grade 8.71</div>
                            <div className="text-white/50 text-xs font-semibold uppercase tracking-widest mt-1">Current CGPA</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About & Education */}
            <section id="about" className="py-24 px-6 relative">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-20">
                        <div>
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-1 bg-gold"></div>
                                <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter italic">About <span className="text-gold">Me</span></h2>
                            </div>
                            <div className="space-y-6 text-white/70 text-lg leading-relaxed">
                                <p>
                                    I am a dedicated Computer Science student at Shridevi Institute of Engineering and Technology, driven by a fascination for how technology can solve complex real-world problems.
                                </p>
                                <p>
                                    My journey in development began with Python and has evolved into a passion for Full Stack development and Machine Learning. I enjoy the challenge of bridging the gap between sophisticated backends and intuitive user interfaces.
                                </p>
                                <div className="grid grid-cols-2 gap-6 mt-12">
                                    <div className="glass p-6 rounded-2xl border-l-4 border-gold">
                                        <div className="text-gold font-bold text-3xl mb-1">2+</div>
                                        <div className="text-xs font-bold uppercase text-white/40">Projects Completed</div>
                                    </div>
                                    <div className="glass p-6 rounded-2xl border-l-4 border-gold">
                                        <div className="text-gold font-bold text-3xl mb-1">4+</div>
                                        <div className="text-xs font-bold uppercase text-white/40">Core Languages</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold mb-10 flex items-center gap-3">
                                <GraduationCap className="text-gold" />
                                Education Journey
                            </h3>
                            <Education />
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="py-24 px-6 bg-white/[0.01]">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col items-center mb-20">
                        <h2 className="text-5xl font-bold text-center mb-6">Featured <span className="gold-text-gradient">Projects</span></h2>
                        <p className="text-white/50 text-center max-w-xl italic">Recent work blending creative design with functional engineering.</p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12">
                        {projects.map((project, i) => (
                            <div
                                key={i}
                                style={{
                                    background: 'linear-gradient(135deg, #ffffff, #f8f5ef)',
                                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)'
                                }}
                                className="group rounded-[40px] p-10 relative overflow-hidden flex flex-col h-full hover:-translate-y-[6px] transition-all duration-300 border border-white/10"
                            >
                                <div className="absolute top-0 right-0 p-8 text-[#d4af37]/10 group-hover:text-[#d4af37]/20 transition-colors">
                                    <Briefcase size={80} />
                                </div>

                                <div className="relative z-10 flex-grow">
                                    <h3 className="text-3xl font-bold mb-6 text-[#1a1a1a] group-hover:text-[#d4af37] transition-colors">{project.title}</h3>
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {project.tech.map((t, ti) => (
                                            <span
                                                key={ti}
                                                className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 bg-[#f0f0f0] border border-[#d4af37]/20 rounded-full text-[#1a1a1a] group-hover:border-[#d4af37]/50 transition-all"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-[#1a1a1a]/80 text-lg mb-8 leading-relaxed">
                                        {project.description}
                                    </p>
                                    <ul className="space-y-3 mb-12">
                                        {project.features.map((f, fi) => (
                                            <li key={fi} className="flex items-center gap-3 text-sm font-semibold text-[#1a1a1a]/70">
                                                <div className="w-1.5 h-1.5 bg-[#d4af37] rounded-full shadow-[0_0_5px_rgba(212,175,55,0.5)]"></div>
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="relative z-10 flex gap-6">
                                    <a
                                        href={project.github}
                                        className="flex-1 py-4 bg-[#1a1a1a] text-[#d4af37] border border-[#d4af37]/10 rounded-2xl flex items-center justify-center gap-2 hover:bg-[#d4af37] hover:text-black hover:shadow-[0_10px_20px_rgba(212,175,55,0.2)] transition-all duration-300 font-bold"
                                    >
                                        <Github size={20} /> View Github
                                    </a>
                                    <a
                                        href="#"
                                        className="w-14 h-14 bg-[#f0f0f0] border border-[#d4af37]/20 rounded-2xl flex items-center justify-center text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-all duration-300 hover:shadow-[0_10px_20px_rgba(212,175,55,0.2)]"
                                    >
                                        <ExternalLink size={20} />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="py-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8">
                        {skillCategories.map((cat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
                                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                                className="rounded-3xl cursor-default w-full h-full shadow-lg"
                            >
                                <BorderBeam bgColor={cat.bg} beamColor={cat.accent} className="h-full">
                                    <Meteors count={8} color="rgba(255,255,255,0.2)" />
                                    <div className="p-10 relative z-10 text-white w-full h-full flex flex-col">
                                        <div className="mb-8 flex items-center justify-between">
                                            <div
                                                className="w-14 h-14 rounded-2xl flex items-center justify-center scale-110"
                                                style={{ background: cat.iconBg, color: cat.iconColor }}
                                            >
                                                {cat.icon}
                                            </div>
                                            <div className="h-0.5 w-12" style={{ background: cat.iconColor + '40' }}></div>
                                        </div>
                                        <h4 className="text-2xl font-bold mb-8 italic flex items-center text-white">
                                            <ShinyText color="#ffffff">{cat.title}</ShinyText>
                                        </h4>
                                        <div className="flex flex-col gap-4">
                                            {cat.skills.map((s, si) => (
                                                <div key={si} className="flex items-center gap-3">
                                                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: cat.bulletColor }}></div>
                                                    <span className="text-lg font-medium text-white">{s}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </BorderBeam>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Certifications Implementation */}
            <Certificates />

            {/* Contact Section */}
            <section id="contact" className="py-24 px-6 bg-white/[0.01]">
                <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-5xl font-bold mb-8 italic leading-tight">Let's Build Something <br /><span className="gold-text-gradient underline decoration-gold/30 underline-offset-8">Incredible</span></h2>
                            <p className="text-white/60 text-lg mb-12 max-w-md italic">
                                Currently open to internship opportunities and collaborations in Full Stack Development and AI/ML projects.
                            </p>

                            <div className="space-y-10">
                                <div className="flex gap-6 items-center group">
                                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-gold border border-white/10 group-hover:bg-gold group-hover:text-black transition-all duration-500">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <div className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Email Me</div>
                                        <div className="text-xl font-bold">shaikhfathima0943@gmail.com</div>
                                    </div>
                                </div>

                                <div className="flex gap-6 items-center group">
                                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-gold border border-white/10 group-hover:bg-gold group-hover:text-black transition-all duration-500">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <div className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Location</div>
                                        <div className="text-xl font-bold">Tumkur, Karnataka, India</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div
                            style={{
                                background: 'linear-gradient(135deg, #ffffff, #f7f4ee)',
                                boxShadow: '0 15px 40px rgba(0, 0, 0, 0.15)'
                            }}
                            className="p-10 md:p-12 rounded-[20px] shadow-3xl border border-white/10"
                        >
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">Your Name</label>
                                    <input
                                        type="text"
                                        placeholder="Enter your name"
                                        className="w-full bg-white border border-[#e0e0e0] rounded-2xl p-5 outline-none focus:border-[#d4af37] focus:ring-4 focus:ring-[#d4af37]/10 transition-all text-[#1a1a1a] font-medium placeholder:text-gray-400"
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="example@gmail.com"
                                        className="w-full bg-white border border-[#e0e0e0] rounded-2xl p-5 outline-none focus:border-[#d4af37] focus:ring-4 focus:ring-[#d4af37]/10 transition-all text-[#1a1a1a] font-medium placeholder:text-gray-400"
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">Message</label>
                                    <textarea
                                        rows="4"
                                        placeholder="How can I help you?"
                                        className="w-full bg-white border border-[#e0e0e0] rounded-2xl p-5 outline-none focus:border-[#d4af37] focus:ring-4 focus:ring-[#d4af37]/10 transition-all text-[#1a1a1a] font-medium resize-none placeholder:text-gray-400"
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full py-5 bg-gold text-black font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-gold-light hover:-translate-y-1 transition-all duration-300 shadow-xl"
                                >
                                    <Send size={20} /> Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 border-t border-white/5 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
                    <div>
                        <div className="text-3xl font-bold gold-text-gradient tracking-tighter mb-4">Bi Bi Fathima</div>
                        <p className="text-white/30 text-sm italic">Designing professional web experiences.</p>
                    </div>

                    <div className="flex gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                        <span className="hover:text-gold transition-colors cursor-pointer">Privacy Policy</span>
                        <span className="hover:text-gold transition-colors cursor-pointer">Terms of Service</span>
                        <span className="hover:text-gold transition-colors cursor-pointer">Cookies</span>
                    </div>

                    <div className="text-white/40 text-sm">
                        © {new Date().getFullYear()} Bi Bi Fathima
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Portfolio;
