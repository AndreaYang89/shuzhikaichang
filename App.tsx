
import React, { useState, useEffect, useRef, useCallback } from 'react';

// --- 类型定义 ---
interface SectionWrapperProps {
  children: React.ReactNode;
  isActive: boolean;
  title?: string;
}

// --- 背景组件：极致 C4D 3D 流金丝带效果 ---
const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#700000]">
      {/* 核心渐变背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#300000] via-[#800000] to-[#150000]"></div>
      
      {/* 动态 3D 流金丝带 - 使用 SVG 与滤镜模拟金属质感 */}
      <svg className="absolute inset-0 w-full h-full opacity-50 mix-blend-screen scale-110" viewBox="0 0 1000 1000" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldSilkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0" />
            <stop offset="30%" stopColor="#FDB931" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#FDB931" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
          </linearGradient>
          <filter id="goldGlow">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        <path d="M-100 600 C 150 400 350 800 550 600 S 850 400 1100 600" fill="none" stroke="url(#goldSilkGradient)" strokeWidth="90" filter="url(#goldGlow)">
          <animate attributeName="d" dur="18s" repeatCount="indefinite"
            values="M-100 600 C 150 400 350 800 550 600 S 850 400 1100 600;
                    M-100 600 C 150 750 350 450 550 600 S 850 750 1100 600;
                    M-100 600 C 150 400 350 800 550 600 S 850 400 1100 600" />
        </path>
      </svg>

      {/* 氛围粒子 */}
      <div className="absolute inset-0">
        {[...Array(10)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-yellow-400/10 blur-[90px]"
            style={{
              width: `${Math.random() * 250 + 150}px`,
              height: `${Math.random() * 250 + 150}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `floatAnim ${Math.random() * 12 + 8}s infinite ease-in-out`
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes floatAnim {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
          50% { transform: translate(40px, -30px) scale(1.15); opacity: 0.6; }
        }
      `}</style>
      
      {/* 胶片感噪点 */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }}></div>
    </div>
  );
};

// --- 内容区域包裹组件：强制单屏适配 ---
const SectionWrapper: React.FC<SectionWrapperProps> = ({ children, isActive, title }) => {
  return (
    <div className={`h-full w-full flex flex-col items-center justify-center p-4 md:p-12 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95 blur-md pointer-events-none'}`}>
      <div className="max-w-6xl w-full h-full flex flex-col justify-center items-center relative z-10 text-white overflow-hidden">
        {title && (
          <div className="mb-4 md:mb-10 text-center animate-in slide-in-from-top-4 duration-700">
            <h2 className="text-xl md:text-4xl font-bold inline-block border-l-4 border-yellow-500 pl-4 bg-gradient-to-r from-yellow-500/20 to-transparent pr-12 py-1">
              {title}
            </h2>
          </div>
        )}
        <div className="w-full flex-1 flex flex-col justify-center items-center overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
};

// --- 主程序入口 ---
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
      if (Math.abs(e.deltaY) < 15) return;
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
    <div className="relative h-screen w-screen overflow-hidden bg-black text-white selection:bg-yellow-500 selection:text-black">
      <Background />

      {/* 进度导航 */}
      <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-6">
        {[...Array(TOTAL_PAGES)].map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full transition-all duration-500 border border-yellow-500/50 ${
              activeIndex === i ? 'bg-yellow-500 scale-150 shadow-[0_0_15px_rgba(234,179,8,1)]' : 'bg-transparent'
            }`}
          />
        ))}
      </div>

      {/* 滑动容器 */}
      <div className="h-full w-full transition-transform duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)]"
           style={{ transform: `translateY(-${activeIndex * 100}%)` }}>
        
        {/* P1: 封面 */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 0}>
            <div className="text-center space-y-8 md:space-y-12">
              <div className="text-yellow-500 text-xs md:text-sm tracking-[0.8em] font-bold opacity-70 uppercase">Noah BU Annual Debrief</div>
              <h1 className="text-4xl md:text-9xl font-black tracking-tighter leading-none animate-in fade-in zoom-in-95 duration-1000">
                <span className="block text-white mb-2">正行BU 2025</span>
                <span className="block bg-gradient-to-b from-white via-yellow-400 to-yellow-600 bg-clip-text text-transparent">年度述职会</span>
              </h1>
              <div className="flex items-center justify-center gap-6">
                <div className="h-px w-16 bg-yellow-500/40"></div>
                <p className="text-sm md:text-2xl text-yellow-100/50 font-light tracking-[0.4em] uppercase">BUILD THE FUTURE TOGETHER</p>
                <div className="h-px w-16 bg-yellow-500/40"></div>
              </div>
            </div>
          </SectionWrapper>
        </section>

        {/* P2: 总体定位 */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 1} title="总体定位">
            <div className="w-full flex flex-col h-full justify-evenly py-2">
              <h3 className="text-2xl md:text-5xl font-bold text-yellow-400 mb-6 md:mb-12 leading-tight text-center">
                年度述职会 + 战略目标与思想的对齐会
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                {[
                  { t: '战略承接', d: '确保集团战略意图，有效解码业务价值', i: '🎯' },
                  { t: '经营目标达成', d: '确立清晰的实现路径，对齐核心指标', i: '📈' },
                  { t: '人的成长', d: '促进认知进化与团队深度协作', i: '🤝' }
                ].map((item, i) => (
                  <div key={i} className="p-5 md:p-8 bg-white/5 border border-white/10 rounded-3xl hover:border-yellow-500/30 transition-all text-center">
                    <div className="text-4xl mb-3">{item.i}</div>
                    <h4 className="text-xl md:text-2xl font-bold mb-2 text-yellow-500">{item.t}</h4>
                    <p className="text-white/50 text-xs md:text-base leading-relaxed">{item.d}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 md:mt-10 p-5 md:p-6 bg-gradient-to-r from-yellow-600/10 to-transparent border-l-2 border-yellow-500 rounded-r-3xl italic text-sm md:text-xl text-white/70 font-light leading-relaxed">
                "2025年度述职会，既是收获之际，也是思维盛宴；既是学习之旅，也是团队建设；既是反思复盘，也是战略对齐。"
              </div>
            </div>
          </SectionWrapper>
        </section>

        {/* P3: 四重价值 */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 2} title="四重价值">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 w-full h-full py-4">
              {[
                { t: '总结与反馈', p: ['系统回顾工作', '回看执行路径', '视为成长资源'], tag: '成长的起点' },
                { t: '战略思维', p: ['洞察商业格局', '进行战略推演', '解码OKR目标'], tag: '承接战略' },
                { t: '交流对齐', p: ['促进认知碰撞', '见识拓展意义', '解决协同问题'], tag: '认知对齐' },
                { t: '团队连接', p: ['增强信任理解', '保留组织温度', '共同体意识'], tag: '夯实基础' }
              ].map((item, i) => (
                <div key={i} className="flex flex-col p-4 md:p-6 bg-white/5 border border-white/10 rounded-2xl">
                  <div className="text-yellow-500 font-black text-lg md:text-xl mb-1">0{i+1}</div>
                  <h4 className="text-xs md:text-lg font-bold mb-2">{item.t}</h4>
                  <div className="text-[9px] md:text-[10px] text-yellow-500/80 mb-3 font-bold uppercase tracking-widest bg-yellow-500/10 px-2 py-0.5 rounded-full inline-block">{item.tag}</div>
                  <ul className="text-[10px] md:text-sm text-white/40 space-y-1 md:space-y-2 leading-tight">
                    {item.p.map((p, j) => <li key={j} className="flex gap-1.5"><span className="text-yellow-500">•</span>{p}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </SectionWrapper>
        </section>

        {/* P4: 深度参与 */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 3} title="深度参与">
            <div className="flex flex-col md:flex-row justify-between items-center gap-10 w-full">
              <div className="flex-1 space-y-6 md:space-y-10 text-center md:text-left">
                <h3 className="text-3xl md:text-7xl font-bold leading-tight">
                  在过程中<br/><span className="text-yellow-500">看见与被看见</span>
                </h3>
                <div className="space-y-3 md:space-y-6 text-sm md:text-2xl font-light">
                  <div className="flex items-center justify-center md:justify-start gap-4 opacity-40">
                    <span className="w-3 h-3 bg-red-500 rounded-full shadow-lg"></span>
                    <p>好的述职不是 <span className="line-through">“抓坏人”</span></p>
                  </div>
                  <div className="flex items-center justify-center md:justify-start gap-4">
                    <span className="w-3 h-3 bg-green-500 rounded-full shadow-lg shadow-green-500/30"></span>
                    <p>而是 <span className="text-green-400 font-bold underline underline-offset-8">“找可能”</span></p>
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-3 md:space-y-5 w-full max-w-md">
                <div className="p-5 md:p-6 bg-white/5 rounded-3xl border-l-4 border-yellow-500 backdrop-blur-sm">
                  <h5 className="text-yellow-500 font-bold text-lg md:text-xl mb-1">述职者 Presenter</h5>
                  <p className="text-white/50 text-xs md:text-base italic">“接纳心态 · 重点精炼”</p>
                </div>
                <div className="p-5 md:p-6 bg-white/5 rounded-3xl border-l-4 border-yellow-500 backdrop-blur-sm">
                  <h5 className="text-yellow-500 font-bold text-lg md:text-xl mb-1">贡献者 Contributor</h5>
                  <p className="text-white/50 text-xs md:text-base italic">“照亮盲区 · 建设性反馈”</p>
                </div>
                <div className="text-center pt-2 text-yellow-500/70 font-bold animate-pulse text-xs md:text-lg">欢迎现场同事踊跃反馈提问</div>
              </div>
            </div>
          </SectionWrapper>
        </section>

        {/* P5: 述职原则 */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 4} title="倡导与原则">
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-20 w-full py-2">
              <div className="relative w-40 h-40 md:w-80 md:h-80 flex items-center justify-center group">
                <div className="absolute inset-0 rounded-full border-2 border-white/5"></div>
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="50%" cy="50%" r="48%" fill="none" stroke="#D4AF37" strokeWidth="6" strokeDasharray="300%" strokeDashoffset="90%" className="transition-all duration-1000" />
                </svg>
                <div className="text-center">
                  <div className="text-[10px] md:text-lg opacity-40 uppercase tracking-widest mb-1">过去 Past</div>
                  <div className="text-xl md:text-4xl font-black text-white/70">30%</div>
                  <div className="w-10 h-px bg-yellow-500/30 mx-auto my-2 md:my-4"></div>
                  <div className="text-[10px] md:text-lg text-yellow-500 uppercase tracking-widest mb-1">未来 Future</div>
                  <div className="text-3xl md:text-6xl font-black text-yellow-500">70%</div>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-6">
                {[
                  { l: '结果导向', t: '关注目标达成' },
                  { l: '实事求是', t: '强调数据说话' },
                  { l: '深刻反思', t: '触及灵魂自省' },
                  { l: '考评结合', t: '导向协同互锁' }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                    <div className="text-xl md:text-4xl font-black text-yellow-500/20">0{i+1}</div>
                    <div>
                      <span className="font-bold text-yellow-500 text-sm md:text-xl block">{item.l}</span>
                      <p className="text-white/40 text-[9px] md:text-base">{item.t}</p>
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
            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 py-2">
              {[
                { t: '全勤守时', c: '准时开始，准时结束；全程参与，不得无故缺席', i: '⏰' },
                { t: '安静专注', c: '会议期间禁止随意走动、交谈；手机调至静音', i: '🤫' },
                { t: '言简意赅', c: '述职者做好时间管理，精准传达核心价值点', i: '📝' },
                { t: '踊跃发言', c: '提问者踊跃发言贡献见识，遵守安全规则', i: '💡' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 md:gap-6 p-4 md:p-6 bg-white/5 border border-white/5 rounded-3xl hover:bg-yellow-500/5 transition-all">
                  <div className="w-10 h-10 md:w-16 md:h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center text-2xl md:text-4xl">
                    {item.i}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm md:text-xl font-bold text-yellow-500 mb-1">{item.t}</h4>
                    <p className="text-white/40 text-[10px] md:text-base leading-tight">{item.c}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionWrapper>
        </section>

        {/* P7: 领导力模型 */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 6} title="商业领导力模型">
            <div className="w-full h-full flex flex-col py-1 max-h-[80vh]">
              <div className="flex-grow w-full border border-white/10 rounded-2xl overflow-hidden bg-white/5 shadow-2xl">
                <table className="w-full text-[9px] md:text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-[#400000] text-yellow-400 font-bold border-b border-white/10">
                      <th className="p-2 md:p-4 text-center w-20 md:w-32">核心维度</th>
                      <th className="p-2 md:p-4">关键行为描述</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {[
                      { c: '决断力', i: '洞察规律抓住矛盾；风险可控下敢于决策担责' },
                      { c: '理解力', i: '具备系统视野；合理退让寻求“迂回中的前进”' },
                      { c: '连接力', i: '建立信任双赢关系；协作他人服务于共同目标' },
                      { c: '执行力', i: '强目标感不放弃；激发团队斗志帮助人才成长' }
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-white/5">
                        <td className="p-2 md:p-4 font-black text-yellow-500 border-r border-white/10 text-center bg-white/5">{row.c}</td>
                        <td className="p-2 md:p-4 text-white/50 italic leading-snug">{row.i}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-center mt-3 text-[9px] md:text-sm text-white/30 italic">适用于诺亚关键岗位人才评估</p>
            </div>
          </SectionWrapper>
        </section>

        {/* P8: 结尾 */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 7}>
            <div className="text-center space-y-12 md:space-y-16 relative">
              <div className="absolute inset-0 bg-yellow-500/10 blur-[100px] rounded-full"></div>
              <div className="space-y-4 md:space-y-6">
                <h2 className="text-5xl md:text-[10rem] font-black text-white relative leading-none tracking-tighter opacity-90 animate-pulse">
                  THANK YOU
                </h2>
                <div className="h-1 w-20 md:w-40 bg-yellow-500 mx-auto rounded-full"></div>
              </div>
              <div className="space-y-3 md:space-y-6">
                <h3 className="text-xl md:text-6xl font-bold bg-gradient-to-r from-yellow-100 via-yellow-500 to-yellow-100 bg-clip-text text-transparent tracking-widest">
                  心之所向 · 素履以往
                </h3>
                <p className="text-[10px] md:text-xl text-white/30 tracking-[0.5em] font-light uppercase">正行BU 2025 年度述职会</p>
              </div>
              <button 
                onClick={() => setActiveIndex(0)}
                className="group relative px-8 py-2 md:px-12 md:py-4 overflow-hidden rounded-full border border-yellow-500/30 hover:border-yellow-500 transition-all"
              >
                <span className="text-yellow-500 font-bold text-[10px] md:text-base tracking-widest uppercase">重新开启体验</span>
              </button>
            </div>
          </SectionWrapper>
        </section>
      </div>

      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 text-[8px] md:text-[10px] text-white/20 tracking-[0.4em] pointer-events-none uppercase font-bold">
        © 2025 NOAH BU ANNUAL DEBRIEFING EXPERIENCE
      </div>
    </div>
  );
};

export default App;
