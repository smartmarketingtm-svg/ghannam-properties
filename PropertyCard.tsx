import { Link } from "wouter";
import { MapPin, BedDouble, Bath, Square, ArrowRight } from "lucide-react";
import { type Property } from "@shared/schema";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const typeMap: Record<string, string> = {
    sale: "بيع",
    rent: "إيجار",
    buy: "شراء",
    exchange: "بدل"
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#0E0E0E]/5">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={property.imageUrl} 
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-[#C6A65D] text-[#0E0E0E] text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
          {typeMap[property.type]}
        </div>
        {property.featured && (
          <div className="absolute top-4 left-4 bg-[#0E0E0E] text-[#F5F2ED] text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
            مميز
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold font-display text-[#0E0E0E] line-clamp-1">{property.title}</h3>
          <p className="text-[#C6A65D] font-bold whitespace-nowrap text-lg">
            {property.price.toLocaleString()} ج.م
          </p>
        </div>

        <div className="flex items-center text-[#8C8C8C] text-sm mb-6">
          <MapPin className="w-4 h-4 ml-1 text-[#C6A65D]" />
          <span className="line-clamp-1">{property.location}</span>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-4 border-t border-b border-[#0E0E0E]/5 py-4 mb-6">
          <div className="flex flex-col items-center gap-1 text-center">
            <Square className="w-5 h-5 text-[#0E0E0E]/60" />
            <span className="text-sm font-medium text-[#0E0E0E]">{property.area} م²</span>
          </div>
          {property.bedrooms && (
            <div className="flex flex-col items-center gap-1 text-center border-r border-[#0E0E0E]/5">
              <BedDouble className="w-5 h-5 text-[#0E0E0E]/60" />
              <span className="text-sm font-medium text-[#0E0E0E]">{property.bedrooms} غرف</span>
            </div>
          )}
          {property.bathrooms && (
            <div className="flex flex-col items-center gap-1 text-center border-r border-[#0E0E0E]/5">
              <Bath className="w-5 h-5 text-[#0E0E0E]/60" />
              <span className="text-sm font-medium text-[#0E0E0E]">{property.bathrooms} حمام</span>
            </div>
          )}
        </div>

        <Link href={`/properties/${property.id}`} className="inline-flex items-center justify-center w-full bg-[#0E0E0E] text-[#F5F2ED] py-3 rounded-xl font-medium hover:bg-[#C6A65D] transition-colors duration-300 group-hover:shadow-lg">
          <span>عرض التفاصيل</span>
          <ArrowRight className="w-4 h-4 mr-2" />
        </Link>
      </div>
    </div>
  );
}
