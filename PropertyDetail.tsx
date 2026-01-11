import { useParams, useLocation } from "wouter";
import { useProperty } from "@/hooks/use-properties";
import { MapPin, BedDouble, Bath, Square, ArrowRight, Share2, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const [_, setLocation] = useLocation();
  const { data: property, isLoading, error } = useProperty(Number(id));

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F5F2ED] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C6A65D]"></div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen bg-[#F5F2ED] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-[#0E0E0E] mb-4">عفواً، العقار غير موجود</h2>
        <button onClick={() => setLocation('/properties')} className="text-[#C6A65D] font-bold hover:underline">
          العودة للعقارات
        </button>
      </div>
    );
  }

  const typeMap: Record<string, string> = {
    sale: "بيع",
    rent: "إيجار",
    buy: "شراء",
    exchange: "بدل"
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED] pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button onClick={() => setLocation('/properties')} className="flex items-center text-gray-500 hover:text-[#0E0E0E] mb-8 transition-colors">
          <ArrowRight className="w-4 h-4 ml-2" />
          العودة للقائمة
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image */}
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-lg border border-[#0E0E0E]/5">
              <img src={property.imageUrl} alt={property.title} className="w-full h-full object-cover" />
              <div className="absolute top-6 right-6 bg-[#C6A65D] text-[#0E0E0E] font-bold px-4 py-2 rounded-full shadow-lg">
                {typeMap[property.type]}
              </div>
            </div>

            {/* Details Card */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#0E0E0E]/5">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h1 className="text-3xl font-bold font-display text-[#0E0E0E]">{property.title}</h1>
                <p className="text-2xl font-bold text-[#C6A65D]">{property.price.toLocaleString()} ج.م</p>
              </div>

              <div className="flex items-center text-gray-500 mb-8 pb-8 border-b border-[#0E0E0E]/5">
                <MapPin className="w-5 h-5 ml-2 text-[#C6A65D]" />
                <span className="text-lg">{property.location}</span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="bg-[#F5F2ED] p-4 rounded-2xl text-center">
                  <Square className="w-6 h-6 mx-auto mb-2 text-[#0E0E0E]/60" />
                  <span className="block text-sm text-gray-500">المساحة</span>
                  <span className="block text-xl font-bold text-[#0E0E0E]">{property.area} م²</span>
                </div>
                {property.bedrooms && (
                  <div className="bg-[#F5F2ED] p-4 rounded-2xl text-center">
                    <BedDouble className="w-6 h-6 mx-auto mb-2 text-[#0E0E0E]/60" />
                    <span className="block text-sm text-gray-500">غرف النوم</span>
                    <span className="block text-xl font-bold text-[#0E0E0E]">{property.bedrooms}</span>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="bg-[#F5F2ED] p-4 rounded-2xl text-center">
                    <Bath className="w-6 h-6 mx-auto mb-2 text-[#0E0E0E]/60" />
                    <span className="block text-sm text-gray-500">الحمامات</span>
                    <span className="block text-xl font-bold text-[#0E0E0E]">{property.bathrooms}</span>
                  </div>
                )}
              </div>

              <h3 className="text-xl font-bold font-display text-[#0E0E0E] mb-4">الوصف</h3>
              <p className="text-gray-600 leading-relaxed text-lg whitespace-pre-line">
                {property.description}
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#0E0E0E]/5 sticky top-24">
              <h3 className="text-xl font-bold font-display text-[#0E0E0E] mb-6">مهتم بهذا العقار؟</h3>
              <p className="text-gray-500 mb-8 text-sm">تواصل معنا مباشرة عبر واتساب أو الهاتف لمزيد من التفاصيل أو لحجز معاينة.</p>
              
              <div className="space-y-4">
                <a 
                  href={`https://wa.me/201011244308?text=أنا مهتم بالعقار رقم ${property.id}: ${property.title}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center w-full bg-[#25D366] text-white py-4 rounded-xl font-bold hover:bg-[#128C7E] transition-colors shadow-lg shadow-green-500/20"
                >
                  <FaWhatsapp className="w-5 h-5 ml-2" />
                  تواصل عبر واتساب
                </a>
                
                <a 
                  href="tel:+201011244308"
                  className="flex items-center justify-center w-full bg-[#0E0E0E] text-[#F5F2ED] py-4 rounded-xl font-bold hover:bg-[#C6A65D] transition-colors"
                >
                  <Phone className="w-5 h-5 ml-2" />
                  اتصال هاتفي
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-[#0E0E0E]/5 text-center">
                <button className="text-gray-400 hover:text-[#C6A65D] flex items-center justify-center w-full text-sm">
                  <Share2 className="w-4 h-4 ml-2" />
                  مشاركة العقار
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
