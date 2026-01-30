import React, { useState } from 'react';
import FeaturedBanner from './FeaturedBanner';
import ActiveMembers from './ActiveMembers';
import Groups from './Groups';
import GoalWidget from './GoalWidget';
import ChatInput from './ChatInput';
import PostFeed from './PostFeed';
import CalendarWidget from './CalendarWidget';
import EventsList from './EventsList';
import { Package, TrendingUp, BarChart3, AlertCircle } from 'lucide-react';

const Dashboard: React.FC<{ onViewChange?: (view: string) => void }> = ({ onViewChange }) => {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  
  return (
    <div className="animate-in fade-in duration-700 space-y-10 pb-20">
      
      {/* SECCIÓN 1 */}
      <div className="w-full">
         <FeaturedBanner />
      </div>

      {/* SECCIÓN 2: KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="u-card p-8 flex items-center gap-6">
          <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 shrink-0">
             <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">VENTAS ACUMULADAS</p>
            <h4 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-none mb-1">S/ 124,500</h4>
          </div>
        </div>

        <div className="u-card p-8 flex items-center gap-6">
          <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500 shrink-0">
             <BarChart3 size={24} />
          </div>
          <div>
            <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">PEDIDOS EN TRÁNSITO</p>
            <h4 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-none mb-1">08</h4>
          </div>
        </div>

        <div className="u-card p-8 flex items-center gap-6">
          <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 shrink-0">
             <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">ALERTAS DE STOCK</p>
            <h4 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-none mb-1">04</h4>
          </div>
        </div>
      </div>

      {/* SECCIÓN 3: GRID PRINCIPAL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3 space-y-8">
           <ActiveMembers onSupportClick={() => onViewChange?.('mensajes')} />
           <Groups />
        </div>

        <div className="lg:col-span-6 space-y-8">
           <GoalWidget />
           <div className="u-card p-6">
              <ChatInput />
           </div>
           <PostFeed 
             admin="ADMINISTRACIÓN CENTRAL" 
             time="HACE 30 MINUTOS" 
             content="Se ha actualizado la lista de precios de Repostería."
             official
           />
        </div>

        <div className="lg:col-span-3 space-y-8">
           <div className="u-card p-8 flex items-center gap-6">
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 shrink-0">
                 <Package size={24} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">CUMPLIMIENTO DIM</p>
                <h4 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-none mb-1">96%</h4>
              </div>
           </div>
           <div className="u-card p-8 shadow-sm border-slate-50">
              <CalendarWidget onDayClick={setSelectedDate} />
           </div>
           <EventsList externalDateSelection={selectedDate} onClearDate={() => setSelectedDate(null)} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;