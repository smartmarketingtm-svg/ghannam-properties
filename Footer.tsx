import { Link } from "wouter";
import { Facebook, Instagram, Phone, MapPin, Mail } from "lucide-react";
import logo from "@assets/logo.png";
import { FaTiktok } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-[#0E0E0E] text-[#F5F2ED] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <img src={logo} alt="Ghanam Logo" className="h-16 w-auto brightness-0 invert" />
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              من قلب المحلة الكبرى، نقدم لك فرص عقارية حقيقية وموثوقة. رؤية عصرية تجمع بين الفخامة والبساطة.
            </p>
            <div className="flex space-x-4 space-x-reverse">
              <a href="https://www.facebook.com/profile.php?id=61585941846855" target="_blank" className="bg-[#F5F2ED]/10 p-2 rounded-full hover:bg-[#C6A65D] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/ghanam.egy/" target="_blank" className="bg-[#F5F2ED]/10 p-2 rounded-full hover:bg-[#C6A65D] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.tiktok.com/@ghanam.egy" target="_blank" className="bg-[#F5F2ED]/10 p-2 rounded-full hover:bg-[#C6A65D] transition-colors">
                <FaTiktok className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-[#C6A65D] mb-6 font-display">روابط سريعة</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-[#C6A65D] transition-colors">الرئيسية</Link></li>
              <li><Link href="/properties" className="hover:text-[#C6A65D] transition-colors">العقارات</Link></li>
              <li><Link href="/services" className="hover:text-[#C6A65D] transition-colors">خدماتنا</Link></li>
              <li><Link href="/about" className="hover:text-[#C6A65D] transition-colors">من نحن</Link></li>
              <li><Link href="/contact" className="hover:text-[#C6A65D] transition-colors">تواصل معنا</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-[#C6A65D] mb-6 font-display">خدماتنا</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>بيع وشراء العقارات</li>
              <li>الإيجار السكني والتجاري</li>
              <li>التبادل العقاري</li>
              <li>التسويق العقاري</li>
              <li>الاستشارات العقارية</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-[#C6A65D] mb-6 font-display">تواصل معنا</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C6A65D] mt-0.5" />
                <span>المحلة الكبرى، الغربية، مصر</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#C6A65D]" />
                <span dir="ltr">+20 10 1124 4308</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#C6A65D]" />
                <span>info@ghanam-estate.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#F5F2ED]/10 mt-12 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} غنّام للعقارات. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
