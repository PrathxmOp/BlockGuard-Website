import { useState } from 'preact/hooks'

export function Home({ navigateTo, copyToClipboard, copied, openPlanModal }) {
  const [terminalTab, setTerminalTab] = useState('status')
  const [activeFaq, setActiveFaq] = useState(null)

  return (
    <>
      {/* Hero Section */}
      <section className="max-w-container-max mx-auto px-4 md:px-8 py-8 md:py-16 lg:py-[80px] grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <div className="space-y-4 md:space-y-6 relative z-10 text-center lg:text-left flex flex-col items-center lg:items-start w-full">
          <h1 className="font-serif text-[32px] sm:text-[40px] md:text-[56px] text-on-surface font-bold leading-tight max-w-2xl">
            System-wide Ad Blocking. <span className="text-accent italic font-serif">Native Performance.</span>
          </h1>
          <p className="font-sans text-[16px] sm:text-[17px] md:text-[18px] text-on-surface-variant max-w-xl leading-relaxed mx-auto lg:mx-0">
            A fast, system-wide DNS ad-blocker &amp; tracker protection tool written in Go. Operates at the OS level to protect every application, game, and terminal process.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-2 w-full sm:w-auto justify-center lg:justify-start">
            <a href="https://github.com/PrathxmOp/BlockGuard/releases" target="_blank" rel="noopener noreferrer" className="bg-on-surface text-white hover:bg-on-surface/90 font-medium px-6 md:px-8 py-3 rounded-sm active:scale-95 transition-all flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer text-sm">
              <span className="material-symbols-outlined font-light text-xl">download</span> Download CLI
            </a>
            <button 
              onClick={() => openPlanModal({
                title: "3-Day Free Trial",
                price: "$0",
                description: "Get instant access to BlockGuard to test local system-wide protection and check connection speeds."
              })} 
              className="btn-ghost font-medium px-6 md:px-8 py-3 rounded-sm active:scale-95 transition-all flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer text-sm focus:outline-none"
            >
              Try 3-Days Free via Signal
            </button>
          </div>
          <div className="flex items-center gap-2 pt-2 text-on-surface-variant font-sans text-xs md:text-sm justify-center lg:justify-start">
            <span className="material-symbols-outlined text-primary animate-pulse text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            <span>macOS, Linux, Windows Subsystem</span>
          </div>
        </div>

        {/* Interactive Terminal Mockup */}
        <div className="relative z-10 w-full">
          <div className="terminal-block rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
            {/* Terminal Header */}
            <div className="terminal-header px-4 py-2.5 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-error"></div>
                  <div className="w-3 h-3 rounded-full bg-warning"></div>
                  <div className="w-3 h-3 rounded-full bg-success"></div>
                </div>
                <div className="font-mono text-xs md:text-[14px] text-on-surface-variant ml-2 md:ml-4">user@host: ~</div>
              </div>
              <button 
                onClick={copyToClipboard}
                className="flex items-center gap-1 font-mono text-xs text-on-surface-variant hover:text-primary transition-colors focus:outline-none cursor-pointer bg-transparent border-none p-0"
                title="Copy start command"
              >
                <span className="material-symbols-outlined text-sm">{copied ? 'done' : 'content_copy'}</span>
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            {/* Interactive Tabs */}
            <div className="bg-surface-variant/20 border-b border-outline-variant/35 px-4 py-2 flex flex-wrap gap-2">
              <button 
                onClick={() => setTerminalTab('activate')} 
                className={`px-3 py-1 font-mono text-xs rounded-sm transition-all focus:outline-none cursor-pointer ${terminalTab === 'activate' ? 'bg-primary text-white font-bold shadow-sm' : 'text-on-surface-variant hover:bg-surface-variant/40'}`}
              >
                activate
              </button>
              <button 
                onClick={() => setTerminalTab('start')} 
                className={`px-3 py-1 font-mono text-xs rounded-sm transition-all focus:outline-none cursor-pointer ${terminalTab === 'start' ? 'bg-primary text-white font-bold shadow-sm' : 'text-on-surface-variant hover:bg-surface-variant/40'}`}
              >
                start
              </button>
              <button 
                onClick={() => setTerminalTab('status')} 
                className={`px-3 py-1 font-mono text-xs rounded-sm transition-all focus:outline-none cursor-pointer ${terminalTab === 'status' ? 'bg-primary text-white font-bold shadow-sm' : 'text-on-surface-variant hover:bg-surface-variant/40'}`}
              >
                status
              </button>
              <button 
                onClick={() => setTerminalTab('stop')} 
                className={`px-3 py-1 font-mono text-xs rounded-sm transition-all focus:outline-none cursor-pointer ${terminalTab === 'stop' ? 'bg-primary text-white font-bold shadow-sm' : 'text-on-surface-variant hover:bg-surface-variant/40'}`}
              >
                stop
              </button>
            </div>

            {/* Terminal Body */}
            <div className="p-5 md:p-6 font-mono text-xs md:text-[13px] lg:text-[14px] h-[340px] md:h-[370px] overflow-y-auto relative text-on-surface bg-white text-left scrollbar-thin">
              {terminalTab === 'activate' && (
                <div className="space-y-1 animate-fade-in">
                  <div><span className="text-primary font-bold">prathxm@fedora:~/Development/BlackHole$</span> sudo blockguard activate PRAT••••••••</div>
                  <div className="text-on-surface-variant">Validating subscription license key...</div>
                  <div className="text-success font-semibold">✓ Activation Successful!</div>
                  <div className="grid grid-cols-[80px_1fr] gap-2 pt-3">
                    <span className="text-on-surface-variant font-medium">Plan:</span> <span className="text-on-surface font-semibold">Pro</span>
                    <span className="text-on-surface-variant font-medium">Email:</span> <span className="text-on-surface">p7••••••••@gmail.com</span>
                    <span className="text-on-surface-variant font-medium">Expires:</span> <span className="text-on-surface">05 Jul 27 20:48 UTC</span>
                  </div>
                  {/* Pulsing Cursor */}
                  <div className="w-1.5 h-3.5 bg-primary animate-pulse mt-3 inline-block align-middle"></div>
                </div>
              )}

              {terminalTab === 'start' && (
                <div className="space-y-1.5 animate-fade-in">
                  <div><span className="text-primary font-bold">prathxm@fedora:~/Development/BlackHole$</span> sudo blockguard start</div>
                  <div className="text-success font-semibold">✓ BlockGuard started successfully in background (PID: 182264).</div>
                  <div className="pl-4 text-on-surface-variant space-y-0.5">
                    <div>DNS Server:  <span className="text-on-surface font-semibold">127.0.0.1:53</span></div>
                    <div>API Server:  <span className="text-on-surface font-semibold">http://127.0.0.1:4321</span></div>
                  </div>
                  <div className="text-success font-semibold">✓ System DNS routed through BlockGuard (system-wide ad blocking active)</div>
                  {/* Pulsing Cursor */}
                  <div className="w-1.5 h-3.5 bg-primary animate-pulse mt-2 inline-block align-middle"></div>
                </div>
              )}

              {terminalTab === 'status' && (
                <div className="space-y-1 animate-fade-in text-[11px] sm:text-xs md:text-[13px] leading-tight">
                  <div><span className="text-primary font-bold">prathxm@fedora:~/Development/BlackHole$</span> sudo blockguard status</div>
                  <div className="text-on-surface font-semibold mt-1">BlockGuard is running (PID 182264).</div>
                  
                  <div className="grid grid-cols-[110px_1fr] gap-x-2 gap-y-0.5 pt-2 border-b border-outline-variant/15 pb-2 mb-2 max-w-[280px]">
                    <span className="text-on-surface-variant">Uptime:</span> <span className="text-on-surface">21s</span>
                    <span className="text-on-surface-variant">Total Queries:</span> <span className="text-on-surface font-semibold">115</span>
                    <span className="text-on-surface-variant">Blocked:</span> <span className="text-error font-semibold">38 (33.04%)</span>
                    <span className="text-on-surface-variant">Allowed:</span> <span className="text-success font-semibold">77 (66.96%)</span>
                    <span className="text-on-surface-variant">Cache Hits:</span> <span className="text-primary font-semibold">27 (23.48%)</span>
                  </div>

                  <div className="font-bold text-on-surface pt-1">Top Blocked Domains:</div>
                  <div className="font-mono leading-[1.1] text-on-surface-variant overflow-x-auto whitespace-pre font-light text-[10px] sm:text-[11px] md:text-xs py-1">
{`┌────────────────────────────────┬────────┐
│             DOMAIN             │ BLOCKS │
├────────────────────────────────┼────────┤
│ ogads-pa.clients6.google.com   │ 11     │
│ cdn.adsafeprotected.com        │ 3      │
│ segment-data-us-east.zqtk.net  │ 3      │
│ securepubads.g.doubleclick.net │ 3      │
│ static.adsafeprotected.com     │ 3      │
│ tpc.googlesyndication.com      │ 3      │
│ pagead2.googlesyndication.com  │ 3      │
│ config.aps.amazon-adsystem.com │ 3      │
│ ib.adnxs.com                   │ 3      │
│ js-sec.indexww.com             │ 3      │
└────────────────────────────────┴────────┘`}
                  </div>
                  {/* Pulsing Cursor */}
                  <div className="w-1.5 h-3.5 bg-primary animate-pulse inline-block align-middle"></div>
                </div>
              )}

              {terminalTab === 'stop' && (
                <div className="space-y-1.5 animate-fade-in">
                  <div><span className="text-primary font-bold">prathxm@fedora:~/Development/BlackHole$</span> sudo blockguard stop</div>
                  <div className="text-on-surface-variant">Stopping BlockGuard (PID 182264)...</div>
                  <div className="text-on-surface font-semibold">BlockGuard stopped successfully.</div>
                  <div className="text-success font-semibold">✓ System DNS restored to default settings.</div>
                  {/* Pulsing Cursor */}
                  <div className="w-1.5 h-3.5 bg-primary animate-pulse mt-2 inline-block align-middle"></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>



      {/* Feature Grid (Bento Style) */}
      <section className="max-w-container-max mx-auto px-4 md:px-8 py-10 md:py-16 text-center md:text-left" id="features">
        <div className="mb-6 md:mb-8 text-center md:text-left">
          <h2 className="font-serif text-[24px] sm:text-[28px] md:text-[32px] font-bold text-on-surface">Architecture</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Feature 1 */}
          <div className="card rounded-lg p-6 md:p-8 hover:border-primary/50 transition-all duration-300 group flex flex-col items-center md:items-start text-center md:text-left">
            <span className="material-symbols-outlined text-[32px] text-primary mb-4 group-hover:scale-110 transition-transform w-fit mx-auto md:mx-0">bolt</span>
            <h3 className="font-sans text-[18px] md:text-[20px] font-semibold text-on-surface mb-2">Native Speed</h3>
            <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">Go-powered native performance ensures zero latency added to your network requests. Bypasses bulky browser extension limitations.</p>
          </div>
          {/* Feature 2 */}
          <div className="card rounded-lg p-6 md:p-8 hover:border-primary/50 transition-all duration-300 group flex flex-col items-center md:items-start text-center md:text-left">
            <span className="material-symbols-outlined text-[32px] text-primary mb-4 group-hover:scale-110 transition-transform w-fit mx-auto md:mx-0">wifi</span>
            <h3 className="font-sans text-[18px] md:text-[20px] font-semibold text-on-surface mb-2">Total Portability</h3>
            <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">Takes protection everywhere. Secures your entire system on public coffee shop Wi-Fi and mobile hotspots automatically.</p>
          </div>
          {/* Feature 3 */}
          <div className="card rounded-lg p-6 md:p-8 hover:border-primary/50 transition-all duration-300 group flex flex-col items-center md:items-start text-center md:text-left">
            <span className="material-symbols-outlined text-[32px] text-on-surface mb-4 group-hover:scale-110 transition-transform w-fit mx-auto md:mx-0">verified_user</span>
            <h3 className="font-sans text-[18px] md:text-[20px] font-semibold text-on-surface mb-2">DNS Auto-Recovery</h3>
            <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">Safe DNS rollback safety net. If the daemon stops unexpectedly, system DNS is automatically restored so you're never locked offline.</p>
          </div>
        </div>
      </section>

      {/* Pricing & Trust */}
      <section className="max-w-container-max mx-auto px-4 md:px-8 py-10 md:py-16 text-center sm:text-left" id="pricing">
        <div className="mb-6 md:mb-8 text-center">
          <h2 className="font-serif text-[24px] sm:text-[28px] md:text-[32px] font-bold text-on-surface">Transparent Security</h2>
        </div>
        <div className="flex flex-col md:flex-row justify-center gap-6 lg:gap-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 w-full">
            {/* 7-Day Free Trial */}
            <div className="card rounded-lg p-6 md:p-8 flex flex-col items-center sm:items-start text-center sm:text-left hover:border-primary/30 transition-all duration-300">
              <h3 className="font-serif text-[20px] md:text-[24px] text-on-surface mb-2 font-bold">Free Trial</h3>
              <div className="font-sans text-[28px] md:text-[32px] text-on-surface font-bold mb-4">$0<span className="text-on-surface-variant font-sans text-sm md:text-base font-normal">/7d</span></div>
              <ul className="space-y-2 mb-6 md:mb-8 flex-grow text-on-surface-variant text-sm md:text-base w-full">
                <li className="flex items-center gap-2 justify-center sm:justify-start"><span className="material-symbols-outlined text-primary text-sm font-bold">check</span> 2 device limit</li>
                <li className="flex items-center gap-2 justify-center sm:justify-start"><span className="material-symbols-outlined text-primary text-sm font-bold">check</span> Premium blocklists</li>
                <li className="flex items-center gap-2 justify-center sm:justify-start"><span className="material-symbols-outlined text-on-surface-variant/40 text-sm font-bold">close</span> No priority support</li>
              </ul>
              <button 
                onClick={() => openPlanModal({
                  title: "7-Day Free Trial",
                  price: "$0",
                  period: "/7d",
                  description: "Extended trial key for evaluating premium rules and checking caching efficiency across all devices."
                })} 
                className="btn-ghost w-full py-2.5 rounded-sm font-medium active:scale-95 transition-all mt-auto cursor-pointer text-center text-sm focus:outline-none"
              >
                Start Trial
              </button>
            </div>
            {/* Monthly Access */}
            <div className="card-highlight rounded-lg p-6 md:p-8 flex flex-col items-center sm:items-start text-center sm:text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-primary text-white font-sans text-[10px] px-2.5 py-1 rounded-bl-sm font-bold uppercase tracking-wider">POPULAR</div>
              <h3 className="font-serif text-[20px] md:text-[24px] text-on-surface mb-2 font-bold">Monthly</h3>
              <div className="font-sans text-[28px] md:text-[32px] text-on-surface font-bold mb-4">$2<span className="text-on-surface-variant font-sans text-sm md:text-base font-normal">/mo</span></div>
              <ul className="space-y-2 mb-6 md:mb-8 flex-grow text-on-surface-variant text-sm md:text-base w-full">
                <li className="flex items-center gap-2 justify-center sm:justify-start"><span className="material-symbols-outlined text-primary text-sm font-bold">check</span> 5 device limit</li>
                <li className="flex items-center gap-2 justify-center sm:justify-start"><span className="material-symbols-outlined text-primary text-sm font-bold">check</span> Premium blocklists</li>
                <li className="flex items-center gap-2 justify-center sm:justify-start"><span className="material-symbols-outlined text-primary text-sm font-bold">check</span> Priority support</li>
              </ul>
              <button 
                onClick={() => openPlanModal({
                  title: "Monthly Plan",
                  price: "$2",
                  period: "/mo",
                  description: "Continuous protection with priority updates, access to premium blocklists, and support for up to 5 devices."
                })} 
                className="bg-primary text-white w-full py-2.5 rounded-sm font-medium hover:bg-primary-dark active:scale-95 transition-all mt-auto cursor-pointer text-center text-sm focus:outline-none border-none"
              >
                Subscribe
              </button>
            </div>
            {/* Yearly Access */}
            <div className="card rounded-lg p-6 md:p-8 flex flex-col items-center sm:items-start text-center sm:text-left hover:border-primary/30 transition-all duration-300">
              <h3 className="font-serif text-[20px] md:text-[24px] text-on-surface mb-2 font-bold">Yearly</h3>
              <div className="font-sans text-[28px] md:text-[32px] text-on-surface font-bold mb-4">$18<span className="text-on-surface-variant font-sans text-sm md:text-base font-normal">/yr</span></div>
              <ul className="space-y-2 mb-6 md:mb-8 flex-grow text-on-surface-variant text-sm md:text-base w-full">
                <li className="flex items-center gap-2 justify-center sm:justify-start"><span className="material-symbols-outlined text-primary text-sm font-bold">check</span> 5 device limit</li>
                <li className="flex items-center gap-2 justify-center sm:justify-start"><span className="material-symbols-outlined text-primary text-sm font-bold">check</span> Premium blocklists</li>
                <li className="flex items-center gap-2 justify-center sm:justify-start"><span className="material-symbols-outlined text-primary text-sm font-bold">check</span> Priority support</li>
              </ul>
              <button 
                onClick={() => openPlanModal({
                  title: "Yearly Plan",
                  price: "$18",
                  period: "/yr",
                  description: "Our most valued tier. Complete system-wide adblocking for a full year, priority support, and up to 5 devices."
                })} 
                className="btn-ghost w-full py-2.5 rounded-sm font-medium active:scale-95 transition-all mt-auto cursor-pointer text-center text-sm focus:outline-none"
              >
                Subscribe
              </button>
            </div>
            {/* Custom Plan */}
            <div className="card rounded-lg p-6 md:p-8 flex flex-col items-center sm:items-start text-center sm:text-left hover:border-primary/30 transition-all duration-300">
              <h3 className="font-serif text-[20px] md:text-[24px] text-on-surface mb-2 font-bold">Custom</h3>
              <div className="font-sans text-[28px] md:text-[32px] text-on-surface font-bold mb-4">$1 – $20</div>
              <p className="text-on-surface-variant text-xs md:text-sm mb-4 font-sans leading-relaxed mx-auto sm:mx-0">Tailor BlockGuard to your team's needs.</p>
              <ul className="space-y-2 mb-6 md:mb-8 flex-grow text-on-surface-variant text-sm md:text-base w-full">
                <li className="flex items-center gap-2 justify-center sm:justify-start"><span className="material-symbols-outlined text-primary text-sm font-bold">check</span> Flexible limits</li>
                <li className="flex items-center gap-2 justify-center sm:justify-start"><span className="material-symbols-outlined text-primary text-sm font-bold">check</span> Dedicated support</li>
                <li className="flex items-center gap-2 justify-center sm:justify-start"><span className="material-symbols-outlined text-primary text-sm font-bold">check</span> Enterprise lists</li>
              </ul>
              <button 
                onClick={() => openPlanModal({
                  title: "Custom Plan",
                  price: "$1 – $20",
                  description: "Tailored device limits, custom enterprise blocklist integration, and dedicated developer support."
                })} 
                className="btn-ghost w-full py-2.5 rounded-sm font-medium active:scale-95 transition-all mt-auto cursor-pointer text-center text-sm focus:outline-none"
              >
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto px-4 py-16 md:py-24" id="faq">
        <h2 className="font-serif text-[28px] sm:text-[32px] font-bold text-on-surface text-center mb-10 md:mb-12">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {[
            {
              q: "How does BlockGuard achieve zero latency?",
              a: "BlockGuard runs locally as an optimized Go daemon with an in-memory DNS cache. It filters requests instantly and responds to blocked domains without making any network calls. Permitted domain queries that are cached resolve in microseconds."
            },
            {
              q: "Does it require account creation or telemetry?",
              a: <>No. BlockGuard operates completely offline-first. We do not require accounts, track your query history, or collect telemetry. A license key is validated once via a secure remote endpoint and stored locally at <code className="font-mono text-[12px] bg-on-surface/5 text-on-surface px-1.5 py-0.5 rounded border border-outline-variant/30 font-semibold">~/.blockguard/license.json</code>.</>
            },
            {
              q: "Is it compatible with my existing VPN?",
              a: <>Yes. BlockGuard binds to your local loopback interface <code className="font-mono text-[12px] bg-on-surface/5 text-on-surface px-1.5 py-0.5 rounded border border-outline-variant/30 font-semibold">127.0.0.1:53</code>. It filters out ad/tracker queries locally, while forwarding allowed traffic through your system's active network connection (which is secured by your VPN tunnel).</>
            },
            {
              q: "How do I update filters or uninstall?",
              a: <>To download the latest rules, run <code className="font-mono text-[12px] bg-primary/5 text-primary px-1.5 py-0.5 rounded border border-primary/10 font-bold">sudo blockguard filters update</code>. To upgrade BlockGuard itself, run <code className="font-mono text-[12px] bg-primary/5 text-primary px-1.5 py-0.5 rounded border border-primary/10 font-bold">sudo blockguard update</code>. To uninstall, run <code className="font-mono text-[12px] bg-primary/5 text-primary px-1.5 py-0.5 rounded border border-primary/10 font-bold">sudo blockguard stop</code> (to safely restore default system DNS), then delete the executable and the <code className="font-mono text-[12px] bg-on-surface/5 text-on-surface px-1.5 py-0.5 rounded border border-outline-variant/30 font-semibold">~/.blockguard</code> directory.</>
            }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="border-b border-outline-variant/30 pb-4 transition-all duration-300"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full flex justify-between items-center py-3 text-left font-sans text-base md:text-[17px] font-semibold text-on-surface hover:text-primary transition-colors cursor-pointer focus:outline-none bg-transparent border-none p-0"
              >
                <span>{item.q}</span>
                <span className="material-symbols-outlined text-primary text-xl transition-transform duration-300" style={{ transform: activeFaq === idx ? 'rotate(180deg)' : 'rotate(0)' }}>
                  keyboard_arrow_down
                </span>
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ${activeFaq === idx ? 'max-h-40 mt-2' : 'max-h-0'}`}
              >
                <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed pb-2">
                  {item.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Security & Trust (Transparency Panel) */}
      <section className="border-t border-outline-variant/25 bg-surface-variant/10 w-full py-16 md:py-24" id="transparency">
        <div className="max-w-container-max mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-serif text-[28px] sm:text-[32px] font-bold text-on-surface mb-4">
              Security &amp; Integrity
            </h2>
            <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
              BlockGuard runs with elevated permissions to bind network listeners. We hold ourselves to the highest standards of transparency and digital hygiene.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center md:text-left mt-8">
            {/* Trust Point 1 */}
            <div className="flex flex-col items-center md:items-start space-y-3">
              <span className="material-symbols-outlined text-[26px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>gpp_good</span>
              <h3 className="font-sans text-base md:text-lg font-bold text-on-surface">Offline-First Privacy</h3>
              <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
                All DNS filtering happens locally in system memory. No web queries, destination IPs, or browsing history are ever stored or sent to remote servers.
              </p>
            </div>
            {/* Trust Point 2 */}
            <div className="flex flex-col items-center md:items-start space-y-3">
              <span className="material-symbols-outlined text-[26px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>admin_panel_settings</span>
              <h3 className="font-sans text-base md:text-lg font-bold text-on-surface">Privileged Port Binding</h3>
              <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
                Unix systems restrict DNS port 53 to root users. BlockGuard requires <code className="font-mono text-[11px] bg-on-surface/5 text-on-surface px-1.5 py-0.5 rounded border border-outline-variant/30 font-semibold">sudo</code> permissions solely to configure systemd-resolved links and bind loopback sockets.
              </p>
            </div>
            {/* Trust Point 3 */}
            <div className="flex flex-col items-center md:items-start space-y-3">
              <span className="material-symbols-outlined text-[26px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>published_with_changes</span>
              <h3 className="font-sans text-base md:text-lg font-bold text-on-surface">Verifiable Binaries</h3>
              <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
                Every release compilation generates cryptographic SHA-256 signatures, published on our GitHub releases tab, so you can inspect binary hash integrity before running on your machine.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
