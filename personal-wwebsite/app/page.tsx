export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-purple-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-purple-100 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-bold text-xl text-gray-800">許碩展</div>
          <div className="hidden md:flex space-x-8 text-gray-600">
            <a href="#home" className="hover:text-purple-600 transition-colors">首頁</a>
            <a href="#about" className="hover:text-purple-600 transition-colors">關於我</a>
            <a href="#projects" className="hover:text-purple-600 transition-colors">作品集</a>
            <a href="#blog" className="hover:text-purple-600 transition-colors">部落格</a>
            <a href="#contact" className="hover:text-purple-600 transition-colors">聯絡我</a>
          </div>
          <div className="text-sm text-gray-500 hover:text-purple-600 cursor-pointer">
            EN / 中
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section id="home" className="py-20 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <div className="mb-8">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
                許
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              許碩展
              <span className="block text-purple-600 text-4xl md:text-5xl mt-2">Anton Hsu</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-4xl mx-auto leading-relaxed">
              熱愛創造價值與賦能他人的實踐者，<br />
              致力於用商業與科技解決真實問題、連結世界
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <a href="#about" className="bg-purple-600 text-white px-8 py-4 rounded-lg hover:bg-purple-700 transition-colors font-medium">
                了解更多
              </a>
              <a href="#contact" className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-lg hover:bg-purple-600 hover:text-white transition-colors font-medium">
                聯絡我
              </a>
            </div>
          </div>
        </section>

        {/* Identity Section */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">多重身份，一個使命</h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6 rounded-xl border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4m0 0V9a2 2 0 012-2h2a2 2 0 012 2v12m-6 0h4" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">台大國企學生</h3>
                <p className="text-gray-600">在學術殿堂中培養商業思維，探索國際視野與策略思考</p>
              </div>

              <div className="text-center p-6 rounded-xl border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">商務開發實習生</h3>
                <p className="text-gray-600">在 CakeResume 與炙星投創累積實戰經驗，深度參與企業營運</p>
              </div>

              <div className="text-center p-6 rounded-xl border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">創業孵化器業務長</h3>
                <p className="text-gray-600">在 StarUp 人才孵化器打造青年創業生態系，連結夢想與現實</p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">核心專長</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { skill: "B2B 商務開發", level: "90%" },
                { skill: "策略顧問分析", level: "85%" },
                { skill: "專案管理", level: "90%" },
                { skill: "新創投資分析", level: "80%" },
                { skill: "活動策劃執行", level: "95%" },
                { skill: "工作流程自動化", level: "75%" },
                { skill: "跨校合作推動", level: "90%" },
                { skill: "知識分享演講", level: "85%" }
              ].map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-3">{item.skill}</h4>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-1000"
                      style={{ width: item.level }}
                    ></div>
                  </div>
                  <div className="text-sm text-gray-500 mt-1">{item.level}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Projects Preview */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">近期亮點</h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="group cursor-pointer">
                <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-8 mb-4 group-hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Z 世代韌性練功坊</h3>
                  <p className="text-gray-600 mb-4">與新北市青年局合作，集結頂尖學生與企業導師的大型營隊企劃</p>
                  <div className="text-purple-600 font-medium">策劃執行 →</div>
                </div>
              </div>

              <div className="group cursor-pointer">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-8 mb-4 group-hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">CakeResume 用戶成長計畫</h3>
                  <p className="text-gray-600 mb-4">建立社團合作模式，成功提升大學生族群品牌滲透率</p>
                  <div className="text-blue-600 font-medium">商務開發 →</div>
                </div>
              </div>

              <div className="group cursor-pointer">
                <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-xl p-8 mb-4 group-hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Stanford ASES 國際交流</h3>
                  <p className="text-gray-600 mb-4">主導跨國創業社群合作提案，促成台灣青年國際連結</p>
                  <div className="text-green-600 font-medium">國際合作 →</div>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <a href="#projects" className="inline-block bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium">
                查看所有作品
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold mb-4">準備好開始對話了嗎？</h3>
          <p className="text-gray-400 mb-8">無論是商業合作、學習交流，還是創業討論，都歡迎與我聯繫</p>

          <div className="flex justify-center space-x-6 mb-8">
            <a href="mailto:shuochan.su@gmail.com" className="hover:text-purple-400 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
            </a>
            <a href="https://linkedin.com/in/shuo-chan-su" className="hover:text-purple-400 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="https://instagram.com/antonshuo" className="hover:text-purple-400 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
          </div>

          <div className="text-gray-500 text-sm">
            © 2024 許碩展 Anton Hsu. 保留所有權利。
          </div>
        </div>
      </footer>
    </div>
  );
}
