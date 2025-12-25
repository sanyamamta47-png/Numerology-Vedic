import React, { useState, useRef } from 'react';
import { 
  Calendar, 
  User, 
  Sun, 
  Moon, 
  Star, 
  Printer, 
  AlertCircle, 
  CheckCircle2, 
  Zap,
  Info,
  Gem,
  Sparkles,
  FileText,
  Briefcase,
  Heart,
  Coins,
  Activity,
  Compass,
  TrendingUp,
  TrendingDown,
  RefreshCw
} from 'lucide-react';

/**
 * VEDIC NUMEROLOGY CONSTANTS & DATA
 */
const CHALDEAN_TABLE = {
  a: 1, i: 1, j: 1, q: 1, y: 1,
  b: 2, k: 2, r: 2,
  c: 3, g: 3, l: 3, s: 3,
  d: 4, m: 4, t: 4,
  e: 5, h: 5, n: 5, x: 5,
  u: 6, v: 6, w: 6,
  o: 7, z: 7,
  f: 8, p: 8
};

const PLANETS = {
  1: { name: "Sun (Surya)", attribute: "Leadership, Ego, Authority, Soul", stone: "Ruby", deity: "Lord Rama", color: "Gold/Saffron" },
  2: { name: "Moon (Chandra)", attribute: "Emotions, Intuition, Peace, Mind", stone: "Pearl", deity: "Lord Krishna", color: "White/Silver" },
  3: { name: "Jupiter (Guru)", attribute: "Wisdom, Wealth, Expansion, Guru", stone: "Yellow Sapphire", deity: "Lord Vishnu", color: "Yellow/Gold" },
  4: { name: "Rahu (Dragon's Head)", attribute: "Ambition, Innovation, Maya, Success", stone: "Hessonite", deity: "Goddess Durga", color: "Smoke Grey" },
  5: { name: "Mercury (Budh)", attribute: "Speech, Business, Intellect, Logic", stone: "Emerald", deity: "Lord Ganesha", color: "Green" },
  6: { name: "Venus (Shukra)", attribute: "Love, Luxury, Arts, Beauty", stone: "Diamond/Zircon", deity: "Goddess Lakshmi", color: "Pink/White" },
  7: { name: "Ketu (Dragon's Tail)", attribute: "Spirituality, Moksha, Research", stone: "Cat's Eye", deity: "Lord Ganesha", color: "Light Blue" },
  8: { name: "Saturn (Shani)", attribute: "Karma, Discipline, Longevity, Justice", stone: "Blue Sapphire", deity: "Lord Shiva", color: "Black/Dark Blue" },
  9: { name: "Mars (Mangal)", attribute: "Power, Energy, Courage, Action", stone: "Red Coral", deity: "Lord Hanuman", color: "Deep Red" }
};

const DETAILED_YEAR_DATA = {
  1: {
    theme: "Year of New Beginnings (Sun)",
    career: "High potential for promotions or starting a new business. Take the lead.",
    money: "Financial growth through individual effort. Good for investments.",
    relationship: "Focus on self might cause friction; balance ego with empathy.",
    health: "High vitality, but watch for headaches or heat-related issues.",
    spiritual: "Focus on Solar plexus meditation and Sun salutations.",
    remedies: [
      "Offer water to the Sun at sunrise.",
      "Donate Saffron or Red cloth on Sundays.",
      "Chant 'Om Hram Hreem Hroum Sah Suryaya Namah' 108 times.",
      "Wear a Ruby or Saffron colored thread on the right wrist."
    ]
  },
  2: {
    theme: "Year of Cooperation (Moon)",
    career: "Best for collaborative projects. Avoid aggressive moves; use diplomacy.",
    money: "Stable income but expenses on home/family might increase.",
    relationship: "Deep emotional bonding. Great for marriage or reconciliations.",
    health: "Watch for digestive issues, cough, or emotional stress/insomnia.",
    spiritual: "Moonlight meditation and cultivating peace through breathing.",
    remedies: [
      "Fast on Mondays or consume only milk/water.",
      "Donate white flowers or rice to the needy.",
      "Respect and serve your mother or elderly women.",
      "Chant 'Om Shram Shreem Shroum Sah Chandraya Namah'."
    ]
  },
  3: {
    theme: "Year of Knowledge (Jupiter)",
    career: "Excellent for teaching, consulting, or higher studies. Expansion is likely.",
    money: "Wealth increases. Possible gains from elders or investments.",
    relationship: "Socially active year. Guidance from a partner will be helpful.",
    health: "Watch out for liver issues or weight gain. Stick to a clean diet.",
    spiritual: "Visit a Guru or temple. Study sacred texts.",
    remedies: [
      "Wear yellow on Thursdays.",
      "Feed soaked Chana Dal to a cow on Thursdays.",
      "Apply a Tilak of Turmeric/Sandalwood on the forehead.",
      "Chant 'Om Gram Greem Groum Sah Gurave Namah'."
    ]
  },
  4: {
    theme: "Year of Structure (Rahu)",
    career: "Success in technical fields. Hard work is mandatory; avoid shortcuts.",
    money: "Sudden gains or sudden losses. Avoid gambling or risky stocks.",
    relationship: "Misunderstandings likely. Clear communication is essential.",
    health: "Mental stress and mysterious minor ailments. Prioritize sleep.",
    spiritual: "Focus on grounding and shadow work.",
    remedies: [
      "Feed birds or street dogs daily.",
      "Donate black blankets to the poor.",
      "Keep a piece of silver in your pocket.",
      "Chant 'Om Bhram Bhreem Bhroum Sah Rahave Namah'."
    ]
  },
  5: {
    theme: "Year of Change (Mercury)",
    career: "Dynamic year. Great for sales, marketing, and networking.",
    money: "Money flows through communication and intelligence.",
    relationship: "New friendships and travel with partners. Fun-filled year.",
    health: "Nervous system sensitivity. Practice yoga for mental calm.",
    spiritual: "Mantra chanting and intellectual spiritual studies.",
    remedies: [
      "Feed green grass to cows on Wednesdays.",
      "Gift green items to sisters or aunts.",
      "Keep a green handkerchief with you.",
      "Chant 'Om Bram Breem Broum Sah Budhaya Namah'."
    ]
  },
  6: {
    theme: "Year of Harmony (Venus)",
    career: "Success in luxury, media, and arts. Focus on aesthetics.",
    money: "Expenses on luxury and comfort. Good for real estate.",
    relationship: "The best year for love and domestic happiness.",
    health: "Watch for throat, kidney, or skin-related issues.",
    spiritual: "Devotion (Bhakti Yoga) and honoring the Feminine Divine.",
    remedies: [
      "Use sandalwood perfume or fragrances.",
      "Donate silk clothes or white sweets on Fridays.",
      "Feed white cows or birds.",
      "Chant 'Om Dram Dreem Droum Sah Shukraya Namah'."
    ]
  },
  7: {
    theme: "Year of Reflection (Ketu)",
    career: "Research and planning succeed. Not a year for outward expansion.",
    money: "Material growth is slow. Focus on saving rather than investing.",
    relationship: "Seeking space. Partners might feel neglected. Be honest.",
    health: "Spiritual healing works best. Watch for foot injuries.",
    spiritual: "Deep meditation and detachment (Vairagya).",
    remedies: [
      "Feed multi-colored dogs or stray animals.",
      "Donate sesame seeds or black/white items.",
      "Flag hoisting at a temple.",
      "Chant 'Om Sram Sreem Sroum Sah Ketave Namah'."
    ]
  },
  8: {
    theme: "Year of Harvest (Saturn)",
    career: "Major responsibilities. Rewards for past 7 years of work.",
    money: "Slow but permanent financial gains. Property matters settle.",
    relationship: "Serious commitments. Loyalty will be tested.",
    health: "Joint pains or fatigue. Regular exercise is crucial.",
    spiritual: "Karma Yoga—selfless service to the elderly and weak.",
    remedies: [
      "Light a mustard oil lamp under a Peepal tree on Saturdays.",
      "Donate iron items or black umbrellas.",
      "Help laborers or the physically challenged.",
      "Chant 'Om Pram Preem Proum Sah Shanaye Namah'."
    ]
  },
  9: {
    theme: "Year of Completion (Mars)",
    career: "Wrap up old projects. Avoid starting major new ventures.",
    money: "Clear old debts. Not a good time for lending money.",
    relationship: "Intense emotions. End toxic cycles. Forgive others.",
    health: "Risk of burns, cuts, or high blood pressure. Stay calm.",
    spiritual: "Energy work and chanting protective hymns.",
    remedies: [
      "Visit Hanuman temple and offer Vermilion (Sindoor).",
      "Donate red lentils (Masoor Dal) on Tuesdays.",
      "Practice blood donation if health permits.",
      "Chant 'Om Kram Kreem Kroum Sah Bhaumaya Namah'."
    ]
  }
};

const reduceToSingleDigit = (num) => {
  if (num === 0) return 0;
  let s = Math.abs(num);
  while (s > 9) {
    s = String(s).split('').reduce((acc, curr) => acc + parseInt(curr), 0);
  }
  return s;
};

const calculateNameNumber = (name) => {
  const cleanName = name.toLowerCase().replace(/[^a-z]/g, '');
  const sum = cleanName.split('').reduce((acc, char) => acc + (CHALDEAN_TABLE[char] || 0), 0);
  return reduceToSingleDigit(sum);
};

const calculatePersonalYear = (dob, targetYear) => {
  const [y, m, d] = dob.split('-').map(Number);
  return reduceToSingleDigit(reduceToSingleDigit(d) + reduceToSingleDigit(m) + reduceToSingleDigit(targetYear));
};

const getMonthlyBreakdown = (personalYear) => {
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return months.map((name, index) => {
    const monthNum = index + 1;
    const personalMonth = reduceToSingleDigit(personalYear + monthNum);
    let status = "Neutral";
    if ([1, 3, 5, 6].includes(personalMonth)) status = "Great";
    if ([4, 8, 9].includes(personalMonth)) status = "Caution";
    return { name, number: personalMonth, status };
  });
};

export default function App() {
  const [formData, setFormData] = useState({ name: '', dob: '' });
  const [report, setReport] = useState(null);
  const reportRef = useRef(null);

  const generateReport = (e) => {
    e.preventDefault();
    if (!formData.dob || !formData.name) return;

    const [year, month, day] = formData.dob.split('-').map(Number);
    const psychic = reduceToSingleDigit(day);
    const destiny = reduceToSingleDigit(String(year) + String(month) + String(day).split('').reduce((a, b) => a + parseInt(b), 0));
    const nameNumber = calculateNameNumber(formData.name);

    const currentYear = new Date().getFullYear();
    const years = [currentYear, currentYear + 1, currentYear + 2].map(y => {
      const py = calculatePersonalYear(formData.dob, y);
      return {
        year: y,
        number: py,
        monthly: getMonthlyBreakdown(py)
      };
    });

    const gridCounts = {};
    formData.dob.replace(/-/g, '').split('').forEach(char => {
      if (char !== '0') gridCounts[char] = (gridCounts[char] || 0) + 1;
    });

    setReport({ psychic, destiny, nameNumber, years, grid: gridCounts, dob: formData.dob, userName: formData.name });
    
    // Scroll to report after a short delay
    setTimeout(() => {
        reportRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handlePrint = () => window.print();

  const resetForm = () => {
    setFormData({ name: '', dob: '' });
    setReport(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8F7FF] text-slate-900 font-sans p-4 md:p-8 print:p-0 transition-colors duration-500">
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-break { page-break-before: always; }
          body { background: white; }
          .report-card { border: 1px solid #ddd !important; box-shadow: none !important; }
        }
      `}</style>

      <div className="max-w-5xl mx-auto">
        
        {/* Header (Always Visible) */}
        <header className="text-center mb-10 no-print">
          <div className="inline-flex p-4 bg-gradient-to-tr from-purple-700 to-indigo-800 rounded-full mb-4 shadow-xl">
            <Sparkles className="w-8 h-8 text-amber-300" />
          </div>
          <h1 className="text-4xl font-black text-slate-900">
            Vedic <span className="text-purple-700">Mahakal</span> Numerology
          </h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-2">Sacred 3-Year Divine Roadmap</p>
        </header>

        {/* Input Section (Always Visible) */}
        <section className="bg-white rounded-[2.5rem] shadow-2xl p-8 mb-12 border border-purple-50 no-print">
          <form onSubmit={generateReport} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase ml-2 tracking-widest">Seeker's Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
                <input 
                  type="text" required placeholder="Enter Full Name"
                  className="w-full pl-12 pr-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-purple-500 outline-none transition-all font-bold"
                  value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase ml-2 tracking-widest">Date of Birth</label>
              <div className="relative group">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
                <input 
                  type="date" required
                  className="w-full pl-12 pr-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-purple-500 outline-none transition-all font-bold"
                  value={formData.dob} onChange={(e) => setFormData({...formData, dob: e.target.value})}
                />
              </div>
            </div>
            <div className="md:col-span-2 flex gap-4">
              <button type="submit" className="flex-1 py-5 bg-purple-700 text-white font-black rounded-2xl shadow-xl hover:bg-purple-800 transition-all uppercase tracking-widest flex items-center justify-center gap-3">
                <Zap className="w-6 h-6 text-amber-400 fill-current" />
                Analyze Now
              </button>
              {report && (
                <button type="button" onClick={resetForm} className="px-6 py-5 bg-slate-100 text-slate-500 font-bold rounded-2xl hover:bg-slate-200 transition-all uppercase tracking-widest text-xs">
                  <RefreshCw className="w-5 h-5" />
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Report Content */}
        {report && (
          <div ref={reportRef} className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
            
            <div className="flex justify-between items-center no-print border-b border-purple-100 pb-4">
               <h2 className="text-2xl font-black text-slate-800">Your Divine Roadmap</h2>
               <button onClick={handlePrint} className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
                 <Printer className="w-4 h-4" /> Print PDF
               </button>
            </div>

            {/* Top Analysis Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { l: "Mulank", v: report.psychic, i: Sun, c: "amber", d: "Soul & Mind" },
                { l: "Bhagyank", v: report.destiny, i: Star, c: "purple", d: "Life Path" },
                { l: "Namank", v: report.nameNumber, i: User, c: "indigo", d: "Vibration" }
              ].map((x, i) => (
                <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-purple-50 shadow-lg text-center group transition-all hover:border-purple-200">
                  <div className={`w-12 h-12 bg-${x.c}-50 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                    <x.i className={`w-6 h-6 text-${x.c}-500`} />
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{x.l}</span>
                  <div className="text-5xl font-black text-slate-800 mt-1">{x.v}</div>
                  <p className="text-[10px] text-slate-400 font-bold mt-3 uppercase">{x.d}</p>
                </div>
              ))}
              
              <div className="bg-white p-6 rounded-[2.5rem] border border-purple-50 shadow-lg flex flex-col justify-center">
                <div className="grid grid-cols-3 gap-1.5 aspect-square max-w-[120px] mx-auto">
                  {[3,1,9,6,7,5,2,8,4].map(n => (
                    <div key={n} className={`flex items-center justify-center rounded-lg text-sm font-black transition-all ${report.grid[n] ? 'bg-purple-700 text-white' : 'bg-slate-50 text-slate-200'}`}>
                      {n}
                    </div>
                  ))}
                </div>
                <p className="text-[9px] text-center font-bold text-slate-400 mt-3 uppercase tracking-widest">Vedic Grid (3-1-9)</p>
              </div>
            </div>

            {/* Cosmic Influences */}
            <div className="bg-slate-900 p-10 md:p-14 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 blur-[100px] -mr-32 -mt-32"></div>
               <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
                 <div>
                    <h3 className="text-amber-400 font-black uppercase tracking-widest text-xs mb-6 flex items-center gap-2">
                       <Compass className="w-4 h-4" /> Planetary Rulers
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-5 p-5 bg-white/5 rounded-3xl border border-white/10">
                        <div className="w-14 h-14 bg-amber-500/20 rounded-2xl flex items-center justify-center font-black text-2xl text-amber-400">{report.psychic}</div>
                        <div>
                          <p className="font-black text-lg">{PLANETS[report.psychic].name}</p>
                          <p className="text-xs text-slate-400 leading-relaxed">{PLANETS[report.psychic].attribute}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-5 p-5 bg-white/5 rounded-3xl border border-white/10">
                        <div className="w-14 h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center font-black text-2xl text-purple-400">{report.destiny}</div>
                        <div>
                          <p className="font-black text-lg">{PLANETS[report.destiny].name}</p>
                          <p className="text-xs text-slate-400 leading-relaxed">{PLANETS[report.destiny].attribute}</p>
                        </div>
                      </div>
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-5">
                    {[
                        { l: "Lucky Stone", v: PLANETS[report.psychic].stone, i: Gem, c: "amber" },
                        { l: "Divine Deity", v: PLANETS[report.psychic].deity, i: Compass, c: "purple" },
                        { l: "Power Color", v: PLANETS[report.psychic].color, i: Sparkles, c: "indigo" },
                        { l: "Vibration", v: "High", i: Zap, c: "amber" }
                    ].map((item, i) => (
                        <div key={i} className="p-5 bg-white/5 rounded-3xl border border-white/10 text-center flex flex-col items-center justify-center">
                            <item.i className={`w-5 h-5 text-${item.c}-400 mb-3`} />
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{item.l}</p>
                            <p className="text-sm font-black">{item.v}</p>
                        </div>
                    ))}
                 </div>
               </div>
            </div>

            {/* Detailed Roadmap for 3 Years */}
            {report.years.map((y, idx) => {
              const data = DETAILED_YEAR_DATA[y.number];
              return (
                <div key={y.year} className="bg-white rounded-[3.5rem] border border-slate-100 shadow-xl overflow-hidden print-break report-card">
                  {/* Year Header */}
                  <div className="bg-gradient-to-r from-purple-800 to-indigo-900 p-10 text-white flex justify-between items-center relative">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <Star className="w-40 h-40" />
                    </div>
                    <div>
                      <h4 className="text-6xl font-black">{y.year}</h4>
                      <p className="text-purple-200 font-bold uppercase tracking-widest text-sm mt-2">{data.theme}</p>
                    </div>
                    <div className="w-24 h-24 bg-white/10 rounded-[2.5rem] flex flex-col items-center justify-center border-2 border-white/20 shadow-2xl">
                      <span className="text-[10px] font-black uppercase opacity-60">Cycle</span>
                      <span className="text-5xl font-black text-amber-300">{y.number}</span>
                    </div>
                  </div>

                  <div className="p-10 md:p-14">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
                      {/* Life Spheres */}
                      <div className="space-y-10">
                        <h5 className="text-[10px] font-black text-purple-700 uppercase tracking-[0.4em] mb-4">Cosmic Alignment Forecast</h5>
                        
                        {[
                          { l: "Career & Growth", v: data.career, i: Briefcase, c: "indigo" },
                          { l: "Finance & Wealth", v: data.money, i: Coins, c: "amber" },
                          { l: "Love & Harmony", v: data.relationship, i: Heart, c: "rose" },
                          { l: "Vitality & Health", v: data.health, i: Activity, c: "emerald" },
                          { l: "Spiritual Path", v: data.spiritual, i: Info, c: "purple" }
                        ].map((cat, ci) => (
                          <div key={ci} className="flex gap-6 group">
                            <div className={`w-14 h-14 bg-${cat.c}-50 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-all group-hover:bg-${cat.c}-100`}>
                              <cat.i className={`w-7 h-7 text-${cat.c}-600`} />
                            </div>
                            <div>
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{cat.l}</p>
                              <p className="text-slate-700 font-bold leading-relaxed">{cat.v}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Monthly Analysis Grid */}
                      <div className="space-y-8">
                        <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 shadow-inner">
                          <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-8 text-center">Monthly Vibration Matrix</h5>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {y.monthly.map((m, mi) => (
                              <div key={mi} className={`p-4 rounded-2xl border-2 flex flex-col items-center transition-all ${
                                m.status === 'Great' ? 'bg-emerald-50 border-emerald-100' : 
                                m.status === 'Caution' ? 'bg-rose-50 border-rose-100' : 'bg-white border-slate-100'
                              }`}>
                                <p className="text-[9px] font-black text-slate-400 uppercase truncate w-full text-center">{m.name}</p>
                                <p className="text-2xl font-black text-slate-800">{m.number}</p>
                                <div className="mt-2">
                                  {m.status === 'Great' ? <TrendingUp className="w-4 h-4 text-emerald-600" /> : 
                                   m.status === 'Caution' ? <TrendingDown className="w-4 h-4 text-rose-600" /> : <div className="h-4"></div>}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Year Specific Remedies */}
                        <div className="p-10 bg-purple-50 rounded-[3rem] border border-purple-100 relative overflow-hidden">
                          <Sparkles className="absolute top-4 right-4 text-purple-200/50 w-16 h-16" />
                          <h5 className="text-[10px] font-black text-purple-800 uppercase tracking-[0.4em] mb-6">Divine Remedies (Upayas)</h5>
                          <div className="grid grid-cols-1 gap-5">
                            {data.remedies.map((rem, ri) => (
                              <div key={ri} className="flex gap-4 items-start">
                                <div className="mt-1">
                                    <CheckCircle2 className="w-5 h-5 text-purple-600" />
                                </div>
                                <p className="text-sm font-bold text-purple-900/80 leading-relaxed">{rem}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Footer */}
            <footer className="text-center p-12 bg-white rounded-[4rem] border border-slate-100 shadow-xl space-y-4">
               <div className="w-20 h-1.5 bg-purple-200 mx-auto rounded-full"></div>
               <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.5em]">Loka Samasta Sukhino Bhavantu</p>
               <p className="text-slate-500 text-sm max-w-2xl mx-auto italic leading-relaxed font-medium">
                 This report provides a roadmap based on mathematical vibrations. Your Karma (actions) and Purushartha (effort) are the ultimate keys to unlocking your destiny.
               </p>
            </footer>
          </div>
        )}
      </div>
      <div className="h-24 no-print"></div>
    </div>
  );
}