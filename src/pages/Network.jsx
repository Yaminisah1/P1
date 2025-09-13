import React from 'react'
import InteractiveNetwork from '../components/InteractiveNetwork'

export default function Network(){
  return (
    <div className="container-centered py-12">
      <h1 className="text-3xl font-bold">Network Security</h1>
      <p className="mt-3 text-slate-600">ZTNA, web filtering, traffic analysis, and threat detection with network visualization.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <InteractiveNetwork />
        <div>
          <h3 className="font-semibold">Traffic analysis</h3>
          <p className="text-slate-600 mt-2">Real-time monitoring and alerting with rich metadata and flow visualizations.</p>

          <h3 className="mt-6 font-semibold">Features</h3>
          <ul className="list-disc ml-6 text-slate-600 mt-2">
            <li>Zero trust policies per application</li>
            <li>Inline web filtering and content inspection</li>
            <li>Anomaly detection and automatic containment</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
