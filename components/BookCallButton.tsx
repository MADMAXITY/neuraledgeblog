'use client'

import { useState } from 'react'

export default function BookCallButton() {
  const [isLoading, setIsLoading] = useState(false)

  const handleClick = async () => {
    setIsLoading(true)
    // Simulate booking process or redirect to booking page
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    // Replace with your actual booking URL or logic
    window.open('https://calendly.com/your-booking-link', '_blank')
  }

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className="group relative inline-flex items-center justify-center px-8 py-3 font-medium text-white transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-white disabled:opacity-50 disabled:cursor-not-allowed"
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '50px',
        boxShadow: '0 4px 15px 0 rgba(102, 126, 234, 0.4)',
      }}
    >
      <span className="relative flex items-center">
        {isLoading ? (
          <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : null}
        Book a Call
      </span>
    </button>
  )
}