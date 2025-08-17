import React, { useRef } from 'react'
import { useGsap } from '../hooks/useGsap'
import { gsap } from 'gsap'

const OrderManagement = () => {
  const chartRef = useRef(null)
  const sectionRef = useGsap((gsap, el) => {
    gsap.from(el.querySelector('.om-text'), {
      y: 50,
      opacity: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: el,
        start: 'top 70%',
        toggleActions: 'play none none none'
      }
    })
    
    if (chartRef.current) {
      const segments = chartRef.current.querySelectorAll('path')
      gsap.from(segments, {
        strokeDasharray: (i, target) => target.getTotalLength(),
        strokeDashoffset: (i, target) => target.getTotalLength(),
        duration: 1.5,
        ease: 'power2.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: chartRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      })
      
      gsap.from(el.querySelectorAll('.chart-label'), {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: chartRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      })
    }
  })

  const salesData = [
    { name: 'Electronics', value: 35, color: 'bg-primary-purple' },
    { name: 'Clothing', value: 25, color: 'bg-gray-400' },
    { name: 'Home Goods', value: 20, color: 'bg-gray-500' },
    { name: 'Books', value: 15, color: 'bg-gray-600' },
    { name: 'Other', value: 5, color: 'bg-gray-700' }
  ]

  return (
    <section ref={sectionRef} className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="om-text text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            <span className="text-primary-purple">Order Management</span> Analytics
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg leading-relaxed">
            Gain real-time insights into your sales performance with our comprehensive analytics dashboard.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-300 shadow-sm">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Sales Distribution</h3>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-700 font-medium">Product Categories</span>
                <span className="text-gray-700 font-medium">Percentage</span>
              </div>
              
              <div className="space-y-3">
                {salesData.map((item, index) => (
                  <div key={index} className="chart-label">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-gray-900 font-medium">{item.name}</span>
                      <span className="text-gray-900 font-medium">{item.value}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div 
                        className={`${item.color} h-2.5 rounded-full`} 
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-300 shadow-sm">
                <div className="text-gray-700 mb-1">Total Orders</div>
                <div className="text-2xl font-bold text-gray-900">1,248</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-300 shadow-sm">
                <div className="text-gray-700 mb-1">Conversion Rate</div>
                <div className="text-2xl font-bold text-gray-900">3.2%</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-300 shadow-sm">
                <div className="text-gray-700 mb-1">Avg. Order Value</div>
                <div className="text-2xl font-bold text-gray-900">$89.42</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-300 shadow-sm">
                <div className="text-gray-700 mb-1">Return Rate</div>
                <div className="text-2xl font-bold text-gray-900">2.1%</div>
              </div>
            </div>
          </div>
          
          <div ref={chartRef} className="relative">
            <svg viewBox="0 0 100 100" className="w-full h-auto">
              <path 
                d="M50 50 L50 0 A50 50 0 0 1 82.5 25 Z" 
                fill="#8A2BE2" 
                stroke="#F3F4F6" 
                strokeWidth="1"
              />
              <path 
                d="M50 50 L82.5 25 A50 50 0 0 1 82.5 75 Z" 
                fill="#D1D5DB" 
                stroke="#F3F4F6" 
                strokeWidth="1"
              />
              <path 
                d="M50 50 L82.5 75 A50 50 0 0 1 17.5 75 Z" 
                fill="#9CA3AF" 
                stroke="#F3F4F6" 
                strokeWidth="1"
              />
              <path 
                d="M50 50 L17.5 75 A50 50 0 0 1 17.5 25 Z" 
                fill="#6B7280" 
                stroke="#F3F4F6" 
                strokeWidth="1"
              />
              <path 
                d="M50 50 L17.5 25 A50 50 0 0 1 50 0 Z" 
                fill="#4B5563" 
                stroke="#F3F4F6" 
                strokeWidth="1"
              />
              <circle cx="50" cy="50" r="30" fill="#F9FAFB" />
              <text x="50" y="50" textAnchor="middle" dominantBaseline="middle" fill="#111827" fontSize="8" fontWeight="bold">Total Sales</text>
            </svg>
            
            <div className="absolute bottom-0 left-0 right-0 flex justify-center space-x-8 bg-white/80 py-2 backdrop-blur-sm">
              {salesData.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div className={`w-3 h-3 rounded-full ${item.color} mr-2`} />
                  <span className="text-xs text-gray-800 font-medium">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OrderManagement