import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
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
    Briefcase,
    Menu,
    X
} from 'lucide-react';
import Certificates from './components/Certificates';
import MagicRings from './components/MagicRings';
import Education from './components/Education';
import { ShinyText, BorderBeam, Meteors, GridPattern, NumberTicker, MagicCard } from './components/SkillAnimations';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';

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
    const [isLoading, setIsLoading] = useState(true);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 2200);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
            const sections = ['home', 'about', 'projects', 'skills', 'certifications', 'contact'];
            for (const section of sections.reverse()) {
                const el = document.getElementById(section);
                if (el && window.scrollY >= el.offsetTop - 300) {
                    setActiveSection(section);
                    break;
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        // Initial check
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const roles = ["Full Stack Developer", "AI/ML Enthusiast", "Python Programmer"];
    const formRef = useRef();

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
            github: "https://github.com/Shaikhfathima05/ChatBot",
            demo: "https://github.com/Shaikhfathima05/ChatBot",
            features: ["NLP Integration", "Flask REST API", "Responsive UI"]
        },
        {
            title: "HerSupport Hub",
            description: "A women's health platform featuring menstrual tracking, AI counselling, SOS support, and ML-based cycle prediction.",
            tech: ["React.js", "Node.js", "MongoDB", "TensorFlow.js", "Twilio"],
            github: "https://github.com/Shaikhfathima05/HerSupport-Hub",
            demo: "https://her-support-hub-bnpu.vercel.app",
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
        setIsSubmitting(true);
        setSubmitStatus(null);

        // Using placeholder environment variables - user will need to set these in .env
        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_placeholder';
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_placeholder';
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'public_key_placeholder';

        emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
            .then((result) => {
                console.log('Email sent:', result.text);
                setSubmitStatus('success');
                setFormData({ name: '', email: '', message: '' });
                formRef.current.reset();
            }, (error) => {
                console.error('Email error:', error.text);
                setSubmitStatus('error');
            })
            .finally(() => {
                setIsSubmitting(false);
                setTimeout(() => setSubmitStatus(null), 5000);
            });
    };

    return (
        <div className="bg-black text-white min-h-screen selection:bg-gold/30 selection:text-gold">
            <AnimatePresence>
                {isLoading && (
                    <motion.div 
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl md:text-6xl font-bold gold-text-gradient tracking-widest uppercase italic"
                        >
                            Bi Bi Fathima
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div className="fixed top-0 left-0 right-0 h-1 bg-[#d4af37] origin-left z-[60] shadow-[0_0_10px_#d4af37]" style={{ scaleX }} />

            {/* Navigation */}
            <nav className={`fixed top-0 w-full z-50 border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl shadow-lg' : 'glass'}`}>
                <div className="text-2xl font-bold gold-text-gradient tracking-tighter">Bi Bi Fathima</div>
                <div className="hidden md:flex gap-10 text-[13px] font-bold tracking-widest uppercase text-white/70">
                    {['home', 'about', 'projects', 'skills', 'certifications', 'contact'].map((item) => (
                        <a 
                            key={item}
                            href={`#${item}`} 
                            className={`relative hover:text-[#d4af37] transition-colors py-1 group ${activeSection === item ? 'text-[#d4af37]' : ''}`}
                        >
                            {item}
                            <span className={`absolute -bottom-1 left-0 h-[2px] bg-[#d4af37] transition-all duration-300 ${activeSection === item ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                        </a>
                    ))}
                </div>
                <button 
                    className="md:hidden text-[#d4af37] z-[60]"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[45] bg-black/95 backdrop-blur-3xl flex flex-col items-center justify-center gap-8 md:hidden pt-20"
                    >
                        {['home', 'about', 'projects', 'skills', 'certifications', 'contact'].map((item) => (
                            <a 
                                key={item}
                                href={`#${item}`} 
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`text-2xl font-bold uppercase tracking-widest transition-colors ${activeSection === item ? 'text-[#d4af37]' : 'text-white/70 hover:text-[#d4af37]'}`}
                            >
                                {item}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hero Section */}
            <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden px-6">
                <div className="absolute top-1/4 -left-20 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[150px] animate-pulse"></div>
                <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-gold/10 rounded-full blur-[150px] animate-pulse delay-1000"></div>
                <GridPattern width={60} height={60} />

                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 text-center md:text-left"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-gold text-gold text-xs font-bold uppercase tracking-widest mb-8 border border-gold/20">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
                            </span>
                            Aspiring Full Stack Developer
                        </div>

                        <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold mb-6 leading-tight tracking-tight">
                            Bi Bi <br />
                            <span className="gold-text-gradient">Fathima</span>
                        </h1>

                        <div className="text-xl sm:text-2xl md:text-4xl font-semibold mb-12 min-h-[48px] flex items-center whitespace-nowrap">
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
                    </motion.div>

                    <div className="flex-1 relative animate-float mt-12 md:mt-0">
                        <div className="relative mx-auto w-64 h-64 sm:w-72 sm:h-72 md:w-[450px] md:h-[450px]">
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
                            <BorderBeam bgColor="transparent" beamColor="#d4af37" className="rounded-[40px] shadow-[0_0_40px_rgba(212,175,55,0.3)] w-full h-full">
                                <div className="relative w-full h-full p-4 glass-gold">
                                    <div className="absolute inset-0 bg-gold/10 mix-blend-overlay"></div>
                                    <img
                                        src="/my-pic.jpeg"
                                        alt="Bi Bi Fathima"
                                        className="w-full h-full object-cover rounded-[30px]"
                                    />
                                </div>
                            </BorderBeam>
                        </div>
                        <div className="mt-8 mx-auto w-fit glass-gold p-6 rounded-3xl border border-gold/20 backdrop-blur-xl text-center shadow-[0_10px_30px_rgba(212,175,55,0.1)]">
                            <div className="text-gold font-bold text-3xl">Grade 8.71</div>
                            <div className="text-white/50 text-xs font-semibold uppercase tracking-widest mt-1">Current CGPA</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About & Education */}
            <section id="about" className="py-16 md:py-24 px-4 md:px-6 relative">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 md:gap-20">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-1 bg-[#d4af37]"></div>
                                <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter italic">About <span className="text-[#d4af37]">Me</span></h2>
                            </div>
                            <div className="space-y-6 text-white/70 text-lg leading-relaxed">
                                <p>
                                    I am a dedicated Computer Science student at Shridevi Institute of Engineering and Technology, driven by a fascination for how technology can solve complex real-world problems.
                                </p>
                                <p>
                                    My journey in development began with Python and has evolved into a passion for Full Stack development and Machine Learning. I enjoy the challenge of bridging the gap between sophisticated backends and intuitive user interfaces.
                                </p>
                                <div className="grid grid-cols-2 gap-6 mt-12">
                                    <div className="glass p-6 rounded-2xl border-l-4 border-[#d4af37]">
                                        <div className="text-[#d4af37] font-bold text-3xl mb-1"><NumberTicker value="2+" /></div>
                                        <div className="text-xs font-bold uppercase text-white/40">Projects Completed</div>
                                    </div>
                                    <div className="glass p-6 rounded-2xl border-l-4 border-[#d4af37]">
                                        <div className="text-[#d4af37] font-bold text-3xl mb-1"><NumberTicker value="4+" /></div>
                                        <div className="text-xs font-bold uppercase text-white/40">Core Languages</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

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
            <section id="projects" className="py-16 md:py-24 px-4 md:px-6 bg-white/[0.01]">
                <div className="max-w-7xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center mb-20"
                    >
                        <h2 className="text-5xl font-bold text-center mb-6">Featured <span className="gold-text-gradient">Projects</span></h2>
                        <p className="text-white/50 text-center max-w-xl italic">Recent work blending creative design with functional engineering.</p>
                    </motion.div>

                    <div className="grid lg:grid-cols-2 gap-12">
                        {projects.map((project, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: i * 0.2 }}
                                className="h-full"
                            >
                                <MagicCard>
                                    <div
                                        style={{
                                            background: 'linear-gradient(135deg, #1c2333, #0f1624)',
                                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
                                        }}
                                        className="group rounded-[inherit] p-10 relative overflow-hidden flex flex-col h-full hover:-translate-y-[6px] transition-all duration-300 border border-white/10"
                                    >
                                        <div className="absolute top-0 right-0 p-8 text-[#d4af37]/10 group-hover:text-[#d4af37]/20 transition-colors">
                                            <Briefcase size={80} />
                                        </div>

                                        <div className="relative z-10 flex-grow">
                                            <h3 className="text-3xl font-bold mb-6 text-white group-hover:text-[#d4af37] transition-colors">{project.title}</h3>
                                            <div className="flex flex-wrap gap-2 mb-8">
                                                {project.tech.map((t, ti) => {
                                                    const colors = [
                                                        'bg-blue-500/10 text-blue-400 border-blue-500/20',
                                                        'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                                                        'bg-purple-500/10 text-purple-400 border-purple-500/20',
                                                        'bg-orange-500/10 text-orange-400 border-orange-500/20',
                                                        'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                                    ];
                                                    const colorClass = colors[ti % colors.length];
                                                    return (
                                                        <span
                                                            key={ti}
                                                            className={`text-[10px] uppercase font-bold tracking-widest px-3 py-1 border border-white/10 rounded-full transition-all backdrop-blur-md ${colorClass} hover:border-[#d4af37]/30 hover:scale-105`}
                                                        >
                                                            {t}
                                                        </span>
                                                    );
                                                })}
                                            </div>
                                            <p className="text-white/70 text-lg mb-8 leading-relaxed">
                                                {project.description}
                                            </p>
                                            <ul className="space-y-3 mb-12">
                                                {project.features.map((f, fi) => (
                                                    <li key={fi} className="flex items-center gap-3 text-sm font-semibold text-white/60">
                                                        <div className="w-1.5 h-1.5 bg-[#d4af37] rounded-full shadow-[0_0_5px_rgba(212,175,55,0.5)]"></div>
                                                        {f}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="relative z-10 flex gap-4">
                                            <a
                                                href={project.demo} 
                                                target="_blank" rel="noopener noreferrer"
                                                className="flex-1 py-4 bg-white/5 text-white border border-white/10 rounded-2xl flex items-center justify-center gap-2 hover:bg-[#d4af37] hover:text-black hover:border-transparent transition-all duration-300 font-bold"
                                            >
                                                <ExternalLink size={20} /> Live Demo
                                            </a>
                                            <a
                                                href={project.github}
                                                target="_blank" rel="noopener noreferrer"
                                                className="flex-1 py-4 bg-[#1a1a1a] text-[#d4af37] border border-[#d4af37]/20 rounded-2xl flex items-center justify-center gap-2 hover:bg-[#d4af37] hover:text-black hover:border-transparent transition-all duration-300 font-bold"
                                            >
                                                <Github size={20} /> GitHub
                                            </a>
                                        </div>
                                    </div>
                                </MagicCard>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="py-16 md:py-24 px-4 md:px-6">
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
            <section id="contact" className="py-16 md:py-24 px-4 md:px-6 bg-white/[0.01]">
                <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
                        <div>
                            <h2 className="text-5xl font-bold mb-8 italic leading-tight">Let's Build Something <br /><span className="gold-text-gradient underline decoration-gold/30 underline-offset-8">Incredible</span></h2>
                            <p className="text-white/60 text-lg mb-12 max-w-md italic">
                                Currently open to internship opportunities and collaborations in Full Stack Development and AI/ML projects.
                            </p>

                            <div className="space-y-10">
                                <a href="mailto:shaikhfathima0943@gmail.com" className="flex gap-6 items-center group cursor-pointer">
                                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-gold border border-white/10 group-hover:bg-gold group-hover:text-black transition-all duration-500">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <div className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Email Me</div>
                                        <div className="text-xl font-bold group-hover:text-gold transition-colors">shaikhfathima0943@gmail.com</div>
                                    </div>
                                </a>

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
                            <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">Your Name</label>
                                    <input
                                        type="text"
                                        name="from_name"
                                        placeholder="Enter your name"
                                        className="w-full bg-white border border-[#e0e0e0] rounded-2xl p-5 outline-none focus:border-[#d4af37] focus:ring-4 focus:ring-[#d4af37]/10 transition-all text-[#1a1a1a] font-medium placeholder:text-gray-400"
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">Email Address</label>
                                    <input
                                        type="email"
                                        name="reply_to"
                                        placeholder="example@gmail.com"
                                        className="w-full bg-white border border-[#e0e0e0] rounded-2xl p-5 outline-none focus:border-[#d4af37] focus:ring-4 focus:ring-[#d4af37]/10 transition-all text-[#1a1a1a] font-medium placeholder:text-gray-400"
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">Message</label>
                                    <textarea
                                        name="message"
                                        rows="4"
                                        placeholder="How can I help you?"
                                        className="w-full bg-white border border-[#e0e0e0] rounded-2xl p-5 outline-none focus:border-[#d4af37] focus:ring-4 focus:ring-[#d4af37]/10 transition-all text-[#1a1a1a] font-medium resize-none placeholder:text-gray-400"
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`w-full py-5 rounded-2xl flex items-center justify-center gap-3 font-bold transition-all duration-300 shadow-xl ${
                                        isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 
                                        submitStatus === 'success' ? 'bg-green-500 text-white' : 
                                        submitStatus === 'error' ? 'bg-red-500 text-white' :
                                        'bg-[#d4af37] text-black hover:bg-[#f5e08a] hover:-translate-y-1'
                                    }`}
                                >
                                    {isSubmitting ? (
                                        <div className="w-6 h-6 border-4 border-black/20 border-t-black rounded-full animate-spin"></div>
                                    ) : submitStatus === 'success' ? (
                                        <>Done! Message Sent</>
                                    ) : submitStatus === 'error' ? (
                                        <>Error! Try Again</>
                                    ) : (
                                        <><Send size={20} /> Send Message</>
                                    )}
                                </button>
                                
                                {submitStatus === 'success' && (
                                    <motion.p 
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-green-600 text-center font-bold text-sm"
                                    >
                                        I'll get back to you as soon as possible!
                                    </motion.p>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 bg-[#0a0a0a] border-t border-white/5 relative z-10">
                <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-2xl font-bold gold-text-gradient tracking-tighter">Bi Bi Fathima</div>
                    <div className="flex gap-6">
                        <a href="https://github.com/Shaikhfathima05" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#d4af37] transition-colors"><Github size={24} /></a>
                        <a href="https://www.linkedin.com/in/shaikh-fathima-1114b8261" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#d4af37] transition-colors"><Linkedin size={24} /></a>
                        <a href="mailto:shaikhfathima0943@gmail.com" className="text-white/40 hover:text-[#d4af37] transition-colors"><Mail size={24} /></a>
                    </div>
                    <div className="text-white/40 text-sm">
                        &copy; 2024 Bi Bi Fathima. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Portfolio;
