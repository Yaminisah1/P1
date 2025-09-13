import React from 'react'
import Hero from '../components/Hero'
import FeatureCard from '../components/FeatureCard'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div>
      <Hero
        title={"Enterprise-grade security for startups — live in 9 minutes"}
        subtitle={"Endpoint, Network and Cloud protection combined with AI automation and compliance support. Get your security live in under 10 minutes."}
        cta={<Link to="/demo" className="px-4 py-2 bg-osto-500 text-white rounded">Get Started</Link>}
      />

      <section className="container-centered py-12 grid gap-6 md:grid-cols-3">
        <FeatureCard title="Fast onboarding" icon="⚡">Security live in 9 minutes instead of weeks — automated policies and templates.</FeatureCard>
        <FeatureCard title="AI-assisted" icon="🤖">AI-powered scanning, automated questionnaire responses, and posture suggestions.</FeatureCard>
        <FeatureCard title="Compliance support" icon="📑">SOC2, ISO baseline reporting and automated evidence collection for audits.</FeatureCard>
      </section>

      <section className="container-centered py-12">
        <h2 className="text-2xl font-semibold">Customer stories</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="p-6 border rounded">"Osto cut our RTO and made compliance easy." — Startup CTO</div>
          <div className="p-6 border rounded">"Highly automated, minimal ops overhead." — Security Lead</div>
          <div className="p-6 border rounded">"Great integration with cloud providers." — SRE</div>
        </div>
      </section>
    </div>
  )
}
