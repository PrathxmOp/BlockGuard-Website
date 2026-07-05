import { useState, useEffect } from 'preact/hooks'
import { Home } from './pages/Home'
import { Privacy } from './pages/Privacy'
import { Features } from './pages/Features'
import { Comparison } from './pages/Comparison'
import { Support } from './pages/Support'
import { PlanModal } from './components/PlanModal'

export function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const getPageFromHash = () => {
    const hash = window.location.hash.replace('#', '')
    const validPages = ['home', 'features', 'comparison', 'support', 'privacy']
    return validPages.includes(hash) ? hash : 'home'
  }

  const [currentPage, setCurrentPage] = useState(getPageFromHash)
  
  // Modal states
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText('blockguard --start')
    copied || setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      const validPages = ['home', 'features', 'comparison', 'support', 'privacy']
      setCurrentPage(validPages.includes(hash) ? hash : 'home')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigateTo = (page, anchor) => {
    window.location.hash = page === 'home' ? '' : page
    setCurrentPage(page)
    setIsMenuOpen(false)
    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 50)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const openPlanModal = (plan) => {
    setSelectedPlan(plan)
    setIsModalOpen(true)
  }

  const closePlanModal = () => {
    setIsModalOpen(false)
    setSelectedPlan(null)
  }

  return (
    <div className="min-h-screen font-sans text-base antialiased overflow-x-hidden selection:bg-primary/20 selection:text-on-surface bg-background">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 glass-nav border-b border-outline-variant/35 hidden md:block">
        <div className="flex justify-between items-center max-w-container-max mx-auto px-4 md:px-8 py-4 relative">
          <div onClick={() => navigateTo('home')} className="font-serif italic text-[26px] font-bold text-on-surface tracking-tight cursor-pointer">BlockGuard</div>
          <div className="hidden md:flex gap-4 lg:gap-8 items-center absolute left-1/2 -translate-x-1/2">
            <a onClick={(e) => { e.preventDefault(); navigateTo('features'); }} className="text-on-surface-variant hover:text-primary transition-colors duration-200 px-2 py-1 font-sans text-base cursor-pointer" href="#">Features</a>
            <a onClick={(e) => { e.preventDefault(); navigateTo('comparison'); }} className="text-on-surface-variant hover:text-primary transition-colors duration-200 px-2 py-1 font-sans text-base cursor-pointer" href="#">Comparison</a>
            <a onClick={(e) => { e.preventDefault(); navigateTo('support'); }} className="text-on-surface-variant hover:text-primary transition-colors duration-200 px-2 py-1 font-sans text-base cursor-pointer" href="#">Support</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors duration-200 px-2 py-1 font-sans text-base" href="https://prathxmop.github.io/BlockGuard/" target="_blank" rel="noopener noreferrer">Docs</a>
            <a onClick={(e) => { e.preventDefault(); navigateTo('home', 'pricing'); }} className="text-on-surface-variant hover:text-primary transition-colors duration-200 px-2 py-1 font-sans text-base cursor-pointer" href="#">Pricing</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/PrathxmOp/BlockGuard/releases" target="_blank" rel="noopener noreferrer" className="bg-primary text-white px-4 py-2 rounded-sm font-medium hover:bg-primary-dark transition-all active:scale-95 cursor-pointer text-center text-sm">Download</a>
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      <div className="md:hidden flex justify-between items-center px-4 py-3 border-b border-outline-variant/35 glass-nav fixed top-0 w-full z-50 shadow-sm">
        <div onClick={() => navigateTo('home')} className="font-serif italic text-[26px] font-bold text-on-surface tracking-tight cursor-pointer">BlockGuard</div>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="material-symbols-outlined text-on-surface focus:outline-none cursor-pointer">
          {isMenuOpen ? 'close' : 'menu'}
        </button>
      </div>

      {/* Mobile Nav Menu Drawer */}
      {isMenuOpen && (
        <div className="md:hidden fixed top-[53px] left-0 w-full bg-background border-b border-outline-variant/35 z-40 py-4 px-6 flex flex-col gap-4 shadow-md transition-all duration-300">
          <a onClick={(e) => { e.preventDefault(); navigateTo('features'); }} className="text-on-surface-variant hover:text-primary py-2 border-b border-outline-variant/10 text-base font-medium cursor-pointer" href="#">Features</a>
          <a onClick={(e) => { e.preventDefault(); navigateTo('comparison'); }} className="text-on-surface-variant hover:text-primary py-2 border-b border-outline-variant/10 text-base font-medium cursor-pointer" href="#">Comparison</a>
          <a onClick={(e) => { e.preventDefault(); navigateTo('support'); }} className="text-on-surface-variant hover:text-primary py-2 border-b border-outline-variant/10 text-base font-medium cursor-pointer" href="#">Support</a>
          <a className="text-on-surface-variant hover:text-primary py-2 border-b border-outline-variant/10 text-base font-medium" href="https://prathxmop.github.io/BlockGuard/" target="_blank" rel="noopener noreferrer">Docs</a>
          <a onClick={(e) => { e.preventDefault(); navigateTo('home', 'pricing'); }} className="text-on-surface-variant hover:text-primary py-2 border-b border-outline-variant/10 text-base font-medium cursor-pointer" href="#">Pricing</a>
          <a href="https://github.com/PrathxmOp/BlockGuard/releases" target="_blank" rel="noopener noreferrer" className="bg-primary text-white w-full py-2.5 rounded-sm font-medium hover:bg-primary-dark active:scale-95 transition-all mt-2 cursor-pointer text-center">Download</a>
        </div>
      )}

      <main className="pt-[80px] md:pt-[100px] lg:pt-[120px] pb-12 md:pb-16 min-h-[60vh]">
        {currentPage === 'home' && (
          <Home 
            navigateTo={navigateTo} 
            copyToClipboard={copyToClipboard} 
            copied={copied} 
            openPlanModal={openPlanModal}
          />
        )}
        {currentPage === 'privacy' && <Privacy navigateTo={navigateTo} />}
        {currentPage === 'features' && <Features navigateTo={navigateTo} />}
        {currentPage === 'comparison' && <Comparison navigateTo={navigateTo} />}
        {currentPage === 'support' && <Support navigateTo={navigateTo} />}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-outline-variant/35 w-full mt-8 md:mt-16 text-center md:text-left">
        <div className="max-w-container-max mx-auto px-4 md:px-8 py-10 md:py-16 flex flex-col md:flex-row md:justify-between items-center md:items-end gap-6 md:gap-8">
          <div>
            <div onClick={() => navigateTo('home')} className="font-serif italic text-[26px] font-bold text-on-surface mb-2 cursor-pointer">BlockGuard</div>
            <p className="font-mono text-xs md:text-[14px] lg:text-[15px] text-on-surface-variant">© {new Date().getFullYear()} BlockGuard. Built for the privacy-first terminal.</p>
          </div>
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 md:gap-8">
            <a className="font-sans text-xs md:text-sm lg:text-base text-on-surface-variant hover:text-primary transition-colors" href="https://prathxmop.github.io/BlockGuard/" target="_blank" rel="noopener noreferrer">Documentation</a>
            <button onClick={() => navigateTo('support')} className="font-sans text-xs md:text-sm lg:text-base text-on-surface-variant hover:text-primary transition-colors cursor-pointer bg-transparent border-none p-0">Support</button>
            <a className="font-sans text-xs md:text-sm lg:text-base text-on-surface-variant hover:text-primary transition-colors" href="https://github.com/PrathxmOp/BlockGuard/" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="font-sans text-xs md:text-sm lg:text-base text-on-surface-variant hover:text-primary transition-colors" href="https://github.com/PrathxmOp/BlockGuard/releases" target="_blank" rel="noopener noreferrer">Changelog</a>
            <button onClick={() => navigateTo('privacy')} className="font-sans text-xs md:text-sm lg:text-base text-on-surface-variant hover:text-primary transition-colors cursor-pointer bg-transparent border-none p-0">Privacy Policy</button>
          </div>
        </div>
      </footer>

      {/* Interactive Plan Modal */}
      <PlanModal 
        isOpen={isModalOpen} 
        onClose={closePlanModal} 
        plan={selectedPlan} 
      />
    </div>
  )
}
