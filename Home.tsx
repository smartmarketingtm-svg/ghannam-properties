import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, Search, Shield, Clock, Award } from "lucide-react";
import { PropertyCard } from "@/components/PropertyCard";
import { SectionHeading } from "@/components/SectionHeading";
import { useProperties } from "@/hooks/use-properties";

export default function Home() {
  const { data: properties, isLoading } = useProperties();
  
  // Get latest 3 featured properties or just latest 3
  const featuredProperties = properties?.filter(p => p.featured).slice(0, 3) || properties?.slice(0, 3) || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] bg-[#0E0E0E] overflow-hidden">
        {/* Abstract Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop"
            alt="Luxury Interior" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/50 to-transparent" />
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-start">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-[#C6A65D] font-bold text-lg mb-4 block tracking-wide">
              من قلب المحلة الكبرى
            </span>
            <h1 className="text-5xl md:text-7xl font-bold font-display text-[#F5F2ED] leading-tight mb-6">
              نصنع <span className="text-[#C6A65D]">مستقبلك</span> <br /> العقاري بثقة
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-light">
              سواء كنت تبحث عن منزل أحلامك، استثمار آمن، أو مقر لشركتك. نحن هنا لنرشدك إلى الخيار الأمثل بخبرة ومصداقية.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/properties" className="bg-[#C6A65D] text-[#0E0E0E] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#F5F2ED] transition-colors duration-300 flex items-center justify-center gap-2">
                تصفح العقارات
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <Link href="/contact" className="bg-transparent border border-[#F5F2ED]/30 text-[#F5F2ED] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#F5F2ED] hover:text-[#0E0E0E] transition-all duration-300 flex items-center justify-center">
                تواصل معنا
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[#F5F2ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="لماذا غنّام للعقارات؟" subtitle="قيمنا ومبادئنا" centered />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                icon: <Shield className="w-10 h-10 text-[#C6A65D]" />,
                title: "مصداقية تامة",
                desc: "نلتزم بالشفافية المطلقة في كل خطوة، لا رسوم خفية ولا وعود زائفة."
              },
              {
                icon: <Award className="w-10 h-10 text-[#C6A65D]" />,
                title: "خبرة محلية",
                desc: "فهم عميق لسوق المحلة الكبرى وما حولها، نرشدك لأفضل المناطق والأسعار."
              },
              {
                icon: <Clock className="w-10 h-10 text-[#C6A65D]" />,
                title: "سرعة الإنجاز",
                desc: "نقدر وقتك، ونعمل بجد لإنهاء إجراءات البيع أو الشراء في أسرع وقت ممكن."
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-[#0E0E0E]/5 hover:shadow-lg transition-all"
              >
                <div className="bg-[#0E0E0E]/5 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold font-display text-[#0E0E0E] mb-4 text-center">{feature.title}</h3>
                <p className="text-gray-500 text-center leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <SectionHeading title="أحدث العقارات المضافة" subtitle="فرص مميزة" />
            <Link href="/properties" className="hidden md:flex items-center text-[#0E0E0E] font-bold hover:text-[#C6A65D] transition-colors mb-12">
              عرض الكل <ArrowLeft className="mr-2 w-5 h-5" />
            </Link>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C6A65D]"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
          
          <div className="mt-12 text-center md:hidden">
            <Link href="/properties" className="inline-flex items-center text-[#0E0E0E] font-bold hover:text-[#C6A65D] transition-colors">
              عرض كل العقارات <ArrowLeft className="mr-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0E0E0E] relative overflow-hidden">
        <div className="absolute inset-0 bg-[#C6A65D]/10 pattern-dots" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-display text-[#F5F2ED] mb-6">
            هل لديك عقار تود بيعه؟
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            دعنا نساعدك في الوصول إلى المشتري المناسب بأفضل سعر وفي أسرع وقت. شبكة علاقاتنا الواسعة في خدمتك.
          </p>
          <a 
            href="https://wa.me/201011244308"
            target="_blank"
            rel="noreferrer" 
            className="inline-flex items-center bg-[#C6A65D] text-[#0E0E0E] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#F5F2ED] transition-colors duration-300"
          >
            تواصل معنا الآن لعرض عقارك
          </a>
        </div>
      </section>
    </div>
  );
}
