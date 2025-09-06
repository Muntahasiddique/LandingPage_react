export default function Pricing({ darkMode }) {
  const plans = [
    {
      name: "Starter",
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
    <section id="pricing" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Choose the plan that works best for you and your team. All plans include a 14-day free trial.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative rounded-2xl p-8 shadow-lg transform hover:-translate-y-2 transition-all duration-300 ${
                plan.popular 
                  ? 'ring-2 ring-purple-500 scale-105 bg-gradient-to-b from-white to-gray-100 dark:from-gray-700 dark:to-gray-800' 
                  : darkMode ? 'bg-gray-700' : 'bg-gray-50'
              }`}
              style={{ animationDelay: `${plan.delay}ms` }}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">${plan.price}</span>
                <span className="text-gray-600 dark:text-gray-300">/{plan.period}</span>
              </div>
              
              <ul className="mb-8 space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-lg font-bold transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600'
                  : 'bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-500'
              }`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center animate-fadeIn" style={{ animationDelay: '400ms' }}>
          <p className="text-gray-600 dark:text-gray-300">
            Need a custom plan? <a href="#cta" className="text-purple-600 dark:text-purple-400 hover:underline">Contact us</a>
          </p>
        </div>
      </div>
    </section>
  )
}