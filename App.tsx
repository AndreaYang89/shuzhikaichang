
import React, { useState, useEffect, useRef, useCallback } from 'react';
import Background from './components/Background';
import SectionWrapper from './components/SectionWrapper';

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

    setTimeout(() => {
      isScrolling.current = false;
    }, 1000);
  }, [activeIndex]);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 10) return;
      handleScroll(e.deltaY > 0 ? 'down' : 'up');
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      const touchEndY = e.changedTouches[0].clientY;
      const diff = touchStartY.current - touchEndY;
      if (Math.abs(diff) > 50) {
        handleScroll(diff > 0 ? 'down' : 'up');
      }
    };

    window.addEventListener('wheel', onWheel);
    window.addEventListener('touchstart', onTouchStart);
    window.addEventListener('touchend', onTouchEnd);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [handleScroll]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black text-white font-sans selection:bg-yellow-500 selection:text-black">
      <Background />

      {/* Progress Dots */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
        {[...Array(TOTAL_PAGES)].map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 border border-yellow-500/50 ${
              activeIndex === i ? 'bg-yellow-500 scale-125 shadow-[0_0_10px_rgba(234,179,8,0.6)]' : 'bg-transparent'
            }`}
          />
        ))}
      </div>

      {/* Main Content Container */}
      <div 
        className="h-full w-full transition-transform duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)]"
        style={{ transform: `translateY(-${activeIndex * 100}%)` }}
      >
        {/* Page 1: Title */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 0}>
            <div className="text-center space-y-12">
              <div className="inline-block p-4 border-2 border-yellow-500/30 backdrop-blur-md rounded-2xl bg-white/5 animate-bounce">
                 <img src="https://picsum.photos/id/10/200/50" alt="Noah Logo" className="h-8 grayscale invert opacity-80" />
              </div>
              <h1 className="text-5xl md:text-8xl font-bold tracking-tight bg-gradient-to-r from-white via-yellow-200 to-yellow-500 bg-clip-text text-transparent drop-shadow-2xl">
                正行BU2025年度述职会
              </h1>
              <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full"></div>
              <p className="text-xl md:text-2xl text-yellow-100/70 font-light tracking-widest">
                BUILD THE FUTURE TOGETHER
              </p>
            </div>
          </SectionWrapper>
        </section>

        {/* Page 2: General Positioning */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 1}>
            <div className="w-full space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold border-l-4 border-yellow-500 pl-4 mb-12">
                总体定位：<span className="text-yellow-400">年度述职会 + 战略目标与思想的对齐会</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: '战略承接', desc: '确保集团战略意图，有效解码', icon: '🎯' },
                  { title: '经营目标达成', desc: '确立清晰的实现路径', icon: '📈' },
                  { title: '人的成长与连接', desc: '促进认知进化与团队深度协作', icon: '🤝' }
                ].map((item, i) => (
                  <div key={i} className="p-8 bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl hover:bg-white/10 transition-all duration-500">
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <h3 className="text-2xl font-bold mb-3 text-yellow-500">{item.title}</h3>
                    <p className="text-white/70 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-12 p-8 bg-gradient-to-r from-yellow-600/20 to-transparent border-l-2 border-yellow-500 rounded-r-3xl">
                <p className="text-xl italic text-white/90 leading-relaxed">
                  "2025年度述职会，既是收获之际，也是思维盛宴；既是学习之旅，也是团队建设；既是反思复盘，也是战略对齐。"
                </p>
              </div>
            </div>
          </SectionWrapper>
        </section>

        {/* Page 3: Fourfold Value */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 2}>
            <div className="w-full h-full flex flex-col">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
                述职会承载个人与组织进化的 <span className="text-yellow-500">四重价值</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 flex-grow overflow-y-auto max-h-[70vh] p-2">
                {[
                  { title: '个人总结与多维反馈', points: ['通过总结、分享与沉淀，系统回顾年度工作与关键判断', '不仅呈现结果，也回看过程中的取舍、假设与执行路径', '将来自周边的反馈、评价与建议，视为重要的业务实践输入和个人成长资源'], tag: '真实复盘与持续成长的起点' },
                  { title: '战略规划思维的训练', points: ['不只回答做了什么，更要回答：', '是否基于对宏观环境与业务格局的理解作出判断？', '是否围绕集团战略进行系统思考与策略推演？', '是否将战略意图有效解码为岗位应承担的目标与关键结果？'], tag: '从“做事”走向“承接战略”' },
                  { title: '开放学习与交流对齐', points: ['鼓励开放、学习与对齐：', '通过轻量但高质量的交流，促进认知碰撞与视角拓展；', '强调“见识拓展”对个人与组织长期成长的重要意义；', '将2025年已发生或潜在的失败、不确定性摆到桌面，对齐认知，区分判断、执行、系统或协同问题，争取组织层面的协同解决方案。'], tag: '用认知对齐支撑 OKR 落地' },
                  { title: '团队连接与文化建设', points: ['重视团队连接：', '通过正式与非正式的互动，增强信任与理解；', '在高强度的战略与经营讨论之外，保留组织的温度；', '强化共同体意识，夯实长期协作与跨团队配合的基础。'], tag: '为长期协作夯实基础' }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col h-full p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-yellow-500/50 transition-all">
                    <div className="text-yellow-500 font-bold mb-2">0{i+1}</div>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <div className="text-xs text-yellow-500/80 mb-4 font-semibold uppercase tracking-wider">{item.tag}</div>
                    <ul className="text-sm text-white/60 space-y-2 leading-relaxed">
                      {item.points.map((p, j) => <li key={j} className="flex gap-2"><span>•</span>{p}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="text-center mt-8 text-2xl font-light text-yellow-200 animate-pulse">
                看清工作中的取舍与假设
              </div>
            </div>
          </SectionWrapper>
        </section>

        {/* Page 4: Deep Engagement */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 3}>
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                  年终述职：<span className="text-yellow-500">深度参与</span>，在过程中<span className="text-yellow-500">看见与被看见</span>
                </h2>
                <div className="space-y-4 text-xl">
                  <p className="flex items-center gap-4">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                    好的述职不是 <span className="text-red-400 line-through">“抓坏人”</span>
                  </p>
                  <p className="flex items-center gap-4">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                    而是 <span className="text-green-400 font-bold underline underline-offset-8">“找可能”</span>
                  </p>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl border-l-4 border-yellow-500">
                  <p className="text-lg italic">
                    “任何一个人述职，都是一面镜子，照出自己、折射他人。”
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                <div className="p-6 bg-gradient-to-br from-white/10 to-transparent rounded-2xl border border-white/10">
                  <h4 className="text-yellow-500 font-bold text-xl mb-4">述职者 (Presenter)</h4>
                  <ul className="space-y-2 text-white/80">
                    <li>• 对于他人的意见都要有 <span className="text-yellow-400">接纳</span> 的心态</li>
                    <li>• 回答要有 <span className="text-yellow-400">“重点、精炼”</span></li>
                  </ul>
                </div>
                <div className="p-6 bg-gradient-to-br from-white/10 to-transparent rounded-2xl border border-white/10">
                  <h4 className="text-yellow-500 font-bold text-xl mb-4">贡献者 (Contributor)</h4>
                  <ul className="space-y-2 text-white/80">
                    <li>• 要帮助 <span className="text-yellow-400">他人照镜子</span> 看盲区</li>
                    <li>• 要有 <span className="text-yellow-400">建设性</span> 的意见反馈</li>
                  </ul>
                </div>
                <p className="text-center font-bold text-yellow-500/80 animate-bounce">欢迎现场所有同事反馈和提问</p>
              </div>
            </div>
          </SectionWrapper>
        </section>

        {/* Page 5: Principles */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 4}>
            <div className="w-full space-y-12">
              <h2 className="text-3xl md:text-4xl font-bold text-center">
                述职倡导与原则：<span className="text-yellow-500 italic">导向结果，实事求是，深刻反思</span>
              </h2>
              <div className="flex flex-col md:flex-row items-center justify-around gap-12">
                <div className="relative w-64 h-64 md:w-80 md:h-80">
                  {/* Past/Future Circle Chart Visual */}
                  <div className="absolute inset-0 rounded-full border-8 border-white/10"></div>
                  <div className="absolute inset-0 rounded-full border-8 border-yellow-500 border-t-transparent border-l-transparent rotate-[45deg]"></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <div className="text-3xl font-bold">30% 讲过去</div>
                    <div className="w-full h-px bg-white/20 my-2"></div>
                    <div className="text-4xl font-black text-yellow-500">70% 讲未来</div>
                  </div>
                </div>
                
                <div className="space-y-6 max-w-lg">
                  {[
                    { label: '以责任结果为导向', text: '关注目标达成' },
                    { label: '以实事求是为原则', text: '强调数据说话' },
                    { label: '以深刻反思为基础', text: '触及灵魂自省' },
                    { label: '以考评结合为牵引', text: '导向协同互锁' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-6 group">
                      <div className="w-12 h-12 rounded-xl bg-yellow-500 flex items-center justify-center text-black font-bold group-hover:scale-110 transition-transform">
                        {i + 1}
                      </div>
                      <div>
                        <span className="font-bold text-yellow-500 text-lg">{item.label}</span>
                        <p className="text-white/60">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-center text-xl text-white/80 max-w-2xl mx-auto border-t border-white/10 pt-8">
                成功的述职，不仅仅是一个总结；<br/>
                更是如何带我们去到未来，产生价值；如何在未来做得更好。
              </p>
            </div>
          </SectionWrapper>
        </section>

        {/* Page 6: Discipline */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 5}>
            <div className="w-full max-w-4xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
               {/* Decorative Element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/20 blur-3xl rounded-full -mr-16 -mt-16"></div>
              
              <h2 className="text-4xl font-bold text-center mb-12">
                述职纪律：<span className="text-yellow-500">守时、专注、贡献</span>
              </h2>
              
              <div className="space-y-8">
                {[
                  { title: '全勤守时', content: '准时开始，准时结束；全程参与，不得无故缺席', icon: '⏰' },
                  { title: '安静专注', content: '会议期间禁止随意走动、自由交谈；手机调至静音，除评委外不得使用电脑', icon: '🤫' },
                  { title: '言简意赅', content: '述职者做好时间管理，精准传达核心价值', icon: '📝' },
                  { title: '踊跃发言', content: '提问者踊跃发言，遵守信息安全规则', icon: '💡' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 items-start group">
                    <span className="text-3xl grayscale group-hover:grayscale-0 transition-all">{item.icon}</span>
                    <div>
                      <h4 className="text-xl font-bold text-yellow-500 mb-1">{item.title}</h4>
                      <p className="text-white/70 leading-relaxed">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionWrapper>
        </section>

        {/* Page 7: Leadership Model */}
        <section className="h-full w-full overflow-hidden">
          <SectionWrapper isActive={activeIndex === 6}>
            <div className="w-full h-full flex flex-col">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
                诺亚关键岗位人才商业领导力评估模型
              </h2>
              
              <div className="flex-grow overflow-x-auto overflow-y-auto w-full custom-scrollbar">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="bg-yellow-600/30 text-yellow-400 text-sm">
                      <th className="p-4 border border-white/10 w-32">商业领导力</th>
                      <th className="p-4 border border-white/10 w-48">核心维度</th>
                      <th className="p-4 border border-white/10">内涵解析</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs md:text-sm">
                    {[
                      { category: '决断力', items: [
                        { name: '战略思维', text: '洞察市场、商业和技术规律，抓住主要矛盾和矛盾的主要方面' },
                        { name: '战略风险承担', text: '在风险可控范围内，敢于决策和担责，抓住机会用于开拓' }
                      ]},
                      { category: '理解力', items: [
                        { name: '系统性思维', text: '具备全面业务视野和清晰逻辑架构，能识别整体和局部之间的关系，以及业务变化的规律' },
                        { name: '妥协灰度', text: '避免“非黑即白”处理问题，在对方向和原则的认识下，顾全大局，合理退让，寻求“迂回中的前进”' }
                      ]},
                      { category: '与人连接力', items: [
                        { name: '建立客户与伙伴关系', text: '始终保持谦虚的态度，积极探索、及时响应、牵引、满足客户与伙伴的需求，建立基于信任的双赢关系' },
                        { name: '协作影响力', text: '能够协助与配合他人，超越局部利益，服务于更高的共同目标' },
                        { name: '跨文化融合', text: '认知和尊重文化差异，积极融合不同文化，求同存异，让不同文化背景的人成为同路人' }
                      ]},
                      { category: '执行力', items: [
                        { name: '责任结果导向', text: '面向责任结果，有强烈的的目标感，有计划、有策略、有监控，在问题和障碍前不放弃，不断挑战并超越自我' },
                        { name: '激励与发展团队', text: '激发团队斗志，能够帮助他人成长，对人才充满热情' },
                        { name: '组织能力建设', text: '通过流程建设 (一致性)、方法建设 (有效性) 和资源建设 (可持续性)，将能力建在组织上' }
                      ]}
                    ].map((group, i) => (
                      <React.Fragment key={i}>
                        {group.items.map((item, j) => (
                          <tr key={j} className="hover:bg-white/5">
                            {j === 0 && <td rowSpan={group.items.length} className="p-4 border border-white/10 font-bold text-yellow-500 bg-white/5">{group.category}</td>}
                            <td className="p-4 border border-white/10 font-medium text-white/90">{item.name}</td>
                            <td className="p-4 border border-white/10 text-white/60">{item.text}</td>
                          </tr>
                        ))}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </SectionWrapper>
        </section>

        {/* Page 8: Closing */}
        <section className="h-full w-full">
          <SectionWrapper isActive={activeIndex === 7}>
            <div className="text-center space-y-12">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-yellow-500 blur-3xl opacity-20 animate-pulse"></div>
                <h2 className="text-6xl md:text-9xl font-black text-white relative">
                  THANK YOU
                </h2>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-yellow-200 to-yellow-600 bg-clip-text text-transparent">
                心之所向 · 素履以往
              </h3>
              <div className="w-1/3 h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto"></div>
              <p className="text-xl md:text-2xl text-white/50 tracking-[0.5em] font-light">
                正行BU 2025 年度述职会
              </p>
              <button 
                onClick={() => setActiveIndex(0)}
                className="mt-8 px-8 py-3 border border-yellow-500 text-yellow-500 rounded-full hover:bg-yellow-500 hover:text-black transition-all duration-300 uppercase tracking-widest font-bold text-sm"
              >
                Back to Top
              </button>
            </div>
          </SectionWrapper>
        </section>
      </div>

      {/* Footer Branding */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 text-[10px] md:text-xs text-white/30 tracking-widest uppercase font-medium">
        © 2025 NOAH BU ANNUAL DEBRIEFING • HIGH-END BUSINESS EXPERIENCE
      </div>
      
      {/* Scroll Hint */}
      {activeIndex < TOTAL_PAGES - 1 && (
        <div className="fixed bottom-12 right-1/2 translate-x-1/2 z-50 animate-bounce opacity-40">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-yellow-500 rounded-full"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
