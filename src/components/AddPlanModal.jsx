import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function AddPlanModal({year, term, onClose, fetchItems, user}) {
    const yearNames = {1: "Freshman", 2: "Sophomore", 3: "Junior", 4: "Senior"};
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmit = async () => {
        const { error } = await supabase.from("plans").insert({
            title, description, category, year, term, is_completed: false, user_id: user.id
        });
        if (error) {
            console.log("Error adding plan:", error);
        } else {
            await fetchItems();
            onClose();
        }
    }

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6 w-full max-w-md">
                <h2 className="text-base font-medium text-[#e0e0e0] mb-1">Add New Plan</h2>
                <p className="text-sm text-[#555] mb-5"><span className="capitalize">{term}</span>{` of ${yearNames[year]} Year`}</p>
                <div className="flex flex-col gap-3 mb-6">
                    <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} className="bg-[#1e1e1e] border border-[#2e2e2e] rounded-lg px-3 py-2 text-sm text-[#e0e0e0] placeholder-[#444] focus:outline-none focus:border-[#444]" />
                    <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} className="bg-[#1e1e1e] border border-[#2e2e2e] rounded-lg px-3 py-2 text-sm text-[#e0e0e0] placeholder-[#444] focus:outline-none focus:border-[#444]" />
                    <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} className="bg-[#1e1e1e] border border-[#2e2e2e] rounded-lg px-3 py-2 text-sm text-[#e0e0e0] placeholder-[#444] focus:outline-none focus:border-[#444]" />
                </div>
                <div className="flex gap-2 justify-end">
                    <button onClick={handleSubmit} className="text-sm text-[#0f0f0f] bg-[#e0e0e0] rounded-lg px-4 py-2 hover:bg-white transition-colors">Save</button>
                    <button onClick={onClose} className="text-sm text-[#888] bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg px-4 py-2 hover:text-[#e0e0e0] transition-colors">Cancel</button>
                </div>
            </div>
        </div>
    )
}