export function Privacy({ navigateTo }) {
  return (
    <section className="max-w-container-max mx-auto px-4 md:px-8 py-8 md:py-16 w-full text-center sm:text-left flex flex-col items-center sm:items-start animate-fade-in">
      <button 
        onClick={() => navigateTo('home')} 
        className="flex items-center gap-2 text-primary hover:text-primary-dark transition-colors font-sans text-sm mb-8 cursor-pointer focus:outline-none bg-transparent border-none p-0"
      >
        <span className="material-symbols-outlined text-base">arrow_back</span> Back to Home
      </button>
      <div className="max-w-3xl w-full">
        <h1 className="font-serif text-[32px] sm:text-[40px] text-on-surface font-bold mb-2">Privacy Policy</h1>
        <p className="font-mono text-xs md:text-sm text-on-surface-variant mb-8">Last Updated: July 2026</p>
        
        <div className="space-y-8 text-on-surface-variant leading-relaxed font-sans text-sm md:text-base">
          <div className="card rounded-lg p-6 md:p-8 border border-outline-variant/35 bg-surface/50 text-center sm:text-left">
            <h2 className="font-serif text-lg md:text-xl font-bold text-on-surface mb-3 flex items-center gap-2 justify-center sm:justify-start">
              <span className="material-symbols-outlined text-primary text-xl">shield</span> Our Privacy Pledge
            </h2>
            <p>
              BlockGuard is built from the ground up to respect your digital sovereignty. Because it is a local DNS daemon that runs directly on your operating system, we do not inspect, collect, or monetize your network requests.
            </p>
          </div>

          <div className="space-y-6 text-left">
            <div>
              <h3 className="font-serif text-base md:text-lg font-semibold text-on-surface mb-2">1. Local Resolution</h3>
              <p>
                All DNS query filtering, blocklist evaluation, and wildcard checks happen completely offline in your device's memory. No website history is ever sent to BlockGuard's servers.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-base md:text-lg font-semibold text-on-surface mb-2">2. Upstream DNS Choice</h3>
              <p>
                By default, BlockGuard routes allowed traffic to Cloudflare (<code>1.1.1.1</code>) and Google (<code>8.8.8.8</code>). You are completely free to modify these upstream resolvers to any third-party providers (such as Quad9, Mullvad, or your own self-hosted resolver) via the configuration file.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-base md:text-lg font-semibold text-on-surface mb-2">3. Subscription Activation</h3>
              <p>
                To prevent abuse and support development, license keys verify your subscription validity. When activating, a secure cryptographic hash of your key is sent to verify plan status (e.g., expiration date, device limit). We do not correlate your billing details or email with your local network traffic.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-base md:text-lg font-semibold text-on-surface mb-2">4. Zero Telemetry</h3>
              <p>
                The BlockGuard CLI client does not contain telemetry tracking, crash reporting scripts, or remote configuration hooks. What you run in your terminal stays private on your machine.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
