import React from 'react'
import FeatureCard from '../components/FeatureCard'

export default function Endpoint(){
  return (
    <div className="container-centered py-12">
      <h1 className="text-3xl font-bold">Endpoint Security</h1>
      <p className="mt-3 text-slate-600">Next-gen antimalware, device control, app control, data leakage prevention.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <FeatureCard title="Antimalware">AI-driven detection and behavioral heuristics to stop unknown threats.</FeatureCard>
        <FeatureCard title="Device Control">USB and peripheral policies, block or quarantine rules per team.</FeatureCard>
        <FeatureCard title="App Control">Application allowlisting and runtime monitoring.</FeatureCard>
        <FeatureCard title="Data Loss Prevention">PII scanning, content-aware blocking and policy enforcement.</FeatureCard>
      </div>

      <div className="mt-8">
        <h3 className="font-semibold">Use cases</h3>
        <ul className="list-disc ml-6 text-slate-600">
          <li>File upload blocking on sensitive endpoints</li>
          <li>PII detection on developer laptops and staging servers</li>
          <li>Policy enforcement across remote teams</li>
        </ul>
      </div>
    </div>
  )
}
