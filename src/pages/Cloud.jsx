import React from 'react'
import FeatureCard from '../components/FeatureCard'

export default function Cloud(){
  return (
    <div className="container-centered py-12">
      <h1 className="text-3xl font-bold">Cloud Security</h1>
      <p className="mt-3 text-slate-600">App layer protection, scanners, and posture management for cloud environments.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <FeatureCard title="App layer">WAF, API protection, runtime shields for apps and APIs.</FeatureCard>
        <FeatureCard title="Scanners">Web, API and Mobile app scanners with prioritized findings.</FeatureCard>
        <FeatureCard title="Posture Management">CSPM and AI-driven posture recommendations and automated fixes.</FeatureCard>
      </div>

      <div className="mt-8">
        <h3 className="font-semibold">Reports</h3>
        <p className="text-slate-600 mt-2">PDF and JSON exportable reports for audit evidence and developer triage.</p>
      </div>
    </div>
  )
}
