import React from 'react';

const About: React.FC = () => {
  const founders = [
    { name: 'Enes Can Adil', role: 'System Architect and Full Stack Developer' },
    { name: 'Zeynep Demir', role: 'Frontend Developer' },
    { name: 'Furkan Soylu', role: 'Lab Designer and Database Developer' },
    { name: 'Birsen Baykal', role: 'Lab Designer' },
    { name: 'Kübra Ötegeçeli', role: 'Editor' }
  ];

  const techStack = [
    { name: 'React', icon: 'fa-brands fa-react', color: 'text-cyan-400' },
    { name: 'Python', icon: 'fa-brands fa-python', color: 'text-yellow-400' },
    { name: 'Docker', icon: 'fa-brands fa-docker', color: 'text-blue-500' },
    { name: 'Firebase', icon: 'fa-solid fa-fire', color: 'text-orange-500' },
    { name: 'Cloudflare', icon: 'fa-brands fa-cloudflare', color: 'text-orange-500' },
    { name: 'Amazon AWS', icon: 'fa-brands fa-aws', color: 'text-orange-500' },
  ];

  return (
    <div className="max-w-6xl mx-auto py-16 px-6 space-y-20">
      
      {/* Giriş Kısmı */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white tracking-tight">
          About Us
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed text-base">
          At CyberLab, our mission is to combine theoretical knowledge in the field of cybersecurity with practical skills, preparing future experts for real-world scenarios.
        </p>
      </div>

      {/* Kurucular */}
      <section>
        <h2 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
          <span className="w-8 h-[1px] bg-cyber-primary"></span>
          Founding Team
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {founders.map((founder, idx) => (
            <div key={idx} className="bg-cyber-card border border-white/5 p-6 rounded-xl hover:border-white/20 transition-all">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-cyber-primary font-bold mb-4">
                {founder.name.charAt(0)}
              </div>
              <h3 className="text-sm font-bold text-white">{founder.name}</h3>
              <p className="text-[11px] text-cyber-muted uppercase tracking-wider mt-1">{founder.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Katılımcılar - Sade Panel */}
      <section>
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
          <span className="w-8 h-[1px] bg-cyber-secondary"></span>
          Participants
        </h2>
        <div className="bg-cyber-card border border-white/5 p-8 rounded-xl">
          <p className="text-sm text-gray-400 italic">
            Participant list will be published here after system updates. 
            We thank all community members who have contributed.
          </p>
        </div>
      </section>

      {/* Teknoloji Stack */}
      <section className="pb-10">
        <h2 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
          <span className="w-8 h-[1px] bg-green-500"></span>
          Technology Stack
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {techStack.map((tech, idx) => (
            <div key={idx} className="flex items-center gap-4 p-4 bg-white/[0.02] border border-white/5 rounded-lg">
              <i className={`${tech.icon} ${tech.color} text-2xl`}></i>
              <span className="text-sm font-medium text-gray-300">{tech.name}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;