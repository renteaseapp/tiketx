import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import EventCard from "@/components/EventCard";
import { Search, Filter, Calendar, MapPin, DollarSign, Clock, SlidersHorizontal, Loader2 } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useEvents } from "@/hooks/useApi";
import concertImage from "@/assets/concert-event.jpg";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [sortBy, setSortBy] = useState('relevance');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: 'all',
    priceRange: 'all',
    date: 'all',
    location: 'all'
  });

  // Fetch events from API
  const { events, loading, error } = useEvents();
  
  // Transform API data to match EventCard props
  const searchResults = events ? events.map(event => ({
    id: event.id,
    title: event.title || 'ไม่ระบุชื่อ',
    date: event.schedule?.startDate ? new Date(event.schedule.startDate).toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }) : 'ไม่ระบุวันที่',
    time: event.schedule?.startTime || 'ไม่ระบุเวลา',
    location: event.location?.venue || 'ไม่ระบุสถานที่',
    image: event.images?.thumbnail || event.images?.banner || concertImage,
    price_from: event.pricing?.regular || event.pricing?.member || 0,
    category: event.category || 'ทั่วไป',
    attendees: event.capacity?.registered || 0,
    isPopular: event.featured || false
  })) : [];
  
  // Filter results based on query and filters
  const queryFilteredResults = query 
    ? searchResults.filter(event => 
        event.title.toLowerCase().includes(query.toLowerCase()) ||
        event.category.toLowerCase().includes(query.toLowerCase()) ||
        (String(event.location || '').toLowerCase().includes(query.toLowerCase()))
      )
    : searchResults;

  const filteredResults = queryFilteredResults.filter(event => {
    if (filters.category !== 'all' && event.category !== filters.category) return false;
    if (filters.priceRange !== 'all') {
      const price = event.price_from;
      switch (filters.priceRange) {
        case 'under-500':
          if (price >= 500) return false;
          break;
        case '500-1000':
          if (price < 500 || price > 1000) return false;
          break;
        case '1000-2000':
          if (price < 1000 || price > 2000) return false;
          break;
        case 'over-2000':
          if (price <= 2000) return false;
          break;
      }
    }
    return true;
  });

  const sortedResults = [...filteredResults].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price_from - b.price_from;
      case 'price-high':
        return b.price_from - a.price_from;
      case 'date':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case 'popularity':
        return b.attendees - a.attendees;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold mb-2">
            ผลการค้นหา{query && ` "${query}"`}
          </h1>
          <p className="text-muted-foreground">
            {loading ? 'กำลังค้นหา...' : `พบ ${sortedResults.length} อีเวนต์ที่ตรงกับเงื่อนไข`}
          </p>
        </div>

        {/* Search Bar */}
        <Card className="shadow-card mb-6">
          <CardContent className="p-4">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="ค้นหาอีเวนต์, ศิลปิน, หรือสถานที่..."
                  defaultValue={query}
                  className="w-full pl-10 pr-4 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <Button variant="thai">
                <Search className="h-4 w-4 mr-2" />
                ค้นหา
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80">
            <div className="lg:sticky lg:top-24">
              {/* Mobile Filter Toggle */}
              <Button 
                variant="outline" 
                className="lg:hidden w-full mb-4"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                ตัวกรอง
              </Button>

              <Card className={`shadow-card ${showFilters ? 'block' : 'hidden lg:block'}`}>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Filter className="h-4 w-4" />
                      กรองผลการค้นหา
                    </h3>
                  </div>

                  {/* Category Filter */}
                  <div>
                    <h4 className="font-medium mb-2">หมวดหมู่</h4>
                    <div className="space-y-2">
                      {[
                        { value: 'all', label: 'ทั้งหมด' },
                        { value: 'คอนเสิร์ต', label: 'คอนเสิร์ต' },
                        { value: 'เทศกาล', label: 'เทศกาล' },
                        { value: 'ดนตรี', label: 'ดนตรี' },
                        { value: 'กีฬา', label: 'กีฬา' }
                      ].map(option => (
                        <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="category"
                            value={option.value}
                            checked={filters.category === option.value}
                            onChange={(e) => setFilters({...filters, category: e.target.value})}
                            className="text-primary"
                          />
                          <span className="text-sm">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Filter */}
                  <div>
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      ช่วงราคา
                    </h4>
                    <div className="space-y-2">
                      {[
                        { value: 'all', label: 'ทั้งหมด' },
                        { value: 'under-500', label: 'ต่ำกว่า ฿500' },
                        { value: '500-1000', label: '฿500 - ฿1,000' },
                        { value: '1000-2000', label: '฿1,000 - ฿2,000' },
                        { value: 'over-2000', label: 'มากกว่า ฿2,000' }
                      ].map(option => (
                        <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="priceRange"
                            value={option.value}
                            checked={filters.priceRange === option.value}
                            onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
                            className="text-primary"
                          />
                          <span className="text-sm">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Date Filter */}
                  <div>
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      ช่วงเวลา
                    </h4>
                    <div className="space-y-2">
                      {[
                        { value: 'all', label: 'ทั้งหมด' },
                        { value: 'today', label: 'วันนี้' },
                        { value: 'weekend', label: 'สุดสัปดาห์นี้' },
                        { value: 'next-week', label: 'สัปดาห์หน้า' },
                        { value: 'next-month', label: 'เดือนหน้า' }
                      ].map(option => (
                        <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="date"
                            value={option.value}
                            checked={filters.date === option.value}
                            onChange={(e) => setFilters({...filters, date: e.target.value})}
                            className="text-primary"
                          />
                          <span className="text-sm">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Location Filter */}
                  <div>
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      สถานที่
                    </h4>
                    <div className="space-y-2">
                      {[
                        { value: 'all', label: 'ทั้งหมด' },
                        { value: 'bangkok', label: 'กรุงเทพฯ' },
                        { value: 'chiang-mai', label: 'เชียงใหม่' },
                        { value: 'phuket', label: 'ภูเก็ต' },
                        { value: 'pattaya', label: 'พัทยา' }
                      ].map(option => (
                        <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="location"
                            value={option.value}
                            checked={filters.location === option.value}
                            onChange={(e) => setFilters({...filters, location: e.target.value})}
                            className="text-primary"
                          />
                          <span className="text-sm">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <Button variant="outline" className="w-full" onClick={() => setFilters({
                    category: 'all',
                    priceRange: 'all', 
                    date: 'all',
                    location: 'all'
                  })}>
                    ล้างตัวกรอง
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1">
            {/* Sort & View Options */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  อัปเดตล่าสุด: เมื่อ 2 นาทีที่แล้ว
                </span>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm">เรียงตาม:</span>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-1 border border-input rounded-md bg-background text-sm"
                  >
                    <option value="relevance">ความเกี่ยวข้อง</option>
                    <option value="popularity">ความนิยม</option>
                    <option value="date">วันที่จัดงาน</option>
                    <option value="price-low">ราคาต่ำ-สูง</option>
                    <option value="price-high">ราคาสูง-ต่ำ</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {(filters.category !== 'all' || filters.priceRange !== 'all' || filters.date !== 'all' || filters.location !== 'all') && (
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-sm text-muted-foreground">ตัวกรองที่เลือก:</span>
                {filters.category !== 'all' && (
                  <Badge variant="secondary">{filters.category}</Badge>
                )}
                {filters.priceRange !== 'all' && (
                  <Badge variant="secondary">
                    {filters.priceRange === 'under-500' && 'ต่ำกว่า ฿500'}
                    {filters.priceRange === '500-1000' && '฿500-1000'}
                    {filters.priceRange === '1000-2000' && '฿1000-2000'}
                    {filters.priceRange === 'over-2000' && 'มากกว่า ฿2000'}
                  </Badge>
                )}
              </div>
            )}

            {/* Results Grid */}
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-6 w-6 animate-spin" />
                  <span>กำลังโหลดข้อมูลอีเวนต์...</span>
                </div>
              </div>
            ) : error ? (
              <Card className="shadow-card">
                <CardContent className="text-center py-12">
                  <h3 className="text-lg font-semibold mb-2">เกิดข้อผิดพลาด</h3>
                  <p className="text-muted-foreground mb-4">{error}</p>
                  <Button variant="outline" onClick={() => window.location.reload()}>
                    ลองใหม่อีกครั้ง
                  </Button>
                </CardContent>
              </Card>
            ) : sortedResults.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {sortedResults.map((event) => (
                    <EventCard key={event.id} {...event} />
                  ))}
                </div>

                {/* Load More */}
                <div className="text-center mt-12">
                  <Button variant="outline" size="lg">
                    โหลดผลการค้นหาเพิ่มเติม
                  </Button>
                </div>
              </>
            ) : (
              /* No Results */
              <Card className="shadow-card">
                <CardContent className="text-center py-12">
                  <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-lg font-semibold mb-2">ไม่พบผลการค้นหา</h3>
                  <p className="text-muted-foreground mb-4">
                    ลองเปลี่ยนคำค้นหาหรือปรับตัวกรองใหม่
                  </p>
                  <Button variant="outline" onClick={() => setFilters({
                    category: 'all',
                    priceRange: 'all',
                    date: 'all', 
                    location: 'all'
                  })}>
                    ล้างตัวกรองทั้งหมด
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;