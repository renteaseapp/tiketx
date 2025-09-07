import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import { ArrowLeft, Calendar, Clock, MapPin, Users, Share2, Heart, Loader2 } from "lucide-react";
import { useParams, Link } from "react-router-dom";
import { useEvent, useEventTickets } from "@/hooks/useApi";
import concertImage from "@/assets/concert-event.jpg";

const EventDetail = () => {
  const { id } = useParams();
  const eventId = id || "1";
  
  // Fetch event data from API
  const { event, loading: eventLoading, error: eventError } = useEvent(eventId);
  const { tickets, loading: ticketsLoading, error: ticketsError } = useEventTickets(eventId);
  
  const loading = eventLoading || ticketsLoading;
  const error = eventError || ticketsError;
  
  // Transform API data to match component expectations
  const transformedEvent = event ? {
    id: event.id,
    title: event.title || 'ไม่มีชื่อกิจกรรม',
    date: event.schedule?.startDate ? new Date(event.schedule.startDate).toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long', 
      day: 'numeric'
    }) : 'ไม่ระบุวันที่',
    time: event.schedule?.startTime ? new Date(event.schedule.startTime).toLocaleTimeString('th-TH', {
      hour: '2-digit',
      minute: '2-digit'
    }) : 'ไม่ระบุเวลา',
    location: event.location?.venue || 'ไม่ระบุสถานที่',
    description: event.description || 'ไม่มีรายละเอียด',
    attendees: event.capacity?.registered || 0,
    isPopular: event.featured || false,
    image: event.images?.banner || event.images?.thumbnail || concertImage,
    minPrice: event.pricing?.regular || event.pricing?.member || 0,
    category: event.category || 'ทั่วไป'
  } : null;
  
  const transformedTickets = tickets ? tickets.map(ticket => ({
    id: ticket.id,
    name: ticket.name || 'ตั๋วทั่วไป',
    price: ticket.price || 0,
    description: ticket.description || 'ไม่มีรายละเอียด',
    available: ticket.quantity_available || 0,
    total: ticket.quantity_total || 0
  })) : [];
  
  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-12 flex items-center justify-center">
          <div className="flex items-center gap-2">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span>กำลังโหลดข้อมูลอีเวนต์...</span>
          </div>
        </div>
      </div>
    );
  }
  
  if (error || !transformedEvent) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl font-bold mb-4">ไม่พบข้อมูลอีเวนต์</h2>
          <p className="text-muted-foreground mb-6">
            {error || "ไม่สามารถโหลดข้อมูลอีเวนต์ได้"}
          </p>
          <Button asChild>
            <Link to="/">กลับสู่หน้าหลัก</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Breadcrumb & Back Button */}
      <div className="container mx-auto px-4 py-4">
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link to="/">
            <ArrowLeft className="h-4 w-4 mr-2" />
            กลับสู่รายการอีเวนต์
          </Link>
        </Button>
      </div>

      {/* Event Hero */}
      <section className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Image */}
          <div className="relative">
            <img 
              src={transformedEvent.image} 
              alt={transformedEvent.title}
              className="w-full h-96 lg:h-[500px] object-cover rounded-xl shadow-hover"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              {transformedEvent.isPopular && (
                <Badge variant="secondary" className="bg-gradient-secondary text-secondary-foreground">
                  🔥 ยอดนิยม
                </Badge>
              )}
              <Badge variant="outline" className="bg-white/90">
                {transformedEvent.category}
              </Badge>
            </div>
          </div>

          {/* Event Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-4">{transformedEvent.title}</h1>
              <p className="text-lg text-muted-foreground">{transformedEvent.description}</p>
            </div>

            {/* Event Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-primary" />
                <span className="font-medium">{transformedEvent.date}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <span className="font-medium">{transformedEvent.time}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="font-medium">{transformedEvent.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-primary" />
                <span className="font-medium">{transformedEvent.attendees.toLocaleString()} คนสนใจ</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button variant="ghost" size="lg">
                <Heart className="h-4 w-4 mr-2" />
                บันทึก
              </Button>
              <Button variant="outline" size="lg">
                <Share2 className="h-4 w-4 mr-2" />
                แชร์
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Ticket Selection */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">เลือกประเภทตั๋ว</h2>
          
          <div className="grid gap-4">
            {transformedTickets.map((ticket) => (
              <Card key={ticket.id} className="shadow-card hover:shadow-hover transition-smooth">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{ticket.name}</h3>
                        <Badge variant="outline">
                          เหลือ {ticket.available}/{ticket.total} ใบ
                        </Badge>
                      </div>
                      <p className="text-muted-foreground">{ticket.description}</p>
                    </div>
                    
                    <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">
                          ฿{ticket.price.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">ต่อใบ</div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <select className="px-3 py-2 border border-input rounded-md bg-background">
                          {[1,2,3,4,5].map(num => (
                            <option key={num} value={num}>{num} ใบ</option>
                          ))}
                        </select>
                        <Button 
                          variant="ticket" 
                          size="lg"
                          disabled={ticket.available === 0}
                        >
                          {ticket.available > 0 ? 'เพิ่มลงตะกร้า' : 'หมด'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Purchase Summary */}
          <Card className="mt-8 shadow-hover">
            <CardHeader>
              <CardTitle>สรุปการสั่งซื้อ</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between text-lg">
                  <span>ยอดรวม</span>
                  <span className="font-bold">฿0</span>
                </div>
                <Button variant="hero" size="lg" className="w-full" disabled>
                  กรุณาเลือกตั๋ว
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  การซื้อตั๋วจะต้องเข้าสู่ระบบก่อน
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default EventDetail;