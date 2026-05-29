import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Navbar from "../components/Navbar";
import Button3D from "../components/Button3D";
import Link from "next/link";

const GalaxyScene = dynamic(() => import("../three/GalaxyScene"), { ssr: false });

export default function Home() {
  return (
    <>
      <GalaxyScene />
      <Navbar />
      <main className="mx-auto flex min-h-[calc(100vh-88px)] max-w-7xl items-center px-5 pb-12">
        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <p className="font-orbitron text-sm uppercase text-cyan">Real-time market intelligence</p>
          <h1 className="mt-4 font-orbitron text-5xl font-black leading-tight text-starlight sm:text-7xl">
            StockVision AI
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
            A space-grade dashboard for live quotes, interactive OHLC charts, LSTM forecasts, headline sentiment,
            and PostgreSQL-backed watchlists.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/dashboard"><Button3D>Launch Dashboard</Button3D></Link>
            <Link href="/login" className="aurora-link flex items-center font-orbitron text-sm font-bold text-starlight">
              Login orbit
            </Link>
          </div>
        </motion.section>
      </main>
    </>
  );
}
