import React, { useState } from 'react';
import { 
  X, 
  CreditCard, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Globe2, 
  ArrowRight,
  Smartphone,
  Building2,
  Bitcoin
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Service } from '../types';

interface CheckoutModalProps {
  service: Service;
  packageName: string;
  onClose: () => void;
  onSuccess: (orderId: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  service,
  packageName,
  onClose,
  onSuccess
}) => {
  const { 
    createOrder, 
    formatCurrency, 
    platformSettings, 
    currentCurrency, 
    openOtpModal 
  } = useApp();

  const [selectedPayment, setSelectedPayment] = useState<string>('card');
  const [cardNumber, setCardNumber] = useState<string>('4242 •••• •••• 4242');
  const [cardName, setCardName] = useState<string>('Sterling Vance');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Price calculations
  const basePrice = service.packages && packageName.toLowerCase() in service.packages
    ? (service.packages as any)[packageName.toLowerCase()].price
    : service.price;

  const commissionRate = platformSettings.commissionRate;
  const platformFee = Math.round(basePrice * (commissionRate / 100));
  const totalPrice = basePrice + platformFee;

  const handlePayNow = () => {
    setIsProcessing(true);

    // Trigger OTP security check
    openOtpModal(() => {
      setTimeout(() => {
        const order = createOrder(service, packageName, selectedPayment);
        setIsProcessing(false);
        onSuccess(order.id);
      }, 1000);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#0D0D18] border border-amber-500/30 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">GS WORK Escrow Checkout</h2>
              <p className="text-xs text-zinc-400">Protected by 256-bit encryption & escrow hold</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white rounded-full bg-zinc-900 border border-zinc-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Service Summary Card */}
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#141424] border border-amber-500/20">
          <img
            src={service.thumbnail}
            alt={service.title}
            className="w-16 h-16 rounded-xl object-cover shrink-0"
          />
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
              {packageName} Package
            </span>
            <h3 className="text-sm font-bold text-white line-clamp-1">{service.title}</h3>
            <p className="text-xs text-zinc-400 mt-0.5">Seller: {service.sellerName}</p>
          </div>
        </div>

        {/* Payment Methods Options */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-amber-300 uppercase tracking-wider block">
            Select Payment Method
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            
            <button
              onClick={() => setSelectedPayment('card')}
              className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between h-20 ${
                selectedPayment === 'card' ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'bg-[#141424] border-zinc-800 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <CreditCard className="w-5 h-5 text-amber-400" />
              <div>
                <p className="text-xs font-bold">Credit Card</p>
                <p className="text-[9px] text-zinc-400">Visa / Master</p>
              </div>
            </button>

            <button
              onClick={() => setSelectedPayment('apple_pay')}
              className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between h-20 ${
                selectedPayment === 'apple_pay' ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'bg-[#141424] border-zinc-800 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <Smartphone className="w-5 h-5 text-amber-400" />
              <div>
                <p className="text-xs font-bold">Apple Pay</p>
                <p className="text-[9px] text-zinc-400">1-Touch Pay</p>
              </div>
            </button>

            <button
              onClick={() => setSelectedPayment('crypto')}
              className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between h-20 ${
                selectedPayment === 'crypto' ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'bg-[#141424] border-zinc-800 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <Bitcoin className="w-5 h-5 text-amber-400" />
              <div>
                <p className="text-xs font-bold">Crypto USDT</p>
                <p className="text-[9px] text-zinc-400">Web3 Instant</p>
              </div>
            </button>

            <button
              onClick={() => setSelectedPayment('wire')}
              className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between h-20 ${
                selectedPayment === 'wire' ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'bg-[#141424] border-zinc-800 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <Building2 className="w-5 h-5 text-amber-400" />
              <div>
                <p className="text-xs font-bold">Bank Wire</p>
                <p className="text-[9px] text-zinc-400">Swift / ACH</p>
              </div>
            </button>

          </div>
        </div>

        {/* Card Input Simulation */}
        {selectedPayment === 'card' && (
          <div className="p-4 rounded-xl bg-[#141424] border border-zinc-800 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-zinc-400 font-bold uppercase">Cardholder Name</label>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="w-full bg-[#0E0E18] text-white text-xs rounded-lg p-2.5 border border-zinc-800 mt-1"
                />
              </div>
              <div>
                <label className="text-[10px] text-zinc-400 font-bold uppercase">Card Number</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full bg-[#0E0E18] text-white text-xs rounded-lg p-2.5 border border-zinc-800 mt-1"
                />
              </div>
            </div>
          </div>
        )}

        {/* Itemized Price Breakdown */}
        <div className="p-4 rounded-2xl bg-[#141424] border border-zinc-800/80 space-y-2 text-xs">
          <div className="flex justify-between text-zinc-300">
            <span>Service Base Price</span>
            <span className="font-bold">{formatCurrency(basePrice)}</span>
          </div>

          <div className="flex justify-between text-zinc-300">
            <span className="flex items-center gap-1">
              Marketplace Service & Protection Fee
            </span>
            <span className="font-bold">{formatCurrency(platformFee)}</span>
          </div>

          <div className="pt-2 border-t border-zinc-800 flex justify-between items-baseline text-sm">
            <span className="font-bold text-white">Total Charge ({currentCurrency})</span>
            <span className="text-xl font-black bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
              {formatCurrency(totalPrice)}
            </span>
          </div>
        </div>

        {/* Pay Now Button */}
        <button
          onClick={handlePayNow}
          disabled={isProcessing}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-zinc-950 font-black text-sm tracking-wide shadow-[0_0_25px_rgba(245,158,11,0.35)] transition-all flex items-center justify-center gap-2"
        >
          {isProcessing ? (
            <span>Processing Escrow Lock...</span>
          ) : (
            <>
              <Lock className="w-4 h-4" />
              <span>Authorize & Pay {formatCurrency(totalPrice)}</span>
            </>
          )}
        </button>

      </div>
    </div>
  );
};
