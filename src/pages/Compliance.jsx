import React from 'react'

export default function Compliance(){
  return (
    <div className="container-centered py-12">
      <h1 className="text-3xl font-bold">Compliance and VAPT</h1>
      <p className="mt-3 text-slate-600">Automated security questionnaire responses, VAPT-as-a-service, and compliance assistance.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="p-6 border rounded bg-white">
          <h3 className="font-semibold">Security Questionnaire</h3>
          <p className="text-slate-600 mt-2">AI-assisted answer generation and evidence mapping for common frameworks like SOC2.</p>
        </div>

        <div className="p-6 border rounded bg-white">
          <h3 className="font-semibold">VAPT</h3>
          <p className="text-slate-600 mt-2">On-demand pentests with clear remediation guidance and retest flows.</p>
        </div>
      </div>

      <div className="mt-8 p-6 border rounded bg-white">
        <h3 className="font-semibold">Interactive sample questionnaire</h3>
        <form className="mt-4 grid gap-3 md:grid-cols-2">
          <input className="p-3 border rounded" placeholder="Company size" />
          <select className="p-3 border rounded">
            <option>SOC2</option>
            <option>ISO 27001</option>
            <option>HIPAA</option>
          </select>
          <textarea className="p-3 border rounded md:col-span-2" rows={4} placeholder="Describe current controls"></textarea>
          <button className="px-4 py-2 bg-osto-500 text-white rounded md:col-span-2">Generate responses</button>
        </form>
      </div>
    </div>
  )
}
