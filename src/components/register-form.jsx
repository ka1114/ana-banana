"use client"
import { storeAuthCookie } from "@/app/register/page";
import { supabase } from "@/app/utils/supabase";
import { useState } from "react"

export default function RegisterForm(){

    const [email, setEmail] = useState();
    const [password, setPassword] = useState();


    const handlesubmit = async (e)=>{
        e.preventDefault();
        try{
            let { data, error } = await supabase.auth.signUp({
                email,
                password
              })

              storeAuthCookie(data.session.access_token);
              console.log(data, error)
        } catch (error){
            alert("Te registraste exitosamente")
        }
        
    }
    return(
        <form onSubmit={handlesubmit} className="flex flex-col gap-4 w-[50%] mx-auto">
            <input type="text" placeholder="Ingresa tu nombre de usuario"/>
            <input
            onChange={(e) => setEmail(e.target.value)}
            classname="border"
             type="text"
              placeholder="Ingresa tu email"/>
              <input
            onChange={(e) => setPassword(e.target.value)}
            className="border"
            type="text"
             placeholder="ingresa tu contraseña"/>
            <button>
                Registrate
            </button>
        </form>
    )
}