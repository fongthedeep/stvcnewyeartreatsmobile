'use client';

import React, { useState } from 'react';
import { PRODUCTS } from '@/app/data/products';
import OrderSummaryCard from '@/app/components/OrderSummaryCard';

type Step = 'order' | 'summary' | 'confirm';

export default function HomePage() {
  const [step, setStep] = useState<Step>('order');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [orderCode, setOrderCode] = useState('');

  // จัดการการเพิ่ม/ลด/กรอกจำนวน พร้อม Validation กันค่าติดลบ
  const handleQuantityChange = (id: string, value: number) => {
    setErrorMsg('');
    if (Number.isNaN(value)) {
      setQuantities((prev) => ({ ...prev, [id]: 0 }));
      return;
    }
    if (value < 0) {
      setErrorMsg('กรุณากรอกจำนวนสินค้าตั้งแต่ 0 ขึ้นไป (ห้ามติดลบ)');
      return;
    }
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.floor(value),
    }));
  };

  // คำนวณยอดเงินแบบเรียลไทม์ด้วย Conditional Logic
  const subtotal = PRODUCTS.reduce(
    (sum, item) => sum + item.price * (quantities[item.id] || 0),
    0
  );
  const totalItems = Object.values(quantities).reduce((sum, q) => sum + q, 0);
  const discount = subtotal >= 500 ? Math.round(subtotal * 0.1) : 0; // ยอดรวม >= 500 บาท ลด 10%
  const shippingFee = totalItems > 0 && deliveryMethod === 'delivery' ? 50 : 0;
  const total = subtotal - discount + shippingFee;
  const deposit = Math.ceil(total * 0.5);
  const remaining = total - deposit;

  const handleGoToSummary = () => {
    if (totalItems <= 0) {
      setErrorMsg('กรุณาเลือกสินค้าอย่างน้อย 1 ชิ้นก่อนดำเนินการต่อ');
      return;
    }
    setErrorMsg('');
    setStep('summary');
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMsg('กรุณากรอกชื่อ-สกุล และเบอร์โทรศัพท์ให้ครบถ้วน');
      return;
    }
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setOrderCode(`STVC-NY-${randomNum}`);
    setErrorMsg('');
    setStep('confirm');
  };

  const handleReset = () => {
    setQuantities({});
    setDeliveryMethod('pickup');
    setCustomerName('');
    setCustomerPhone('');
    setErrorMsg('');
    setOrderCode('');
    setStep('order');
  };

  return (
    <main className="min-h-screen bg-amber-50/60 flex justify-center overflow-x-hidden">
      {/* Frame มือถือ กว้างสูงสุด 390px ไม่มีแนวนอนล้น */}
      <div className="w-full max-w-[390px] min-h-screen bg-amber-50 shadow-xl flex flex-col relative">
        {/* Header */}
        <header className="bg-rose-900 text-amber-50 px-4 py-4 rounded-b-2xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold tracking-wide">🎄 STVC New Year Treats</h1>
              <p className="text-xs text-amber-200">สั่งจองเบเกอรี่เทศกาลปีใหม่</p>
            </div>
            <span className="text-xs bg-amber-500 text-rose-950 font-bold px-2.5 py-1 rounded-full">
              {step === 'order' ? '1/3' : step === 'summary' ? '2/3' : '3/3'}
            </span>
          </div>
          {step === 'order' && (
            <div className="mt-3 bg-rose-800/80 text-xs px-3 py-1.5 rounded-lg border border-amber-400/30 text-amber-100">
              🎉 โปรโมชันพิเศษ: ยอดรวมครบ <strong>500 บาท</strong> ลดทันที <strong>10%</strong>
            </div>
          )}
        </header>

        {/* Content */}
        <div className="flex-1 p-4 pb-28 space-y-4">
          {errorMsg && (
            <div className="bg-red-100 border border-red-300 text-red-700 text-xs font-medium px-3 py-2.5 rounded-xl">
              ⚠️ {errorMsg}
            </div>
          )}

          {/* หน้า 1: Order Form */}
          {step === 'order' && (
            <>
              <div className="space-y-3">
                {PRODUCTS.map((product) => {
                  const qty = quantities[product.id] || 0;
                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-2xl p-3.5 shadow-sm border border-amber-100 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="text-3xl bg-amber-100 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                          {product.emoji}
                        </div>
                        <div className="min-w-0">
                          <h2 className="text-sm font-bold text-gray-800 truncate">
                            {product.name}
                          </h2>
                          <p className="text-[11px] text-gray-500 line-clamp-1">
                            {product.description}
                          </p>
                          <p className="text-sm font-bold text-rose-800 mt-0.5">
                            {product.price} ฿ / {product.unit}
                          </p>
                        </div>
                      </div>

                      {/* ปุ่ม - / input / + */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(product.id, qty - 1)}
                          className="w-8 h-8 rounded-lg bg-amber-100 text-rose-900 font-bold text-lg flex items-center justify-center active:scale-95"
                          aria-label={`ลดจำนวน ${product.name}`}
                        >
                          −
                        </button>
                        <input
                          type="number"
                          min={0}
                          value={qty}
                          onChange={(e) =>
                            handleQuantityChange(product.id, parseInt(e.target.value, 10))
                          }
                          className="w-10 h-8 text-center text-sm font-semibold border border-gray-200 rounded-lg text-gray-800 focus:outline-none focus:border-rose-500"
                          aria-label={`จำนวน ${product.name}`}
                        />
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(product.id, qty + 1)}
                          className="w-8 h-8 rounded-lg bg-rose-800 text-white font-bold text-lg flex items-center justify-center active:scale-95"
                          aria-label={`เพิ่มจำนวน ${product.name}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* วิธีรับสินค้า */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-amber-100 space-y-2.5">
                <h2 className="text-sm font-bold text-gray-800">เลือกวิธีรับสินค้า</h2>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`p-3 rounded-xl border text-left transition ${
                      deliveryMethod === 'pickup'
                        ? 'border-rose-800 bg-rose-50 text-rose-900'
                        : 'border-gray-200 bg-white text-gray-600'
                    }`}
                  >
                    <div className="text-xs font-bold">🏪 รับที่จุดจำหน่าย</div>
                    <div className="text-[11px] mt-0.5">ไม่มีค่าจัดส่ง</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('delivery')}
                    className={`p-3 rounded-xl border text-left transition ${
                      deliveryMethod === 'delivery'
                        ? 'border-rose-800 bg-rose-50 text-rose-900'
                        : 'border-gray-200 bg-white text-gray-600'
                    }`}
                  >
                    <div className="text-xs font-bold">🛵 จัดส่งถึงที่</div>
                    <div className="text-[11px] mt-0.5">ค่าจัดส่ง +50 บาท</div>
                  </button>
                </div>
              </div>
            </>
          )}

          {/* หน้า 2: Summary & Payment */}
          {step === 'summary' && (
            <form id="order-form" onSubmit={handleConfirmOrder} className="space-y-4">
              <OrderSummaryCard
                products={PRODUCTS}
                quantities={quantities}
                deliveryMethod={deliveryMethod}
                subtotal={subtotal}
                discount={discount}
                shippingFee={shippingFee}
                total={total}
                deposit={deposit}
                remaining={remaining}
              />

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-amber-100 space-y-3">
                <h2 className="text-sm font-bold text-gray-800">ข้อมูลผู้สั่งจอง</h2>
                <div>
                  <label className="text-xs text-gray-600 block mb-1">ชื่อ-สกุล *</label>
                  <input
                    type="text"
                    required
                    placeholder="เช่น สมชาย ใจดี"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:border-rose-600"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-600 block mb-1">เบอร์โทรศัพท์ *</label>
                  <input
                    type="tel"
                    required
                    placeholder="เช่น 081-234-5678"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:border-rose-600"
                  />
                </div>
              </div>
            </form>
          )}

          {/* หน้า 3: Confirmation */}
          {step === 'confirm' && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-200 text-center space-y-4 mt-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto">
                ✓
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">ยืนยันคำสั่งจองสำเร็จ!</h2>
                <p className="text-xs text-gray-500 mt-1">
                  ขอบคุณคุณ {customerName} ที่สั่งจองเบเกอรี่ปีใหม่กับเรา
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 space-y-2 border border-gray-200">
                <div className="text-xs text-gray-500">รหัสคำสั่งซื้อ</div>
                <div className="text-2xl font-extrabold tracking-wider text-rose-900">
                  {orderCode}
                </div>
                <div className="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full">
                  สถานะ: รอชำระมัดจำ ({deposit.toLocaleString()} บาท)
                </div>
              </div>

              <div className="text-left text-xs text-gray-600 space-y-1 bg-amber-50 p-3 rounded-xl">
                <p><strong>เบอร์ติดต่อ:</strong> {customerPhone}</p>
                <p>
                  <strong>วิธีรับสินค้า:</strong>{' '}
                  {deliveryMethod === 'pickup' ? 'รับที่จุดจำหน่าย' : 'จัดส่งถึงที่'}
                </p>
                <p><strong>ยอดสุทธิทั้งหมด:</strong> {total.toLocaleString()} บาท</p>
                <p><strong>ยอดคงเหลือวันรับสินค้า:</strong> {remaining.toLocaleString()} บาท</p>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="w-full py-3 rounded-xl bg-rose-900 text-white font-bold text-sm hover:bg-rose-800 transition"
              >
                กลับหน้าหลัก / สั่งจองเพิ่ม
              </button>
            </div>
          )}
        </div>

        {/* Sticky Bottom Action Bar */}
        {step === 'order' && (
          <div className="fixed bottom-0 w-full max-w-[390px] bg-white border-t border-gray-200 px-4 py-3 shadow-lg flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] text-gray-500">ยอดรวมสุทธิ ({totalItems} ชิ้น)</div>
              <div className="text-lg font-bold text-rose-900">
                {total.toLocaleString()} ฿
              </div>
              {discount > 0 && (
                <div className="text-[10px] text-emerald-600 font-semibold">
                  ประหยัดแล้ว {discount.toLocaleString()} ฿ (ลด 10%)
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleGoToSummary}
              className="bg-rose-900 text-white px-5 py-3 rounded-xl font-bold text-sm active:scale-95 transition shrink-0"
            >
              สรุปคำสั่งซื้อ →
            </button>
          </div>
        )}

        {step === 'summary' && (
          <div className="fixed bottom-0 w-full max-w-[390px] bg-white border-t border-gray-200 px-4 py-3 shadow-lg flex gap-2">
            <button
              type="button"
              onClick={() => setStep('order')}
              className="w-1/3 py-3 rounded-xl border border-gray-300 text-gray-700 font-bold text-sm"
            >
              ← แก้ไข
            </button>
            <button
              type="submit"
              form="order-form"
              className="w-2/3 py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm active:scale-95 transition"
            >
              ยืนยันการสั่งจอง
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
