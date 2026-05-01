import { useState } from "react";
import Plan from "./Plan";
import AddPlanModal from "./AddPlanModal";

export default function Year({ yearNumber, plans, fetchItems, user }) {
    const terms = ["fall", "spring", "summer"];
    const yearNames = {1: "Freshman", 2: "Sophomore", 3: "Junior", 4: "Senior"};
    const [modalOpen, setModalOpen] = useState(false);
    const [activeTerm, setActiveTerm] = useState(null);

    const openModal = (term) => {
        setActiveTerm(term)
        setModalOpen(true)
    }

    return (
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-5">
            <h2 className="text-base font-medium text-[#e0e0e0] mb-4">{`${yearNames[yearNumber]} Year`}</h2>
            <div className="grid grid-cols-3 gap-3">
                {terms.map(term => (
                    <div key={term}>
                        <h3 className="text-sm text-[#555] uppercase tracking-widest mb-2">{term}</h3>
                        {plans.filter(i => i.term === term).map(plan => (
                            <Plan key={plan.id} plan={plan} fetchItems={fetchItems} />
                        ))}
                        <button onClick={() => openModal(term)} className="w-full text-xs text-[#555] border border-dashed border-[#2a2a2a] rounded-lg py-2 hover:text-[#888] hover:border-[#3a3a3a] transition-colors">+ Add Plan</button>
                    </div>
                ))}
            </div>
            {modalOpen && (
                <AddPlanModal 
                    year={yearNumber}
                    term={activeTerm}
                    onClose={() => setModalOpen(false)}
                    fetchItems={fetchItems}
                    user={user}
                />
            )}
        </div>
    )
}