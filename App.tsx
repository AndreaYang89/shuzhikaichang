
import React, { useState, useEffect, useRef, useCallback } from 'react';

// --- 类型定义 ---
interface SectionWrapperProps {
  children: React.ReactNode;
  isActive: boolean;
  title?: string;
}

// --- 背景组件：液态金属流动效果 ---
const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#700000]">
      {/* 渐变底色 */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#400000] via-[#800000] to-[#1a0000]"></div>
      
      {/* 3D 流金丝带 SVG */}
      <svg className="absolute inset-0 w-full h-full opacity-40 mix-blend-screen scale-110" viewBox="0 0 1000 1000" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldSilk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0" />
            <stop offset="25%" stopColor="#FDB931" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="75%" stopColor="#FDB931" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="15" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        <path d="M-100 600 C 150 400 350 800 550 600 S 850 400 1100 600" fill="none" stroke="url(#goldSilk)" strokeWidth="80" filter="url(#glow)">
          <animate attributeName="d" dur="20s" repeatCount="indefinite"
            values="M-100 600 C 150 400 350 800 550 600 S 850 400 1100 600;
                    M-100 600 C 150 800 350 400 550 600 S 850 800 1100 600;
                    M-100 600 C 150 400 350 800 550 600 S 850 400 1100 600" />
        </path>
        <path d="M-100 400 C 200 200 400 600 600 400 S 800 200 1100 400" fill="none" stroke="url(#goldSilk)" strokeWidth="40" opacity="0.3">
          <animate attributeName="d" dur="25s" repeatCount="indefinite"
            values="M-100 400 C 200 200 400 600 600 400 S 800 200 1100 400;
                    M-100 400 C 200 600 400 200 600 400 S 800 600 1100 400;
                    M-100 400 C 200 200 400 600 600 400 S 800 200 1100 400" />
        </path>
      </svg>

      {/* 动态微粒 */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-yellow-400/5 blur-[80px]"
            style={{
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `pulseFloat ${Math.random() * 15 + 10}s infinite ease-in-out`
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes pulseFloat {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
          50% { transform: translate(50px, -50px) scale(1.2); opacity: 0.6; }
        }
      `}</style>
      
      {/* 极轻微的噪点纹理 */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }}></div>
    </div>
  );
};

// --- 内容包裹组件 ---
const SectionWrapper: React.FC<SectionWrapperProps> = ({ children, isActive, title }) => {
  return (
    <div className={`h-full w-full flex flex-col items-center justify-center p-6 md:p-12 transition-all duration-1000 ease-out-expo ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95 blur-md pointer-events-none'}`}>
      <div className="max-w-6xl w-full h-full flex flex-col justify-center items-center relative z-10 text-white">
        {title && (
          <h2 className="text-xl md:text-4xl font-bold mb-6 md:mb-12 text-center w-full">
            <span className="inline-block border-l-4 border-yellow-500 pl-4 bg-gradient-to-r from-yellow-500/20 to-transparent pr-12 py-1">
              {title}
            </span>
          </h2>
        )}
        <div className="w-full h-full flex flex-col justify-center items-center overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
};

// --- 主程序 ---
const TOTAL_PAGES = 8;

const App: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const isScrolling = useRef(false);
  const touchStartY = useRef(0);

  const handleScroll = useCallback((direction: 'up' | 'down') => {
    if (isScrolling.current) return;
    if (direction === 'down' && activeIndex < TOTAL_PAGES - 1) {
      isScrolling.current = true;
      setActiveIndex(prev => prev + 1);
    } else if (direction === 'up' && activeIndex > 0) {
      isScrolling.current = true;
      setActiveIndex(prev => prev - 1);
    }
    setTimeout(() => { isScrolling.current = false; }, 850);
  }, [activeIndex]);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 20) return;
      handleScroll(e.deltaY > 0 ? 'down' : 'up');
    };
    const onTouchStart = (e: TouchEvent) => { touchStartY.current = e.touches[0].clientY; };
    const onTouchEnd = (e: TouchEvent) => {
      const diff = touchStartY.current - e.changedTouches[0].clientY;
      if (Math.abs(diff) > 40) handleScroll(diff > 0 ? 'down' : 'up');
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [handleScroll]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black text-white font-sans antialiased">
      <Background />

      {/* 进度控制指示器 */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-5">
        {[...Array(TOTAL_PAGES)].map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`group relative flex items-center justify-end`}
          >
            <span className={`absolute right-8 text-[10px] uppercase tracking-widest text-yellow-500/0 transition-all group-hover:text-yellow-500/80 ${activeIndex === i ? 'text-yellow-500/60' : ''}`}>Page {i+1}</span>
            <div className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full transition-all duration-500 border border-yellow-500/50 ${
              activeIndex === i ? 'bg-yellow-500 scale-150 shadow-[0_0_15px_rgba(234,179,8,1)]' : 'bg-transparent'
            }`} />
          </button>
        ))}
      </div>

      <div className="h-full w-full transition-transform duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)]"
           style={{ transform: `translateY(-${activeIndex * 100}%)` }}>
        
        {/* P1: 封面 */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 0}>
            <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
              <div className="text-yellow-500 text-xs md:text-sm tracking-[0.6em] font-bold opacity-80 uppercase">Noah BU Annual Debrief</div>
              <h1 className="text-4xl md:text-8xl font-black tracking-tight leading-none">
                <span className="block text-white mb-2">正行BU 2025</span>
                <span className="block bg-gradient-to-b from-white via-yellow-400 to-yellow-600 bg-clip-text text-transparent drop-shadow-2xl">年度述职会</span>
              </h1>
              <div className="flex items-center justify-center gap-4">
                <div className="h-px w-12 bg-yellow-500/50"></div>
                <p className="text-sm md:text-2xl text-yellow-100/60 font-light tracking-[0.5em] uppercase">BUILD THE FUTURE TOGETHER</p>
                <div className="h-px w-12 bg-yellow-500/50"></div>
              </div>
            </div>
          </SectionWrapper>
        </section>

        {/* P2: 总体定位 */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 1} title="总体定位">
            <div className="w-full flex flex-col h-full justify-evenly">
              <h3 className="text-2xl md:text-5xl font-bold text-yellow-400 mb-8 md:mb-16 leading-tight text-center">
                年度述职会 + 战略目标与思想的对齐会
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-10">
                {[
                  { t: '战略承接', d: '确保集团战略意图，有效解码业务价值', i: '🎯' },
                  { t: '经营目标达成', d: '确立清晰的实现路径，对齐核心指标', i: '📈' },
                  { t: '人的成长', d: '促进认知进化与团队深度跨维协作', i: '🤝' }
                ].map((item, i) => (
                  <div key={i} className="p-6 md:p-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl hover:border-yellow-500/40 transition-all group">
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{item.i}</div>
                    <h4 className="text-xl md:text-2xl font-bold mb-3 text-yellow-500">{item.t}</h4>
                    <p className="text-white/60 text-sm md:text-lg leading-relaxed">{item.d}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 md:mt-16 p-6 md:p-8 bg-gradient-to-r from-yellow-600/10 to-transparent border-l-2 border-yellow-500 rounded-r-3xl italic text-sm md:text-xl text-white/80 font-light">
                "2025年度述职会，既是收获之际，也是思维盛宴；既是学习之旅，也是团队建设；既是反思复盘，也是战略对齐。"
              </div>
            </div>
          </SectionWrapper>
        </section>

        {/* P3: 四重价值 */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 2} title="四重价值">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 w-full h-full py-4">
              {[
                { t: '总结与反馈', p: ['系统回顾工作', '回看执行路径', '视为成长资源'], tag: '成长的起点' },
                { t: '战略思维', p: ['洞察商业格局', '进行战略推演', '解码OKR目标'], tag: '承接战略' },
                { t: '交流对齐', p: ['促进认知碰撞', '见识拓展意义', '解决协同问题'], tag: '认知对齐' },
                { t: '团队连接', p: ['增强信任理解', '保留组织温度', '共同体意识'], tag: '夯实基础' }
              ].map((item, i) => (
                <div key={i} className="flex flex-col p-4 md:p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all">
                  <div className="text-yellow-500 font-black text-xl mb-2">0{i+1}</div>
                  <h4 className="text-sm md:text-xl font-bold mb-2">{item.t}</h4>
                  <div className="text-[10px] text-yellow-500/80 mb-4 font-bold uppercase tracking-widest bg-yellow-500/10 px-2 py-0.5 rounded-full inline-block w-fit">{item.tag}</div>
                  <ul className="text-[11px] md:text-base text-white/50 space-y-2 leading-snug">
                    {item.p.map((p, j) => <li key={j} className="flex gap-2"><span className="text-yellow-500">•</span>{p}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </SectionWrapper>
        </section>

        {/* P4: 深度参与 */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 3} title="深度参与">
            <div className="flex flex-col md:flex-row justify-between items-center gap-12 w-full">
              <div className="flex-1 space-y-8 text-center md:text-left">
                <h3 className="text-3xl md:text-6xl font-bold leading-tight">
                  在过程中<br/><span className="text-yellow-500">看见与被看见</span>
                </h3>
                <div className="space-y-4 text-lg md:text-2xl font-light">
                  <div className="flex items-center justify-center md:justify-start gap-4 opacity-50">
                    <span className="w-4 h-4 bg-red-500 rounded-full shadow-lg shadow-red-500/30"></span>
                    <p>好的述职不是 <span className="line-through">“抓坏人”</span></p>
                  </div>
                  <div className="flex items-center justify-center md:justify-start gap-4">
                    <span className="w-4 h-4 bg-green-500 rounded-full shadow-lg shadow-green-500/30"></span>
                    <p>而是 <span className="text-green-400 font-bold underline underline-offset-8">“找可能”</span></p>
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-4 md:space-y-6 w-full max-w-md">
                <div className="group p-6 bg-white/5 rounded-3xl border-l-4 border-yellow-500 backdrop-blur-sm hover:bg-white/10 transition-all">
                  <h5 className="text-yellow-500 font-bold text-xl mb-1">述职者 Presenter</h5>
                  <p className="text-white/60 text-sm md:text-lg italic">“接纳心态 · 重点精炼”</p>
                </div>
                <div className="group p-6 bg-white/5 rounded-3xl border-l-4 border-yellow-500 backdrop-blur-sm hover:bg-white/10 transition-all">
                  <h5 className="text-yellow-500 font-bold text-xl mb-1">贡献者 Contributor</h5>
                  <p className="text-white/60 text-sm md:text-lg italic">“照亮盲区 · 建设性反馈”</p>
                </div>
                <div className="text-center py-4 text-yellow-500/80 font-bold animate-pulse">欢迎现场同事踊跃反馈提问</div>
              </div>
            </div>
          </SectionWrapper>
        </section>

        {/* P5: 述职原则 */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 4} title="倡导与原则">
            <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-24 w-full">
              <div className="relative w-48 h-48 md:w-80 md:h-80 flex items-center justify-center group">
                <div className="absolute inset-0 rounded-full border-4 border-white/5 group-hover:border-white/10 transition-all duration-700"></div>
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="50%" cy="50%" r="48%" fill="none" stroke="#D4AF37" strokeWidth="8" strokeDasharray="300%" strokeDashoffset="90%" className="transition-all duration-1000" />
                </svg>
                <div className="text-center z-10">
                  <div className="text-xs md:text-xl opacity-50 uppercase tracking-widest mb-1">过去 Past</div>
                  <div className="text-2xl md:text-4xl font-black text-white/80">30%</div>
                  <div className="w-12 h-px bg-yellow-500/50 mx-auto my-3 md:my-5"></div>
                  <div className="text-xs md:text-xl text-yellow-500 uppercase tracking-widest mb-1">未来 Future</div>
                  <div className="text-3xl md:text-6xl font-black text-yellow-500 drop-shadow-xl">70%</div>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-8">
                {[
                  { l: '结果导向', t: '关注目标达成' },
                  { l: '实事求是', t: '强调数据说话' },
                  { l: '深刻反思', t: '触及灵魂自省' },
                  { l: '考评结合', t: '导向协同互锁' }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 group">
                    <div className="text-2xl md:text-5xl font-black text-yellow-500/20 group-hover:text-yellow-500 transition-colors">0{i+1}</div>
                    <div>
                      <span className="font-bold text-yellow-500 text-sm md:text-2xl block mb-0.5">{item.l}</span>
                      <p className="text-white/40 text-[10px] md:text-base leading-tight">{item.t}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionWrapper>
        </section>

        {/* P6: 述职纪律 */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 5} title="述职纪律">
            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 py-4">
              {[
                { t: '全勤守时', c: '准时开始，准时结束；全程参与，不得无故缺席', i: '⏰' },
                { t: '安静专注', c: '会议期间禁止随意走动、交谈；手机调至静音', i: '🤫' },
                { t: '言简意赅', c: '述职者做好时间管理，精准传达核心价值点', i: '📝' },
                { t: '踊跃发言', c: '提问者踊跃发言贡献见识，遵守信息安全规则', i: '💡' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 md:gap-8 p-5 md:p-8 bg-white/5 border border-white/10 rounded-[2rem] hover:bg-yellow-500/5 transition-all group">
                  <div className="w-12 h-12 md:w-20 md:h-20 bg-yellow-500/10 rounded-2xl flex items-center justify-center text-3xl md:text-5xl group-hover:bg-yellow-500 group-hover:text-black transition-all">
                    {item.i}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg md:text-2xl font-bold text-yellow-500 mb-2">{item.t}</h4>
                    <p className="text-white/50 text-xs md:text-lg leading-relaxed">{item.c}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionWrapper>
        </section>

        {/* P7: 领导力模型 */}
        <section className="h-full w-full overflow-hidden">
          <SectionWrapper isActive={activeIndex === 6} title="商业领导力模型">
            <div className="w-full h-full flex flex-col py-2 max-h-[75vh]">
              <div className="flex-grow w-full border border-white/10 rounded-3xl overflow-hidden bg-white/5 backdrop-blur-sm shadow-2xl">
                <table className="w-full text-[10px] md:text-sm text-left border-collapse h-full">
                  <thead>
                    <tr className="bg-[#4a0000] text-yellow-400 font-bold">
                      <th className="p-3 md:p-5 border-b border-white/10 uppercase tracking-widest text-center">核心维度</th>
                      <th className="p-3 md:p-5 border-b border-white/10 uppercase tracking-widest">关键行为描述</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {[
                      { c: '决断力', i: '战略思维、抓住主要矛盾；敢于决策担责，把握开拓机会' },
                      { c: '理解力', i: '系统性视角、识别变化规律；兼顾大局合理退让，寻求前进' },
                      { c: '连接力', i: '建立信任双赢伙伴关系；协助他人，服务于更高的共同目标' },
                      { c: '执行力', i: '强目标感、在障碍面前不放弃；激发团队斗志、建设组织能力' }
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-white/10 transition-colors">
                        <td className="p-3 md:p-5 font-black text-yellow-500 border-r border-white/10 align-middle text-center bg-yellow-500/5 w-24 md:w-40">
                          {row.c}
                        </td>
                        <td className="p-3 md:p-5 text-white/60 leading-relaxed italic">
                          {row.i}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-center mt-4 text-xs md:text-sm text-white/30 font-light italic">注：适用于诺亚关键岗位人才评估与对齐</p>
            </div>
          </SectionWrapper>
        </section>

        {/* P8: 结尾 */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 7}>
            <div className="text-center space-y-12 md:space-y-20 relative">
              <div className="absolute inset-0 bg-yellow-500/10 blur-[120px] rounded-full"></div>
              <div className="space-y-4 md:space-y-8 animate-in zoom-in duration-1000">
                <h2 className="text-6xl md:text-[12rem] font-black text-white relative leading-none tracking-tighter opacity-90">
                  THANK YOU
                </h2>
                <div className="h-1 w-24 md:w-48 bg-yellow-500 mx-auto rounded-full"></div>
              </div>
              <div className="space-y-4 md:space-y-8">
                <h3 className="text-2xl md:text-6xl font-bold bg-gradient-to-r from-yellow-100 via-yellow-500 to-yellow-100 bg-clip-text text-transparent tracking-widest">
                  心之所向 · 素履以往
                </h3>
                <p className="text-xs md:text-2xl text-white/30 tracking-[0.6em] font-light uppercase">正行BU 2025 年度述职会</p>
              </div>
              <button 
                onClick={() => setActiveIndex(0)}
                className="group relative px-10 py-3 md:px-14 md:py-5 overflow-hidden rounded-full border border-yellow-500/50 hover:border-yellow-500 transition-all duration-500"
              >
                <div className="absolute inset-0 bg-yellow-500/0 group-hover:bg-yellow-500/10 transition-colors"></div>
                <span className="text-yellow-500 font-black text-xs md:text-base tracking-[0.3em] uppercase">重新开启体验</span>
              </button>
            </div>
          </SectionWrapper>
        </section>
      </div>

      {/* 页脚版权 */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 text-[8px] md:text-[10px] text-white/20 tracking-[0.4em] pointer-events-none uppercase font-bold">
        © 2025 NOAH BU ANNUAL DEBRIEFING EXPERIENCE
      </div>

      <style>{`
        .ease-out-expo { transition-timing-function: cubic-bezier(0.19, 1, 0.22, 1); }
      `}</style>
    </div>
  );
};

export default App;
