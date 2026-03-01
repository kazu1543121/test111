/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { MapPin, Phone, Clock, Calendar, ChevronRight, Menu, X } from "lucide-react";
import { useState } from "react";

const Reveal = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const headerBg = useTransform(scrollY, [0, 100], ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.9)"]);
  const headerBorder = useTransform(scrollY, [0, 100], ["rgba(255, 255, 255, 0)", "rgba(243, 244, 246, 1)"]);

  return (
    <div className="min-h-screen selection:bg-gold/30">
      {/* Header */}
      <motion.header
        style={{ backgroundColor: headerBg, borderBottomColor: headerBorder }}
        className="fixed w-full z-50 backdrop-blur-sm border-b transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-widest font-mincho">
            一乃松
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-10 text-sm tracking-widest uppercase font-medium">
            <a href="#lineup" className="hover:text-gold transition-colors">お弁当一覧</a>
            <a href="#concept" className="hover:text-gold transition-colors">こだわり</a>
            <a href="#safety" className="hover:text-gold transition-colors">安心安全</a>
            <a href="#access" className="hover:text-gold transition-colors">店舗案内</a>
            <a href="#" className="bg-sumi text-white px-6 py-2 hover:bg-gray-800 transition-colors">お問い合わせ</a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.nav 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-gray-100 px-6 py-8 flex flex-col space-y-6 text-center tracking-widest"
          >
            <a href="#lineup" onClick={() => setIsMenuOpen(false)}>お弁当一覧</a>
            <a href="#concept" onClick={() => setIsMenuOpen(false)}>こだわり</a>
            <a href="#safety" onClick={() => setIsMenuOpen(false)}>安心安全</a>
            <a href="#access" onClick={() => setIsMenuOpen(false)}>店舗案内</a>
            <a href="#" className="bg-sumi text-white py-3">お問い合わせ</a>
          </motion.nav>
        )}
      </motion.header>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1581553680321-4fffae59fccd?auto=format&fit=crop&q=80&w=2000" 
            alt="一乃松の弁当" 
            className="w-full h-full object-cover brightness-75"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-10 text-white flex items-center">
          <motion.h1 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="vertical-text text-4xl md:text-6xl font-mincho tracking-[1rem] leading-relaxed"
          >
            一乃松の<br /><span className="mr-4 md:mr-8">おもてなし</span>
          </motion.h1>
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: "16rem" }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="ml-10 md:ml-20 border-l border-white/30"
          />
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white text-[10px] tracking-[0.3em] uppercase"
        >
          Scroll
        </motion.div>
      </section>

      {/* Concept Section */}
      <section id="concept" className="py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2">
              <Reveal>
                <img 
                  src="https://images.unsplash.com/photo-1605333396915-47ed6b68a00e?auto=format&fit=crop&q=80&w=1000" 
                  alt="料理人の手仕事" 
                  className="w-full h-[500px] object-cover shadow-2xl rounded-sm"
                  referrerPolicy="no-referrer"
                />
              </Reveal>
            </div>
            <div className="w-full md:w-1/2">
              <Reveal delay={0.2}>
                <h2 className="text-3xl font-mincho mb-8 border-l-4 border-gold pl-6 leading-tight">
                  旬を愛でる、<br />職人の目利き。
                </h2>
                <div className="space-y-6 text-gray-700 leading-loose">
                  <p>
                    一乃松が大切にしているのは、その日、その時、最も輝く食材を厳選すること。料理人が毎朝市場へ足を運び、確かな目利きで仕入れる新鮮な海の幸、山の幸。
                  </p>
                  <p>
                    お米は福井県産の「コシヒカリ」のみを使用。冷めても甘みが強く、ふっくらとした食感が特徴です。一粒一粒に心を込めて炊き上げ、お弁当の主役としての誇りを持たせています。
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Lineup Section */}
      <section id="lineup" className="py-24 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Reveal>
              <span className="text-gold tracking-[0.3em] text-xs font-bold block mb-2 uppercase">Lineup</span>
              <h2 className="text-4xl font-mincho">お弁当ラインナップ</h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Card 1 */}
            <Reveal>
              <div className="group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="overflow-hidden h-80">
                  <img 
                    src="https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&q=80&w=1000" 
                    alt="ごちそう弁当" 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-1000"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-mincho mb-4">ごちそう弁当（おもてなし・用途別）</h3>
                  <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                    法事やお祝い事、大切なお客様を招いての会議など、特別な日のための彩り豊かなお弁当です。
                  </p>
                  <div className="flex justify-between items-center border-t pt-6 border-gray-100">
                    <span className="text-xl font-mincho">3,240円 <span className="text-xs">（税込）〜</span></span>
                    <a href="#" className="flex items-center text-xs tracking-widest border-b border-gray-400 pb-1 hover:border-gold hover:text-gold transition-all">
                      詳しく見る <ChevronRight className="w-3 h-3 ml-1" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Card 2 */}
            <Reveal delay={0.2}>
              <div className="group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="overflow-hidden h-80">
                  <img 
                    src="https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=1000" 
                    alt="日替わり弁当" 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-1000"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-mincho mb-4">日替わり弁当（福井県産コシヒカリ）</h3>
                  <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                    日常の中でも、本物の味を。福井県産コシヒカリの美味しさを引き立てるおかずを日替わりで提供します。
                  </p>
                  <div className="flex justify-between items-center border-t pt-6 border-gray-100">
                    <span className="text-xl font-mincho">1,200円 <span className="text-xs">（税込）〜</span></span>
                    <a href="#" className="flex items-center text-xs tracking-widest border-b border-gray-400 pb-1 hover:border-gold hover:text-gold transition-all">
                      詳しく見る <ChevronRight className="w-3 h-3 ml-1" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section id="safety" className="py-24 px-6 bg-sumi text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <h2 className="text-3xl font-mincho mb-16 tracking-widest">安心安全への徹底したこだわり</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="group">
                <div className="text-gold text-4xl mb-4 italic font-bold opacity-50 group-hover:opacity-100 transition-opacity">01</div>
                <h4 className="font-bold mb-3 text-lg">厳格な品質点検</h4>
                <p className="text-gray-400 text-sm leading-relaxed">毎朝の食材検査と、調理工程の細かなチェックを実施しています。</p>
              </div>
              <div className="group">
                <div className="text-gold text-4xl mb-4 italic font-bold opacity-50 group-hover:opacity-100 transition-opacity">02</div>
                <h4 className="font-bold mb-3 text-lg">徹底した温度管理</h4>
                <p className="text-gray-400 text-sm leading-relaxed">配送中も鮮度を損なわないよう、徹底した温度管理を行っております。</p>
              </div>
              <div className="group">
                <div className="text-gold text-4xl mb-4 italic font-bold opacity-50 group-hover:opacity-100 transition-opacity">03</div>
                <h4 className="font-bold mb-3 text-lg">無添加への追求</h4>
                <p className="text-gray-400 text-sm leading-relaxed">可能な限り添加物を控え、素材本来の味を活かした調理を心がけています。</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Access Section */}
      <section id="access" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="w-full md:w-1/2">
              <Reveal>
                <h2 className="text-4xl font-mincho mb-12">店舗案内</h2>
                <div className="space-y-8">
                  <div className="flex items-start border-b border-gray-100 pb-6">
                    <MapPin className="w-5 h-5 text-gold mr-6 mt-1 flex-shrink-0" />
                    <div>
                      <span className="block text-xs text-gray-400 uppercase tracking-widest mb-1">Address</span>
                      <span className="text-lg">〒910-0000 福井県福井市〇〇町1-2-3</span>
                    </div>
                  </div>
                  <div className="flex items-start border-b border-gray-100 pb-6">
                    <Phone className="w-5 h-5 text-gold mr-6 mt-1 flex-shrink-0" />
                    <div>
                      <span className="block text-xs text-gray-400 uppercase tracking-widest mb-1">Phone</span>
                      <span className="text-2xl font-mincho">0776-00-0000</span>
                    </div>
                  </div>
                  <div className="flex items-start border-b border-gray-100 pb-6">
                    <Clock className="w-5 h-5 text-gold mr-6 mt-1 flex-shrink-0" />
                    <div>
                      <span className="block text-xs text-gray-400 uppercase tracking-widest mb-1">Hours</span>
                      <span className="text-lg">10:00 〜 19:00</span>
                    </div>
                  </div>
                  <div className="flex items-start border-b border-gray-100 pb-6">
                    <Calendar className="w-5 h-5 text-gold mr-6 mt-1 flex-shrink-0" />
                    <div>
                      <span className="block text-xs text-gray-400 uppercase tracking-widest mb-1">Closed</span>
                      <span className="text-lg">毎週水曜日、年末年始</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="w-full md:w-1/2 h-[450px] bg-gray-100 overflow-hidden rounded-sm shadow-inner">
              <Reveal>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12903.461971168233!2d136.21666!3d36.0640!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDAzJzUwLjQiTiAxMzYswrAxMycwMC4wIkU!5e0!3m2!1sja!2sjp!4v1620000000000!5m2!1sja!2sjp" 
                  width="100%" 
                  height="450" 
                  style={{ border: 0, filter: "grayscale(1) contrast(1.1)" }} 
                  allowFullScreen 
                  loading="lazy"
                  title="Google Map"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sumi text-white py-16 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="text-3xl font-mincho tracking-[0.5em] mb-8 md:mb-0">
            一乃松
          </div>
          <div className="flex flex-col items-center md:items-end space-y-4">
            <nav className="flex space-x-8 text-xs tracking-widest text-gray-400">
              <a href="#lineup" className="hover:text-white transition-colors">お弁当一覧</a>
              <a href="#concept" className="hover:text-white transition-colors">こだわり</a>
              <a href="#access" className="hover:text-white transition-colors">店舗案内</a>
            </nav>
            <div className="text-[10px] text-gray-500 tracking-widest uppercase">
              &copy; 2024 Ryotei Ichinomatsu. All Rights Reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
