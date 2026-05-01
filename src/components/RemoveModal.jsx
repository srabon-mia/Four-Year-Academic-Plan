import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function RemoveModal({ id, onClose, fetchItems }) {
    const removePlan = async () => {
        const { error } = await supabase.from("plans").delete().eq('id', id);
        if (error) {
            console.log("Error removing plan:", error);
        } else {
            await fetchItems();
            onClose();
        }
    }

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6 w-full max-w-md">
                <p className="text-base text-[#e0e0e0] mb-5">Are you sure you would like to delete this plan?</p>
                <div className="flex gap-2">
                    <button onClick={removePlan}className="text-sm bg-[#2a1a1a] text-[#f05050] rounded-lg px-4 py-2 hover:bg-[#3a2020] transition-colors">Delete</button>
                    <button onClick={onClose} className="text-sm text-[#888] bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg px-4 py-2 hover:text-[#e0e0e0] transition-colors">Cancel</button>
                </div>
            </div>
        </div>
    )
}