import Link from "next/link";
import { Rocket } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5">
      <Link href="/" className="aurora-link flex items-center gap-3 font-orbitron text-lg font-black text-starlight">
        <Rocket className="h-6 w-6 text-cyan" />
        StockVision AI
      </Link>
      <div className="flex items-center gap-4 text-sm font-semibold text-slate-200">
        <Link className="aurora-link" href="/dashboard">Dashboard</Link>
        <Link className="aurora-link" href="/login">Login</Link>
      </div>
    </nav>
  );
}
