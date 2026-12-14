"use client"
import { useSearchParams } from "next/navigation";
export default function Dashboard() {
    const searchparams = useSearchParams();
    const email = searchparams.get("email");
    return (
        <main>
            <h1>Welcome to Dashboard</h1>
            <p>This is my protected dashboard.</p>
            <p>Email:{email}</p>
        </main>
    );
}