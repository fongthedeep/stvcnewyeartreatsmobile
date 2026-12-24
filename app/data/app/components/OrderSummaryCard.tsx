
'use client';

import React from 'react';
import { Product } from '../data/products';

interface OrderSummaryCardProps {
  products: Product[];
  quantities: Record<string, number>;
  deliveryMethod: 'pickup' | 'delivery';
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  deposit: number;
  remaining: number;
}

export default function OrderSummaryCard({
  products,
  quantities,
  deliveryMethod,
  subtotal,
  discount,
  shippingFee,
  total,
  deposit,
  remaining,
}: OrderSummaryCardProps) {
  const orderedItems = products.filter((p) => (quantities[p.id] || 0) > 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-amber-200 p-4 space-y-4">
      <h2 className="text-lg font-bold text-rose-900 border-b border-amber-100 pb-2">
        สรุปรายการสั่งจอง
      </h2>

      <div className="space-y-2 text-sm">
        {orderedItems.map((item) => (
          <div key={item.id} className="flex justify-between text-gray-700">
            <span>
              {item.emoji} {item.name} × {quantities[item.id]}
            </span>
            <span className="font-medium">
              {(item.price * quantities[item.id]).toLocaleString()} ฿
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-dashed border-gray-200 pt-3 space-y-2 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>ยอดรวมสินค้า</span>
          <span>{subtotal.toLocaleString()} ฿</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-600">
            ส่วนลดพิเศษ {subtotal >= 500 ? '(ลด 10%)' : '(ซื้อครบ 500฿ ลด 10%)'}
          </span>
          <span className={discount > 0 ? 'text-emerald-600 font-semibold' : 'text-gray-400'}>
            - {discount.toLocaleString()} ฿
          </span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span>
            วิธีรับสินค้า ({deliveryMethod === 'pickup' ? 'รับที่จุดจำหน่าย' : 'จัดส่ง'})
          </span>
          <span>{shippingFee > 0 ? `+ ${shippingFee} ฿` : 'ฟรี'}</span>
        </div>
      </div>

      <div className="bg-amber-50 rounded-xl p-3 space-y-1.5 border border-amber-200">
        <div className="flex justify-between text-base font-bold text-rose-900">
          <span>ยอดสุทธิทั้งหมด</span>
          <span>{total.toLocaleString()} ฿</span>
        </div>
        <div className="flex justify-between text-sm font-semibold text-amber-800">
          <span>ยอดมัดจำ (50% จองวันนี้)</span>
          <span>{deposit.toLocaleString()} ฿</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>ยอดคงเหลือ (ชำระวันรับสินค้า)</span>
          <span>{remaining.toLocaleString()} ฿</span>
        </div>
      </div>
    </div>
  );
}
