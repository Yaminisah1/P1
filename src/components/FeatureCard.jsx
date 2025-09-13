import React from 'react'

export default function FeatureCard({icon, title, children}){
  return (
    <div className="p-6 border rounded-lg shadow-sm bg-white">
      <div className="text-2xl mb-3">{icon}</div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-slate-600 mt-2">{children}</p>
    </div>
  )
}
