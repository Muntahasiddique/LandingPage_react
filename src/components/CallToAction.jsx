export default function CallToAction({ darkMode }) {
  return (
    <section id="cta" className="relative py-20 overflow-hidden"   >
          <div className={`absolute inset-0 ${darkMode ? 'bg-gray-900/80' : 'bg-white/80'}`}></div>
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-400 to-blue-400"></div>
        <div className="absolute inset-0 bg-repeat" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/45-degree-fabric-dark.png")' }}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fadeIn">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-10 text-gray-700 dark:text-gray-300">
            Join thousands of satisfied customers and transform your business today. 
            Start your free 14-day trial, no credit card required.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
              Start Free Trial
            </button>
            <button  className={` ${darkMode ? 'border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-purple-600 transition-all duration-300 ' : 'border-2 border-white text-black px-8 py-4 rounded-full font-bold hover:bg-white hover:text-purple-600 transition-all duration-300'}`}  >
              Schedule a Demo
            </button>
          </div>
          
          <div className="mt-10 flex flex-wrap justify-center gap-10">
            <div className="text-center">
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-gray-300">Support</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">99.9%</div>
              <div className="text-gray-300">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">1000+</div>
              <div className="text-gray-300">Happy Customers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}