import React, { useState, useEffect } from 'react';
import { ShoppingCart, Moon, Sun, Coffee, Plus, Minus, Trash2, X } from 'lucide-react';

const MENU = [
  { id: 1, name: "Espresso", desc: "Kopi pekat dengan rasa yang kuat.", price: 15000 },
  { id: 2, name: "Americano", desc: "Espresso dengan tambahan air panas.", price: 18000 },
  { id: 3, name: "Cappuccino", desc: "Espresso dengan susu steamed dan busa tebal.", price: 22000 },
  { id: 4, name: "Latte", desc: "Espresso dengan susu steamed yang lembut.", price: 24000 },
  { id: 5, name: "Mocha", desc: "Paduan espresso, cokelat, dan susu.", price: 26000 },
  { id: 6, name: "Cold Brew", desc: "Kopi yang diseduh dingin selama 12 jam.", price: 25000 },
];

interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckout, setIsCheckout] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);
  };

  const addToCart = (item: typeof MENU[0]) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id: number, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.id === id) {
        const newQty = i.qty + delta;
        return newQty > 0 ? { ...i, qty: newQty } : i;
      }
      return i;
    }));
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    if (!paymentMethod) {
      alert('Pilih metode pembayaran terlebih dahulu!');
      return;
    }
    alert(`Pesanan berhasil dibuat!\nTotal: ${formatPrice(total)}\nMetode Pembayaran: ${paymentMethod}`);
    setCart([]);
    setIsCheckout(false);
    setIsCartOpen(false);
    setPaymentMethod('');
  };

  return (
    <div className="min-h-screen bg-white text-black dark:bg-zinc-950 dark:text-white transition-colors duration-300 font-sans selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-black text-xl tracking-tight">
            <Coffee className="w-6 h-6" />
            <span>B&W COFFEE</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={() => setIsCartOpen(true)} className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-black text-white dark:bg-white dark:text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center translate-x-1 -translate-y-1">
                  {cart.reduce((sum, item) => sum + item.qty, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="py-24 px-4 text-center max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-none">
          BLACK & WHITE<br/>COFFEE
        </h1>
        <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 font-medium">
          Kesederhanaan dalam setiap seduhan. Nikmati kopi premium dengan nuansa minimalis.
        </p>
      </header>

      {/* Menu */}
      <main className="max-w-6xl mx-auto px-4 py-12" id="menu">
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-3xl font-black tracking-tight">MENU KAMI</h2>
          <div className="h-[2px] flex-1 bg-zinc-200 dark:bg-zinc-800"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MENU.map(item => (
            <div key={item.id} className="group p-6 border-2 border-zinc-200 dark:border-zinc-800 hover:border-black dark:hover:border-white rounded-2xl transition-all duration-300 hover:-translate-y-1 bg-white dark:bg-zinc-900 flex flex-col">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2 tracking-tight">{item.name}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6 leading-relaxed">{item.desc}</p>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <span className="font-bold text-lg">{formatPrice(item.price)}</span>
                <button 
                  onClick={() => addToCart(item)}
                  className="bg-black text-white dark:bg-white dark:text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors active:scale-95"
                >
                  Beli
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-12 mt-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center justify-center gap-4 text-zinc-500 text-sm">
          <Coffee className="w-6 h-6 opacity-50" />
          <p>&copy; {new Date().getFullYear()} Black & White Coffee. All rights reserved.</p>
        </div>
      </footer>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm dark:bg-black/60 transition-opacity" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white dark:bg-zinc-950 h-full shadow-2xl flex flex-col border-l border-zinc-200 dark:border-zinc-800">
            <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <h2 className="text-2xl font-black tracking-tight">KERANJANG</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {cart.length === 0 ? (
                <div className="text-center text-zinc-500 mt-10 flex flex-col items-center gap-4">
                  <ShoppingCart className="w-12 h-12 opacity-20" />
                  <p>Keranjang masih kosong.</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex items-center gap-4 border border-zinc-200 dark:border-zinc-800 p-4 rounded-2xl">
                    <div className="flex-1">
                      <h4 className="font-bold">{item.name}</h4>
                      <div className="text-sm text-zinc-500 mt-1">{formatPrice(item.price)}</div>
                    </div>
                    <div className="flex items-center gap-2 bg-zinc-100 dark:bg-zinc-900 rounded-lg p-1">
                      <button onClick={() => updateQty(item.id, -1)} className="p-1.5 hover:bg-white dark:hover:bg-zinc-800 rounded-md transition-colors"><Minus className="w-4 h-4"/></button>
                      <span className="w-6 text-center text-sm font-bold">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="p-1.5 hover:bg-white dark:hover:bg-zinc-800 rounded-md transition-colors"><Plus className="w-4 h-4"/></button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
                <div className="flex justify-between mb-6 font-black text-xl">
                  <span>TOTAL</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <button 
                  onClick={() => setIsCheckout(true)}
                  className="w-full bg-black text-white dark:bg-white dark:text-black py-4 rounded-xl font-bold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors tracking-wide"
                >
                  CHECKOUT
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckout && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm dark:bg-black/60" onClick={() => setIsCheckout(false)}></div>
          <div className="relative bg-white dark:bg-zinc-950 w-full max-w-sm rounded-3xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
              <h2 className="text-2xl font-black tracking-tight">PEMBAYARAN</h2>
              <p className="text-sm text-zinc-500 mt-1">Pilih metode pembayaran untuk pesanan Anda.</p>
            </div>
            
            <div className="p-6">
              <div className="mb-8 text-center bg-zinc-50 dark:bg-zinc-900 py-6 rounded-2xl">
                <div className="text-sm text-zinc-500 mb-2 font-medium">Total Pembayaran</div>
                <div className="text-3xl font-black tracking-tight">{formatPrice(total)}</div>
              </div>

              <div className="space-y-3 mb-8">
                <label className={`flex items-center justify-between p-4 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === 'DANA' ? 'border-black dark:border-white bg-zinc-50 dark:bg-zinc-900' : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'}`}>
                  <div className="font-bold text-lg">DANA</div>
                  <input type="radio" name="payment" value="DANA" checked={paymentMethod === 'DANA'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-5 h-5 accent-black dark:accent-white" />
                </label>
                <label className={`flex items-center justify-between p-4 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === 'Flash' ? 'border-black dark:border-white bg-zinc-50 dark:bg-zinc-900' : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'}`}>
                  <div className="font-bold text-lg">Flash</div>
                  <input type="radio" name="payment" value="Flash" checked={paymentMethod === 'Flash'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-5 h-5 accent-black dark:accent-white" />
                </label>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setIsCheckout(false)} className="flex-1 py-4 rounded-xl font-bold border-2 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                  Batal
                </button>
                <button onClick={handleCheckout} className="flex-1 py-4 rounded-xl font-bold bg-black text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors">
                  Bayar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
