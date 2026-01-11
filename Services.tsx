import { SectionHeading } from "@/components/SectionHeading";
import { Handshake, Home, Key, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      icon: <Home className="w-12 h-12 text-[#F5F2ED]" />,
      title: "بيع وشراء العقارات",
      description: "نساعدك في بيع عقارك بأفضل سعر في السوق، أو العثور على منزل أحلامك من بين مئات الخيارات المتاحة لدينا.",
      bg: "bg-[#0E0E0E]"
    },
    {
      icon: <Key className="w-12 h-12 text-[#0E0E0E]" />,
      title: "التأجير السكني والتجاري",
      description: "سواء كنت تبحث عن شقة للإيجار أو ترغب في استثمار عقارك للتأجير، نحن ندير العملية بالكامل بمهنية.",
      bg: "bg-[#C6A65D]"
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-[#F5F2ED]" />,
      title: "الاستثمار العقاري",
      description: "استشارات متخصصة لتوجيه رأس مالك نحو أفضل الفرص العقارية في المحلة الكبرى لضمان أعلى عائد.",
      bg: "bg-[#8C8C8C]"
    },
    {
      icon: <Handshake className="w-12 h-12 text-[#C6A65D]" />,
      title: "التبادل العقاري",
      description: "خدمة فريدة تتيح لك استبدال عقارك الحالي بآخر أنسب لاحتياجاتك، مع تسوية الفروقات المالية بمرونة.",
      bg: "bg-[#0E0E0E]"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F2ED] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <SectionHeading title="خدمات متكاملة لاحتياجاتك" subtitle="ماذا نقدم؟" centered />
          <p className="text-gray-500 text-lg leading-relaxed">
            في غنّام للعقارات، لا نبيع المنازل فقط. نحن نقدم تجربة عقارية متكاملة تبدأ من الاستشارة وتنتهي بتسليم المفتاح.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#0E0E0E]/5 flex flex-col md:flex-row h-full"
            >
              <div className={`${service.bg} p-8 flex items-center justify-center md:w-1/3`}>
                {service.icon}
              </div>
              <div className="p-8 md:w-2/3 flex flex-col justify-center">
                <h3 className="text-2xl font-bold font-display text-[#0E0E0E] mb-4">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link href="/contact" className="inline-flex items-center text-[#C6A65D] font-bold hover:text-[#0E0E0E] transition-colors self-start">
                  اطلب الخدمة الآن
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 bg-[#0E0E0E] rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[#C6A65D]/10 pattern-dots" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold font-display text-[#F5F2ED] mb-6">جاهز للبدء؟</h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              فريقنا جاهز للرد على استفساراتك وتقديم المشورة المجانية. لا تتردد في الاتصال بنا.
            </p>
            <Link href="/contact" className="inline-block bg-[#C6A65D] text-[#0E0E0E] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#F5F2ED] transition-colors">
              تواصل معنا
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
