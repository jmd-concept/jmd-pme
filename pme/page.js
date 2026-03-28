"use client"

import Link from "next/link"
import { CATEGORIES, PRICING_PLANS } from './data';
import { LuRocket, LuZap, LuChartBar, LuFileText, LuShare2, LuMail, LuCreditCard, LuLayoutDashboard } from "react-icons/lu";

/* 
export default function Navbar() {
    return (
        <div className="bg-white text-gray-800 shadow p-4 flex justify-around gap-8">
            <h1 className="font-bold text-xl">SaaS PME</h1>
            <div className="space-x-4 flex justify-center gap-x-8">
                <Link href="/pme/">pme</Link>
                <Link href="/pme/dashboard">Dashboard</Link>
                <Link href="/pme/facture">Factures</Link>
                <Link href="/pme/rapports">Rapports</Link>
                <Link href="/pme/billing">Abonnement</Link>
            </div>
        </div>
    )
} */

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-slate-900 font-jakarta">
            {/* Header */}
            <header className="bg-gradient-brand sticky top-0 z-50 shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-lg">
                            <LuZap className="text-brand-600 w-6 h-6" fill="currentColor" />
                        </div>
                        <span className="text-2xl font-bold text-white">GestionPro</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link href="/pme/dashboard" className="text-white/90 hover:text-white font-medium px-4">Connexion</Link>
                        <button className="bg-linear-to-r from-brand-500 to-brand-600 hover:scale-105 transition-transform px-6 py-2.5 text-white font-semibold rounded-xl shadow-lg">
                            Essai Gratuit
                        </button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="bg-gradient-brand pt-20 pb-32 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/90 text-sm mb-8 animate-pulse">
                        <LuRocket size={16} /> <span>7 jours d'essai gratuit - Sans engagement</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
                        Gérez votre PME <br />
                        <span className="text-brand-300">comme un pro</span>
                    </h1>
                    <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                        Spécialisé pour vos produits : {CATEGORIES.join(', ')}.
                        Facturation automatique, rapports PDF et connexion Excel.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button className="bg-brand-500 hover:bg-brand-400 px-8 py-4 text-white font-bold rounded-2xl text-lg shadow-2xl transition-all">
                            Commencer gratuitement →
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900">Tout ce dont vous avez besoin</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<LuChartBar className="text-white" />}
                            title="Rapports PDF"
                            desc="Générez des rapports de ventes et croissance en un clic."
                            color="bg-brand-600"
                        />
                        <FeatureCard
                            icon={<LuFileText className="text-white" />}
                            title="Facturation"
                            desc="Créez des factures professionnelles avec rappels automatiques."
                            color="bg-emerald-600"
                        />
                        <FeatureCard
                            icon={<LuShare2 className="text-white" />}
                            title="Sync Excel"
                            desc="Importez et exportez vos données facilement via Google Sheets."
                            color="bg-amber-600"
                        />
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section className="py-24 bg-slate-700">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {PRICING_PLANS.map((plan) => (
                            <div key={plan.name} className={`p-8 rounded-3xl border ${plan.popular ? 'bg-brand-600 text-gray-50 scale-105 shadow-2xl' : 'bg-white border-slate-200 text-gray-700'}`}>
                                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                                <div className="text-4xl font-extrabold mb-6">{plan.price}<span className="text-sm font-normal opacity-70">/mois</span></div>
                                <ul className="space-y-4 mb-8">
                                    {plan.features.map(f => <li key={f} className="flex items-center gap-2">✓ {f}</li>)}
                                </ul>
                                <button className={`w-full py-3 rounded-xl font-bold transition ${plan.popular ? 'bg-white text-gray-500 text-brand-600' : 'border-2 border-slate-200 hover:border-brand-500 text-gray-700'}`}>
                                    Choisir {plan.name}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

function FeatureCard({ icon, title, desc, color }) {
    return (
        <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all group">
            <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                {icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
            <p className="text-slate-600">{desc}</p>
        </div>
    );
}