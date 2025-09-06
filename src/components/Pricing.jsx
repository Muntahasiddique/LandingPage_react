export default function Pricing({ darkMode }) {
  const plans = [
    {
      name: "Master",
      price: "19",
      period: "month",
      features: ["Up to 5 projects", "3GB storage", "Basic support", "1 user"],
      popular: false,
      delay: 100
    },
    {
      name: "Professional",
      price: "49",
      period: "month",
      features: ["Unlimited projects", "10GB storage", "Priority support", "5 users", "Advanced analytics"],
      popular: true,
      delay: 200
    },
    {
      name: "Enterprise",
      price: "99",
      period: "month",
      features: ["Unlimited projects", "50GB storage", "24/7 support", "Unlimited users", "Advanced analytics", "Custom domain", "SSO"],
      popular: false,
      delay: 300
    }
  ]

  return (
    <section id="pricing" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className={`text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Simple, Transparent Pricing</h2>
          <p className={`text-xl max-w-3xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Choose the plan that works best for you and your team. All plans include a 14-day free trial.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative rounded-lg p-8 transform hover:-translate-y-2 transition-all duration-300 ${
                plan.popular 
                  ? `ring-2 ring-purple-500 scale-105 ${darkMode ? 'bg-gradient-to-b from-gray-800 to-gray-900' : 'bg-gradient-to-b from-white to-gray-100'}` 
                  : darkMode ? 'bg-gray-800' : 'bg-gray-50'
              }`}
              style={{ animationDelay: `${plan.delay}ms` }}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                  Most Popular
                </div>
              )}
              
              <h3 className={`text-2xl font-bold mb-4 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
              
              <div className="mb-6 text-center">
                <span className={`text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>${plan.price}</span>
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>/{plan.period}</span>
              </div>
              
              <div className="my-6">
                <div className={`border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}></div>
              </div>
              
              <ul className="mb-8 space-y-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="my-6">
                <div className={`border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}></div>
              </div>
              
              <button className={`w-full py-3 rounded-lg font-bold transition-all duration-300 ${
                plan.popular
                  ? 'bg-purple-600 text-white hover:bg-purple-700'
                  : darkMode 
                    ? 'bg-gray-700 text-white hover:bg-gray-600' 
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center animate-fadeIn" style={{ animationDelay: '400ms' }}>
          <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
            Need a custom plan? <a href="#cta" className="text-purple-600 dark:text-purple-400 hover:underline">Contact us</a>
          </p>
        </div>
      </div>
    </section>
  )
}