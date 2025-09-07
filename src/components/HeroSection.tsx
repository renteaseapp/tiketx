import { Button } from "@/components/ui/button";
import { Search, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-event.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Thai Festival Event" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
        <div className="absolute inset-0 bg-gradient-hero opacity-20" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur border border-white/20 mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">แพลตฟอร์มตั๋วอีเวนต์อันดับ 1 ของไทย</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            ค้นหาและจองตั๋ว
            <br />
            <span className="text-gradient bg-gradient-secondary bg-clip-text text-transparent">
              อีเวนต์สุดพิเศษ
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            ร่วมสัมผัสประสบการณ์สุดพิเศษกับอีเวนต์คุณภาพ คอนเสิร์ต เทศกาล และกิจกรรมต่างๆ มากมายทั่วประเทศไทย
          </p>

          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="ค้นหาอีเวนต์ที่คุณสนใจ..."
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 backdrop-blur border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>
            <Button variant="gold" size="lg" className="sm:px-8">
              ค้นหา
            </Button>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="xl" className="font-thai font-semibold">
              เริ่มต้นค้นหาอีเวนต์
            </Button>
            <Button variant="outline" size="xl" className="border-white/30 text-white hover:bg-white/10">
              เรียนรู้เพิ่มเติม
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1">1,000+</div>
              <div className="text-sm text-white/70">อีเวนต์ทั่วประเทศ</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1">50,000+</div>
              <div className="text-sm text-white/70">ผู้ใช้งานที่ไว้วางใจ</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1">24/7</div>
              <div className="text-sm text-white/70">การดูแลลูกค้า</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-secondary rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-primary rounded-full blur-3xl opacity-20"></div>
    </section>
  );
};

export default HeroSection;