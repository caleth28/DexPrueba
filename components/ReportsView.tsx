
import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  Filter, 
  Download, 
  PieChart as PieChartIcon, 
  ChevronDown,
  Info,
  Target,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

interface ReportsViewProps {
  onOpenFilter?: () => void;
}

const ReportsView: React.FC<ReportsViewProps> = ({ onOpenFilter }) => {
  const [selectedQuarter, setSelectedQuarter] = useState('T1');
  const [selectedMonth, setSelectedMonth] = useState('ene');

  // Datos basados en la imagen del usuario
  const quotaSummary = {
    y2024: 107972,
    y2025: 85187,
    quota: 84019,
    y2026: 46097,
    advance: 55,
    remaining: -37922
  };

  const productMix = [
    { name: 'GELATINA ENV...', value: 64, color: 'bg-blue-500' },
    { name: 'REPOSTERIA', value: 19, color: 'bg-slate-500' },
    { name: 'POSTRES', value: 9, color: 'bg-yellow-600' },
    { name: 'GELATINA GRA...', value: 5, color: 'bg-emerald-500' },
    { name: 'OTROS', value: 3, color: 'bg-slate-200' },
  ];

  const rebateScales = [
    { category: 'Postres', quota: 32494, balance1: -28550, scale2: 36718, balance2: -32774, scale3: 38343, balance3: -34399 },
    { category: 'Repostería', quota: 30875, balance1: -22106, scale2: 34889, balance2: -26120, scale3: 36433, balance3: -27663 },
    { category: 'Gelatina 0% Azucar', quota: 6636, balance1: -5100, scale2: 7499, balance2: -5963, scale3: 7831, balance3: -6295 },
    { category: 'Refrescos', quota: 635, balance1: -635, scale2: 717, balance2: -717, scale3: 749, balance3: -749 },
    { category: 'Postres 0% Azucar', quota: 288, balance1: -288, scale2: 326, balance2: -326, scale3: 340, balance3: -340 },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in duration-700">
      
      {/* SIDEBAR DE FILTROS */}
      <div className="w-full lg:w-72 shrink-0 space-y-6">
        <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
          <div className="mb-8">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Última Compra</p>
            <p className="text-xs font-black text-slate-900 uppercase italic">Miércoles, 21 de enero de 2026</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block italic">Trimestre</label>
              <div className="relative">
                <select 
                  value={selectedQuarter}
                  onChange={(e) => setSelectedQuarter(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-xs font-bold uppercase outline-none appearance-none cursor-pointer focus:ring-2 focus:ring-red-100 transition-all"
                >
                  <option value="T1">Trimestre 1 (T1)</option>
                  <option value="T2">Trimestre 2 (T2)</option>
                  <option value="T3">Trimestre 3 (T3)</option>
                  <option value="T4">Trimestre 4 (T4)</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" size={14} />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block italic">Mes</label>
              <div className="relative">
                <select 
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-xs font-bold uppercase outline-none appearance-none cursor-pointer focus:ring-2 focus:ring-red-100 transition-all"
                >
                  <option value="ene">Enero</option>
                  <option value="feb">Febrero</option>
                  <option value="mar">Marzo</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" size={14} />
              </div>
            </div>
          </div>

          <button 
            onClick={onOpenFilter}
            className="w-full mt-10 bg-slate-900 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center hover:bg-red-600 transition-all italic"
          >
            <Filter size={14} className="mr-2" /> Aplicar Filtros BI
          </button>
        </div>

        <div className="bg-red-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-red-100">
          <Info size={24} className="mb-4 opacity-50" />
          <h4 className="text-sm font-black uppercase italic leading-tight mb-2">Rebate Variable</h4>
          <p className="text-[10px] font-medium leading-relaxed opacity-80 uppercase tracking-wider">Cumple tus escalas trimestrales para acceder a las bonificaciones de planta.</p>
        </div>
      </div>

      {/* DASHBOARD PRINCIPAL */}
      <div className="flex-1 space-y-8">
        
        {/* HEADER: CUMPLIMIENTO CUOTA GENERAL */}
        <div className="bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-3 mb-10">
             <Target className="text-red-600" size={28} />
             <h2 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter">Cumplimiento Cuota General ({selectedMonth})</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 items-end">
            {[
              { label: 'Año 2024', val: quotaSummary.y2024, sub: 'Cierre Histórico', color: 'text-slate-400' },
              { label: 'Año 2025', val: quotaSummary.y2025, sub: 'Año Anterior', color: 'text-slate-500' },
              { label: 'Cuota', val: quotaSummary.quota, sub: 'Objetivo Mensual', color: 'text-blue-600' },
              { label: 'Año 2026', val: quotaSummary.y2026, sub: 'Venta Actual', color: 'text-slate-900' },
              { label: 'Avance %', val: `${quotaSummary.advance}%`, sub: 'Progreso Real', color: 'text-emerald-500', isPerc: true },
              { label: 'Saldo Faltante', val: quotaSummary.remaining, sub: 'Por Recaudar', color: 'text-red-600' },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest italic">{item.label}</p>
                <p className={`text-xl font-black italic tracking-tighter leading-none ${item.color}`}>
                  {!item.isPerc && 'S/ '}{typeof item.val === 'number' ? item.val.toLocaleString() : item.val}
                </p>
                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">{item.sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
             <div className="w-full h-4 bg-slate-50 rounded-full border border-slate-100 overflow-hidden p-1">
                <div 
                  className="h-full bg-gradient-to-r from-red-600 to-emerald-500 rounded-full shadow-lg transition-all duration-1000"
                  style={{ width: `${quotaSummary.advance}%` }}
                ></div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* MIX DE PRODUCTOS */}
          <div className="xl:col-span-5 bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-8">
               <div className="flex items-center gap-3">
                  <PieChartIcon className="text-slate-900" size={20} />
                  <h3 className="text-sm font-black text-slate-900 uppercase italic">Mix de Productos</h3>
               </div>
               <ArrowUpRight className="text-emerald-500" size={24} strokeWidth={3} />
            </div>

            <div className="flex-1 flex flex-col items-center">
               <div className="relative w-full max-w-[280px] aspect-square flex items-center justify-center">
                  <div className="absolute inset-4 rounded-full border-[15px] border-slate-50"></div>
                  <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle 
                      cx="50" 
                      cy="50" 
                      r="40" 
                      fill="none" 
                      stroke="#2563EB" 
                      strokeWidth="15" 
                      strokeDasharray="160.8, 251.2" 
                      strokeLinecap="round" 
                      className="drop-shadow-sm"
                    />
                  </svg>
                  <div className="text-center z-10 animate-in zoom-in-50 duration-700">
                    <p className="text-5xl font-black italic text-slate-900 tracking-tighter leading-none">64%</p>
                    <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mt-2 italic">Líder: Gelatina</p>
                  </div>
               </div>
               <div className="w-full grid grid-cols-2 gap-x-8 gap-y-6 mt-10 px-4">
                  {productMix.map(item => (
                    <div key={item.name} className="flex items-start gap-3">
                       <div className={`w-3.5 h-3.5 rounded-full ${item.color} mt-0.5 shadow-sm`}></div>
                       <div className="min-w-0">
                          <p className="text-[11px] font-black text-slate-900 uppercase italic truncate leading-none mb-1.5">{item.name}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{item.value}% Participación</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          {/* ESCALAS PARA EL REBATE VARIABLE */}
          <div className="xl:col-span-7 bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm overflow-hidden">
             <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                   <TrendingUp className="text-red-600" size={24} />
                   <h3 className="text-sm font-black text-slate-900 uppercase italic leading-none">Escalas Rebate Variable (Trimestral)</h3>
                </div>
                <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:text-red-600 transition-colors">
                  <Download size={18} />
                </button>
             </div>

             <div className="overflow-x-auto no-scrollbar">
                <table className="w-full text-left border-separate border-spacing-y-3">
                   <thead>
                      <tr>
                        <th className="pb-4 text-[9px] font-black text-slate-300 uppercase tracking-widest pl-4 italic">Categoría</th>
                        <th className="pb-4 text-[9px] font-black text-slate-300 uppercase tracking-widest italic">Cuota</th>
                        <th className="pb-4 text-[9px] font-black text-slate-300 uppercase tracking-widest italic">Saldo 1</th>
                        <th className="pb-4 text-[9px] font-black text-emerald-600 uppercase tracking-widest italic bg-emerald-50/50 rounded-t-xl text-center">Escala 2</th>
                        <th className="pb-4 text-[9px] font-black text-orange-600 uppercase tracking-widest italic bg-orange-50/50 rounded-t-xl text-center">Escala 3</th>
                      </tr>
                   </thead>
                   <tbody>
                      {rebateScales.map((item, i) => (
                        <tr key={i} className="group">
                           <td className="py-4 pl-4 bg-slate-50 rounded-l-2xl text-[10px] font-black text-slate-900 uppercase italic">{item.category}</td>
                           <td className="py-4 bg-slate-50 text-[10px] font-bold text-slate-600">S/ {item.quota.toLocaleString()}</td>
                           <td className="py-4 bg-slate-50 text-[10px] font-black text-red-500 italic">S/ {Math.abs(item.balance1).toLocaleString()}</td>
                           <td className="py-4 bg-emerald-50/30 text-[10px] font-black text-emerald-600 text-center border-x border-emerald-100">S/ {item.scale2.toLocaleString()}</td>
                           <td className="py-4 bg-orange-50/30 text-[10px] font-black text-orange-600 text-center border-l border-orange-100 rounded-r-2xl">S/ {item.scale3.toLocaleString()}</td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>

             <div className="mt-8 flex items-center justify-between p-6 bg-slate-900 rounded-[2rem] text-white">
                <div>
                   <p className="text-[10px] font-black uppercase text-red-500 tracking-widest mb-1 italic">Proyección de Cierre T1</p>
                   <p className="text-xl font-black italic tracking-tighter">S/ 458,922.00</p>
                </div>
                <div className="text-right">
                   <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Potencial Rebate</p>
                   <p className="text-lg font-black italic text-emerald-400">+ S/ 12,400.00</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsView;
