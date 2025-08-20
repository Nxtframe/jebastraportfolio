import { useState } from 'react'

import './App.css'
import Header from './layout/Header'
import Footer from './layout/Footer'
import LoadingScreen from './components/LoadingScreen'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import BlogSection from '../components/home/BlogSection'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const MIN_LOADING_MS = 2000 // ensure loader stays visible at least this long
    const start = performance.now()

    const finish = () => {
      const elapsed = performance.now() - start
      const remaining = Math.max(0, MIN_LOADING_MS - elapsed)
      const timeoutId = window.setTimeout(() => setIsLoading(false), remaining)
      return () => clearTimeout(timeoutId)
    }

    if (document.readyState === 'complete') {
      // Page already loaded; still keep the loader for minimum duration
      const cleanup = finish()
      return cleanup
    } else {
      const onLoad = () => {
        const cleanup = finish()
        // cleanup function for the timeout created in finish
        cleanupRef = cleanup
      }
      let cleanupRef: (() => void) | null = null
      window.addEventListener('load', onLoad)
      return () => {
        window.removeEventListener('load', onLoad)
        if (cleanupRef) cleanupRef()
      }
    }
  }, [])

  if (isLoading) {
    // Standalone loading screen
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#8b0000] text-[#ffd700]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.1)_0%,rgba(139,0,0,0.8)_70%)]">
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div 
              className="inline-block px-6 py-2 mb-6 border-2 border-[#ffd700] bg-[#8b0000] shadow-[0_4px_0_#660000,0_4px_0_#ffd700]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[#ffd700] font-bold">ДОБРО ПОЖАЛОВАТЬ</span>
            </motion.div>
            
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6 text-[#ffd700] font-serif tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
            >
              <span className="text-[#ffd700]">JEB</span><span className="text-white">ASTRA</span>
            </motion.h1>
            
            <motion.div 
              className="w-24 h-1 bg-[#ffd700] mx-auto mb-8"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />
            
            <motion.p 
              className="text-xl md:text-2xl text-[#ffd700] mb-8 max-w-2xl mx-auto font-sans"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Full Stack Developer & Creative Thinker
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <a 
                href="#projects" 
                className="px-8 py-3 bg-[#8b0000] hover:bg-[#9e0b0e] text-[#ffd700] border-2 border-[#ffd700] hover:border-[#ffeb3b] font-bold transition-all duration-200 shadow-[0_4px_0_#660000,0_4px_0_#ffd700] hover:shadow-[0_2px_0_#660000,0_2px_0_#ffd700] hover:translate-y-0.5"
              >
                View My Work
              </a>
              <a 
                href="#blog" 
                className="px-8 py-3 bg-transparent border-2 border-[#ffd700] text-[#ffd700] hover:bg-[#ffd700] hover:text-[#8b0000] font-bold transition-all duration-200 shadow-[0_4px_0_#660000,0_4px_0_#ffd700] hover:shadow-[0_2px_0_#660000,0_2px_0_#ffd700] hover:translate-y-0.5"
              >
                Read My Blog
              </a>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 relative overflow-hidden bg-[#8b0000]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkgc2NhbGUoMS41KSI+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBmaWxsPSJyZ2JhKDI1NSwyMTUsMCwwLjA1KSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==')] opacity-10"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#ffd700] mb-4 font-serif">ОБО МНЕ</h2>
              <div className="w-16 h-1 bg-[#ffd700] mx-auto"></div>
            </div>
            <div className="max-w-3xl mx-auto bg-[#660000] p-8 border-2 border-[#ffd700] shadow-[0_8px_0_#330000,0_8px_0_#ffd700]">
              <p className="text-lg text-[#ffd700] mb-6 leading-relaxed">
                Я увлеченный разработчик с опытом создания современных веб-приложений. 
                Обладая прочной базой как во фронтенд, так и в бэкенд технологиях, я создаю 
                эффективные, масштабируемые и удобные решения.
              </p>
              <p className="text-lg text-[#ffd700] leading-relaxed">
                Когда я не пишу код, вы можете найти меня за изучением новых технологий, 
                вкладом в open source проекты или наслаждающимся активным отдыхом на природе.
              </p>
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <BlogSection />

        {/* Projects Section */}
        <section id="projects" className="py-20 relative overflow-hidden bg-[#660000] bg-opacity-90">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkgc2NhbGUoMS41KSI+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBmaWxsPSJyZ2JhKDI1NSwyMTUsMCwwLjAzKSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==')] opacity-20"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#ffd700] mb-4 font-serif">ПРОЕКТЫ</h2>
              <div className="w-16 h-1 bg-[#ffd700] mx-auto"></div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((project) => (
                <motion.div 
                  key={project}
                  className="group relative overflow-hidden bg-[#8b0000] border-2 border-[#ffd700] shadow-[0_6px_0_#330000,0_6px_0_#ffd700] hover:shadow-[0_3px_0_#330000,0_3px_0_#ffd700] transition-all duration-300 hover:-translate-y-1"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="h-48 bg-[#660000] flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkiPjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0icmdiYSgyNTUsMjE1LDAsMC4xKSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==')] opacity-30"></div>
                    <span className="text-6xl text-[#ffd700] opacity-20 font-bold">{project}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#ffd700] mb-3 font-serif">Проект {project}</h3>
                    <p className="text-[#ffd799] mb-4 text-sm">
                      Краткое описание проекта и используемых технологий.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {['React', 'Node.js', 'MongoDB'].map((tech) => (
                        <span 
                          key={tech}
                          className="text-xs bg-[#660000] text-[#ffd700] px-2 py-1 border border-[#ffd700] font-bold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-[#ffd700] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 relative overflow-hidden bg-[#8b0000]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkgc2NhbGUoMS41KSI+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBmaWxsPSJyZ2JhKDI1NSwyMTUsMCwwLjA1KSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==')] opacity-10"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#ffd700] mb-4 font-serif">СВЯЗАТЬСЯ</h2>
              <div className="w-16 h-1 bg-[#ffd700] mx-auto mb-2"></div>
              <p className="text-[#ffd799] max-w-2xl mx-auto">Отправьте мне сообщение, и я свяжусь с вами как можно скорее</p>
            </div>
            
            <div className="max-w-2xl mx-auto bg-[#660000] p-8 border-2 border-[#ffd700] shadow-[0_8px_0_#330000,0_8px_0_#ffd700]">
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-[#ffd700] mb-1 uppercase tracking-wider">
                    Имя
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-[#8b0000] border-2 border-[#ffd700] text-[#ffd700] placeholder-[#ffd799] focus:outline-none focus:ring-2 focus:ring-[#ffd700] focus:border-transparent transition-all duration-200"
                    placeholder="Ваше имя"
                    style={{ boxShadow: 'inset 2px 2px 0 rgba(0,0,0,0.2)' }}
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-[#ffd700] mb-1 uppercase tracking-wider">
                    Электронная почта
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-[#8b0000] border-2 border-[#ffd700] text-[#ffd700] placeholder-[#ffd799] focus:outline-none focus:ring-2 focus:ring-[#ffd700] focus:border-transparent transition-all duration-200"
                    placeholder="ваш.email@example.com"
                    style={{ boxShadow: 'inset 2px 2px 0 rgba(0,0,0,0.2)' }}
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-[#ffd700] mb-1 uppercase tracking-wider">
                    Сообщение
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 bg-[#8b0000] border-2 border-[#ffd700] text-[#ffd700] placeholder-[#ffd799] focus:outline-none focus:ring-2 focus:ring-[#ffd700] focus:border-transparent transition-all duration-200"
                    placeholder="Ваше сообщение..."
                    style={{ boxShadow: 'inset 2px 2px 0 rgba(0,0,0,0.2)' }}
                  ></textarea>
                </div>
                
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#ffd700] hover:bg-[#ffeb3b] text-[#8b0000] font-bold uppercase tracking-wider border-2 border-[#ffd700] hover:border-[#ffeb3b] shadow-[0_4px_0_#330000,0_4px_0_#ffd700] hover:shadow-[0_2px_0_#330000,0_2px_0_#ffd700] hover:translate-y-0.5 transition-all duration-200"
                  >
                    Отправить сообщение
                  </button>
                </div>
              </form>
              
              <div className="mt-8 pt-6 border-t border-[#8b0000] text-center">
                <p className="text-[#ffd799] text-sm">
                  Или напишите мне напрямую: <span className="text-[#ffd700] font-bold">email@example.com</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}

export default App
