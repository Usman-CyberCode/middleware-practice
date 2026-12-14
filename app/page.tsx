"use client"
import Link from "next/link";
import { useParams } from "next/navigation";

export default function Home() {
    const params= useParams();
    return (
        
        <main>
            <h1>student profile</h1>
            <h3>Student id :{params.id}</h3>
            <h1>Protected Dashboard Project</h1>

            <Link href="/login">Go to Login</Link>

            <br /><br />

            <Link href="/dashboard">Open Dashboard</Link>
        </main>
    );
}