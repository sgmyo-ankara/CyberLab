import React from 'react';
import { useNavigate } from 'react-router-dom';
import Snowfall from 'react-snowfall';

const Landing: React.FC = () => {
    const navigate = useNavigate();
    return (
        <>
            <Snowfall
                color="#ffffff"
                snowflakeCount={160}
                radius={[0.5, 3]}
                speed={[0.5, 1.0]}
                wind={[-0.2, 0.5]}
                style={{
                    position: 'fixed',
                    width: '100vw',
                    height: '100vh',
                    zIndex: 2,
                    opacity: 0.4
                }}
            />
            <div className="min-h-screen bg-cyber-dark text-white overflow-hidden relative">

                <div className="absolute inset-0 overflow-hidden pointer-events-none z-1">
                    <div className="absolute top-[-10%] left-[-20%] w-[600px] h-[600px] bg-cyber-primary/10 rounded-full blur-[120px] animate-pulse"></div>
                    <div className="absolute bottom-[0%] right-[-10%] w-[500px] h-[500px] bg-cyber-secondary/5 rounded-full blur-[150px]"></div>

                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_4px,3px_100%] pointer-events-none"></div>
                </div>

                <nav className="relative z-50 flex items-center justify-between px-10 py-8 max-w-7xl mx-auto">
                    <div className="flex items-center gap-2">
                        <img
                            src="/logo.png"
                            alt="CyberLab Logo"
                            className="h-10 w-10 object-contain"
                        />
                        <div className="h-6 w-[1px] bg-white/20 mx-2"></div>
                        <span className="font-black text-xl tracking-tighter uppercase">
                            Cyber<span className="text-cyber-primary">Lab</span>
                        </span>
                    </div>
                    <div className="flex items-center gap-8">
                        <button
                            onClick={() => navigate('/login')}
                            className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
                        >
                            Login
                        </button>
                        <button
                            onClick={() => navigate('/signup')}
                            className="px-6 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-cyber-primary hover:text-cyber-dark transition-all duration-300 shadow-[0_0_20px_rgba(0,243,255,0)] hover:shadow-[0_0_20px_rgba(0,243,255,0.3)]"
                        >
                            Sign Up
                        </button>
                    </div>
                </nav>

                <section className="relative z-10 max-w-7xl mx-auto px-6 pt-1 pb-32 flex flex-col items-center text-center">

                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-md mb-12 animate-in slide-in-from-top-4 duration-1000">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-primary"></span>
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">
                            System_Status: <span className="text-cyber-primary">Operational</span>
                        </span>
                    </div>

                    <div className="relative mb-12">
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.85] animate-in zoom-in-95 duration-700">
                            THE NEXT <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary via-white to-white/10">EVOLUTION</span> <br />
                            OF CYBER LABS
                        </h1>
                        <p className="mt-8 text-gray-500 max-w-2xl mx-auto text-sm md:text-base font-medium italic leading-relaxed">
                            Prepare for the frontline. Deploy isolated cloud environments, tackle real-world vulnerabilities, and master the defensive arts in our high-fidelity academy.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        <button
                            onClick={() => navigate('/signup')}
                            className="group relative px-12 py-5 bg-cyber-primary text-cyber-dark font-black rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(0,243,255,0.2)]"
                        >
                            <span className="relative z-10 uppercase tracking-[0.2em] text-xs">Initialize Mission</span>
                            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
                        </button>
                        <button
                            onClick={() => navigate('/about')}
                            className="px-12 py-5 bg-white/[0.03] border border-white/10 text-white font-black rounded-2xl hover:bg-white/5 transition-all uppercase tracking-[0.2em] text-[11px] backdrop-blur-sm"
                        >
                            Read Briefing
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-40 w-full text-left">
                        {[
                            { icon: 'fa-microchip', label: 'Cloud Infrastructure', title: 'Isolated Sandbox', desc: 'Deploy personal, ephemeral instances with one click. Pure practice, no risk.' },
                            { icon: 'fa-code-branch', label: 'Curated Content', title: 'Guided Academy', desc: 'Learn Web Application Security the best way possible.' },
                            { icon: 'fa-terminal', label: 'Competitive', title: 'Elite Leaderboard', desc: 'Prove your skills, capture flags, and climb the global operative ranks.' }
                        ].map((item, idx) => (
                            <div
                                key={idx}
                                className="group p-10 bg-white/[0.01] border border-white/5 rounded-[2.5rem] hover:bg-white/[0.03] hover:border-cyber-primary/20 transition-all duration-500 relative overflow-hidden backdrop-blur-sm"
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-700">
                                    <i className={`fa-solid ${item.icon} text-8xl text-white`}></i>
                                </div>

                                <span className="text-[9px] font-black text-cyber-primary uppercase tracking-[0.3em] block mb-4">{item.label}</span>
                                <h3 className="text-xl font-bold text-white mb-4 italic uppercase tracking-tight">{item.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed font-medium italic">{item.desc}</p>

                                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-cyber-primary transition-all duration-500 group-hover:w-full"></div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </>
    );
};

export default Landing;