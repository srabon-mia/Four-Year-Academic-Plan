import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function Auth() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLogin, setIsLogin] = useState(true);

    const handleSignIn = async () => {
        const {data, error} = await supabase.auth.signInWithPassword({email, password});
        if (error) {
            console.log("Error logging in:", error);
        }
    }
    const handleSignUp = async () => {
        const {data, error} = await supabase.auth.signUp({email, password});
        if (error) {
            console.log("Error creating account:", error);
        }
    }

    return (
        <div className='min-h-screen bg-[#0f0f0f] flex items-center justify-center p-8'>
            <div className="w-full max-w-sm">
                <h1 className="text-xl text-center font-medium text-[#f0f0f0] mb-1">Four Year Academic Plan</h1>
                <p className="text-sm text-center text-[#f0f0f0] mb-4">
                    {isLogin ? "Sign in to your account" : "Create an account"}
                </p>
                <div className="flex flex-col gap-3 mb-4">
                    <input placeholder="Email" type="email" onChange={e => setEmail(e.target.value)} className="bg-[#1e1e1e] border border-[#2e2e2e] rounded-lg px-3 py-2 text-sm text-[#e0e0e0] placeholder-[#444] focus:outline-none focus:border-[#444]" />
                    <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} className="bg-[#1e1e1e] border border-[#2e2e2e] rounded-lg px-3 py-2 text-sm text-[#e0e0e0] placeholder-[#444] focus:outline-none focus:border-[#444]" />
                </div>
                {isLogin ? 
                <div className="flex flex-col justify-center gap-2">
                    <button onClick={handleSignIn} className="text-sm text-[#0f0f0f] bg-[#e0e0e0] rounded-lg px-4 py-2 hover:bg-white transition-colors">Sign In</button>
                    <button onClick={() => setIsLogin(false)} className="text-xs text-[#e0e0e0] hover:text-white transition-colors underline">Don't have an account?</button>
                </div> : 
                <div className="flex flex-col justify-center gap-2">
                    <button onClick={handleSignUp} className="text-sm text-[#0f0f0f] bg-[#e0e0e0] rounded-lg px-4 py-2 hover:bg-white transition-colors">Sign Up</button>
                    <button onClick={() => setIsLogin(true)} className="text-xs text-[#e0e0e0] hover:text-white transition-colors underline">Already have an account?</button>
                </div>}
            </div>
        </div>
    )
}