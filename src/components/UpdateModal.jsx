import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function UpdateModal({ plan, onClose, fetchItems }) {
    const [year, setYear] = useState(plan.year);
    const [term, setTerm] = useState(plan.term);
    const [title, setTitle] = useState(plan.title);
    const [description, setDescription] = useState(plan.description);
    const [category, setCategory] = useState(plan.category);

    const handleSubmit = async () => {
        const { error } = await supabase.from("plans").update({
            title, description, category, year, term
        }).eq('id', plan.id);
        if (error) {
            console.log("Error editing plan:", error);
        } else {
            await fetchItems();
            onClose();
        }
    }

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6 w-full max-w-md">
                <h2 className="text-base font-medium text-[#e0e0e0] mb-5">Edit {title}</h2>
                    <div className="flex flex-col gap-3 mb-6">
                    <select value={year} onChange={e => setYear(e.target.value)} className="bg-[#1e1e1e] border border-[#2e2e2e] rounded-lg px-3 py-2 text-sm text-[#e0e0e0] focus:outline-none focus:border-[#444]">
                        <option value="1">Freshman</option>
                        <option value="2">Sophomore</option>
                        <option value="3">Junior</option>
                        <option value="4">Senior</option>
                    </select>
                    <select value={term} onChange={e => setTerm(e.target.value)} className="bg-[#1e1e1e] border border-[#2e2e2e] rounded-lg px-3 py-2 text-sm text-[#e0e0e0] focus:outline-none focus:border-[#444]">
                        <option value="fall">Fall</option>
                        <option value="spring">Spring</option>
                        <option value="summer">Summer</option>
                    </select>
                    <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} className="bg-[#1e1e1e] border border-[#2e2e2e] rounded-lg px-3 py-2 text-sm text-[#e0e0e0] placeholder-[#444] focus:outline-none focus:border-[#444]" />
                    <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} className="bg-[#1e1e1e] border border-[#2e2e2e] rounded-lg px-3 py-2 text-sm text-[#e0e0e0] placeholder-[#444] focus:outline-none focus:border-[#444]" />
                    <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)}  className="bg-[#1e1e1e] border border-[#2e2e2e] rounded-lg px-3 py-2 text-sm text-[#e0e0e0] placeholder-[#444] focus:outline-none focus:border-[#444]"/>
                </div>
                <div className="flex gap-2 justify-end">
                    <button onClick={handleSubmit} className="text-sm text-[#0f0f0f] bg-[#e0e0e0] rounded-lg px-4 py-2 hover:bg-white transition-colors">Save</button>
                    <button onClick={onClose} className="text-sm text-[#888] bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg px-4 py-2 hover:text-[#e0e0e0] transition-colors">Cancel</button>
                </div>
            </div>
        </div>
    )
}