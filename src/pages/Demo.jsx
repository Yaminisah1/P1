import React from 'react'

export default function Demo(){
  return (
    <div className="container-centered py-12">
      <h1 className="text-3xl font-bold">Request a Demo / Start Free Trial</h1>
      <p className="mt-3 text-slate-600">Share a few details and we will schedule a demo tailored to your stack.</p>

      <form className="mt-6 grid gap-3 md:grid-cols-2">
        <input className="p-3 border rounded" placeholder="Full name" />
        <input className="p-3 border rounded" placeholder="Work email" />
        <input className="p-3 border rounded" placeholder="Company" />
        <input className="p-3 border rounded" placeholder="Company size" />
        <textarea className="p-3 border rounded md:col-span-2" rows={4} placeholder="Describe your security needs"></textarea>
        <button className="px-4 py-2 bg-osto-500 text-white rounded md:col-span-2">Request demo</button>
      </form>
    </div>
  )
}
