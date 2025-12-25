import React, { useState } from 'react';
import { 
  Printer, Sparkles, Calculator, Calendar, 
  Activity, Heart, Briefcase, Coins, 
  Moon, RefreshCw, Clock
} from 'lucide-react';

// --- VEDIC NUMEROLOGY LOGIC ---

// 1. Vedic Grid Positions (Standard Surya Yantra Layout)
// 3 1 9
// 6 7 5
// 2 8 4
const vedicGridMap = [
  { num: 3, pos: 'top-left', planet: 'Jupiter' },
  { num: 1, pos: 'top-center', planet: 'Sun' },
  { num: 9, pos: 'top-right', planet: 'Mars' },
  { num: 6, pos: 'mid-left', planet: 'Venus' },
  { num: 7, pos: 'mid-center', planet: 'Ketu' },
  { num: 5, pos: 'mid-right', planet: 'Mercury' },
  { num: 2, pos: 'bot-left', planet: 'Moon' },
  { num: 8, pos: 'bot-center', planet: 'Saturn' },
  { num: 4, pos: 'bot-right', planet: 'Rahu' }
];

// 2. Planet Info
const planets = {
  1: { name: 'Sun', quality: 'Leadership, Ego, Soul' },
  2: { name: 'Moon', quality: 'Emotions, Mind, Intuition' },
  3: { name: 'Jupiter', quality: 'Wisdom, Growth, Spirituality' },
  4: { name: 'Rahu', quality: 'Discipline, Hard Work, Sudden Events' },
  5: { name: 'Mercury', quality: 'Intelligence, Business, Balance' },
  6: { name: 'Venus', quality: 'Luxury, Love, Family' },
  7: { name: 'Ketu', quality: 'Research, Spirituality, Isolation' },
  8: { name: 'Saturn', quality: 'Karma, Struggle, Justice' },
  9: { name: 'Mars', quality: 'Energy, Action, Courage' }
};

// 3. Detailed Yearly Predictions Data
const yearlyPredictions = {
  1: {
    theme: "Authority, New Beginnings & Leadership",
    career: "This year marks the start of a new 9-year cycle. It is a year of high ambition and initiative. You will feel a surge of confidence to lead projects. It is an excellent time to approach superiors for promotions, start a new business venture, or change jobs. Government-related work or contracts will see success. Avoid arrogance at the workplace.",
    money: "Financial prospects are bright, but they depend entirely on your direct efforts. Investments made in your own skills or personal brand will pay off. Speculation may yield moderate results, but steady growth is assured through leadership roles. Good year to invest in gold or government bonds.",
    relationship: "You may feel more independent and self-focused. While this is good for personal growth, it can create distance in relationships if you are too dominating. Ensure you listen to your partner's needs. Your father or father-figures will play a key role in your life this year.",
    health: "Vitality is generally high, allowing you to recover quickly from ailments. However, stress can affect the heart and eyes. Watch out for blood pressure fluctuations or headaches. Regular cardio and sun exposure are highly recommended.",
    spiritual: "The Sun represents the Soul (Atma). This year favors connecting with your true self and purpose. It is less about ritual and more about understanding your 'I am' presence. Chant the Gayatri Mantra or practice Surya Namaskar.",
    remedy: "Offer water to the Sun (Surya) daily at sunrise. Donate wheat, jaggery, or copper on Sundays. Respect your father and elders."
  },
  2: {
    theme: "Cooperation, Diplomacy & Emotional Depth",
    career: "After the high energy of Year 1, this year calls for patience. Success comes through partnerships, networking, and diplomacy rather than aggression. It is a good year for those in counseling, healing, HR, or creative arts. Do not rush decisions; let things unfold naturally.",
    money: "Finances may fluctuate like the tides. Avoid emotional spending or lending money to friends, as it may not return. It is a better year for accumulating liquid cash rather than locking it in long-term heavy assets. Joint ventures can be profitable.",
    relationship: "This is a highly sensitive and emotional year. If single, you may find a romantic connection. If married, you need to nurture your bond with care. Beware of mood swings and over-sensitivity. Your relationship with your mother will be significant.",
    health: "You may be prone to colds, coughs, and water-borne diseases. The digestive system and mind are sensitive areas. Mental stress or anxiety may be higher than usual. Stay hydrated and avoid cold foods at night.",
    spiritual: "Intuition is at its peak. You will have vivid dreams or hunches that come true. Practice Moon meditation or Tratak (candle gazing) to calm the mind. Worship Lord Shiva for mental peace.",
    remedy: "Drink water from a silver glass. Offer milk to a Shivling on Mondays. Respect your mother and take her blessings."
  },
  3: {
    theme: "Wisdom, Expansion, Knowledge & Growth",
    career: "This is one of the most fortunate years for career expansion. It is excellent for learning new skills, teaching, writing, or consulting. Promotions are highly likely. Your advice will be sought after. Focus on long-term goals and strategic planning.",
    money: "Wealth increases significantly. Multiple sources of income may open up. It is a fantastic time to invest in education, gold, or property. Past investments will start showing good returns. Avoid greed, but enjoy the abundance.",
    relationship: "Harmony prevails in family life. It is a very auspicious year for marriage or conceiving a child. Social circles will expand, and you will meet influential people who can help you. Be generous with your time and love.",
    health: "Generally a healthy year, but the tendency to overindulge is high. Watch out for weight gain, liver issues, or rising sugar levels. Maintain a balanced diet and avoid excessive sweets or fatty foods.",
    spiritual: "You will feel a strong pull towards religious activities, gurus, or higher learning. Pilgrimages or visiting temples will bring immense peace. Reading scripture or philosophy will be very rewarding.",
    remedy: "Apply saffron (kesar) tilak on your forehead daily. Donate yellow lentils (chana dal) or bananas on Thursdays. Respect teachers and mentors."
  },
  4: {
    theme: "Discipline, Hard Work & Sudden Events",
    career: "This is a year of consolidation. You must work hard and stay disciplined. Shortcuts will not work. You may face sudden changes in job or unexpected hurdles, but facing them builds a solid foundation for the future. Avoid office politics and stay under the radar.",
    money: "Unexpected expenses may arise, so keep a contingency fund. Avoid gambling, lottery, or highly speculative stocks, as Rahu can create illusions of easy money that lead to loss. Stick to safe, traditional investments.",
    relationship: "Misunderstandings are likely. You may feel detached or critical of others, leading to friction. Be clear in your communication. It is not the best year for new relationships, as things may not be what they seem.",
    health: "Undiagnosed issues or gastric problems may bother you. Mental anxiety and overthinking can lead to insomnia. Focus on grounding exercises like walking on grass or heavy weight training.",
    spiritual: "Rahu gives deep research ability and unconventional spirituality. Occult studies, astrology, or tantra may appeal to you. It is a time to break illusions and see the reality of life.",
    remedy: "Feed street dogs or birds daily. Avoid wearing blue or black clothes for important events. Worship Lord Ganesha to remove obstacles."
  },
  5: {
    theme: "Balance, Business, Communication & Change",
    career: "A fast-paced year excellent for business, trade, marketing, and media. If you've been stuck, things will suddenly move forward. Networking brings massive success. Travel for work is highly favored. Be adaptable to change.",
    money: "Money flows quickly—both in and out. It is a good year for trading and short-term gains. Calculated risks will pay off. Invest in communication tools or technology to boost your income.",
    relationship: "A fun, social, and flirtatious year. You will meet many new people. However, you might struggle with commitment or feel restless. Enjoy the social vibe but try to maintain depth in your core relationships.",
    health: "The nervous system is sensitive. You may experience skin allergies, speech issues, or sleep disturbances due to an overactive mind. Limit screen time and practice breathing exercises (Pranayam).",
    spiritual: "Balance is the key. Intellectual spirituality appeals more than ritual. You may find God in nature or through logical understanding. Keep your environment clutter-free to allow energy to flow.",
    remedy: "Feed green grass or spinach to cows on Wednesdays. Keep a green plant (like bamboo) in your workspace. Use green pen for signing documents."
  },
  6: {
    theme: "Luxury, Family, Responsibility & Success",
    career: "A year of recognition and rewards. Great for those in creative fields, fashion, luxury goods, or hospitality. Your aesthetic sense is heightened. You may spend money on upgrading your office or appearance, which attracts success.",
    money: "Income increases, but so does spending on luxury, home renovation, or vehicles. It is a fortunate year for buying a house or a new car. Financial comfort is generally assured.",
    relationship: "The best year for love, romance, and marriage. Existing relationships deepen, and domestic happiness is a priority. If there were family disputes, they are likely to be resolved now.",
    health: "Issues related to the reproductive system, kidneys, or hormonal imbalance may arise. The tendency to eat rich food can cause lifestyle diseases. Enjoy life, but in moderation.",
    spiritual: "You will see the divine in beauty and art. Bhakti yoga (devotion) is favored. Taking care of your family is your highest spiritual duty this year. Developing a gratitude practice transforms your life.",
    remedy: "Use perfumes or fragrances daily. Wear clean, ironed clothes. Respect your spouse. Donate white sweets or rice on Fridays."
  },
  7: {
    theme: "Introspection, Research & Spirituality",
    career: "A year for research, analysis, and planning rather than aggressive expansion. You may feel isolated or misunderstood at work. It is an excellent time for students, researchers, and healers. Success comes from specialized knowledge.",
    money: "Money may get blocked or delayed. You might spend on travel, spiritual retreats, or occult courses. It is not a year for material greed; focus on saving. Avoid lending money as it won't come back easily.",
    relationship: "You may feel detached from family life, preferring solitude. Your partner might feel you are distant. It is important to communicate your need for space without pushing loved ones away.",
    health: "Mental fatigue, joint pains, or difficult-to-diagnose ailments are possible. Ketu rules the lower body, so watch your legs and feet. Meditation is the best cure for the physical and mental restlessness.",
    spiritual: "The best year for spiritual awakening (Moksha). Deep meditation, yoga, and reading metaphysical texts will be highly successful. You can detach from bad habits easily this year.",
    remedy: "Feed multi-colored (black and white) dogs. Meditate daily for at least 15 minutes. Donate blankets or warm clothes to the homeless."
  },
  8: {
    theme: "Karma, Hard Work, Justice & Results",
    career: "A slow-moving year where success comes only through hard work. Saturn demands discipline. You will reap what you have sown in the past 7 years. Legal issues may arise, but justice will prevail. It is a year for heavy industries, real estate, and construction.",
    money: "Restricted cash flow is possible. Investments grow very slowly. Avoid debt or risky financial moves. Real estate investments are favorable if holding for the long term. Frugality is rewarded.",
    relationship: "Relationships may feel cold or practical. Duty overrides emotion. It is a time to support your partner through tough times rather than expecting romance. Older people or mentors will give good advice.",
    health: "Chronic issues may flare up. Bones, teeth, joints (arthritis), and legs need special care. Fatigue and lethargy are common enemies—stay active to combat Saturn's heavy energy.",
    spiritual: "Understanding the law of Karma is the theme. Service to humanity, helping the poor, or labor class is the best prayer. Saturn rewards patience and humility.",
    remedy: "Help the poor, disabled, or labor class. Light a mustard oil lamp under a Peepal tree on Saturdays. Avoid non-veg and alcohol."
  },
  9: {
    theme: "Completion, Energy & Humanitarianism",
    career: "A high-energy year marking the end of a cycle. Good for sports, military, police, or aggressive sales targets. Clear out old pending tasks to prepare for the new cycle next year. Avoid arguments with superiors.",
    money: "Expenses on property, machinery, or land are likely. You may spend on helping others. It is a good time to sell off old assets. Money comes through courage and quick decisions.",
    relationship: "Arguments, aggression, or impatience may spoil bonds. You need to channel your high energy into physical activities rather than fighting with your partner. Protect your brother or male friends.",
    health: "You are prone to accidents, cuts, burns, or fevers due to excess heat (Pitta). Drive carefully and handle fire/electricity with caution. blood-related issues or surgery is possible if planetary periods are bad.",
    spiritual: "Discipline in spiritual practice is key. Yoga, martial arts, or active service to society helps channel the Mars energy. Forgiveness is the lesson of the number 9.",
    remedy: "Donate red lentils (masoor dal) or blood (if healthy) on Tuesdays. Worship Lord Hanuman. Practice patience and anger management."
  }
};

// 4. Monthly Forecast Logic
const monthDescriptions = {
  1: "New beginnings, high energy, ego battles. Take charge.",
  2: "Cooperation, emotional sensitivity, waiting period.",
  3: "Joy, creative expression, social events, success.",
  4: "Hard work, discipline, unexpected hurdles/delays.",
  5: "Change, travel, freedom, networking, business.",
  6: "Family responsibility, love, home improvements.",
  7: "Rest, introspection, spiritual growth, low energy.",
  8: "Money management, karma, career focus, struggle.",
  9: "Completion, endings, humanitarian acts, anger."
};

// Helper: Reduce number to single digit 1-9
const reduceNumber = (num) => {
  let n = parseInt(num);
  if (isNaN(n)) return 0;
  while (n > 9) {
    n = n.toString().split('').reduce((acc, curr) => acc + parseInt(curr), 0);
  }
  return n;
};

// Helper: Calculate Vedic Chart Numbers (UPDATED for Count)
const calculateVedicDetails = (dob) => {
  // Parse string directly to avoid timezone issues
  const parts = dob.split('-');
  const year = parseInt(parts[0]);
  const month = parseInt(parts[1]);
  const day = parseInt(parts[2]);

  // Driver (Mulank) - Sum of Day
  const driver = reduceNumber(day);
  
  // Conductor (Bhagyank) - Sum of Full Date
  const fullSumStr = parts.join(''); // YYYYMMDD
  const conductor = reduceNumber(fullSumStr.split('').reduce((acc, c) => acc + parseInt(c), 0));

  // Initialize Counts
  const counts = {};
  for(let i=1; i<=9; i++) counts[i] = 0;

  // 1. Count Digits from Date of Birth
  fullSumStr.split('').forEach(char => {
    const n = parseInt(char);
    if(n > 0) counts[n] = (counts[n] || 0) + 1;
  });

  // 2. Count Driver & Conductor (Standard Vedic Practice)
  if(driver > 0) counts[driver] = (counts[driver] || 0) + 1;
  if(conductor > 0) counts[conductor] = (counts[conductor] || 0) + 1;

  return { driver, conductor, day, month, year, counts };
};

// Helper: Calculate Personal Year
const getPersonalYear = (day, month, currentYear) => {
  const sum = day + month + currentYear;
  return reduceNumber(sum);
};

// Helper: Get Monthly Vibe
const getMonthlyForecast = (py) => {
  const months = [];
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  for (let i = 1; i <= 12; i++) {
    const personalMonth = reduceNumber(py + i);
    let type = "Neutral";
    if ([1, 3, 5, 6].includes(personalMonth)) type = "Great / Growth";
    if ([4, 8].includes(personalMonth)) type = "Caution / Struggle";
    if (personalMonth === 7) type = "Low Energy / Spiritual";
    
    months.push({ 
      name: monthNames[i-1], 
      num: personalMonth, 
      desc: monthDescriptions[personalMonth],
      type 
    });
  }
  return months;
};

// --- MAIN COMPONENT ---

export default function VedicNumerologyApp() {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [reportDuration, setReportDuration] = useState(3);
  const [report, setReport] = useState(null);

  const generateReport = (e) => {
    e.preventDefault();
    if (!name || !dob) return;

    const vedic = calculateVedicDetails(dob);
    const currentYearNum = new Date().getFullYear();
    
    // Generate N Years of Data based on user selection
    const years = [];
    for (let i = 0; i < reportDuration; i++) {
      const yearNum = currentYearNum + i;
      const py = getPersonalYear(vedic.day, vedic.month, yearNum);
      const monthlyData = getMonthlyForecast(py);
      years.push({
        year: yearNum,
        py: py,
        prediction: yearlyPredictions[py],
        months: monthlyData
      });
    }

    setReport({
      name,
      dob,
      vedic,
      years,
      duration: reportDuration,
      timestamp: new Date().toLocaleDateString()
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const reset = () => {
    setReport(null);
    setName('');
    setDob('');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      
      {/* HEADER */}
      <header className="bg-purple-900 text-white p-4 shadow-lg print:hidden">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src="https://ik.imagekit.io/alj2mkmic/WhatsApp%20Image%202025-12-11%20at%2010.45.10%20PM.jpeg?updatedAt=1765473418361" 
              alt="Divine Aura Logo" 
              className="h-14 w-14 rounded-full border-2 border-yellow-400 object-cover"
            />
            <div>
              <h1 className="text-2xl font-bold tracking-wider">Divine<span className="text-yellow-400">Aura</span></h1>
              <p className="text-purple-200 text-xs uppercase tracking-widest">Vedic Astrology & Numerology</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        
        {/* INPUT FORM */}
        {!report && (
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-lg mx-auto mt-10 border border-purple-100">
            <div className="text-center mb-8">
              <Moon className="h-12 w-12 text-purple-700 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-slate-800">Vedic Numerology Report</h2>
              <p className="text-slate-500 mt-2">Unlock your future with the ancient wisdom of Vedic Grids.</p>
            </div>

            <form onSubmit={generateReport} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ayesha Sharma"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-600 focus:border-purple-600 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Date of Birth</label>
                <input
                  type="date"
                  required
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-600 focus:border-purple-600 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Report Duration (Years)</label>
                <div className="relative">
                  <select 
                    value={reportDuration}
                    onChange={(e) => setReportDuration(parseInt(e.target.value))}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-600 focus:border-purple-600 outline-none transition-all appearance-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(y => (
                      <option key={y} value={y}>{y} Year{y > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-slate-500">
                    <Clock className="h-4 w-4" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-purple-800 hover:bg-purple-900 text-white font-bold py-4 px-6 rounded-lg transition-colors shadow-lg flex items-center justify-center space-x-2 text-lg"
              >
                <Sparkles className="h-5 w-5 text-yellow-400" />
                <span>Reveal Future</span>
              </button>
            </form>
          </div>
        )}

        {/* REPORT DISPLAY */}
        {report && (
          <div className="animate-fade-in">
            
            {/* CONTROLS */}
            <div className="flex justify-between items-center mb-8 print:hidden bg-purple-50 p-4 rounded-xl border border-purple-100">
              <button onClick={reset} className="flex items-center text-purple-700 hover:text-purple-900 font-bold">
                <RefreshCw className="h-4 w-4 mr-2" />
                New Prediction
              </button>
              <button 
                onClick={handlePrint}
                className="bg-purple-800 hover:bg-purple-900 text-white px-6 py-2 rounded-lg flex items-center shadow-md font-bold transition-all"
              >
                <Printer className="h-4 w-4 mr-2" />
                Print Full Report
              </button>
            </div>

            {/* PRINT AREA */}
            <div id="print-area" className="bg-white w-full">
              
              {/* REPORT HEADER */}
              <div className="text-center border-b-4 border-purple-900 pb-8 mb-8">
                 <img 
                    src="https://ik.imagekit.io/alj2mkmic/WhatsApp%20Image%202025-12-11%20at%2010.45.10%20PM.jpeg?updatedAt=1765473418361" 
                    alt="Logo" 
                    className="h-20 w-20 rounded-full border-2 border-yellow-400 object-cover mx-auto mb-4"
                  />
                <h1 className="text-4xl font-serif font-bold text-purple-900 mb-2">{report.name}</h1>
                <p className="text-slate-500 font-medium">DOB: {new Date(report.dob).toLocaleDateString(undefined, { dateStyle: 'long' })}</p>
                <p className="text-slate-400 text-sm mt-1">{report.duration}-Year Vedic Forecast</p>
                <div className="flex justify-center gap-4 mt-4 text-sm font-bold text-slate-700">
                  <span className="bg-purple-100 px-3 py-1 rounded">Driver (Mulank): {report.vedic.driver}</span>
                  <span className="bg-purple-100 px-3 py-1 rounded">Conductor (Bhagyank): {report.vedic.conductor}</span>
                </div>
              </div>

              {/* VEDIC GRID SECTION */}
              <div className="mb-12 break-inside-avoid">
                <h2 className="text-2xl font-bold text-purple-900 mb-6 flex items-center">
                  <Activity className="h-6 w-6 mr-2" />
                  Your Vedic Birth Chart (Surya Yantra Grid)
                </h2>
                
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  
                  {/* The Grid Visual */}
                  <div className="grid grid-cols-3 gap-2 bg-purple-900 p-2 rounded-lg w-full md:w-auto shadow-xl mx-auto md:mx-0">
                    {vedicGridMap.map((cell) => {
                      const count = report.vedic.counts[cell.num] || 0;
                      const isPresent = count > 0;
                      // REPEAT THE NUMBER BASED ON COUNT
                      const displayNum = isPresent ? cell.num.toString().repeat(count) : cell.num;

                      return (
                        <div key={cell.num} className={`w-20 h-20 md:w-24 md:h-24 flex flex-col items-center justify-center rounded ${isPresent ? 'bg-yellow-400' : 'bg-purple-800 opacity-50'}`}>
                          <span className={`text-2xl md:text-3xl font-bold break-all px-1 text-center ${isPresent ? 'text-purple-900' : 'text-purple-300'}`}>
                            {displayNum}
                          </span>
                          <span className="text-[10px] uppercase font-bold text-center mt-1 px-1 leading-tight">
                            {isPresent ? cell.planet : ''}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Grid Logic Explanation */}
                  <div className="flex-1 bg-purple-50 p-6 rounded-xl border border-purple-100">
                    <h3 className="font-bold text-lg text-purple-800 mb-2">How to Read Your Grid</h3>
                    <p className="text-sm text-slate-700 mb-4">
                      This grid represents the planetary energy distribution in your life. 
                      <strong className="text-purple-700"> Repeated Numbers (e.g., 11 or 999)</strong> indicate a higher intensity or frequency of that planet's energy.
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center"><div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div><strong>Highlighted:</strong> Active Planets (Based on DOB + Mulank + Bhagyank).</li>
                      <li className="flex items-center"><div className="w-3 h-3 bg-purple-800 opacity-50 rounded-full mr-2"></div><strong>Faded:</strong> Missing Planets (Areas requiring remedy).</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* FORECAST LOOPS */}
              <div className="space-y-12">
                {report.years.map((yearData, index) => (
                  <div key={yearData.year} className="break-inside-avoid border-t-2 border-slate-100 pt-8">
                    
                    {/* Year Header */}
                    <div className="flex items-center mb-6">
                      <div className="bg-purple-900 text-white font-bold text-xl px-4 py-2 rounded-lg mr-4">
                        {yearData.year}
                      </div>
                      <div>
                        <span className="text-sm text-slate-500 uppercase tracking-wider font-bold block">Personal Year {yearData.py}</span>
                        <h2 className="text-2xl font-bold text-purple-800">{yearData.prediction.theme}</h2>
                      </div>
                    </div>

                    {/* Vedic Prediction Cards */}
                    <div className="grid grid-cols-1 gap-6 mb-8">
                      {/* Career */}
                      <div className="bg-white border-l-4 border-blue-500 p-6 shadow-sm rounded-r-lg">
                        <div className="flex items-center mb-2 text-blue-700 font-bold">
                          <Briefcase className="h-5 w-5 mr-2" /> Career & Business
                        </div>
                        <p className="text-slate-700 text-sm leading-relaxed">{yearData.prediction.career}</p>
                      </div>

                      {/* Money & Finance */}
                      <div className="bg-white border-l-4 border-green-500 p-6 shadow-sm rounded-r-lg">
                        <div className="flex items-center mb-2 text-green-700 font-bold">
                          <Coins className="h-5 w-5 mr-2" /> Wealth & Finance
                        </div>
                        <p className="text-slate-700 text-sm leading-relaxed">{yearData.prediction.money}</p>
                      </div>

                      {/* Relationship & Health Split */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white border-l-4 border-pink-500 p-6 shadow-sm rounded-r-lg">
                          <div className="flex items-center mb-2 text-pink-700 font-bold">
                            <Heart className="h-5 w-5 mr-2" /> Relationships
                          </div>
                          <p className="text-slate-700 text-sm leading-relaxed">{yearData.prediction.relationship}</p>
                        </div>

                        <div className="bg-white border-l-4 border-red-500 p-6 shadow-sm rounded-r-lg">
                          <div className="flex items-center mb-2 text-red-700 font-bold">
                            <Activity className="h-5 w-5 mr-2" /> Health & Vitality
                          </div>
                          <p className="text-slate-700 text-sm leading-relaxed">{yearData.prediction.health}</p>
                        </div>
                      </div>
                    </div>

                    {/* Spiritual & Remedy */}
                    <div className="bg-purple-50 p-6 rounded-xl border border-purple-200 mb-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <h4 className="font-bold text-purple-900 mb-2 flex items-center">
                            <Moon className="h-4 w-4 mr-2" /> Spiritual Activity
                          </h4>
                          <p className="text-sm text-purple-800">{yearData.prediction.spiritual}</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-purple-900 mb-2 flex items-center">
                            <Sparkles className="h-4 w-4 mr-2" /> Vedic Remedy for {yearData.year}
                          </h4>
                          <p className="text-sm text-purple-800 italic bg-white p-4 rounded border border-purple-100">
                            "{yearData.prediction.remedy}"
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Monthly Planner Table */}
                    <div className="mb-4">
                      <h4 className="font-bold text-slate-700 mb-4 flex items-center text-sm uppercase tracking-widest">
                        <Calendar className="h-4 w-4 mr-2" /> Monthly Forecast ({yearData.year})
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                        {yearData.months.map((m, i) => (
                          <div key={i} className={`p-3 rounded border text-left ${
                            m.type.includes('Great') ? 'bg-green-50 border-green-200' : 
                            m.type.includes('Caution') ? 'bg-red-50 border-red-200' : 
                            'bg-slate-50 border-slate-200'
                          }`}>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-xs font-bold uppercase text-slate-500">{m.name}</span>
                              <span className="text-xs font-bold bg-white px-1 rounded border">{m.num}</span>
                            </div>
                            <div className="text-xs text-slate-600 mb-1 leading-tight">{m.desc}</div>
                            <div className={`text-[10px] font-bold uppercase ${
                              m.type.includes('Great') ? 'text-green-700' : 
                              m.type.includes('Caution') ? 'text-red-700' : 
                              'text-slate-500'
                            }`}>
                              {m.type}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                ))}
              </div>

              {/* FOOTER */}
              <div className="text-center mt-12 pt-8 border-t border-slate-200 text-slate-500 text-sm">
                <p className="font-bold">Generated by Divine Aura Software</p>
                <p className="text-xs mt-1">Vedic Numerology Report • {new Date().getFullYear()}</p>
              </div>

            </div>
          </div>
        )}
      </main>

      {/* PRINT STYLES */}
      <style>{`
        @media print {
          @page { margin: 0.5cm; size: auto; }
          body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; background: white; }
          header, form, button, nav { display: none !important; }
          main { max-width: 100% !important; margin: 0 !important; padding: 0 !important; }
          #print-area { display: block !important; width: 100% !important; }
          .break-inside-avoid { break-inside: avoid; }
        }
      `}</style>
    </div>
  );
}