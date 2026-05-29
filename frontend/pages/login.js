import dynamic from "next/dynamic";
import Navbar from "../components/Navbar";
import Button3D from "../components/Button3D";

const GalaxyScene = dynamic(() => import("../three/GalaxyScene"), { ssr: false });

export default function Login() {
  return (
    <>
      <GalaxyScene />
      <Navbar />
      <main className="mx-auto flex min-h-[calc(100vh-88px)] max-w-lg items-center px-5 pb-12">
        <form className="cosmic-panel w-full space-y-4 p-6">
          <h1 className="font-orbitron text-3xl font-black">Login</h1>
          <input className="w-full rounded-md border border-cyan/25 bg-black/40 px-4 py-3 outline-none focus:border-cyan" placeholder="Email" type="email" />
          <input className="w-full rounded-md border border-cyan/25 bg-black/40 px-4 py-3 outline-none focus:border-cyan" placeholder="Password" type="password" />
          <Button3D type="button" className="w-full">Enter Dashboard</Button3D>
          <p className="text-sm text-slate-400">JWT auth endpoints are scaffolded in the FastAPI backend.</p>
        </form>
      </main>
    </>
  );
}
