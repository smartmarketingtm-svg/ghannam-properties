import { SectionHeading } from "@/components/SectionHeading";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { FaWhatsapp, FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="min-h-screen bg-[#F5F2ED] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <div>
            <SectionHeading title="تواصل معنا" subtitle="نحن هنا لمساعدتك" />
            <p className="text-gray-600 text-lg mb-12">
              لديك استفسار؟ ترغب في معاينة عقار؟ أو تريد عرض عقارك للبيع؟
              فريقنا متاح للرد على جميع استفساراتك.
            </p>

            <div className="space-y-8">
              
              <a href="tel:+201011244308" className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-sm border border-[#0E0E0E]/5 hover:border-[#C6A65D] transition-colors group">
                <div className="bg-[#F5F2ED] p-4 rounded-xl group-hover:bg-[#C6A65D] transition-colors">
                  <Phone className="w-6 h-6 text-[#0E0E0E]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">اتصل بنا</p>
                  <p className="text-xl font-bold text-[#0E0E0E]" dir="ltr">+20 10 1124 4308</p>
                </div>
              </a>

              <a href="mailto:info@ghanam-estate.com" className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-sm border border-[#0E0E0E]/5 hover:border-[#C6A65D] transition-colors group">
                <div className="bg-[#F5F2ED] p-4 rounded-xl group-hover:bg-[#C6A65D] transition-colors">
                  <Mail className="w-6 h-6 text-[#0E0E0E]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">البريد الإلكتروني</p>
                  <p className="text-xl font-bold text-[#0E0E0E]">info@ghanam-estate.com</p>
                </div>
              </a>

              <div className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-sm border border-[#0E0E0E]/5">
                <div className="bg-[#F5F2ED] p-4 rounded-xl">
                  <MapPin className="w-6 h-6 text-[#0E0E0E]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">المقر الرئيسي</p>
                  <p className="text-xl font-bold text-[#0E0E0E]">المحلة الكبرى، محافظة الغربية، مصر</p>
                </div>
              </div>

            </div>

            <div className="mt-12">
              <h3 className="text-lg font-bold font-display text-[#0E0E0E] mb-6">تابعنا على السوشيال ميديا</h3>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/profile.php?id=61585941846855" target="_blank" className="bg-[#1877F2] text-white p-3 rounded-xl hover:opacity-90 transition-opacity">
                  <FaFacebook className="w-6 h-6" />
                </a>
                <a href="https://www.instagram.com/ghanam.egy/" target="_blank" className="bg-gradient-to-tr from-[#FFDC80] via-[#E1306C] to-[#C13584] text-white p-3 rounded-xl hover:opacity-90 transition-opacity">
                  <FaInstagram className="w-6 h-6" />
                </a>
                <a href="https://www.tiktok.com/@ghanam.egy" target="_blank" className="bg-black text-white p-3 rounded-xl hover:opacity-90 transition-opacity">
                  <FaTiktok className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-[#0E0E0E]/5">
            <h3 className="text-2xl font-bold font-display text-[#0E0E0E] mb-6">أرسل لنا رسالة</h3>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#0E0E0E]">الاسم</label>
                  <input type="text" className="w-full px-4 py-3 bg-[#F5F2ED] border-none rounded-xl focus:ring-2 focus:ring-[#C6A65D] outline-none" placeholder="اسمك الكامل" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#0E0E0E]">رقم الهاتف</label>
                  <input type="tel" className="w-full px-4 py-3 bg-[#F5F2ED] border-none rounded-xl focus:ring-2 focus:ring-[#C6A65D] outline-none" placeholder="010xxxxxxx" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#0E0E0E]">نوع الاستفسار</label>
                <select className="w-full px-4 py-3 bg-[#F5F2ED] border-none rounded-xl focus:ring-2 focus:ring-[#C6A65D] outline-none">
                  <option>شراء عقار</option>
                  <option>بيع عقار</option>
                  <option>استثمار</option>
                  <option>أخرى</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#0E0E0E]">الرسالة</label>
                <textarea rows={4} className="w-full px-4 py-3 bg-[#F5F2ED] border-none rounded-xl focus:ring-2 focus:ring-[#C6A65D] outline-none" placeholder="اكتب تفاصيل استفسارك هنا..."></textarea>
              </div>

              <button className="w-full bg-[#0E0E0E] text-[#F5F2ED] py-4 rounded-xl font-bold text-lg hover:bg-[#C6A65D] transition-colors flex items-center justify-center gap-2">
                إرسال الرسالة
                <Send className="w-5 h-5" />
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-gray-100 text-center">
              <p className="text-gray-500 text-sm mb-4">أو تواصل فوراً عبر واتساب</p>
              <a 
                href="https://wa.me/201011244308"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center w-full bg-[#25D366] text-white py-3 rounded-xl font-bold hover:bg-[#128C7E] transition-colors"
              >
                <FaWhatsapp className="w-5 h-5 ml-2" />
                واتساب مباشر
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
