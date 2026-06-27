import React, { useState } from "react";
import { FileText, Plus, Trash2, Printer, CheckCircle2, DollarSign } from "lucide-react";

interface InvoiceItem {
  description: string;
  quantity: number;
  rate: number;
}

export default function InvoiceProduct() {
  const [clientCompany, setClientCompany] = useState("Acme Corporation");
  const [clientEmail, setClientEmail] = useState("billing@acme.com");
  const [currency, setCurrency] = useState("$");
  const [taxRate, setTaxRate] = useState(15); // e.g. 15% VAT/GST
  const [invoiceNumber, setInvoiceNumber] = useState("EZ-9942");
  
  const [items, setItems] = useState<InvoiceItem[]>([
    { description: "Figma UI/UX Mockup & Wireframing Sprints", quantity: 1, rate: 3500 },
    { description: "TypeScript API Setup & Database Schema Setup", quantity: 1, rate: 4500 }
  ]);

  const [newItemDesc, setNewItemDesc] = useState("");
  const [newItemQty, setNewItemQty] = useState(1);
  const [newItemRate, setNewItemRate] = useState(1000);

  const addItem = () => {
    if (!newItemDesc.trim()) return;
    setItems((prev) => [
      ...prev,
      { description: newItemDesc, quantity: newItemQty, rate: newItemRate }
    ]);
    setNewItemDesc("");
    setNewItemQty(1);
    setNewItemRate(1000);
  };

  const removeItem = (idx: number) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.rate, 0);
  const taxAmount = (subtotal * taxRate) / 100;
  const total = subtotal + taxAmount;

  return (
    <div className="space-y-8">
      <div className="glass-card p-6 border border-white/8 rounded-3xl grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Editor (Left 5 cols) */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center space-x-2 text-cyan-accent mb-2">
            <FileText size={16} />
            <span className="font-mono text-[10px] uppercase font-bold tracking-wider">Invoice Editor Core</span>
          </div>

          <h3 className="font-display font-bold text-lg text-white">Create Compliant Invoice</h3>
          <p className="text-xs text-white/50 leading-relaxed font-sans">
            Customize corporate details below. The interactive panel on the right calculates tax brackets, discount points, and prints instantly.
          </p>

          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-[9px] font-mono text-white/40 uppercase block">Client Corporate name</label>
              <input
                type="text"
                value={clientCompany}
                onChange={(e) => setClientCompany(e.target.value)}
                className="w-full px-3 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-accent transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[9px] font-mono text-white/40 uppercase block">Invoice Reference</label>
                <input
                  type="text"
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  className="w-full px-3 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-accent transition-colors"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-mono text-white/40 uppercase block">Currency Sign</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full px-2 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white/80 focus:outline-none focus:border-cyan-accent transition-colors"
                >
                  <option value="$">USD ($)</option>
                  <option value="₹">INR (₹)</option>
                  <option value="€">EUR (€)</option>
                  <option value="£">GBP (£)</option>
                  <option value="AED">AED</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-mono text-white/40 uppercase block">Tax Bracket Rate (%)</label>
              <input
                type="number"
                value={taxRate}
                onChange={(e) => setTaxRate(Number(e.target.value))}
                className="w-full px-3 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-accent transition-colors"
              />
            </div>
          </div>

          {/* Add Item Panel */}
          <div className="border-t border-white/5 pt-4 space-y-3">
            <span className="text-[10px] font-mono text-cyan-accent uppercase block">Add Invoice Item</span>
            
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Item Line description..."
                value={newItemDesc}
                onChange={(e) => setNewItemDesc(e.target.value)}
                className="w-full px-3 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-accent transition-colors"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Qty"
                  value={newItemQty}
                  onChange={(e) => setNewItemQty(Number(e.target.value))}
                  className="px-3 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white focus:outline-none"
                />
                <input
                  type="number"
                  placeholder="Rate"
                  value={newItemRate}
                  onChange={(e) => setNewItemRate(Number(e.target.value))}
                  className="px-3 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white focus:outline-none"
                />
              </div>
              <button
                onClick={addItem}
                className="w-full py-2 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-accent text-xs text-white hover:text-cyan-accent font-sans transition-all flex items-center justify-center space-x-1"
              >
                <Plus size={14} />
                <span>Append Invoice Line</span>
              </button>
            </div>
          </div>
        </div>

        {/* Invoice Display (Right 7 cols) */}
        <div className="md:col-span-7 bg-white/[0.01] border border-white/6 p-6 sm:p-8 rounded-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-white/8 pb-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded bg-gradient-to-tr from-violet-accent to-cyan-accent flex items-center justify-center text-white text-[10px] font-bold">
                Ez
              </div>
              <span className="font-display font-bold text-sm text-white">Ezsites Agency</span>
            </div>
            <div className="text-right">
              <span className="font-mono text-[9px] text-cyan-accent uppercase block font-bold">Tax Invoice</span>
              <span className="font-mono text-[9px] text-white/40 block mt-0.5">{invoiceNumber}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs font-sans">
            <div>
              <span className="text-[9px] font-mono text-white/30 block uppercase">Billed From</span>
              <p className="text-white/80 font-bold mt-1">Ezsites Engineering</p>
              <p className="text-white/50 text-[10px]">Tower 3, DIFC Dubai, UAE</p>
              <p className="text-white/40 text-[9px] font-mono mt-0.5">partner@ezsites.co</p>
            </div>
            <div className="text-right">
              <span className="text-[9px] font-mono text-white/30 block uppercase">Billed To</span>
              <p className="text-white/80 font-bold mt-1">{clientCompany}</p>
              <p className="text-white/50 text-[10px]">{clientEmail}</p>
              <p className="text-white/40 text-[9px] font-mono mt-0.5">DATE: {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="space-y-2 border-t border-b border-white/5 py-4">
            <div className="grid grid-cols-12 gap-2 text-[9px] font-mono text-white/40 uppercase pb-1 border-b border-white/5">
              <span className="col-span-8">Description</span>
              <span className="col-span-1 text-center">Qty</span>
              <span className="col-span-2 text-right">Rate</span>
              <span className="col-span-1"></span>
            </div>

            <div className="space-y-1.5 max-h-40 overflow-y-auto">
              {items.map((item, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 text-xs font-sans text-white/80 py-1.5 items-center border-b border-white/[0.02]">
                  <span className="col-span-8 truncate font-medium text-white/90">{item.description}</span>
                  <span className="col-span-1 text-center font-mono text-[11px] text-white/50">{item.quantity}</span>
                  <span className="col-span-2 text-right font-mono text-[11px]">{currency}{item.rate.toLocaleString()}</span>
                  <button
                    onClick={() => removeItem(idx)}
                    className="col-span-1 flex justify-end text-white/30 hover:text-coral-glow transition-colors"
                    aria-label="Remove Item"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="flex flex-col items-end space-y-1.5 font-sans text-xs">
            <div className="flex justify-between w-44">
              <span className="text-white/40">Subtotal:</span>
              <span className="font-mono">{currency}{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between w-44">
              <span className="text-white/40">VAT/Taxes ({taxRate}%):</span>
              <span className="font-mono">{currency}{taxAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between w-44 border-t border-white/10 pt-1.5 font-bold text-white">
              <span className="text-cyan-accent uppercase font-mono text-[10px]">Total Due:</span>
              <span className="font-mono text-sm text-cyan-accent">{currency}{total.toLocaleString()}</span>
            </div>
          </div>

          {/* Bottom Action buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[10px] font-mono">
            <span className="text-white/30">✓ Compliant financial item</span>
            <button
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl glow-btn-primary text-white font-bold flex items-center space-x-1 cursor-pointer"
            >
              <Printer size={12} />
              <span>Export Tax PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
