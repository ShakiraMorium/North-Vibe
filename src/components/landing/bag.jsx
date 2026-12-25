import { useState, useEffect } from 'react';
import { Drawer } from './drawer.jsx';
import { shop } from '../../lib/shop.js';
import { formatMoney, calculateSubtotal } from '../../lib/money.js';

export function Bag({ isOpen, onClose }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (isOpen) {
      setItems(shop.getCart());
    }
  }, [isOpen]);

  const handleUpdate = (id, delta) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;
    const updated = shop.updateQuantity(id, item.quantity + delta);
    setItems([...updated]);
  };

  const handleRemove = (id) => {
    const updated = shop.removeItem(id);
    setItems([...updated]);
  };

  const subtotal = calculateSubtotal(items);

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="DISPATCH BAG">
      {items.length === 0 ? (
        <div className="h-64 flex flex-col items-center justify-center text-center">
          <p className="text-white/40 font-mono text-xs uppercase tracking-widest mb-4">YOUR BAG IS CURRENTLY EMPTY</p>
          <button
            onClick={onClose}
            className="border border-white/20 hover:border-[#00e5ff] text-white hover:text-[#00e5ff] font-mono text-xs uppercase px-4 py-2 transition-colors"
          >
            BROWSE COLLECTION
          </button>
        </div>
      ) : (
        <div className="flex flex-col h-full justify-between">
          <div className="space-y-4 mb-6">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 p-3 bg-white/[0.02] border border-white/5 items-center">
                <img src={item.image} alt={item.name} className="w-16 h-20 object-cover border border-white/10" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-mono font-bold uppercase truncate text-white">{item.name}</h4>
                  <p className="text-[10px] font-mono text-white/50">{item.size} / {item.color}</p>
                  <p className="text-xs font-mono text-[#00e5ff] mt-1">{formatMoney(item.price)}</p>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => handleUpdate(item.id, -1)}
                      className="w-6 h-6 border border-white/20 text-xs text-white hover:border-[#00e5ff] flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="text-xs font-mono text-white px-1">{item.quantity}</span>
                    <button
                      onClick={() => handleUpdate(item.id, 1)}
                      className="w-6 h-6 border border-white/20 text-xs text-white hover:border-[#00e5ff] flex items-center justify-center"
                    >
                      +
                    </button>
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="ml-auto text-[10px] font-mono text-white/40 hover:text-red-400 uppercase"
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-4 space-y-4">
            <div className="flex justify-between items-center text-xs font-mono uppercase">
              <span className="text-white/60">SUBTOTAL</span>
              <span className="text-white font-bold">{formatMoney(subtotal)}</span>
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono uppercase text-white/40">
              <span>ESTIMATED TAX & SHIPPING</span>
              <span>CALCULATED AT CHECKOUT</span>
            </div>
            <button
              onClick={() => alert('Proceeding to Stripe Checkout session simulation...')}
              className="w-full bg-[#00e5ff] hover:bg-white text-black font-mono text-xs font-bold uppercase tracking-widest py-3.5 transition-colors"
            >
              PROCEED TO SECURE CHECKOUT
            </button>
          </div>
        </div>
      )}
    </Drawer>
  );
}
