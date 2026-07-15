import {
  Phone,
  Mail,
  MapPin,
  Shield,
  HelpCircle,
  Truck,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTelegramPlane,
  FaTiktok,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">

        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* QR */}
          <div>
            <h2 className="text-xl font-bold mb-4">
              TECHSHOP APP
            </h2>

            <img
              src="/qr.png"
              alt="QR Code"
              className="w-40 border rounded-lg"
            />
          </div>

          {/* Membership */}
          <div>
            <h2 className="text-xl font-bold mb-4">
              MEMBERSHIP
            </h2>

            <ul className="space-y-3 text-gray-600">
              <li className="hover:text-blue-600 cursor-pointer transition">
                Membership Benefits
              </li>

              <li className="hover:text-blue-600 cursor-pointer transition">
                Reward Points
              </li>

              <li className="hover:text-blue-600 cursor-pointer transition">
                Gift Cards
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h2 className="text-xl font-bold mb-4">
              FOLLOW US
            </h2>

            <ul className="space-y-3 text-gray-600">

              <li className="flex items-center gap-3 hover:text-blue-600 cursor-pointer transition">
                <FaFacebookF size={18} />
                Facebook
              </li>

              <li className="flex items-center gap-3 hover:text-pink-500 cursor-pointer transition">
                <FaInstagram size={18} />
                Instagram
              </li>

              <li className="flex items-center gap-3 hover:text-black cursor-pointer transition">
                <FaTiktok size={18} />
                TikTok
              </li>

              <li className="flex items-center gap-3 hover:text-red-600 cursor-pointer transition">
                <FaYoutube size={18} />
                YouTube
              </li>

              <li className="flex items-center gap-3 hover:text-sky-500 cursor-pointer transition">
                <FaTelegramPlane size={18} />
                Telegram
              </li>

            </ul>
          </div>

          {/* Customer */}
          <div>
            <h2 className="text-xl font-bold mb-4">
              CUSTOMER SERVICES
            </h2>

            <ul className="space-y-3 text-gray-600">

              <li className="flex items-center gap-3 hover:text-blue-600 cursor-pointer transition">
                <Truck size={18} />
                Shipping Policy
              </li>

              <li className="flex items-center gap-3 hover:text-blue-600 cursor-pointer transition">
                <Shield size={18} />
                Privacy Policy
              </li>

              <li className="flex items-center gap-3 hover:text-blue-600 cursor-pointer transition">
                <HelpCircle size={18} />
                FAQs & Guides
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-xl font-bold mb-4">
              CONTACT US
            </h2>

            <ul className="space-y-3 text-gray-600">

              <li className="flex items-center gap-3">
                <Mail size={18} />
                support@techshop.com
              </li>

              <li className="flex items-center gap-3">
                <Phone size={18} />
                (+855) 12 345 678
              </li>

              <li className="flex items-center gap-3">
                <MapPin size={18} />
                Phnom Penh, Cambodia
              </li>

            </ul>
          </div>

        </div>

        {/* Payment */}
        <div className="border-t mt-12 pt-8">

          <h2 className="text-xl font-bold mb-5">
            WE ACCEPT
          </h2>

          <div className="flex flex-wrap gap-4">

            <img src="/payment/aba.png" alt="ABA" className="h-10 object-contain" />
            <img src="/payment/visa.png" alt="Visa" className="h-10 object-contain" />
            <img src="/payment/mastercard.png" alt="Mastercard" className="h-10 object-contain" />
            <img src="/payment/unionpay.png" alt="UnionPay" className="h-10 object-contain" />
            <img src="/payment/khqr.png" alt="KHQR" className="h-10 object-contain" />
            <img src="/payment/wing.png" alt="Wing" className="h-10 object-contain" />
            <img src="/payment/cod.png" alt="Cash On Delivery" className="h-10 object-contain" />

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t mt-10 pt-6 text-center text-gray-500 text-sm">

          © {new Date().getFullYear()} TechShop. All Rights Reserved.

        </div>

      </div>
    </footer>
  );
}