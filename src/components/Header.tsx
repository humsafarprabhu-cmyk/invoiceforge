'use client';

import ThemeToggle from './ThemeToggle';
import { motion } from 'framer-motion';
import { Zap, History, Crown } from 'lucide-react';
import Link from 'next/link';

interface Props {
  isPro: boolean;
  onUpgrade: () => void;
}

export default function Header({ isPro, onUpgrade }: Props) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between px-6 py-4 border-b border-white/10 backdrop-blur-xl bg-white/[0.02]"
    >
      <Link href="/" className="flex items-center gap-2.5 group">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <span className="text-lg font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">
          InvoiceForge
        </span>
      </Link>
      <div className="flex items-center gap-3">
        <Link href="/history">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 px-3 py-2 text-sm text-slate-400 hover:text-white transition-colors rounded-xl hover:bg-white/5">
            <History className="w-4 h-4" /> History
          </motion.button>
        </Link>
        {!isPro && (
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={onUpgrade}
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl hover:shadow-lg hover:shadow-orange-500/25 transition-all">
            <Crown className="w-4 h-4" /> Upgrade Pro
          </motion.button>
        )}
        {isPro && (
          <span className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-amber-400">
            <Crown className="w-4 h-4" /> Pro
          </span>
        )}
        <ThemeToggle />
      </div>
    </motion.header>
  );
}
