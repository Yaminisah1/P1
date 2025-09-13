import React from 'react'

export default function About(){
  return (
    <div className="container-centered py-12">
      <h1 className="text-3xl font-bold">About Osto.one</h1>
      <p className="mt-3 text-slate-600">Empowering startups with enterprise-grade security.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="p-6 border rounded bg-white">
          <h3 className="font-semibold">Our mission</h3>
          <p className="text-slate-600 mt-2">Give startups top-tier security without the burden of long integrations.</p>
        </div>
        <div className="p-6 border rounded bg-white">
          <h3 className="font-semibold">Team</h3>
          <p className="text-slate-600 mt-2">Founders with background in infosec, cloud infra and product.</p>
        </div>
        <div className="p-6 border rounded bg-white">
          <h3 className="font-semibold">Stats</h3>
          <p className="text-slate-600 mt-2">Customers protected, threats blocked, mean time to remediate.</p>
        </div>
      </div>
    </div>
  )
}
