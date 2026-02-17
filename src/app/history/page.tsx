'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trash2, FileText } from 'lucide-react';
import Link from 'next/link';
import { InvoiceData, getCurrencySymbol, calculateSubtotal, calculateTax, calculateTotal } from '@/types/invoice';
import { getInvoices, deleteInvoice } from '@/lib/storage';

export default function HistoryPage() {
  const [invoices, setInvoices] = useState<InvoiceData[]>([]);

  useEffect(() => { setInvoices(getInvoices()); }, []);

  const handleDelete = (id: string) => {
    deleteInvoice(id);
    setInvoices(prev => prev.filter(i => i.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
          </Link>
          <h1 className="text-2xl font-bold">Invoice History</h1>
        </div>

        {invoices.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-center py-20 text-slate-500">
            <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No invoices yet. Create your first one!</p>
          </motion.div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {invoices.map(inv => {
                const sub = calculateSubtotal(inv.lineItems);
                const tax = calculateTax(sub, inv.taxRate);
                const total = calculateTotal(sub, tax, inv.discount);
                const sym = getCurrencySymbol(inv.currency);
                return (
                  <motion.div
                    key={inv.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] transition-colors"
                  >
                    <div>
                      <p className="font-semibold">{inv.invoiceNumber}</p>
                      <p className="text-sm text-slate-400">{inv.clientName || 'No client'} · {inv.date}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-emerald-400">{sym}{total.toFixed(2)}</span>
                      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                        onClick={() => handleDelete(inv.id)}
                        className="p-2 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
