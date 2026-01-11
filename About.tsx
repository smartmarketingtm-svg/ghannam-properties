import { SectionHeading } from "@/components/SectionHeading";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-[#F5F2ED] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <SectionHeading title="عن غنّام للعقارات" subtitle="قصتنا" />
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                نحن لسنا مجرد شركة عقارات، نحن أبناء المحلة الكبرى. بدأنا برؤية بسيطة: تغيير مفهوم الوساطة العقارية في مدينتنا من مجرد "بيع وشراء" إلى خدمة احترافية مبنية على الثقة والعلاقات طويلة الأمد.
              </p>
              <p>
                ندرك أن العقار هو الاستثمار الأكبر في حياة الكثيرين، ولذلك نتعامل مع كل طلب وكأنه طلبنا الشخصي. نفحص، ندقق، ونتفاوض لنضمن لك أفضل صفقة، سواء كنت بائعاً أو مشترياً.
              </p>
              <p>
                نتميز بالوضوح التام. لا نعد بما لا نستطيع تنفيذه، ونصارح عملاءنا بحقيقة السوق، لأننا نؤمن أن المصداقية هي رأس المال الحقيقي الذي يدوم.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {[
                "خبرة واسعة في سوق المحلة والغربية",
                "شبكة علاقات قوية تضمن سرعة التنفيذ",
                "استشارات قانونية لضمان سلامة العقود",
                "دعم متواصل حتى بعد إتمام الصفقة"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#C6A65D]" />
                  <span className="text-[#0E0E0E] font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-8 border-white transform lg:rotate-3 transition-transform hover:rotate-0 duration-500">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop" 
                alt="Modern Architecture" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-[#0E0E0E] text-[#F5F2ED] p-8 rounded-3xl shadow-xl hidden md:block">
              <p className="font-display font-bold text-4xl text-[#C6A65D] mb-1">10+</p>
              <p className="text-sm">سنوات من الخبرة</p>
            </div>
          </div>

        </div>

        {/* Team Section (Optional placeholder) */}
        <div className="mt-32 text-center">
          <h2 className="text-3xl font-bold font-display text-[#0E0E0E] mb-12">فريق العمل</h2>
          <div className="inline-block bg-white p-8 rounded-3xl shadow-sm border border-[#0E0E0E]/5 max-w-md mx-auto">
            <div className="w-32 h-32 bg-[#F5F2ED] rounded-full mx-auto mb-6 overflow-hidden">
               {/* Placeholder avatar */}
               <img src="https://ui-avatars.com/api/?name=Ghanam&background=0E0E0E&color=C6A65D" alt="Owner" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xl font-bold font-display text-[#0E0E0E]">إدارة غنّام</h3>
            <p className="text-[#C6A65D] font-medium mb-4">مؤسس ومدير</p>
            <p className="text-gray-500 text-sm">
              نسعى دائماً لتقديم الأفضل لعملائنا الكرام، ونتشرف بخدمتكم في أي وقت.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
