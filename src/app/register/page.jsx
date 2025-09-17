"use server"
import RegisterForm from "@/components/register-form";
import { cookies } from "next/headers";
import css from '../register/page.css'
export const storeAuthCookie = async (cookie) => {
    console.dir('la cookies es', cookie);
    const cookiesStore = await cookies();
    cookiesStore.set('auth_spotify', cookie, { secure: true })
}

export default async function Page() {
    return (
        <div className="padre">

            <h1 className="re">Registrate con nosotros</h1>
            <RegisterForm />
        </div>
    )
}