import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Instagram, 
  Mail, 
  MapPin, 
  Menu, 
  MessageSquare, 
  Plus, 
  X, 
  ArrowUpRight,
  PartyPopper,
  Globe,
  Play,
  Calendar,
  Clock,
  CheckCircle2,
  Sparkles,
  Users
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/60 backdrop-blur-lg py-3 shadow-sm border-b border-black/5' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-yellow rounded-xl flex items-center justify-center shadow-lg shadow-brand-yellow/20">
            <PartyPopper className="text-white w-6 h-6 fill-white" />
          </div>
          <span className={`text-xl font-black tracking-tighter uppercase ${isScrolled ? 'text-brand-dark' : 'text-brand-dark'}`}>SpaceFlow</span>
        </div>

        <div className="hidden md:flex items-center gap-10 font-bold text-sm text-brand-dark/70 uppercase tracking-wider">
          <a href="#portfolio" className="hover:text-brand-teal transition-colors">Portfolio</a>
          <a href="#features" className="hover:text-brand-teal transition-colors">Service</a>
          <a href="#schedule" className="hover:text-brand-teal transition-colors">Schedule</a>
          <a href="#inquiry" className="px-6 py-2.5 bg-brand-dark text-white rounded-full font-bold hover:bg-brand-teal transition-all">
            Inquiry
          </a>
        </div>

        <button className="md:hidden text-brand-dark" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl shadow-xl p-6 flex flex-col gap-4 md:hidden"
          >
            <a href="#portfolio" className="text-lg font-bold text-brand-dark" onClick={() => setIsMobileMenuOpen(false)}>Portfolio</a>
            <a href="#features" className="text-lg font-bold text-brand-dark" onClick={() => setIsMobileMenuOpen(false)}>Service</a>
            <a href="#schedule" className="text-lg font-bold text-brand-dark" onClick={() => setIsMobileMenuOpen(false)}>Schedule</a>
            <a href="#inquiry" className="w-full py-4 bg-brand-teal text-white rounded-xl font-bold text-center" onClick={() => setIsMobileMenuOpen(false)}>
              Inquiry
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Split */}
      <div className="absolute inset-0 z-0 flex">
        <div className="w-1/2 h-full bg-brand-yellow" />
        <div className="w-1/2 h-full bg-brand-teal" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="bg-white rounded-[40px] p-8 md:p-16 shadow-2xl flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-10 relative"
          >
            {/* Circular Element Inspired by Image */}
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-brand-light border-[12px] border-white shadow-inner flex items-center justify-center relative overflow-hidden">
               <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-teal to-transparent" />
               <PartyPopper className="w-32 h-32 text-brand-yellow/20 absolute" />
               <div className="relative z-10 flex flex-col items-center">
                  <span className="text-brand-teal font-black text-5xl md:text-6xl italic">SPACE</span>
                  <span className="text-brand-dark/30 font-bold text-sm tracking-[0.3em] mt-2">FLOW</span>
               </div>
            </div>
            {/* Floating Pills/Elements */}
            <motion.div animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="absolute -top-4 -right-4 w-14 h-14 bg-brand-yellow rounded-2xl shadow-lg border-4 border-white flex items-center justify-center">
              <Sparkles className="text-white w-6 h-6 fill-white" />
            </motion.div>
            <motion.div animate={{ y: [0, 10, 0], rotate: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute bottom-10 -left-6 w-12 h-12 bg-brand-teal rounded-full shadow-lg border-4 border-white flex items-center justify-center">
              <PartyPopper className="text-white w-5 h-5" />
            </motion.div>
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2.5 }} className="absolute top-1/2 -right-10 w-8 h-8 bg-brand-dark rounded-full shadow-lg border-4 border-white" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <span className="text-brand-teal font-black tracking-widest uppercase text-xs mb-4 block">Popup Event Agency</span>
            <h1 className="text-4xl md:text-7xl font-black text-brand-dark leading-[1.1] mb-6 tracking-tighter">
              하루한번, <br className="md:hidden" />
              <span className="text-brand-teal">브랜드를 위한</span> <br className="md:hidden" /> 특별한 경험
            </h1>
            <p className="max-w-xl mx-auto text-brand-dark/50 text-lg mb-10 font-medium leading-relaxed">
              스페이스플로우는 브랜드의 가치를 오프라인 공간에 담아냅니다.<br />
              기획부터 운영까지, 당신의 브랜드가 빛나는 순간을 함께합니다.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#inquiry" className="w-full sm:w-auto px-10 py-4 bg-brand-yellow text-brand-dark font-black rounded-full hover:shadow-lg transition-all transform hover:-translate-y-1 text-center">
                상담 신청하기
              </a>
              <a href="#portfolio" className="w-full sm:w-auto px-10 py-4 bg-brand-dark text-white font-black rounded-full hover:shadow-lg transition-all transform hover:-translate-y-1 text-center">
                포트폴리오 보기
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-yellow font-black tracking-widest uppercase text-xs mb-2 block">Review</span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark">스페이스플로우 <br className="md:hidden" /> 생생 체험기</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative rounded-[32px] overflow-hidden group aspect-video">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Review 1" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all flex items-center justify-center">
              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-transform">
                <Play className="text-brand-teal fill-brand-teal ml-1" />
              </div>
            </div>
            <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 backdrop-blur rounded-2xl">
              <p className="text-brand-dark font-bold text-sm">"브랜드 이미지가 완전히 새로워졌어요. 최고의 파트너입니다!"</p>
              <p className="text-brand-teal text-xs font-bold mt-1">- 패션 브랜드 A사 담당자</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="bg-brand-yellow/10 p-8 rounded-[32px] flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
               <div className="w-20 h-20 rounded-2xl bg-white shadow-md flex-shrink-0 overflow-hidden">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Kim&mouth=smile" className="w-full h-full" alt="User" referrerPolicy="no-referrer" />
               </div>
               <div>
                  <p className="text-brand-dark font-bold leading-snug mb-3 text-sm md:text-base">"기획 단계부터 운영까지 세심한 배려에 감동했습니다. 다음 팝업도 무조건 여기서 할 거예요."</p>
                  <p className="text-brand-dark/40 text-sm font-bold">마케팅 매니저 <br className="md:hidden" /> 김ㅇㅇ님</p>
               </div>
            </div>
            <div className="bg-brand-teal/10 p-8 rounded-[32px] flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
               <div className="w-20 h-20 rounded-2xl bg-white shadow-md flex-shrink-0 overflow-hidden">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Lee&mood=happy" className="w-full h-full" alt="User" referrerPolicy="no-referrer" />
               </div>
               <div>
                  <p className="text-brand-dark font-bold leading-snug mb-3 text-sm md:text-base">"복잡한 인허가 문제부터 현장 관리까지 완벽했습니다. 덕분에 성공적으로 런칭했습니다."</p>
                  <p className="text-brand-dark/40 text-sm font-bold">테크 스타트업 대표 <br className="md:hidden" /> 이ㅇㅇ님</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { title: "맞춤형 기획", desc: <>브랜드 아이덴티티를 분석하여 <br className="md:hidden" /> 최적의 컨셉을 제안합니다.</>, icon: <Sparkles />, color: "bg-brand-dark" },
    { title: "운영 및 관리", desc: <>현장 스태프 교육부터 안전 관리까지 <br className="md:hidden" /> 완벽하게 책임집니다.</>, icon: <Users />, color: "bg-brand-yellow" },
    { title: "데이터 분석", desc: <>방문객 데이터 분석을 통해 <br className="md:hidden" /> 마케팅 인사이트를 제공합니다.</>, icon: <Globe />, color: "bg-brand-teal" },
  ];

  return (
    <section id="features" className="py-0 scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-3">
        {features.map((f, i) => (
          <div key={i} className={`${f.color} p-12 md:p-16 lg:p-20 text-white flex flex-col md:flex-row lg:flex-col items-center md:justify-center lg:items-center text-center md:text-left lg:text-center gap-8 md:gap-12 lg:gap-0`}>
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-8 md:mb-0 lg:mb-8 flex-shrink-0">
              {React.cloneElement(f.icon as React.ReactElement, { size: 32 })}
            </div>
            <div className="flex flex-col items-center md:items-start lg:items-center">
              <h3 className="text-2xl font-black mb-4">{f.title}</h3>
              <p className="text-white/70 font-medium leading-relaxed md:max-w-sm lg:max-w-none">{f.desc}</p>
              <button className="mt-8 flex items-center gap-2 text-sm font-bold hover:gap-4 transition-all">
                자세히 보기 <ChevronRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Portfolio = () => {
  const items = [
    { title: "연령대별 팝업 트렌드 알아보기", date: "2026.03.01", image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&q=80&w=400" },
    { title: <>성공적인 팝업 스토어를 <br className="md:hidden" /> 위한 5가지 팁</>, alt: "성공적인 팝업 스토어를 위한 5가지 팁", date: "2026.02.25", image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=400" },
    { title: <>오프라인 공간이 <br className="md:hidden" /> 브랜드에 미치는 영향</>, alt: "오프라인 공간이 브랜드에 미치는 영향", date: "2026.02.18", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400" },
  ];

  return (
    <section id="portfolio" className="py-24 bg-brand-light scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-teal font-black tracking-widest uppercase text-xs mb-2 block">Portfolio & Column</span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark">알고 가자! <br className="md:hidden" /> 스페이스플로우 인사이트</h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ x: 10 }}
              className="bg-white p-4 rounded-3xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-6 cursor-pointer border border-transparent hover:border-brand-teal/20 transition-all"
            >
              <img src={item.image} className="w-full md:w-48 h-32 object-cover rounded-2xl" alt={typeof item.title === 'string' ? item.title : (item as any).alt} referrerPolicy="no-referrer" />
              <div className="flex-grow w-full text-left md:text-left">
                <h3 className="text-xl font-black text-brand-dark mb-2">{item.title}</h3>
                <p className="text-brand-dark/40 text-sm font-bold">{item.date}</p>
              </div>
              <div className="hidden md:block p-4">
                <ArrowUpRight className="text-brand-teal" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Schedule = () => {
  const events = [
    { date: "03.15", title: "네오 서울 팝업", location: "강남역 11번 출구", status: "완료" },
    { date: "03.22", title: "퓨처 테크 엑스포", location: "코엑스 B홀", status: "진행중" },
    { date: "04.05", title: "미니멀 패션 위크", location: "성수동 연무장길", status: "예정" },
  ];

  return (
    <section id="schedule" className="py-24 bg-white scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-6">
          <h2 className="text-4xl md:text-5xl font-black text-brand-dark leading-tight">
            <span className="md:hidden lg:inline">지금 바로 확인하는</span>
            <span className="hidden md:inline lg:hidden">지금바로 확인하는</span>
            <br />
            <span className="text-brand-teal">
              <span className="md:hidden lg:inline">팝업 스케줄</span>
              <span className="hidden md:inline lg:hidden">팝업스케줄</span>
            </span>
          </h2>
          <div className="space-y-2">
            <p className="text-brand-dark/40 font-bold md:hidden lg:block">실시간으로 업데이트되는 <br className="md:hidden" /> 행사 일정을 확인하세요.</p>
            <p className="text-brand-dark/40 font-bold hidden md:block lg:hidden">실시간으로 업데이트되는 행사 일정을 확인하세요.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((e, i) => (
            <div key={i} className="bg-brand-light p-8 rounded-[40px] border border-black/5 hover:border-brand-teal/30 transition-all group flex flex-col h-full">
              <div className="flex justify-between md:justify-start md:gap-4 lg:gap-8 items-start mb-6">
                <span className={`text-4xl font-black italic ${e.status === '완료' ? 'text-brand-teal/30' : 'text-brand-teal'}`}>{e.date}</span>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mt-2 flex-shrink-0 ${
                  e.status === '진행중' ? 'bg-brand-teal text-white' : 
                  e.status === '완료' ? 'bg-brand-dark/5 text-brand-dark/20 line-through' : 
                  'bg-brand-dark/10 text-brand-dark/40'
                }`}>
                  {e.status}
                </span>
              </div>
              <h3 className={`text-2xl md:text-lg lg:text-2xl font-black mb-4 transition-colors truncate ${e.status === '완료' ? 'text-brand-dark/20' : 'text-brand-dark group-hover:text-brand-teal'}`}>
                {e.title}
              </h3>
              <div className={`mt-auto flex items-center gap-2 text-xs lg:text-sm font-bold p-3 rounded-xl bg-white/50 ${e.status === '완료' ? 'text-brand-dark/10' : 'text-brand-dark/40'}`}>
                <MapPin size={14} className="flex-shrink-0" />
                <span className="truncate">{e.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const InquiryForm = () => {
  const [formData, setFormData] = useState({ eventType: '', budget: '', date: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ eventType: '', budget: '', date: '', email: '', message: '' });
      } else setStatus('error');
    } catch (err) { setStatus('error'); }
  };

  return (
    <section id="inquiry" className="py-24 bg-brand-dark scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-[48px] p-8 md:p-16 shadow-2xl">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-black text-brand-dark mb-4">맞춤형 상담 신청하기</h2>
            <p className="text-brand-dark/40 font-bold">전문가 팀이 당신의 브랜드를 위한 <br className="md:hidden" /> 최적의 솔루션을 제안합니다.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-brand-dark/30">행사 유형</label>
                <select required value={formData.eventType} onChange={(e) => setFormData({...formData, eventType: e.target.value})} className="w-full bg-brand-light border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-teal outline-none transition-all font-bold">
                  <option value="">유형 선택</option>
                  <option value="fashion">패션 팝업</option>
                  <option value="tech">테크 런칭</option>
                  <option value="f&b">F&B 페스티벌</option>
                  <option value="other">기타</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-brand-dark/30">예산 범위</label>
                <select required value={formData.budget} onChange={(e) => setFormData({...formData, budget: e.target.value})} className="w-full bg-brand-light border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-teal outline-none transition-all font-bold">
                  <option value="">예산 선택</option>
                  <option value="1-3">1,000만원 - 3,000만원</option>
                  <option value="3-5">3,000만원 - 5,000만원</option>
                  <option value="5-10">5,000만원 - 1억원</option>
                  <option value="10+">1억원 이상</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-brand-dark/30">희망 일자</label>
                <input type="date" required value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} className="w-full bg-brand-light border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-teal outline-none transition-all font-bold" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-brand-dark/30">이메일 주소</label>
                <input type="email" placeholder="example@email.com" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-brand-light border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-teal outline-none transition-all font-bold" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-brand-dark/30">문의 내용</label>
              <textarea rows={4} placeholder="브랜드에 대해 알려주세요..." value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full bg-brand-light border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-teal outline-none transition-all font-bold resize-none" />
            </div>
            <button type="submit" disabled={status === 'loading'} className="w-full py-5 bg-brand-teal text-white rounded-2xl font-black text-lg uppercase tracking-widest hover:bg-brand-dark transition-all disabled:opacity-50 shadow-lg shadow-brand-teal/20">
              {status === 'loading' ? '전송 중...' : status === 'success' ? '전송 완료!' : '상담 신청하기'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white py-12 border-t border-black/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-brand-yellow rounded-xl flex items-center justify-center">
              <PartyPopper className="text-white w-5 h-5 fill-white" />
            </div>
            <span className="text-lg font-black tracking-tighter uppercase">SpaceFlow</span>
          </div>
          
          <div className="flex gap-8 text-xs font-black uppercase tracking-widest text-brand-dark/40">
            <a href="#" className="hover:text-brand-teal transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-teal transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-teal transition-colors">Contact</a>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center text-brand-dark/30 hover:bg-brand-teal hover:text-white transition-all cursor-pointer">
              <Instagram size={18} />
            </div>
            <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center text-brand-dark/30 hover:bg-brand-teal hover:text-white transition-all cursor-pointer">
              <Globe size={18} />
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-black/5 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-dark/20">
            &copy; 2023 SpaceFlow. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Testimonials />
      <Features />
      <Portfolio />
      <Schedule />
      <InquiryForm />
      <Footer />
      
      <motion.a 
        href="#inquiry"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-brand-teal text-white rounded-full flex items-center justify-center shadow-2xl"
      >
        <MessageSquare fill="white" />
      </motion.a>
    </div>
  );
}
