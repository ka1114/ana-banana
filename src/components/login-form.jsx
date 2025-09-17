"use client"
import { supabase } from "@/app/utils/supabase";
import { useState } from "react";
export default function Login(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handlesubmit = async (e)=>{
        e.preventDefault();
        try{
            let { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
              })
              if (error) throw error;
              console.log(data)
            
        } catch (error){
            alert(error.message)
        }
        
    }
    return(
        <div>
<form onSubmit={handlesubmit} className="flex flex-col gap-4 w-[50%] mx-auto">
            <h1>Ingresa a tu cuenta</h1>
            <input 
                onChange={(e) => setEmail(e.target.value)}
                className="border p-2"
                type="email" 
                value={email}
                placeholder="Ingresa tu email" 
            />
            <input 
                onChange={(e) => setPassword(e.target.value)}
                className="border p-2"
                type="password" 
                value={password}
                placeholder="Ingresa tu contraseña" 
            />
            <button className="bg-blue-500 text-white p-2 rounded">
                Ingresa a tu cuenta
            </button>
        </form>
        </div>
       
    )
}
