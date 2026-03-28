"use client"

import api from "@/lib/api"
import { toast } from "react-hot-toast";

export default function Billing() {
    const subscribe = async () => {
        /*  const res = await api.post("/payment/checkout")
         window.location.href = res.data.url */

        toast.success("Paiement effectué avec succès!");
    }

    return (
        <div className="p-10">
            <h1 className="text-2xl mb-6">Abonnement</h1>
            <button
                onClick={subscribe}
                className="bg-purple-600 text-white p-3"
            >
                Souscrire (10$/mois)
            </button>
        </div>
    )
}