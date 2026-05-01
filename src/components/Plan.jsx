import { useState } from "react";
import { supabase } from "../supabaseClient";
import RemoveModal from "./RemoveModal";
import UpdateModal from "./UpdateModal";

export default function Plan({ plan, fetchItems }) {
    const [removeModalOpen, setRemoveModalOpen] = useState(false);
    const [updateModalOpen, setUpdateModalOpen] = useState(false);

    const openRemoveModal = () => {
        setRemoveModalOpen(true)
        setUpdateModalOpen(false)
    }
    const openUpdateModal = () => {
        setUpdateModalOpen(true)
        setRemoveModalOpen(false)
    }

    const toggleComplete = async () => {
        const { error } = await supabase.from("plans").update({
            is_completed: !plan.is_completed
        }).eq('id', plan.id);
        if (error) {
            console.log("Error updating plan:", error);
        } else {
            await fetchItems();
        }
    }
    
    return (
        <div className="bg-[#1e1e1e] border border-[#2e2e2e] rounded-lg p-3 mb-2">
            <div className="flex justify-between items-start mb-1">
                <h3 className="text-sm font-medium text-[#e0e0e0]">{plan.title}</h3>
                <span className={`text-xs rounded px-2 py-0.5 ${plan.is_completed ? "bg-[#1a2e1a] text-[#4caf50]" : "bg-[#2a2a1a] text-[#888]"}`}>
                    {plan.is_completed ? "Completed" : "In progress"}
                </span>
            </div>
            <span className="text-xs bg-[#1a1a2e] text-[#7a8fff] rounded px-2 py-0.5">{plan.category}</span>
            {plan.description &&
                <p className="text-xs text-[#666] m-2">{plan.description}</p>
            }
            <div className="flex gap-2">
                <button onClick={() => openUpdateModal()} className="text-xs bg-[#2a2a2a] text-[#aaa] border border-[#3a3a3a] rounded-md px-1.5 py-1 hover:bg-[#333] hover:text-[#e0e0e0] transition-colors">Edit</button>
                {plan.is_completed === false ?
                <button onClick={toggleComplete} className="text-xs bg-[#1a2e1a] text-[#4caf50] border border-[#3a3a3a] rounded-md px-1.5 py-1 hover:bg-[#223b22] transition-colors">Mark as Complete</button> :
                <button onClick={toggleComplete} className="text-xs bg-[#2a2a2a] text-[#aaa] border border-[#3a3a3a] rounded-md px-1.5 py-1 hover:bg-[#333] hover:text-[#e0e0e0] transition-colors">Mark as Incomplete</button>}
                <button onClick={() => openRemoveModal()} className="text-xs bg-[#2a1a1a] text-[#f05050] border border-[#3a2a2a] rounded-md px-1.5 py-1 hover:bg-[#3a2020] transition-colors ml-auto">Remove</button>
            </div>
            {updateModalOpen && (
                <UpdateModal
                    plan={plan}
                    onClose={() => setUpdateModalOpen(false)}
                    fetchItems={fetchItems}
                />
            )}
            {removeModalOpen && (
                <RemoveModal
                    id={plan.id}
                    onClose={() => setRemoveModalOpen(false)}
                    fetchItems={fetchItems}
                />
            )}
        </div>
    )
}