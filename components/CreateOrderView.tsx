
import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ChevronLeft, 
  ShoppingCart, 
  Info, 
  Plus, 
  Minus, 
  Trash2, 
  AlertCircle, 
  CheckCircle2,
  FileText,
  User,
  MapPin,
  ClipboardList,
  Loader2,
  Printer,
  Download,
  ArrowRight
} from 'lucide-react';

const CreateOrderView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeGender, setActiveGender] = useState('GELATINA');
  const [activeLine, setActiveLine] = useState('TODOS');
  const [search, setSearch] = useState('');
  const [observations, setObservations] = useState('');
  const [cart, setCart] = useState<{ product: any, qty: number }[]>([]);
  
  // Estados de proceso
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [generatedOrderId, setGeneratedOrderId] = useState('');

  // Datos del Cliente
  const clientInfo = {
    name: "MANCINI SALAZAR CARLOS ALBERTO",
    ruc: "10420382796",
    address: "AV. SUCRE NRO. 925",
    phone: "934 142 827"
  };

  const categories = ['GELATINA', 'FLANES', 'MAZAMORRA', 'REPOSTERÍA', 'BEBIDAS', 'OTROS'];
  const lines = ['TODOS', 'RETAIL', 'INDUSTRIAL', 'DIET', 'GRANEL'];

  const products = [
    { id: '20101100100', name: 'GELATINA UNIVERSAL FRESA 150 Gr. 2.0LT PAQ 24 UNDS', stock: 67, price: 57.71, gender: 'GELATINA', line: 'RETAIL' },
    { id: '20101100200', name: 'GELATINA UNIVERSAL NARANJA 150 Gr. 2.0LT PAQ 24 UNDS', stock: 121, price: 57.71, gender: 'GELATINA', line: 'RETAIL' },
    { id: '20101100300', name: 'GELATINA UNIVERSAL PIÑA 150 Gr. 2.0LT PAQ 24 UNDS', stock: 122, price: 57.71, gender: 'GELATINA', line: 'RETAIL' },
    { id: '20101100400', name: 'GELATINA UNIVERSAL LIMON 150 Gr. 2.0LT PAQ 24 UNDS', stock: 3, price: 57.71, gender: 'GELATINA', line: 'RETAIL' },
    { id: '4BZ00000001', name: 'BOX UNIVERSAL NAVIDEÑO', stock: 0, price: 2.50, gender: 'OTROS', line: 'GRANEL' },
    { id: '50000000001', name: 'POLOS UNIVERSAL LOGO BORDADO', stock: 15, price: 6.50, gender: 'OTROS', line: 'GRANEL' },
  ];

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesGender = p.gender === activeGender;
      const matchesLine = activeLine === 'TODOS' || p.line === activeLine;
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.id.includes(search);
      return matchesGender && matchesLine && matchesSearch;
    });
  }, [activeGender, activeLine, search]);

  const addToCart = (product: any) => {
    if (cart.length >= 22 && !cart.find(i => i.product.id === product.id)) return;
    setCart(prev => {
      const exists = prev.find(i => i.product.id === product.id);
      if (exists) return prev.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { product, qty: 1 }];
    });
  };

  const updateQty = (id: string, value: number) => {
    const numericValue = Math.max(0, value);
    setCart(prev => prev.map(i => i.product.id === id ? { ...i, qty: numericValue } : i));
  };

  const handleProcessOrder = () => {
    if (cart.length === 0) return;
    
    setIsProcessing(true);
    
    // Simulación de procesamiento técnico
    setTimeout(() => {
      const newOrderId = Math.floor(10000 + Math.random() * 90000).toString();
      const newOrder = {
        id: newOrderId,
        client: clientInfo.name,
        date: new Date().toLocaleString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }),
        status: 'En Proceso',
        total: `S/ ${totalPrice.toFixed(2)}`,
        items: `${totalItems} UND`,
        observations: observations || "Sin observaciones adicionales."
      };

      // Persistir en localStorage para que aparezca en OrdersView
      const existingOrders = JSON.parse(localStorage.getItem('dex_orders') || '[]');
      localStorage.setItem('dex_orders', JSON.stringify([newOrder, ...existingOrders]));

      setGeneratedOrderId(newOrderId);
      setIsProcessing(false);
      setShowSuccess(true);
    }, 2000);
  };

  const totalItems = cart.length;
  const totalPrice = cart.reduce((acc, i) => acc + (i.product.price * i.qty), 0);

  return (
    <div className="animate-in fade-in slide-in-from-right-10 duration-500 relative">
      
      {/* MODAL DE ÉXITO (EL TICKET) */}
      {showSuccess && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" onClick={onBack}></div>
          <div className="relative bg-white w-full max-w-xl rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white animate-in zoom-in-95 duration-500">
            <div className="p-12 text-center relative">
              <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
                <CheckCircle2 size={56} strokeWidth={3} className="animate-bounce" />
              </div>
              <h3 className="text-3xl font-black text-slate-900 uppercase italic leading-none mb-2 tracking-tighter">¡Pedido Enviado!</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-10 italic">Confirmación Operativa DEX</p>
              
              <div className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-100 text-left space-y-6 mb-10 relative">
                <div className="absolute top-0 right-0 p-6 opacity-10"><ClipboardList size={80} /></div>
                <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                  <span className="text-[10px] font-black text-slate-400 uppercase italic">Nro de Solicitud</span>
                  <span className="text-xl font-black text-slate-900 italic">#{generatedOrderId}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                  <span className="text-[10px] font-black text-slate-400 uppercase italic">Cliente</span>
                  <span className="text-xs font-black text-slate-900 uppercase truncate max-w-[200px]">{clientInfo.name}</span>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[9px] font-black text-red-600 uppercase italic block mb-1">Monto Total Pedido</span>
                    <span className="text-4xl font-black italic tracking-tighter text-slate-900 leading-none">S/ {totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] font-black text-slate-400 uppercase">Estado</p>
                    <p className="text-[10px] font-black text-emerald-600 uppercase italic bg-emerald-50 px-3 py-1 rounded-lg">EN PROCESO</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest italic hover:bg-red-600 transition-all flex items-center justify-center gap-3 shadow-xl">
                  <Download size={18} /> DESCARGAR COMPROBANTE
                </button>
                <button 
                  onClick={onBack}
                  className="w-full py-4 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-slate-900 transition-colors"
                >
                  FINALIZAR Y VOLVER AL LISTADO
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HEADER DE CLIENTE */}
      <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white mb-10 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-110 transition-transform">
          <User size={180} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-4">
            <button 
              onClick={onBack}
              className="flex items-center text-red-500 font-black text-[10px] uppercase tracking-[0.2em] italic hover:text-white transition-colors"
            >
              <ChevronLeft size={16} className="mr-1" /> Volver a mis pedidos
            </button>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter leading-none">{clientInfo.name}</h2>
            <div className="flex flex-wrap gap-6 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              <span className="flex items-center"><FileText size={14} className="mr-2 text-red-600" /> RUC: {clientInfo.ruc}</span>
              <span className="flex items-center"><MapPin size={14} className="mr-2 text-red-600" /> {clientInfo.address}</span>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur px-8 py-4 rounded-[1.5rem] border border-white/10 text-center">
             <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-1">Fecha Emisión</p>
             <p className="text-xl font-black italic">{new Date().toLocaleDateString('es-PE')}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm overflow-x-auto no-scrollbar flex gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveGender(cat)}
                className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeGender === cat ? 'bg-red-600 text-white shadow-lg' : 'bg-gray-50 text-gray-400 hover:text-red-600'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
             {lines.map(line => (
               <button
                 key={line}
                 onClick={() => setActiveLine(line)}
                 className={`px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-widest border transition-all ${activeLine === line ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-gray-200 text-gray-400 hover:border-red-600'}`}
               >
                 {line}
               </button>
             ))}
          </div>

          <div className="relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-red-600 transition-colors" size={22} />
            <input 
              type="text" 
              placeholder="Buscar por nombre o código de producto..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-16 pr-8 py-5 bg-white border border-gray-100 rounded-[1.8rem] text-sm font-medium outline-none focus:ring-4 focus:ring-red-50 focus:border-red-100 transition-all shadow-sm"
            />
          </div>

          <div className="bg-white rounded-[3rem] p-8 border border-gray-100 shadow-sm min-h-[400px]">
            <div className="space-y-4">
               {filteredProducts.map(p => (
                 <div key={p.id} className="flex items-center gap-6 p-6 rounded-[2rem] border border-gray-50 hover:border-red-100 hover:bg-red-50/20 transition-all group">
                    <div className="flex-1">
                       <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-1 italic">SKU: {p.id}</p>
                       <h4 className="text-sm font-black text-slate-900 uppercase italic leading-tight group-hover:text-red-600 transition-colors">{p.name}</h4>
                       <div className="flex items-center gap-4 mt-3">
                          <span className={`text-[9px] font-black uppercase px-3 py-1 rounded-full ${p.stock > 10 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                            Stock: {p.stock.toFixed(3)} PAQ
                          </span>
                          <span className="text-lg font-black italic text-slate-900">S/ {p.price.toFixed(2)}</span>
                       </div>
                    </div>
                    <button 
                      onClick={() => addToCart(p)}
                      disabled={p.stock <= 0 || isProcessing}
                      className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center hover:bg-red-600 transition-all shadow-lg active:scale-95 disabled:bg-gray-100 disabled:text-gray-300"
                    >
                      <Plus size={24} strokeWidth={3} />
                    </button>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* RESUMEN DEL PEDIDO */}
        <div className="lg:col-span-4 space-y-8">
           <div className="bg-white rounded-[3rem] border border-gray-100 shadow-2xl overflow-hidden sticky top-28 flex flex-col h-[calc(100vh-160px)]">
              <div className="p-8 bg-slate-900 text-white">
                 <div className="flex justify-between items-center mb-6">
                    <h3 className="text-sm font-black uppercase italic tracking-widest flex items-center">
                      <ClipboardList size={20} className="mr-3 text-red-500" /> Detalle de Pedido
                    </h3>
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full ${totalItems >= 20 ? 'bg-red-600' : 'bg-white/10'}`}>
                      {totalItems}/22 ITEMS
                    </span>
                 </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar bg-slate-50/50">
                 {cart.map(item => (
                   <div key={item.product.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center gap-4 group">
                      <div className="flex-1 min-w-0">
                         <p className="text-[10px] font-black uppercase italic truncate text-slate-900">{item.product.name}</p>
                         <p className="text-[13px] font-black text-red-600 italic">S/ {(item.product.price * item.qty).toFixed(2)}</p>
                         <div className="flex items-center gap-1 mt-2 bg-slate-50 rounded-xl p-1 w-fit border border-slate-100">
                            <button onClick={() => updateQty(item.product.id, item.qty - 1)} disabled={isProcessing} className="p-1.5 hover:text-red-600 transition-colors disabled:opacity-30"><Minus size={14} /></button>
                            <input 
                              type="number" 
                              value={item.qty}
                              min="0"
                              disabled={isProcessing}
                              onChange={(e) => updateQty(item.product.id, parseInt(e.target.value) || 0)}
                              className="w-12 text-center text-xs font-black bg-transparent outline-none border-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none disabled:text-slate-300"
                            />
                            <button onClick={() => updateQty(item.product.id, item.qty + 1)} disabled={isProcessing} className="p-1.5 hover:text-red-600 transition-colors disabled:opacity-30"><Plus size={14} /></button>
                         </div>
                      </div>
                      <button onClick={() => setCart(prev => prev.filter(i => i.product.id !== item.product.id))} disabled={isProcessing} className="text-gray-300 hover:text-red-600 transition-colors disabled:opacity-10">
                        <Trash2 size={16} />
                      </button>
                   </div>
                 ))}
                 {cart.length === 0 && (
                   <div className="h-full flex flex-col items-center justify-center opacity-20 text-center space-y-4">
                      <ShoppingCart size={48} />
                      <p className="text-[10px] font-black uppercase tracking-widest">Añade productos para continuar</p>
                   </div>
                 )}
              </div>

              <div className="p-8 bg-white border-t border-gray-100 space-y-6">
                 <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block italic">Observaciones de Despacho</label>
                    <textarea 
                      value={observations} 
                      onChange={(e) => setObservations(e.target.value)} 
                      disabled={isProcessing}
                      placeholder="Ej: Cantidad ajustada según stock..." 
                      className="w-full bg-gray-50 border-none rounded-2xl p-4 text-xs font-medium outline-none focus:ring-2 focus:ring-red-100 resize-none h-20 disabled:opacity-50" 
                    />
                 </div>
                 <div className="flex justify-between items-center text-slate-900">
                    <span className="text-[11px] font-black uppercase italic">Importe Total</span>
                    <span className="text-3xl font-black italic tracking-tighter">S/ {totalPrice.toFixed(2)}</span>
                 </div>
                 <button 
                  onClick={handleProcessOrder}
                  disabled={cart.length === 0 || isProcessing} 
                  className={`w-full py-5 rounded-[1.8rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl transition-all flex items-center justify-center
                    ${isProcessing 
                      ? 'bg-slate-700 text-white/50 cursor-not-allowed' 
                      : 'bg-red-600 text-white shadow-red-100 hover:scale-[1.02] active:scale-95 disabled:opacity-30'}
                  `}
                 >
                   {isProcessing ? (
                     <>
                        <Loader2 className="animate-spin mr-3" size={18} />
                        PROCESANDO ENVÍO...
                     </>
                   ) : (
                     "PROCESAR Y ENVIAR PEDIDO"
                   )}
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CreateOrderView;
