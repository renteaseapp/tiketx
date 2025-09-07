import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import { Calendar, Clock, MapPin, Download, QrCode, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useEvents, useEventTickets } from "@/hooks/useApi";

const MyTickets = () => {
  const { events, loading: eventsLoading, error: eventsError } = useEvents();
  const { tickets, loading: ticketsLoading, error: ticketsError } = useEventTickets();

  const loading = eventsLoading || ticketsLoading;
  const error = eventsError || ticketsError;

  // Transform tickets data for display
  const transformedTickets = tickets && events ? tickets.map(ticket => {
    const event = events.find(e => e.id === ticket.event_id);
    return {
      id: ticket.id,
      eventId: ticket.event_id,
      eventTitle: event?.title || "ไม่ทราบชื่ออีเวนต์",
      eventDate: event?.schedule?.startDate || "",
      eventTime: event?.schedule?.startTime ? `${event.schedule.startTime}${event.schedule.endTime ? ` - ${event.schedule.endTime}` : ''} น.` : "",
      eventLocation: event?.location?.venue || event?.location?.address || "ไม่ทราบสถานที่",
      ticketType: ticket.name || "ตั๋วทั่วไป",
      quantity: 1, // API doesn't have user purchase quantity
      totalPrice: ticket.price || 0,
      status: "confirmed", // Default status since API doesn't have user ticket status
      image: event?.images?.banner || event?.images?.thumbnail || "/placeholder.svg",
      qrCode: `QR${ticket.id}`,
      purchaseDate: ticket.created_at ? new Date(ticket.created_at).toLocaleDateString('th-TH') : ""
    };
  }) : [];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-green-500 text-white">ยืนยันแล้ว</Badge>;
      case 'used':
        return <Badge variant="secondary">ใช้งานแล้ว</Badge>;
      default:
        return <Badge variant="outline">รอยืนยัน</Badge>;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'border-green-200 bg-green-50';
      case 'used':
        return 'border-gray-200 bg-gray-50';
      default:
        return 'border-yellow-200 bg-yellow-50';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <ErrorMessage message={error} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">ตั๋วของฉัน</h1>
          <p className="text-gray-600">
            จัดการและดูรายละเอียดตั๋วที่คุณซื้อแล้ว
          </p>
        </div>

        {transformedTickets.length === 0 ? (
          // Empty State
          <Card className="max-w-md mx-auto text-center py-12">
            <CardContent>
              <div className="mb-4">
                <QrCode className="h-16 w-16 mx-auto text-muted-foreground/50" />
              </div>
              <h3 className="text-lg font-semibold mb-2">ยังไม่มีตั๋ว</h3>
              <p className="text-muted-foreground mb-4">
                คุณยังไม่เคยซื้อตั๋วอีเวนต์ เริ่มต้นค้นหาอีเวนต์ที่น่าสนใจกันเลย!
              </p>
              <Button variant="thai" asChild>
                <Link to="/">
                  เริ่มต้นค้นหาอีเวนต์
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          // Tickets List
          <div className="space-y-6">
            {transformedTickets.map((ticket) => (
              <Card 
                key={ticket.id} 
                className={`shadow-card hover:shadow-hover transition-smooth ${getStatusColor(ticket.status)}`}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Event Image */}
                    <div className="lg:w-48 flex-shrink-0">
                      <img 
                        src={ticket.image}
                        alt={ticket.eventTitle}
                        className="w-full h-32 lg:h-36 object-cover rounded-lg"
                      />
                    </div>

                    {/* Event Details */}
                    <div className="flex-1 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div>
                          <h3 className="text-xl font-semibold mb-1">{ticket.eventTitle}</h3>
                          <p className="text-sm text-muted-foreground">
                            ซื้อเมื่อ {ticket.purchaseDate}
                          </p>
                        </div>
                        {getStatusBadge(ticket.status)}
                      </div>

                      {/* Event Info */}
                      <div className="grid sm:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-primary" />
                          <span>{ticket.eventDate}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-primary" />
                          <span>{ticket.eventTime}</span>
                        </div>
                        <div className="flex items-center gap-2 sm:col-span-2">
                          <MapPin className="h-4 w-4 text-primary" />
                          <span>{ticket.eventLocation}</span>
                        </div>
                      </div>

                      {/* Ticket Details */}
                      <div className="bg-white/50 rounded-lg p-4 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{ticket.ticketType}</span>
                          <Badge variant="outline">{ticket.quantity} ใบ</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">ยอดรวม</span>
                          <span className="font-bold text-lg">฿{ticket.totalPrice.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-muted-foreground">รหัสตั๋ว: {ticket.qrCode}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="lg:w-40 flex lg:flex-col gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 lg:flex-none"
                        disabled={ticket.status === 'used'}
                      >
                        <QrCode className="h-4 w-4 mr-2" />
                        แสดง QR
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="flex-1 lg:flex-none"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        ดาวน์โหลด
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="flex-1 lg:flex-none"
                        asChild
                      >
                        <Link to={`/events/${ticket.eventId}`}>
                          ดูอีเวนต์
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Show more button */}
            <div className="text-center pt-6">
              <Button variant="outline" size="lg">
                โหลดตั๋วเพิ่มเติม
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTickets;