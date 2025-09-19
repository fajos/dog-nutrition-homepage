"use client";

import Image from "next/image";
import { ShieldCheck } from "lucide-react";

export default function GuaranteeSection() {
  return (
    <section className="w-full flex flex-col items-center gap-4 mt-4">
      {/* CTA Button */}
      <button className="bg-[#EE6F4B] rounded-md py-3 text-white font-semibold text-base tracking-wide w-full max-w-lg">
        Get your dog's healthy meal today!
      </button>

      {/* Guarantee + Payments */}
      <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-lg gap-4">
        {/* Guarantee */}
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-gray-700" />
          <span className="text-sm text-gray-700">
            30-day money back guarantee
          </span>
        </div>

        {/* Payment Logos */}
        <div className="flex items-center gap-3">
          <Image src="/paypal.png" alt="Visa" width={40} height={24} />
          <Image src="/visa.png" alt="Mastercard" width={40} height={24} />
          <Image src="/master.png" alt="PayPal" width={40} height={24} />
          <Image src="/applepay.png" alt="ApplePay" width={40} height={24} />
          <Image src="/googlepay.png" alt="GooglePay" width={40} height={24} />
        </div>
      </div>
    </section>
  );
}