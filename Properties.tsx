import { useState } from "react";
import { useProperties } from "@/hooks/use-properties";
import { PropertyCard } from "@/components/PropertyCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Search, Filter } from "lucide-react";

export default function Properties() {
  const { data: properties, isLoading } = useProperties();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filteredProperties = properties?.filter(p => {
    const matchesFilter = filter === "all" || p.type === filter;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                          p.location.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  }) || [];

  return (
    <div className="min-h-screen bg-[#F5F2ED] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <SectionHeading title="تصفح عقاراتنا المتاحة" subtitle="استثمر في مستقبلك" centered />
          <p className="text-gray-500 text-lg">
            مجموعة مختارة من أفضل العقارات في المحلة الكبرى. شقق سكنية، محلات تجارية، وأراضي للاستثمار.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#0E0E0E]/5 mb-12 flex flex-col md:flex-row gap-6 justify-between items-center">
          
          <div className="flex flex-wrap gap-2 justify-center md:justify-start w-full md:w-auto">
            {[
              { id: 'all', label: 'الكل' },
              { id: 'sale', label: 'للبيع' },
              { id: 'rent', label: 'للإيجار' },
              { id: 'buy', label: 'للشراء' },
              { id: 'exchange', label: 'للبدل' }
            ].map((type) => (
              <button
                key={type.id}
                onClick={() => setFilter(type.id)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  filter === type.id 
                    ? "bg-[#0E0E0E] text-[#F5F2ED] shadow-md" 
                    : "bg-[#F5F2ED] text-[#0E0E0E] hover:bg-[#C6A65D]/20"
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="ابحث عن منطقة أو نوع عقار..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-4 pr-12 py-3 bg-[#F5F2ED] border-none rounded-xl focus:ring-2 focus:ring-[#C6A65D] transition-all"
            />
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C6A65D]"></div>
          </div>
        ) : filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <Filter className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">لا توجد عقارات مطابقة</h3>
            <p className="text-gray-500">جرب تغيير معايير البحث أو تصفح كل العقارات.</p>
            <button 
              onClick={() => { setFilter('all'); setSearch(''); }}
              className="mt-6 text-[#C6A65D] font-bold hover:underline"
            >
              إعادة تعيين البحث
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
