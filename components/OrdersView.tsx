
import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Plus, 
  Package, 
  Loader2,
  CheckCircle2,
  AlertCircle,
  Truck,
  Clock,
  ArrowRight,
  Eye,
  Edit,
  Trash2,
  Send,
  Download
} from 'lucide-react';
import CreateOrderView from './CreateOrderView';
import OrderDetailView from './OrderDetailView';

const OrdersView: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  useEffect(() => {
    const loadOrders = () => {
      const savedOrders = JSON.parse(localStorage.getItem('dex_orders') || '[]');
      const mockOrders = [
        { id: '6', client: 'MANCINI SALAZAR CARLOS ALBERTO', date: '16/07/2024 03:23 PM', status: 'En Proceso', total: 'S/ 68.10', items: '12 UND', observations: 'Entrega prioritaria por puerta B' },
        { id: '5', client: 'MANCINI SALAZAR CARLOS ALBERTO', date: '16/07/2024 10:26 AM', status: 'En Proceso', total: 'S/ 5,869.32', items: '22 UND' },
        { id: '1', client: 'MANCINI SALAZAR CARLOS ALBERTO', date: '14/09/2023 03:35 PM', status: 'Descargado', total: 'S/ 194.83', items: '08 UND' },
      ];
      
      const combined = [...savedOrders];
      mockOrders.forEach(mock => {
        if (!combined.some(o => o.id === mock.id)) {
          combined.push(mock);
        }
      });
      setOrders(combined);
    };

    loadOrders();
  }, []);

  const getStatusStyle = (status: string) => {
    switch(status.toLowerCase()) {
      case 'pendiente': return 'bg-orange-50 text-orange-500 border-orange-100';
      case 'en proceso': return 'bg-blue-50 text-blue-500 border-blue-100';
      case 'aprobado': return 'bg-emerald-50 text-emerald-500 border-emerald-100';
      case 'descargado': return 'bg-slate-50 text-slate-400 border-slate-100';
      default: return 'bg-gray-50 text-gray-400 border-gray-100';
    }
  };

  if (isCreating) {
    return <CreateOrderView onBack={() => setIsCreating(false)} />;
  }

  if (selectedOrder) {
    return <OrderDetailView order={selectedOrder} onBack={() => setSelectedOrder(null)} />;
  }

  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Solicitudes', value: orders.length, color: 'text-gray-900', bg: 'bg-white' },
          { label: 'En Proceso', value: orders.filter(o => o.status === 'En Proceso').length, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Descargados', value: orders.filter(o => o.status === 'Descargado').length, color: 'text-slate-400', bg: 'bg-slate-50' },
          { label: 'Cupo Disponible', value: 'S/ 180k', color: 'text-emerald-500', bg: 'bg-emerald-50' },
        ].map((stat, idx) => (
          <div key={idx} className={`${stat.bg} p-8 rounded-[2.5rem] border border-gray-100 shadow-sm transition-transform hover:scale-105 duration-300`}>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">{stat.label}</p>
            <p className={`text-4xl font-black ${stat.color} italic leading-none`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[3rem] p-8 border border-gray-100 shadow-sm overflow-hidden min-h-[600px]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <h2 className="text-4xl font-black text-gray-900 tracking-tight uppercase italic leading-none mb-3">Historial de Pedidos DEX</h2>
            <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Consulta técnica y estados de facturación PEUSAC.</p>
          </div>
          <button 
            onClick={() => setIsCreating(true)}
            className="flex items-center px-10 py-5 bg-[#E21F26] text-white rounded-[1.8rem] font-black text-xs uppercase tracking-widest shadow-2xl shadow-red-100 hover:bg-red-700 active:scale-95 transition-all"
          >
            <Plus size={18} className="mr-3" /> Nuevo Pedido
          </button>
        </div>

        <div className="relative mb-10 group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-red-500 transition-colors" size={20} />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por N° Pedido o Cliente..." 
            className="w-full pl-16 pr-8 py-5 bg-gray-50/50 border border-transparent rounded-[1.8rem] text-sm font-medium outline-none focus:bg-white focus:border-red-100 transition-all" 
          />
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left min-w-[1000px]">
            <thead>
              <tr className="border-b-2 border-gray-50">
                <th className="pb-8 text-[11px] font-black text-gray-300 uppercase tracking-[0.2em] italic pl-2">N°</th>
                <th className="pb-8 text-[11px] font-black text-gray-300 uppercase tracking-[0.2em] italic">Fecha Registro</th>
                <th className="pb-8 text-[11px] font-black text-gray-300 uppercase tracking-[0.2em] italic">Importe S/.</th>
                <th className="pb-8 text-[11px] font-black text-gray-300 uppercase tracking-[0.2em] italic text-center">Estado</th>
                <th className="pb-8 text-[11px] font-black text-gray-300 uppercase tracking-[0.2em] italic text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50/50">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="group hover:bg-red-50/30 transition-all duration-300">
                  <td className="py-7 pl-2 font-black text-slate-900 italic">{order.id}</td>
                  <td className="py-7 text-[13px] font-bold text-slate-400 uppercase">{order.date}</td>
                  <td className="py-7 text-[15px] font-black text-slate-900 italic tracking-tighter">{order.total}</td>
                  <td className="py-7 text-center">
                    <span className={`inline-block px-5 py-1.5 rounded-full text-[9px] font-black uppercase italic border ${getStatusStyle(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-7">
                    <div className="flex justify-center items-center gap-2">
                      <button 
                        onClick={() => setSelectedOrder(order)}
                        className="p-3 bg-white text-slate-300 rounded-xl hover:text-blue-600 hover:shadow-lg transition-all border border-gray-100" 
                        title="Ver Detalle"
                      >
                        <Eye size={16} />
                      </button>
                      <button className="p-3 bg-white text-slate-300 rounded-xl hover:text-red-600 hover:shadow-lg transition-all border border-gray-100" title="Modificar">
                        <Edit size={16} />
                      </button>
                      <button className="p-3 bg-white text-slate-300 rounded-xl hover:text-slate-900 hover:shadow-lg transition-all border border-gray-100" title="Eliminar">
                        <Trash2 size={16} />
                      </button>
                      <button className="p-3 bg-white text-emerald-500 rounded-xl hover:bg-emerald-500 hover:text-white hover:shadow-lg transition-all border border-emerald-100" title="Enviar Pedido">
                        <Send size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrdersView;
