"use client"

import { useState } from 'react';

export default function Facture() {
    const [form, setForm] = useState({ clientName: '', amount: 0 });

    const handleSubmit = async () => {
        const res = await fetch('/api/factures', {
            method: 'POST',
            body: JSON.stringify(form),
            headers: { 'Content-Type': 'application/json' }
        });
        if (res.ok) alert("Facture créée et envoyée !");
    };

    return (
        <div className="p-10 max-w-lg mx-auto bg-white shadow-xl rounded-lg">
            <h1 className="text-2xl font-bold mb-4">Nouvelle Facture</h1>
            <input className="border p-2 w-full mb-2" placeholder="Nom Client" onChange={e => setForm({ ...form, clientName: e.target.value })} />
            <input className="border p-2 w-full mb-4" type="number" placeholder="Montant" onChange={e => setForm({ ...form, amount: e.target.value })} />
            <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2 rounded">Générer & Envoyer</button>
        </div>
    );
}

/*
import { useEffect, useState } from "react"
import api from "@/lib/api"

export default function Facture() {
    const [invoices, setInvoices] = useState([])

    useEffect(() => {
        //api.get("/invoices").then((res) => setInvoices(res.data))

        setInvoices([
            {
                id: 1,
                montant: 28700,
                status: "ok",
            },
            {
                id: 2,
                montant: 15000,
                status: "pending",
            },
        ])

    }, [])

    return (
        <div className="p-10">
            <h1 className="text-2xl mb-6">Factures</h1>
            <div className="bg-white text-gray-800 p-6 shadow">
                {invoices.map((inv) => (
                    <div key={inv.id} className="border-b p-2">
                        {inv.montant} USD - {inv.status}
                    </div>
                ))}
            </div>
        </div>
    )
}*/