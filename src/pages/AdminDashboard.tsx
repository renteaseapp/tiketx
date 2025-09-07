import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Header from "@/components/Header";
import { 
  Calendar, 
  Ticket, 
  BarChart3, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Plus, 
  Edit, 
  Trash2,
  Eye,
  Download,
  Loader2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useEvents, useEventTickets, createEvent, updateEvent, deleteEvent, createTicket, updateTicket, deleteTicket } from "@/hooks/useApi";
import { useState } from "react";

const AdminDashboard = () => {
  const { toast } = useToast();
  const [selectedEventId, setSelectedEventId] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [isDeleting, setIsDeleting] = useState("");
  const [editingEvent, setEditingEvent] = useState(null);
  const [editingTicket, setEditingTicket] = useState(null);
  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    startDate: "",
    startTime: "",
    venue: "",
    address: "",
    category: "อื่นๆ",
    type: "public",
    status: "active"
  });
  const [ticketForm, setTicketForm] = useState({
    name: "",
    price: 0,
    quantity_total: 0,
    quantity_available: 0,
    event_id: ""
  });
  
  // Fetch data from API
  const { events, loading: eventsLoading, error: eventsError } = useEvents();
  const { tickets, loading: ticketsLoading, error: ticketsError } = useEventTickets(selectedEventId || (events?.[0]?.id || ""));
  
  const loading = eventsLoading || ticketsLoading;
  const error = eventsError || ticketsError;
  
  // Transform events data for display
  const transformedEvents = events ? events.map(event => ({
    id: event.id,
    name: event.title || "ไม่มีชื่อ",
    date: event.schedule?.startDate || "",
    status: event.status || "active",
    ticketsSold: event.capacity?.registered || 0,
    revenue: 0 // API doesn't have revenue field
  })) : [];
  
  // Transform tickets data for display
  const transformedTickets = tickets ? tickets.map(ticket => ({
    id: ticket.id,
    eventName: events?.find(e => e.id === ticket.event_id)?.title || "Unknown Event",
    type: ticket.name || "ไม่มีประเภท",
    price: ticket.price || 0,
    sold: (ticket.quantity_total || 0) - (ticket.quantity_available || 0),
    available: ticket.quantity_available || 0,
    total: ticket.quantity_total || 0
  })) : [];
  
  // Calculate stats from real data
  const stats = {
    totalEvents: transformedEvents.length,
    totalTickets: transformedTickets.reduce((sum, ticket) => sum + ticket.sold, 0),
    totalRevenue: transformedTickets.reduce((sum, ticket) => sum + (ticket.price * ticket.sold), 0),
    activeUsers: transformedEvents.reduce((sum, event) => sum + event.ticketsSold, 0) // Calculate from registered users in events
  };

  const resetEventForm = () => {
    setEventForm({
      title: "",
      description: "",
      startDate: "",
      startTime: "",
      venue: "",
      address: "",
      category: "อื่นๆ",
      type: "public",
      status: "active"
    });
    setEditingEvent(null);
  };

  const resetTicketForm = () => {
    setTicketForm({
      name: "",
      price: 0,
      quantity_total: 0,
      quantity_available: 0,
      event_id: ""
    });
    setEditingTicket(null);
  };

  const handleCreateEvent = async () => {
    setIsCreating(true);
    try {
      const eventData = {
        title: eventForm.title,
        description: eventForm.description,
        schedule: {
          startDate: eventForm.startDate,
          startTime: eventForm.startTime
        },
        location: {
          venue: eventForm.venue,
          address: eventForm.address
        },
        category: eventForm.category,
        type: eventForm.type,
        status: eventForm.status
      };
      await createEvent(eventData);
      toast({
        title: "สร้างอีเวนต์สำเร็จ!",
        description: "อีเวนต์ใหม่ถูกเพิ่มเข้าระบบเรียบร้อย",
      });
      resetEventForm();
      window.location.reload();
    } catch (error) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถสร้างอีเวนต์ได้",
        variant: "destructive"
      });
    } finally {
      setIsCreating(false);
    }
  };

  const handleEditEvent = (event: any) => {
    const eventData = events.find(e => e.id === event.id);
    if (eventData) {
      setEventForm({
        title: eventData.title || "",
        description: eventData.description || "",
        startDate: eventData.schedule?.startDate || "",
        startTime: eventData.schedule?.startTime || "",
        venue: eventData.location?.venue || "",
        address: eventData.location?.address || "",
        category: eventData.category || "อื่นๆ",
        type: eventData.type || "public",
        status: eventData.status || "active"
      });
      setEditingEvent(event.id);
    }
  };

  const handleUpdateEvent = async () => {
    if (!editingEvent) return;
    try {
      const eventData = {
        title: eventForm.title,
        description: eventForm.description,
        schedule: {
          startDate: eventForm.startDate,
          startTime: eventForm.startTime
        },
        location: {
          venue: eventForm.venue,
          address: eventForm.address
        },
        category: eventForm.category,
        type: eventForm.type,
        status: eventForm.status
      };
      await updateEvent(editingEvent, eventData);
      toast({
        title: "อัปเดตอีเวนต์สำเร็จ!",
        description: "ข้อมูลอีเวนต์ถูกอัปเดตเรียบร้อย",
      });
      resetEventForm();
      window.location.reload();
    } catch (error) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถอัปเดตอีเวนต์ได้",
        variant: "destructive"
      });
    }
  };

  const handleDeleteEvent = async (eventId: string) => {
    setIsDeleting(eventId);
    try {
      await deleteEvent(eventId);
      toast({
        title: "ลบอีเวนต์สำเร็จ!",
        description: "อีเวนต์ถูกลบออกจากระบบเรียบร้อย",
      });
      window.location.reload();
    } catch (error) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถลบอีเวนต์ได้",
        variant: "destructive"
      });
    } finally {
      setIsDeleting("");
    }
  };

  const handleCreateTicket = async () => {
    try {
      await createTicket(ticketForm);
      toast({
        title: "สร้างตั๋วสำเร็จ!",
        description: "ตั๋วใหม่ถูกเพิ่มเข้าระบบเรียบร้อย",
      });
      resetTicketForm();
      window.location.reload();
    } catch (error) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถสร้างตั๋วได้",
        variant: "destructive"
      });
    }
  };

  const handleEditTicket = (ticket: any) => {
    setTicketForm({
      name: ticket.name || "",
      price: ticket.price || 0,
      quantity_total: ticket.quantity_total || 0,
      quantity_available: ticket.quantity_available || 0,
      event_id: ticket.event_id || ""
    });
    setEditingTicket(ticket.id);
  };

  const handleUpdateTicket = async () => {
    if (!editingTicket) return;
    try {
      await updateTicket(editingTicket, ticketForm);
      toast({
        title: "อัปเดตตั๋วสำเร็จ!",
        description: "ข้อมูลตั๋วถูกอัปเดตเรียบร้อย",
      });
      resetTicketForm();
      window.location.reload();
    } catch (error) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถอัปเดตตั๋วได้",
        variant: "destructive"
      });
    }
  };

  const handleDeleteTicket = async (ticketId: string) => {
    try {
      await deleteTicket(ticketId);
      toast({
        title: "ลบตั๋วสำเร็จ!",
        description: "ตั๋วถูกลบออกจากระบบเรียบร้อย",
      });
      window.location.reload();
    } catch (error) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถลบตั๋วได้",
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-12 flex items-center justify-center">
          <div className="flex items-center gap-2">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span>กำลังโหลดข้อมูล...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl font-bold mb-4">เกิดข้อผิดพลาด</h2>
          <p className="text-muted-foreground mb-6">{error}</p>
          <Button onClick={() => window.location.reload()}>
            ลองใหม่อีกครั้ง
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">แดชบอร์ดผู้ดูแลระบบ</h1>
            <p className="text-muted-foreground">จัดการอีเวนต์และตั๋วทั้งหมด</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              ส่งออกรายงาน
            </Button>
            <Button 
              variant="thai" 
              onClick={() => {
                setEventForm({
                  title: "อีเวนต์ใหม่",
                  description: "คำอธิบายอีเวนต์",
                  startDate: new Date().toISOString().split('T')[0],
                  startTime: "19:00",
                  venue: "สถานที่จัดงาน",
                  address: "ที่อยู่",
                  category: "อื่นๆ",
                  type: "public",
                  status: "active"
                });
                setIsCreating(true);
              }}
              disabled={isCreating}
            >
              {isCreating ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Plus className="h-4 w-4 mr-2" />
              )}
              สร้างอีเวนต์ใหม่
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">อีเวนต์ทั้งหมด</p>
                  {loading ? (
                    <div className="h-8 w-16 bg-muted animate-pulse rounded"></div>
                  ) : (
                    <p className="text-2xl font-bold">{stats.totalEvents}</p>
                  )}
                </div>
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <div className="flex items-center gap-1 mt-2 text-xs">
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-green-500">+12%</span>
                <span className="text-muted-foreground">จากเดือนก่อน</span>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">ตั๋วที่ขายได้</p>
                  {loading ? (
                    <div className="h-8 w-20 bg-muted animate-pulse rounded"></div>
                  ) : (
                    <p className="text-2xl font-bold">{stats.totalTickets.toLocaleString()}</p>
                  )}
                </div>
                <Ticket className="h-8 w-8 text-secondary" />
              </div>
              <div className="flex items-center gap-1 mt-2 text-xs">
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-green-500">+8%</span>
                <span className="text-muted-foreground">จากเดือนก่อน</span>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">รายได้รวม</p>
                  {loading ? (
                    <div className="h-8 w-24 bg-muted animate-pulse rounded"></div>
                  ) : (
                    <p className="text-2xl font-bold">฿{(stats.totalRevenue / 1000000).toFixed(1)}M</p>
                  )}
                </div>
                <DollarSign className="h-8 w-8 text-accent" />
              </div>
              <div className="flex items-center gap-1 mt-2 text-xs">
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-green-500">+15%</span>
                <span className="text-muted-foreground">จากเดือนก่อน</span>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">ผู้ใช้งาน</p>
                  {loading ? (
                    <div className="h-8 w-20 bg-muted animate-pulse rounded"></div>
                  ) : (
                    <p className="text-2xl font-bold">{stats.activeUsers.toLocaleString()}</p>
                  )}
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
              <div className="flex items-center gap-1 mt-2 text-xs">
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-green-500">+5%</span>
                <span className="text-muted-foreground">จากเดือนก่อน</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="events" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="events">จัดการอีเวนต์</TabsTrigger>
            <TabsTrigger value="tickets">จัดการตั๋ว</TabsTrigger>
            <TabsTrigger value="analytics">รายงานการขาย</TabsTrigger>
            <TabsTrigger value="users">ผู้ใช้งาน</TabsTrigger>
          </TabsList>

          {/* Events Tab */}
          <TabsContent value="events" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">รายการอีเวนต์</h2>
              <div className="flex gap-2">
                {editingEvent && (
                  <Button variant="outline" onClick={resetEventForm}>
                    ยกเลิกการแก้ไข
                  </Button>
                )}
                <Button variant="thai" onClick={() => setIsCreating(true)} disabled={isCreating}>
                  <Plus className="h-4 w-4 mr-2" />
                  {isCreating ? "กำลังสร้าง..." : "สร้างอีเวนต์"}
                </Button>
              </div>
            </div>

            {(isCreating || editingEvent) && (
              <Card className="shadow-card mb-6">
                <CardHeader>
                  <CardTitle>
                    {editingEvent ? "แก้ไขอีเวนต์" : "สร้างอีเวนต์ใหม่"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="eventTitle">ชื่ออีเวนต์</Label>
                      <Input 
                        id="eventTitle" 
                        value={eventForm.title}
                        onChange={(e) => setEventForm({...eventForm, title: e.target.value})}
                        placeholder="กรอกชื่ออีเวนต์" 
                      />
                    </div>
                    <div>
                      <Label htmlFor="eventCategory">หมวดหมู่</Label>
                      <select 
                        id="eventCategory"
                        value={eventForm.category}
                        onChange={(e) => setEventForm({...eventForm, category: e.target.value})}
                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      >
                        <option value="คอนเสิร์ต">คอนเสิร์ต</option>
                        <option value="กีฬา">กีฬา</option>
                        <option value="ศิลปะ">ศิลปะ</option>
                        <option value="เทคโนโลยี">เทคโนโลยี</option>
                        <option value="อื่นๆ">อื่นๆ</option>
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="eventDate">วันที่จัดงาน</Label>
                      <Input 
                        id="eventDate" 
                        type="date" 
                        value={eventForm.startDate}
                        onChange={(e) => setEventForm({...eventForm, startDate: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="eventTime">เวลา</Label>
                      <Input 
                        id="eventTime" 
                        type="time" 
                        value={eventForm.startTime}
                        onChange={(e) => setEventForm({...eventForm, startTime: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="eventVenue">สถานที่</Label>
                      <Input 
                        id="eventVenue" 
                        value={eventForm.venue}
                        onChange={(e) => setEventForm({...eventForm, venue: e.target.value})}
                        placeholder="ชื่อสถานที่" 
                      />
                    </div>
                    <div>
                      <Label htmlFor="eventAddress">ที่อยู่</Label>
                      <Input 
                        id="eventAddress" 
                        value={eventForm.address}
                        onChange={(e) => setEventForm({...eventForm, address: e.target.value})}
                        placeholder="ที่อยู่สถานที่" 
                      />
                    </div>
                    <div>
                      <Label htmlFor="eventType">ประเภท</Label>
                      <select 
                        id="eventType"
                        value={eventForm.type}
                        onChange={(e) => setEventForm({...eventForm, type: e.target.value})}
                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      >
                        <option value="public">สาธารณะ</option>
                        <option value="private">ส่วนตัว</option>
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="eventStatus">สถานะ</Label>
                      <select 
                        id="eventStatus"
                        value={eventForm.status}
                        onChange={(e) => setEventForm({...eventForm, status: e.target.value})}
                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      >
                        <option value="active">เปิดใช้งาน</option>
                        <option value="inactive">ปิดใช้งาน</option>
                        <option value="cancelled">ยกเลิก</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="eventDescription">รายละเอียด</Label>
                    <Textarea 
                      id="eventDescription" 
                      value={eventForm.description}
                      onChange={(e) => setEventForm({...eventForm, description: e.target.value})}
                      placeholder="อธิบายเกี่ยวกับอีเวนต์..." 
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setIsCreating(false);
                        resetEventForm();
                      }}
                    >
                      ยกเลิก
                    </Button>
                    <Button 
                      variant="hero"
                      onClick={editingEvent ? handleUpdateEvent : handleCreateEvent}
                      disabled={isCreating || !eventForm.title}
                    >
                      {editingEvent ? "อัปเดต" : "สร้าง"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="grid lg:grid-cols-1 gap-6">
              {/* Event Form - moved above */}

              {/* Events List */}
              <div>
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle>อีเวนต์ทั้งหมด</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>ชื่ออีเวนต์</TableHead>
                          <TableHead>วันที่</TableHead>
                          <TableHead>สถานะ</TableHead>
                          <TableHead>ตั๋วที่ขาย</TableHead>
                          <TableHead>รายได้</TableHead>
                          <TableHead>การจัดการ</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {transformedEvents.map((event) => (
                          <TableRow key={event.id}>
                            <TableCell className="font-medium">{event.name}</TableCell>
                            <TableCell>{event.date}</TableCell>
                            <TableCell>
                              <Badge variant={event.status === 'active' ? 'default' : 'secondary'}>
                                {event.status === 'active' ? 'เปิดขาย' : 'ร่าง'}
                              </Badge>
                            </TableCell>
                            <TableCell>{event.ticketsSold.toLocaleString()}</TableCell>
                            <TableCell>฿{event.revenue.toLocaleString()}</TableCell>
                            <TableCell>
                              <div className="flex gap-2">
                                <Button variant="ghost" size="icon">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={() => handleEditEvent(event)}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="text-destructive"
                                  onClick={() => handleDeleteEvent(event.id)}
                                  disabled={isDeleting === event.id}
                                >
                                  {isDeleting === event.id ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                  ) : (
                                    <Trash2 className="h-4 w-4" />
                                  )}
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Tickets Tab */}
          <TabsContent value="tickets" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">จัดการตั๋ว</h2>
              <Button variant="thai" onClick={() => {
                setTicketForm({
                  name: "",
                  price: 0,
                  quantity_total: 0,
                  quantity_available: 0,
                  event_id: transformedEvents[0]?.id || ""
                });
              }}>
                <Plus className="h-4 w-4 mr-2" />
                สร้างตั๋วใหม่
              </Button>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Ticket Form */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>สร้างตั๋วใหม่</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="ticketEvent">เลือกอีเวนต์</Label>
                    <select 
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      value={ticketForm.event_id}
                      onChange={(e) => setTicketForm({...ticketForm, event_id: e.target.value})}
                    >
                      <option value="">เลือกอีเวนต์</option>
                      {transformedEvents.map(event => (
                        <option key={event.id} value={event.id}>{event.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="ticketType">ประเภทตั๋ว</Label>
                    <Input 
                      id="ticketType" 
                      value={ticketForm.name}
                      onChange={(e) => setTicketForm({...ticketForm, name: e.target.value})}
                      placeholder="เช่น VIP, Premium, Standard" 
                    />
                  </div>
                  <div>
                    <Label htmlFor="ticketPrice">ราคา (บาท)</Label>
                    <Input 
                      id="ticketPrice" 
                      type="number" 
                      value={ticketForm.price}
                      onChange={(e) => setTicketForm({...ticketForm, price: Number(e.target.value)})}
                      placeholder="0" 
                    />
                  </div>
                  <div>
                    <Label htmlFor="ticketQuantity">จำนวน</Label>
                    <Input 
                      id="ticketQuantity" 
                      type="number" 
                      value={ticketForm.quantity_total}
                      onChange={(e) => setTicketForm({...ticketForm, quantity_total: Number(e.target.value), quantity_available: Number(e.target.value)})}
                      placeholder="0" 
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    {editingTicket && (
                      <Button variant="outline" onClick={resetTicketForm}>
                        ยกเลิก
                      </Button>
                    )}
                    <Button 
                      variant="hero" 
                      onClick={editingTicket ? handleUpdateTicket : handleCreateTicket}
                      disabled={!ticketForm.name || !ticketForm.event_id}
                    >
                      {editingTicket ? "อัปเดต" : "สร้าง"}ตั๋ว
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Tickets List */}
              <div className="lg:col-span-2">
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle>ตั๋วทั้งหมด</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>อีเวนต์</TableHead>
                          <TableHead>ประเภท</TableHead>
                          <TableHead>ราคา</TableHead>
                          <TableHead>ขายแล้ว</TableHead>
                          <TableHead>คงเหลือ</TableHead>
                          <TableHead>การจัดการ</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {transformedTickets.map((ticket) => (
                          <TableRow key={ticket.id}>
                            <TableCell className="font-medium">{ticket.eventName}</TableCell>
                            <TableCell>{ticket.type}</TableCell>
                            <TableCell>฿{ticket.price.toLocaleString()}</TableCell>
                            <TableCell>{ticket.sold}</TableCell>
                            <TableCell>{ticket.available}</TableCell>
                            <TableCell>
                              <div className="flex gap-2">
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={() => handleEditTicket(ticket)}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="text-destructive"
                                  onClick={() => handleDeleteTicket(ticket.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  รายงานการขาย
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <BarChart3 className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>กราฟและรายงานจะแสดงที่นี่เมื่อมีข้อมูลเพียงพอ</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  จัดการผู้ใช้งาน
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <Users className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>รายการผู้ใช้งานจะแสดงที่นี่</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;