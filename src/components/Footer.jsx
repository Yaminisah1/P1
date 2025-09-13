import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-slate-50 border-t">
      <div className="container-centered py-8 text-sm text-slate-600 flex flex-col md:flex-row justify-between">
        <div>© {new Date().getFullYear()} Osto.one — Enterprise-grade security for startups</div>
        <div className="mt-2 md:mt-0">Contact: hi@osto.one</div>
      </div>
    </footer>
  )
}
