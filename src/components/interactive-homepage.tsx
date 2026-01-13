'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

function WeavyLogo({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-[3px]">
        <div className={`w-[6px] h-6 ${dark ? 'bg-white' : 'bg-black'}`} />
        <div className={`w-[6px] h-6 ${dark ? 'bg-white' : 'bg-black'}`} />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`text-[10px] font-semibold tracking-wide ${dark ? 'text-white' : 'text-black'}`}>WEAVY</span>
        <span className={`text-[8px] tracking-wider ${dark ? 'text-white/60' : 'text-gray-500'}`}>ARTISTIC INTELLIGENCE</span>
      </div>
    </div>
  )
}

const galaxyEase = "easeOut"

function Footer() {
  return (
    <footer className="bg-[#0B0F14] text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="px-8 lg:px-20 py-24 relative">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: galaxyEase }}
          >
            <h2 className="text-[clamp(40px,8vw,100px)] font-light leading-[0.95]" style={{ letterSpacing: '-0.04em' }}>
              <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">Artificial</span><br/>
              <span className="text-white/40">Intelligence</span>
            </h2>
          </motion.div>
          <motion.div 
            className="flex items-center lg:justify-end"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: galaxyEase, delay: 0.1 }}
          >
            <div className="text-[clamp(40px,8vw,100px)] font-light leading-[0.95] flex gap-6" style={{ letterSpacing: '-0.04em' }}>
              <span className="text-[#CCFF00]/30">+</span>
              <div>
                <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">Human</span><br/>
                <span className="text-white/40">Creativity</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      <div className="px-8 lg:px-20 py-16 border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mb-16">
          <motion.div 
            className="col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: galaxyEase }}
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="flex gap-[3px]">
                <div className="w-2 h-8 bg-white"/>
                <div className="w-2 h-8 bg-white"/>
              </div>
              <div className="h-8 w-px bg-white/10"/>
              <div className="text-[10px] leading-tight">
                <div className="font-semibold tracking-wide">WEAVY</div>
                <div className="text-white/40 tracking-wider">ARTISTIC INTELLIGENCE</div>
              </div>
            </div>
            <p className="text-white/30 text-sm max-w-xs leading-relaxed">
              Weavy is a new way to create. We're bridging the gap between AI capabilities and human creativity.
            </p>
          </motion.div>
          
          {[
            { title: 'Get Started', links: [{ label: 'REQUEST A DEMO', href: '/demo' }, { label: 'PRICING', href: '#' }, { label: 'ENTERPRISE', href: '#' }] },
            { title: 'Company', links: [{ label: 'ABOUT', href: '#' }, { label: 'CAREERS', href: '#' }, { label: 'TRUST', href: '#' }, { label: 'TERMS', href: '#' }, { label: 'PRIVACY', href: '#' }] },
            { title: 'Connect', links: [{ label: 'COLLECTIVE', href: '#' }, { label: 'KNOWLEDGE CENTER', href: '#' }] },
          ].map((section, sectionIndex) => (
            <motion.div 
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: galaxyEase, delay: 0.1 * (sectionIndex + 1) }}
            >
              <h4 className="text-[10px] text-white/20 uppercase tracking-widest mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map(link => (
                  <li key={link.label}>
                    <Link 
                      href={link.href} 
                      className="text-xs text-white/50 hover:text-[#CCFF00] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
          
          <motion.div 
            className="flex gap-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: galaxyEase, delay: 0.4 }}
          >
            {['in','○','𝕏','▶'].map(s => (
              <Link 
                key={s} 
                href="#" 
                className="w-10 h-10 rounded-full border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-xs text-white/40 hover:text-[#CCFF00] hover:border-[#CCFF00]/30 hover:bg-[#CCFF00]/5 transition-all duration-200"
              >
                {s}
              </Link>
            ))}
          </motion.div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pt-8 border-t border-white/[0.06]">
          <motion.div 
            className="flex items-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: galaxyEase }}
          >
            <div className="w-12 h-12 rounded-full border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-[8px] leading-tight text-white/40">
              SOC<br/>2
            </div>
            <div>
              <div className="text-xs font-medium text-white/70">SOC 2 Type II Certified</div>
              <div className="text-[10px] text-white/30">Your data is protected with industry-standard security.</div>
            </div>
          </motion.div>
          <motion.div 
            className="text-[10px] text-white/20 uppercase tracking-widest"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: galaxyEase, delay: 0.1 }}
          >
            WEAVY © 2025. ALL RIGHTS RESERVED.
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

export function InteractiveHomepage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#E8EAED] text-black overflow-x-hidden">
      <div className="fixed top-0 left-0 right-0 z-[60] bg-black text-white py-2 px-4 text-center text-xs flex items-center justify-center gap-2">
        <span>🎨</span><span>×</span><WeavyLogo dark /><span className="ml-2">Weavy is now a part of Figma</span>
      </div>

      <header className="fixed left-0 right-0 z-50 bg-[#E8EAED]/90 backdrop-blur-sm top-[32px]">
        <div className="h-14 px-4 lg:px-10 flex items-center justify-between max-w-[1800px] mx-auto">
          <div className="flex items-center gap-10">
            <Link href="/"><WeavyLogo /></Link>
            <nav className="hidden lg:flex items-center gap-6">
              {['COLLECTIVE','ENTERPRISE','PRICING','REQUEST A DEMO','SIGN IN'].map(item=>(
                <Link key={item} href={item==='REQUEST A DEMO'?'/demo':'#'} className="text-[9px] font-medium uppercase tracking-wider text-gray-500 hover:text-black">{item}</Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={()=>setMobileMenuOpen(!mobileMenuOpen)}>
              <div className="w-5 h-4 flex flex-col justify-between">
                <span className={`h-0.5 w-full bg-black transition-all ${mobileMenuOpen?'rotate-45 translate-y-1.5':''}`}/>
                <span className={`h-0.5 w-full bg-black ${mobileMenuOpen?'opacity-0':''}`}/>
                <span className={`h-0.5 w-full bg-black transition-all ${mobileMenuOpen?'-rotate-45 -translate-y-1.5':''}`}/>
              </div>
            </button>
            <Link href="/demo" className="hidden md:block bg-[#CCFF00] px-5 py-2 rounded-full text-black text-sm font-medium hover:bg-[#d4ff33]">Start Now</Link>
          </div>
        </div>
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}} className="lg:hidden bg-white border-t">
              <div className="px-4 py-3 space-y-2">{['COLLECTIVE','ENTERPRISE','PRICING','REQUEST A DEMO','SIGN IN'].map(i=><Link key={i} href="#" className="block text-xs uppercase">{i}</Link>)}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <section className="h-screen relative overflow-hidden bg-[#E8EAED] pt-[32px]">
        <div className="pt-16 px-8 lg:px-12">
          <div className="flex items-baseline gap-4 mb-3">
            <h1 className="text-[clamp(48px,8vw,120px)] font-light text-black leading-[0.9]" style={{letterSpacing:'-0.04em'}}>Weavy</h1>
            <h1 className="text-[clamp(48px,8vw,120px)] font-light text-black leading-[0.9]" style={{letterSpacing:'-0.04em'}}>Artistic Intelligence</h1>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed max-w-md">
            Turn your creative vision into scalable workflows.<br/>
            Access all AI models and professional editing tools<br/>
            in one node based platform.
          </p>
        </div>

        <div className="relative w-full flex-1 mt-4 pb-4" style={{height: 'calc(100vh - 240px)'}}>
          <motion.div 
            className="absolute" 
            style={{left: '5%', top: '2%'}}
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.3, ease: 'easeOut', delay: 0}}
          >
            <div className="text-[9px] text-gray-500 uppercase tracking-wider mb-1.5 flex gap-1.5">
              <span className="font-semibold">3D</span>
              <span className="text-gray-400">RODIN 2.0</span>
            </div>
            <div className="relative w-[140px] lg:w-[170px] xl:w-[200px]">
              <img src="https://cdn.prod.website-files.com/681b040781d5b5e278a69989/681cd65ba87c69df161752e5_3d_card.avif" alt="3D" className="w-full rounded-full shadow-md object-cover scale-105"/>
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full border-2 border-gray-400 z-20 shadow"/>
            </div>
          </motion.div>

          <motion.div 
            className="absolute" 
            style={{left: '5%', top: '40%'}}
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.3, ease: 'easeOut', delay: 0.05}}
          >
            <div className="text-[9px] text-gray-500 uppercase tracking-wider mb-1.5 font-semibold">COLOR REFERENCE</div>
            <div className="relative w-[150px] lg:w-[180px] xl:w-[220px] overflow-hidden rounded-lg">
              <img src="https://cdn.prod.website-files.com/681b040781d5b5e278a69989/681cd77722078ff43fe428f3_hcard-color%20reference.avif" alt="Color" className="w-full rounded-lg shadow-md object-cover scale-105"/>
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full border-2 border-gray-400 z-20 shadow"/>
            </div>
          </motion.div>

          <motion.div 
            className="absolute" 
            style={{left: '18%', top: '2%'}}
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.3, ease: 'easeOut', delay: 0.1}}
          >
            <div className="text-[9px] text-gray-500 uppercase tracking-wider mb-1.5 flex gap-1.5">
              <span className="font-semibold">IMAGE</span>
              <span className="text-gray-400">STABLE DIFFUSION</span>
            </div>
            <div className="relative w-[260px] lg:w-[320px] xl:w-[380px] overflow-hidden rounded-2xl shadow-lg">
              <img src="https://cdn.prod.website-files.com/681b040781d5b5e278a69989/681cd7cbc22419b32bb9d8d8_hcard%20-%20STABLE%20DIFFUSION.avif" alt="Stable Diffusion" className="w-full scale-105 object-cover"/>
              <div className="absolute -left-2 top-[18%] w-3.5 h-3.5 bg-white rounded-full border-2 border-gray-400 z-20 shadow"/>
              <div className="absolute -left-2 top-[55%] w-3.5 h-3.5 bg-white rounded-full border-2 border-gray-400 z-20 shadow"/>
              <div className="absolute -right-2 top-[16%] w-3.5 h-3.5 bg-white rounded-full border-2 border-gray-400 z-20 shadow"/>
              <div className="absolute -right-2 top-[42%] w-3.5 h-3.5 bg-white rounded-full border-2 border-gray-400 z-20 shadow"/>
            </div>
          </motion.div>

          <motion.div 
            className="absolute" 
            style={{left: '42%', top: '2%'}}
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.3, ease: 'easeOut', delay: 0.15}}
          >
            <div className="text-[9px] text-gray-500 uppercase tracking-wider mb-1.5 font-semibold">TEXT</div>
            <div className="relative w-[180px] lg:w-[220px] xl:w-[260px] overflow-hidden rounded-lg shadow-md">
              <img src="https://cdn.prod.website-files.com/681b040781d5b5e278a69989/681cde667778f6f5a7e80bf2_hcard%20-%20text.avif" alt="Text" className="w-full scale-105 object-cover"/>
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full border-2 border-gray-400 z-20 shadow"/>
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full border-2 border-gray-400 z-20 shadow"/>
            </div>
          </motion.div>

          <motion.div 
            className="absolute" 
            style={{left: '42%', top: '36%'}}
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.3, ease: 'easeOut', delay: 0.2}}
          >
            <div className="text-[9px] text-gray-500 uppercase tracking-wider mb-1.5 flex gap-1.5">
              <span className="font-semibold">IMAGE</span>
              <span className="text-gray-400">FLUX PRO 1.1</span>
            </div>
            <div className="relative w-[180px] lg:w-[220px] xl:w-[260px] overflow-hidden rounded-xl shadow-md">
              <img src="https://cdn.prod.website-files.com/681b040781d5b5e278a69989/6837510acbe777269734b387_bird_desktop.avif" alt="Flux" className="w-full scale-105 object-cover"/>
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full border-2 border-gray-400 z-20 shadow"/>
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full border-2 border-gray-400 z-20 shadow"/>
            </div>
          </motion.div>

          <motion.div 
            className="absolute" 
            style={{left: '60%', top: '0%'}}
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.3, ease: 'easeOut', delay: 0.25}}
          >
            <div className="text-[9px] text-gray-500 uppercase tracking-wider mb-1.5 flex gap-1.5">
              <span className="font-semibold">VIDEO</span>
              <span className="text-gray-400">MINIMAX VIDEO</span>
            </div>
            <div className="relative w-[360px] lg:w-[440px] xl:w-[520px] rounded-2xl overflow-hidden shadow-lg">
              <div className="absolute -left-2 top-[18%] w-3.5 h-3.5 bg-white rounded-full border-2 border-gray-400 z-20 shadow"/>
              <div className="absolute -left-2 top-[45%] w-3.5 h-3.5 bg-white rounded-full border-2 border-gray-400 z-20 shadow"/>
              <video autoPlay muted loop playsInline disablePictureInPicture preload="auto" className="w-full scale-105 object-cover">
                <source src="https://assets.weavy.ai/homepage/hero/hero_video.mp4" type="video/mp4"/>
              </video>
            </div>
          </motion.div>

          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none" style={{zIndex: 15}}>
            <line x1="13" y1="14" x2="18" y2="14" stroke="#9CA3AF" strokeWidth="0.3" strokeLinecap="round"/>
            <line x1="13" y1="50" x2="18" y2="42" stroke="#9CA3AF" strokeWidth="0.3" strokeLinecap="round"/>
            <line x1="38" y1="14" x2="42" y2="14" stroke="#9CA3AF" strokeWidth="0.3" strokeLinecap="round"/>
            <line x1="38" y1="34" x2="42" y2="48" stroke="#9CA3AF" strokeWidth="0.3" strokeLinecap="round"/>
            <line x1="56" y1="14" x2="60" y2="16" stroke="#9CA3AF" strokeWidth="0.3" strokeLinecap="round"/>
            <line x1="56" y1="50" x2="60" y2="38" stroke="#9CA3AF" strokeWidth="0.3" strokeLinecap="round"/>
          </svg>
        </div>
      </section>

      <Footer />
    </div>
  )
}
