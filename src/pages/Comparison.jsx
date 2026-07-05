export function Comparison({ navigateTo }) {
  return (
    <section className="max-w-container-max mx-auto px-4 md:px-8 py-8 md:py-16 w-full text-center sm:text-left flex flex-col items-center sm:items-start animate-fade-in">
      <button 
        onClick={() => navigateTo('home')} 
        className="flex items-center gap-2 text-primary hover:text-primary-dark transition-colors font-sans text-sm mb-8 cursor-pointer focus:outline-none bg-transparent border-none p-0"
      >
        <span className="material-symbols-outlined text-base">arrow_back</span> Back to Home
      </button>
      
      <div className="max-w-5xl w-full">
        <h1 className="font-serif text-[32px] sm:text-[40px] text-on-surface font-bold mb-4">Comparison Matrix</h1>
        <p className="font-sans text-[16px] sm:text-[18px] text-on-surface-variant mb-12 max-w-2xl leading-relaxed mx-auto sm:mx-0">
          Compare BlockGuard with typical browsers, external DNS proxies, and hardware-bound adblockers.
        </p>

        <div className="overflow-x-auto w-full border border-outline-variant/35 rounded-lg bg-surface/50">
          <table className="w-full border-collapse text-left font-sans text-sm md:text-base min-w-[700px]">
            <thead>
              <tr className="border-b border-outline-variant/35 bg-surface-variant/20">
                <th className="p-4 font-serif font-bold text-on-surface">Feature</th>
                <th className="p-4 font-sans text-on-surface-variant font-medium">Browser Ext (uBlock)</th>
                <th className="p-4 font-sans text-on-surface-variant font-medium">NextDNS (Free)</th>
                <th className="p-4 font-sans text-on-surface-variant font-medium">Pi-hole (Hardware)</th>
                <th className="p-4 font-sans font-bold text-primary">BlockGuard CLI</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-outline-variant/20">
                <td className="p-4 font-medium text-on-surface">System-wide Blocking</td>
                <td className="p-4 text-error">❌ Browser only</td>
                <td className="p-4 text-success">✅ Yes</td>
                <td className="p-4 text-success">✅ Yes</td>
                <td className="p-4 text-success font-bold">✅ Yes</td>
              </tr>
              <tr className="border-b border-outline-variant/20">
                <td className="p-4 font-medium text-on-surface">On-the-Go Protection</td>
                <td className="p-4 text-error">❌ Browser only</td>
                <td className="p-4 text-success">✅ Yes</td>
                <td className="p-4 text-error">❌ LAN bound</td>
                <td className="p-4 text-success font-bold">✅ Yes (Runs locally)</td>
              </tr>
              <tr className="border-b border-outline-variant/20">
                <td className="p-4 font-medium text-on-surface">Zero Hardware Cost</td>
                <td className="p-4 text-success">✅ Yes</td>
                <td className="p-4 text-success">✅ Yes</td>
                <td className="p-4 text-error">❌ Needs Raspberry Pi</td>
                <td className="p-4 text-success font-bold">✅ Yes</td>
              </tr>
              <tr className="border-b border-outline-variant/20">
                <td className="p-4 font-medium text-on-surface">DNS Recovery Safety</td>
                <td className="p-4 text-on-surface-variant/40">—</td>
                <td className="p-4 text-error">❌ Breaks if disconnected</td>
                <td className="p-4 text-error">❌ Breaks if disconnected</td>
                <td className="p-4 text-success font-bold">✅ Yes (Auto-rollback)</td>
              </tr>
              <tr className="border-b border-outline-variant/20">
                <td className="p-4 font-medium text-on-surface">CPU & RAM Overhead</td>
                <td className="p-4 text-on-surface-variant">Medium (Browser tab)</td>
                <td className="p-4 text-success">Low (Remote)</td>
                <td className="p-4 text-on-surface-variant">Medium (Docker/Node)</td>
                <td className="p-4 text-success font-bold">Ultra-Low (Native Go)</td>
              </tr>
              <tr className="border-b border-outline-variant/20">
                <td className="p-4 font-medium text-on-surface">Monthly Query Limit</td>
                <td className="p-4 text-success">Unlimited</td>
                <td className="p-4 text-error">300k query cap</td>
                <td className="p-4 text-success">Unlimited</td>
                <td className="p-4 text-success font-bold">Unlimited</td>
              </tr>
              <tr className="border-b border-outline-variant/20">
                <td className="p-4 font-medium text-on-surface">Installation Flow</td>
                <td className="p-4 text-success">Simple Store Addon</td>
                <td className="p-4 text-on-surface-variant">Setup profile keys</td>
                <td className="p-4 text-error">Complex router config</td>
                <td className="p-4 text-success font-bold">One-liner shell cmd</td>
              </tr>
              <tr>
                <td className="p-4 font-medium text-on-surface">Privacy Guarantee</td>
                <td className="p-4 text-success">Local filtering</td>
                <td className="p-4 text-error">Logs query history online</td>
                <td className="p-4 text-success">Local logging</td>
                <td className="p-4 text-success font-bold">100% Offline (Zero logs)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
