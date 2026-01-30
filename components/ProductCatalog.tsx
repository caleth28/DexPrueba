
import React, { useState } from 'react';
import { ShoppingCart, Plus, Tag, Info, CheckCircle2, AlertCircle, Check, Package } from 'lucide-react';

interface ProductCatalogProps {
  activeCategory?: string;
  searchQuery?: string;
  onAdd?: (product: any) => void;
}

const ProductCatalog: React.FC<ProductCatalogProps> = ({ activeCategory = 'Todos', searchQuery = '', onAdd }) => {
  const [addingId, setAddingId] = useState<string | null>(null);

  const products = [
    { 
      id: '1', 
      name: 'Flan Vainilla Universal 160g', 
      sku: 'UN-FLV-001', 
      stock: '95%', 
      stockStatus: 'disponible',
      price: 'S/ 45.00', 
      image: 'https://images.unsplash.com/photo-1590080874088-eec64895b423?q=80&w=400&auto=format&fit=crop',
      category: 'Postres',
      weight: '0.16kg'
    },
    { 
      id: '2', 
      name: 'Gelatina Fresa Familiar 500g', 
      sku: 'UN-GEF-005', 
      stock: 'Bajo', 
      stockStatus: 'bajo',
      price: 'S/ 38.50', 
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=400&auto=format&fit=crop',
      category: 'Postres',
      weight: '0.50kg'
    },
    { 
      id: '3', 
      name: 'Polvo de Hornear Industrial 1kg', 
      sku: 'UN-PHP-102', 
      stock: 'Disponible', 
      stockStatus: 'disponible',
      price: 'S/ 62.00', 
      image: 'https://images.unsplash.com/photo-1517427294546-5aa121f68e8a?q=80&w=400&auto=format&fit=crop',
      category: 'Reposteria',
      weight: '1.00kg'
    },
    { 
      id: '4', 
      name: 'Refresco Chicha Morada 1kg', 
      sku: 'UN-REF-901', 
      stock: 'Full Stock', 
      stockStatus: 'disponible',
      price: 'S/ 12.50', 
      image: 'https://images.unsplash.com/photo-1533630660534-d4500070e676?q=80&w=400&auto=format&fit=crop',
      category: 'Refrescos',
      weight: '1.00kg'
    },
    { 
      id: '5', 
      name: 'Gelatina Dieta Fresa 50g', 
      sku: 'UN-SAZ-002', 
      stock: 'Disponible', 
      stockStatus: 'disponible',
      price: 'S/ 5.80', 
      image: 'https://images.unsplash.com/photo-1614735241165-6756e1df61ab?q=80&w=400&auto=format&fit=crop',
      category: 'Sin Azucar',
      weight: '0.05kg'
    },
    { 
      id: '6', 
      name: 'Bolsón Mazamorra 5kg Granel', 
      sku: 'UN-GRA-501', 
      stock: 'Bajo', 
      stockStatus: 'bajo',
      price: 'S/ 85.00', 
      image: 'https://images.unsplash.com/photo-1590556409324-aa1d726e5c3c?q=80&w=400&auto=format&fit=crop',
      category: 'Granel',
      weight: '5.00kg'
    },
  ];

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'Todos' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddAction = (product: any) => {
    setAddingId(product.id);
    if (onAdd) onAdd(product);
    setTimeout(() => setAddingId(null), 1000);
  };

  const getStockBadge = (status: string, value: string) => {
    switch(status) {
      case 'bajo': return (
        <div className="flex items-center text-orange-600 bg-orange-50 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest italic border border-orange-100">
          <AlertCircle size={10} className="mr-1.5" /> STOCK CRÍTICO
        </div>
      );
      case 'agotado': return (
        <div className="flex items-center text-red-600 bg-red-50 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest italic border border-red-100">
          <AlertCircle size={10} className="mr-1.5" /> SIN STOCK
        </div>
      );
      default: return (
        <div className="flex items-center text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest italic border border-emerald-100">
          <CheckCircle2 size={10} className="mr-1.5" /> EN STOCK: {value}
        </div>
      );
    }
  };

  if (filteredProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-300">
        {/* Fix: Use Package icon from lucide-react */}
        <Package size={80} strokeWidth={1} className="mb-4" />
        <p className="text-sm font-black uppercase tracking-widest italic">No se encontraron productos en "{activeCategory}"</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6">
      {filteredProducts.map((product) => (
        <div 
          key={product.id} 
          className={`
            group relative flex flex-col md:flex-row items-center gap-8 p-6 bg-white border border-gray-100 rounded-[2rem] 
            hover:border-red-100 hover:shadow-2xl hover:shadow-red-50/40 transition-all duration-500
            ${product.stockStatus === 'agotado' ? 'opacity-70 grayscale' : ''}
          `}
        >
          {/* Imagen Premium */}
          <div className="relative w-full md:w-36 h-36 rounded-[1.5rem] overflow-hidden shrink-0 border border-gray-50 shadow-sm">
            <img 
              src={product.image} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              alt={product.name}
            />
            <div className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur px-2 py-0.5 rounded-md text-[7px] font-black text-white uppercase tracking-widest italic">
              {product.category}
            </div>
          </div>
          
          {/* Info Principal con Tipografía Agresiva */}
          <div className="flex-1 text-center md:text-left space-y-3">
            <div>
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-1">CÓDIGO: {product.sku}</p>
              <h4 className="text-2xl font-black text-slate-900 italic uppercase leading-tight group-hover:text-red-600 transition-colors">
                {product.name}
              </h4>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-3">
              {getStockBadge(product.stockStatus, product.stock)}
              <span className="text-[9px] font-bold text-slate-400 uppercase border-l border-gray-200 pl-3">Empaque: {product.weight}</span>
            </div>
          </div>

          {/* Precio y Botón Simulado */}
          <div className="flex items-center space-x-8 shrink-0">
            <div className="text-right">
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Precio Distribuidor</p>
              <p className="text-3xl font-black text-slate-900 tracking-tighter italic">{product.price}</p>
            </div>

            <div className="flex items-center space-x-3">
              <button className="p-4 bg-gray-50 text-gray-400 rounded-2xl hover:bg-slate-900 hover:text-white transition-all shadow-sm">
                <Info size={20} />
              </button>
              <button 
                onClick={() => handleAddAction(product)}
                disabled={product.stockStatus === 'agotado'}
                className={`
                  relative p-5 rounded-2xl transition-all shadow-xl active:scale-95 disabled:bg-gray-200 disabled:shadow-none
                  ${addingId === product.id ? 'bg-emerald-600 text-white shadow-emerald-200' : 'bg-slate-900 text-white hover:bg-red-600 shadow-slate-100'}
                `}
              >
                {addingId === product.id ? (
                  <div className="flex items-center">
                    <Check size={24} strokeWidth={4} className="animate-in zoom-in" />
                  </div>
                ) : (
                  <Plus size={24} strokeWidth={3} />
                )}
                {addingId === product.id && (
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[8px] font-black py-1 px-3 rounded-full animate-bounce">AÑADIDO</span>
                )}
              </button>
            </div>
          </div>

          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-16 bg-red-600 rounded-l-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
      ))}
    </div>
  );
};

export default ProductCatalog;
