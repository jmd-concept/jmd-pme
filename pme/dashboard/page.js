"use client";

import { useState } from 'react';
import { jsPDF } from 'jspdf';
import {
    LuLayoutDashboard, LuChartBar, LuFileText,
    LuCreditCard, LuRocket, LuSettings, LuLogOut
} from "react-icons/lu";

export default function Dashboard({ userEmail = "Utilisateur" }) {
    const [activeTab, setActiveTab] = useState('dashboard');

    // Navigation Items Definition
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <LuLayoutDashboard size={20} /> },
        { id: 'analytics', label: 'Analytics', icon: <LuChartBar size={20} /> },
        { id: 'invoices', label: 'Factures', icon: <LuFileText size={20} /> },
        { id: 'billing', label: 'Billing', icon: <LuCreditCard size={20} /> },
        { id: 'deployments', label: 'Deployments', icon: <LuRocket size={20} /> },
    ];

    const dummyData = [
        { id: 'FAC-001', client: 'Entreprise ABC', date: '2024-03-01', total: 1250, status: 'Payé' },
        { id: 'FAC-002', client: 'Garage Central', date: '2024-03-05', total: 450, status: 'En attente' },
        { id: 'FAC-003', client: 'Boutique Mode', date: '2024-03-07', total: 890, status: 'Payé' }
    ];

    const generatePDF = (inv) => {
        const doc = new jsPDF();
        doc.setFont("helvetica", "bold");
        doc.text(`FACTURE : ${inv.id}`, 20, 20);
        doc.text(`Client : ${inv.client}`, 20, 40);
        doc.save(`facture_${inv.id}.pdf`);
    };

    return (
        <div className="flex min-h-screen bg-slate-50">
            {/* Sidebar */}
            <aside className="w-64 bg-indigo-700 hidden lg:flex flex-col text-white fixed h-full z-30 shadow-xl">
                <div className="p-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-indigo-600 font-bold text-xl">GP</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight">GestionPro</span>
                </div>

                <nav className="flex-1 mt-4 px-4 space-y-1">
                    <p className="text-indigo-200 text-xs font-semibold uppercase px-4 mb-2 tracking-wider">Menu Principal</p>
                    {menuItems.map((item) => (
                        <NavItem
                            key={item.id}
                            icon={item.icon}
                            label={item.label}
                            active={activeTab === item.id}
                            onClick={() => setActiveTab(item.id)}
                        />
                    ))}
                </nav>

                {/* Bottom Actions */}
                <div className="p-4 border-t border-indigo-600 space-y-1">
                    <NavItem icon={<LuSettings size={20} />} label="Paramètres" onClick={() => { }} />
                    <NavItem icon={<LuLogOut size={20} />} label="Déconnexion" onClick={() => window.location.reload()} danger />
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 lg:ml-64 p-4 sm:p-8">
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            {menuItems.find(m => m.id === activeTab)?.label || "Dashboard"}
                        </h2>
                        <p className="text-slate-500 text-sm">Content de vous revoir, {userEmail.split('@')[0]}.</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl hover:bg-slate-50 transition shadow-sm font-medium">
                            Exporter
                        </button>
                        <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition shadow-md shadow-indigo-200 font-medium">
                            + Nouvelle Facture
                        </button>
                    </div>
                </header>

                {/* Dynamic View Logic */}
                {activeTab === 'dashboard' || activeTab === 'invoices' ? (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <StatCard title="Chiffre d'Affaires" value="12,450.00 €" trend="+12.5%" />
                            <StatCard title="Factures en attente" value="8" trend="À relancer" warning />
                            <StatCard title="Nouveaux Clients" value="+12" trend="7 derniers jours" />
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
                                <h3 className="font-bold text-slate-800">Dernières transactions</h3>
                                <span className="text-xs text-slate-400 font-medium">Mis à jour il y a 5 min</span>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 text-slate-400 text-[11px] uppercase font-bold tracking-wider">
                                        <tr>
                                            <th className="px-6 py-4">Client</th>
                                            <th className="px-6 py-4">Montant</th>
                                            <th className="px-6 py-4">Status</th>
                                            <th className="px-6 py-4 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {dummyData.map((inv) => (
                                            <tr key={inv.id} className="hover:bg-slate-50/80 transition group">
                                                <td className="px-6 py-4">
                                                    <p className="font-semibold text-slate-700">{inv.client}</p>
                                                    <p className="text-xs text-slate-400">{inv.id}</p>
                                                </td>
                                                <td className="px-6 py-4 font-medium text-slate-600">{inv.total} €</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${inv.status === 'Payé' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                                                        }`}>
                                                        {inv.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <button
                                                        onClick={() => generatePDF(inv)}
                                                        className="p-2 bg-slate-100 text-slate-500 rounded-lg hover:bg-indigo-600 hover:text-white transition"
                                                        title="Télécharger PDF"
                                                    >
                                                        <LuFileText size={18} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="h-64 flex flex-col items-center justify-center bg-white border-2 border-dashed border-slate-200 rounded-3xl text-slate-400">
                        <p className="text-lg font-medium italic">Section {activeTab} en cours de développement...</p>
                    </div>
                )}
            </main>
        </div>
    );
}

// --- Composants Refactorisés ---

const NavItem = ({ icon, label, active, onClick, danger = false }) => (
    <div
        onClick={onClick}
        className={`
            flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group
            ${active
                ? 'bg-white text-indigo-700 shadow-lg shadow-indigo-900/20'
                : danger ? 'text-red-200 hover:bg-red-500/20 hover:text-white' : 'text-indigo-100 hover:bg-white/10'}
        `}
    >
        <span className={`${active ? 'text-indigo-600' : 'text-indigo-300 group-hover:text-white'} transition-colors`}>
            {icon}
        </span>
        <span className="text-sm font-semibold tracking-wide">{label}</span>
        {active && <div className="ml-auto w-1.5 h-1.5 bg-indigo-600 rounded-full" />}
    </div>
);

function StatCard({ title, value, trend, warning = false }) {
    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{title}</p>
            <h3 className="text-3xl font-black text-slate-800 mb-2">{value}</h3>
            <span className={`text-xs font-bold px-2 py-1 rounded-lg ${warning ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                }`}>
                {trend}
            </span>
        </div>
    );
}