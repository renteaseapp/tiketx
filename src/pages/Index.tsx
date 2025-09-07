import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import EventCard from "@/components/EventCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import { Calendar, Sparkles, TrendingUp, ArrowRight } from "lucide-react";
import { useEvents } from "@/hooks/useApi";
import { Link } from "react-router-dom";
import concertImage from "@/assets/concert-event.jpg";
import foodFestivalImage from "@/assets/food-festival.jpg";

const Index = () => {
  const { events, loading, error } = useEvents();

  // Transform API data to match EventCard props
  const transformedEvents = events.map(event => ({
    id: event.id,
    title: event.title || 'ไม่มีชื่อกิจกรรม',
    date: event.schedule?.startDate ? new Date(event.schedule.startDate).toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }) : 'ไม่ระบุวันที่',
    time: event.schedule?.startTime || 'ไม่ระบุเวลา',
    location: event.location?.venue || 'ไม่ระบุสถานที่',
    image: event.images?.thumbnail || event.images?.banner || concertImage,
    price_from: event.pricing?.regular || event.pricing?.member || 0,
    category: 'อีเวนต์', // Default category since API doesn't provide this
    attendees: 0, // Default attendees since API doesn't provide this
    isPopular: false // Default popularity since API doesn't provide this
  }));

  // Show loading spinner while fetching data
  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center min-h-[50vh]">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  // Show error message if API call fails
  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <ErrorMessage message={error} />
        </div>
      </div>
    );
  }

  const categories = [
    { name: "ทั้งหมด", count: transformedEvents.length, active: true },
    { name: "คอนเสิร์ต", count: 0, active: false },
    { name: "เทศกาล", count: 0, active: false },
    { name: "การประชุม", count: 0, active: false },
    { name: "ดนตรี", count: 0, active: false }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Categories Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            หมวดหมู่อีเวนต์ยอดนิยม
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            เลือกประเภทอีเวนต์ที่คุณสนใจและค้นพบประสบการณ์ใหม่ๆ
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.slice(1).map((category) => (
            <Link
              key={category.name}
              to="/events"
              className="group p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-hero rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {category.count} อีเวนต์
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Events Section */}
      <section className="container mx-auto px-4 pb-8">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="h-5 w-5 text-accent" />
          <h3 className="text-xl font-semibold">อีเวนต์ยอดนิยม</h3>
          <Badge variant="secondary" className="bg-gradient-secondary text-secondary-foreground">
            ฮิตติดเทรนด์
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {transformedEvents.filter(event => event.isPopular).length > 0 ? (
            transformedEvents.filter(event => event.isPopular).map((event) => (
              <EventCard key={event.id} {...event} />
            ))
          ) : (
            transformedEvents.slice(0, 3).map((event) => (
              <EventCard key={event.id} {...event} />
            ))
          )}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="container mx-auto px-4 pb-16">
        <div className="bg-gradient-hero rounded-2xl p-8 lg:p-12 text-white text-center">
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            พร้อมค้นหาอีเวนต์ในฝันของคุณแล้วหรือยัง?
          </h3>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            เรามีอีเวนต์มากมายรอคุณอยู่ ตั้งแต่คอนเสิร์ตสุดมันส์ไปจนถึงเทศกาลสุดพิเศษ
          </p>
          <Link to="/events">
            <Button variant="gold" size="lg" className="group">
              ดูอีเวนต์ทั้งหมด
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-hero text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <Sparkles className="h-12 w-12 mx-auto mb-4 opacity-80" />
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              อัปเดตอีเวนต์ใหม่ล่าสุด
            </h3>
            <p className="text-white/80 mb-6">
              สมัครรับข่าวสารเพื่อไม่พลาดอีเวนต์สุดพิเศษและโปรโมชันดีๆ
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="กรอกอีเมลของคุณ..."
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 backdrop-blur border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <Button variant="gold" size="lg">
                สมัครสมาชิก
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-hero">
                  <Calendar className="h-5 w-5 text-white" />
                </div>
                <span className="text-lg font-bold text-gradient">TicketThai</span>
              </div>
              <p className="text-sm text-muted-foreground">
                แพลตฟอร์มจองตั๋วอีเวนต์ออนไลน์ชั้นนำของไทย
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">อีเวนต์</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>คอนเสิร์ต</li>
                <li>เทศกาล</li>
                <li>การประชุม</li>
                <li>กีฬา</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">ช่วยเหลือ</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>คำถามที่พบบ่อย</li>
                <li>ติดต่อเรา</li>
                <li>นโยบายการคืนเงิน</li>
                <li>เงื่อนไขการใช้งาน</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">ติดตาม</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Facebook</li>
                <li>Instagram</li>
                <li>Twitter</li>
                <li>Line Official</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 TicketThai. สงวนลิขสิทธิ์.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
