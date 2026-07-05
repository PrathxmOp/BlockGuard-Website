export function Features({ navigateTo }) {
  return (
    <section className="max-w-container-max mx-auto px-4 md:px-8 py-8 md:py-16 w-full text-center sm:text-left flex flex-col items-center sm:items-start animate-fade-in">
      <button 
        onClick={() => navigateTo('home')} 
        className="flex items-center gap-2 text-primary hover:text-primary-dark transition-colors font-sans text-sm mb-8 cursor-pointer focus:outline-none bg-transparent border-none p-0"
      >
        <span className="material-symbols-outlined text-base">arrow_back</span> Back to Home
      </button>
      
      <div className="w-full">
        <h1 className="font-serif text-[32px] sm:text-[40px] text-on-surface font-bold mb-4">Advanced Features</h1>
        <p className="font-sans text-[16px] sm:text-[18px] text-on-surface-variant mb-16 max-w-2xl leading-relaxed mx-auto sm:mx-0">
          Operating directly at the OS level, BlockGuard executes lightweight domain inspection, filtering, and caching with zero impact on network latency.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14 text-left w-full">
          {/* Feature 1 */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="material-symbols-outlined text-[28px] text-primary mb-3.5">speed</span>
            <h3 className="font-sans text-[18px] font-semibold text-on-surface mb-2">Sub-Millisecond Cache</h3>
            <p className="text-on-surface-variant text-sm md:text-[15px] leading-relaxed">
              Queries for previously allowed domains bypass external upstream requests entirely, resolving in microseconds from local in-memory storage.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="material-symbols-outlined text-[28px] text-primary mb-3.5">rule</span>
            <h3 className="font-sans text-[18px] font-semibold text-on-surface mb-2">Massive Rule Engine</h3>
            <p className="text-on-surface-variant text-sm md:text-[15px] leading-relaxed">
              Designed to ingest and filter over 1.4 million active blocking rules dynamically compiled from StevenBlack, AdGuard, and custom lists.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="material-symbols-outlined text-[28px] text-primary mb-3.5">vpn_key</span>
            <h3 className="font-sans text-[18px] font-semibold text-on-surface mb-2">Wildcard Matching</h3>
            <p className="text-on-surface-variant text-sm md:text-[15px] leading-relaxed">
              Captures complex tracking patterns instantly. Rules targeting base domains automatically cascade to all subdomains with zero computational penalty.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="material-symbols-outlined text-[28px] text-primary mb-3.5">sync_alt</span>
            <h3 className="font-sans text-[18px] font-semibold text-on-surface mb-2">DNS Auto-Recovery</h3>
            <p className="text-on-surface-variant text-sm md:text-[15px] leading-relaxed">
              Includes a built-in safety net daemon. If BlockGuard is stopped or crashes, system DNS is rolled back immediately, keeping you connected.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="material-symbols-outlined text-[28px] text-primary mb-3.5">settings_suggest</span>
            <h3 className="font-sans text-[18px] font-semibold text-on-surface mb-2">Custom Upstreams</h3>
            <p className="text-on-surface-variant text-sm md:text-[15px] leading-relaxed">
              Route filtered requests to any encrypted or standard upstream provider (Quad9, Mullvad DNS, Cloudflare, or local self-hosted networks).
            </p>
          </div>

          {/* Feature 6 */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="material-symbols-outlined text-[28px] text-primary mb-3.5">code</span>
            <h3 className="font-sans text-[18px] font-semibold text-on-surface mb-2">Interactive Whitelisting</h3>
            <p className="text-on-surface-variant text-sm md:text-[15px] leading-relaxed">
              Directly manage allowed trackers, affiliate redirects, and diagnostic endpoints via quick CLI commands: <code className="font-mono text-[13px] bg-primary/5 text-primary px-1.5 py-0.5 rounded border border-primary/10 font-bold whitespace-nowrap">blockguard whitelist add example.com</code>.
            </p>
          </div>

          {/* Feature 7 */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="material-symbols-outlined text-[28px] text-primary mb-3.5">memory</span>
            <h3 className="font-sans text-[18px] font-semibold text-on-surface mb-2">Zero Memory Overhead</h3>
            <p className="text-on-surface-variant text-sm md:text-[15px] leading-relaxed">
              Written in optimized Go. Runs quietly in the background consuming near-zero CPU cycles and keeping memory footprint under 15MB.
            </p>
          </div>

          {/* Feature 8 */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="material-symbols-outlined text-[28px] text-primary mb-3.5">description</span>
            <h3 className="font-sans text-[18px] font-semibold text-on-surface mb-2">Dual hosts-file Sync</h3>
            <p className="text-on-surface-variant text-sm md:text-[15px] leading-relaxed">
              Supports dual-mode configuration. Optionally writes blocked hosts directly into <code className="font-mono text-[13px] bg-on-surface/5 text-on-surface px-1.5 py-0.5 rounded border border-outline-variant/30 font-semibold">/etc/hosts</code> for legacy platforms without DNS daemons.
            </p>
          </div>

          {/* Feature 9 */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="material-symbols-outlined text-[28px] text-primary mb-3.5">construction</span>
            <h3 className="font-sans text-[18px] font-semibold text-on-surface mb-2">Interactive Setup</h3>
            <p className="text-on-surface-variant text-sm md:text-[15px] leading-relaxed">
              Run <code className="font-mono text-[13px] bg-primary/5 text-primary px-1.5 py-0.5 rounded border border-primary/10 font-bold whitespace-nowrap">sudo blockguard configure</code> to trigger an interactive setup wizard for customizing upstreams, log levels, and cache settings.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
