import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import EventCard from "@/components/EventCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import { Calendar, Filter, Search } from "lucide-react";
import { useEvents } from "@/hooks/useApi";
import { useState } from "react";
import concertImage from "@/assets/concert-event.jpg";

const Events = () => {
  const { events, loading, error } = useEvents();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");
  const [sortBy, setSortBy] = useState("popularity");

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

  // Filter events based on search and category
  const filteredEvents = transformedEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "ทั้งหมด" || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Sort events
  const sortedEvents = [...filteredEvents].sort((a, b) => {
    switch (sortBy) {
      case "price":
        return a.price_from - b.price_from;
      case "date":
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case "popularity":
      default:
        return b.attendees - a.attendees;
    }
  });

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
    { name: "ทั้งหมด", count: transformedEvents.length },
    { name: "คอนเสิร์ต", count: 0 },
    { name: "เทศกาล", count: 0 },
    { name: "การประชุม", count: 0 },
    { name: "ดนตรี", count: 0 },
    { name: "กีฬา", count: 0 }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-hero text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl lg:text-5xl font-bold mb-4">
              อีเวนต์ทั้งหมด
            </h1>
            <p className="text-white/80 text-lg mb-8">
              ค้นพบและจองตั๋วอีเวนต์สุดพิเศษทั่วประเทศไทย
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/60" />
              <input
                type="text"
                placeholder="ค้นหาอีเวนต์..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 backdrop-blur border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Controls */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">
              พบ {sortedEvents.length} อีเวนต์
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              กรองอีเวนต์
            </Button>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-input rounded-md bg-background text-sm"
            >
              <option value="popularity">เรียงตาม: ความนิยม</option>
              <option value="price">เรียงตาม: ราคา</option>
              <option value="date">เรียงตาม: วันที่</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((category) => (
            <Button
              key={category.name}
              variant={selectedCategory === category.name ? "thai" : "outline"}
              size="sm"
              className="rounded-full"
              onClick={() => setSelectedCategory(category.name)}
            >
              {category.name} ({category.count})
            </Button>
          ))}
        </div>
      </section>

      {/* Events Grid */}
      <section className="container mx-auto px-4 pb-16">
        {sortedEvents.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedEvents.map((event) => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>

            {/* Load More Button */}
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                โหลดอีเวนต์เพิ่มเติม
              </Button>
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <Calendar className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">ไม่พบอีเวนต์</h3>
            <p className="text-muted-foreground mb-6">
              ลองเปลี่ยนคำค้นหาหรือหมวดหมู่ดู
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("ทั้งหมด");
              }}
            >
              ล้างตัวกรอง
            </Button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Events;