import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Header from "@/components/Header";
import { Mail, Phone, MapPin, Clock, MessageSquare, HelpCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "ส่งข้อความสำเร็จ!",
      description: "เราจะติดต่อกลับภายใน 24 ชั่วโมง",
    });
  };

  const faqs = [
    {
      question: "วิธีการซื้อตั๋วอีเวนต์ออนไลน์?",
      answer: "1. เลือกอีเวนต์ที่ต้องการ 2. เลือกประเภทตั๋วและจำนวน 3. กรอกข้อมูลและชำระเงิน 4. รับตั๋วทางอีเมล"
    },
    {
      question: "สามารถคืนเงินหรือเปลี่ยนแปลงตั๋วได้หรือไม่?",
      answer: "คืนเงินได้ 100% หากยกเลิกก่อน 7 วัน, 50% หากยกเลิกก่อน 3 วัน และไม่สามารถคืนเงินได้หากยกเลิกใน 48 ชั่วโมงก่อนอีเวนต์"
    },
    {
      question: "ตั๋วจะถูกส่งมาอย่างไร?",
      answer: "ตั๋วจะถูกส่งไปยังอีเมลที่ลงทะเบียนไว้ในรูปแบบ PDF พร้อม QR Code ภายใน 5 นาทีหลังชำระเงิน"
    },
    {
      question: "หากลืมรหัสผ่านจะทำอย่างไร?",
      answer: "คลิก 'ลืมรหัสผ่าน' ที่หน้าเข้าสู่ระบบ แล้วกรอกอีเมลของคุณ เราจะส่งลิงก์รีเซ็ตรหัสผ่านไปให้"
    },
    {
      question: "สามารถซื้อตั๋วได้กี่ใบต่อบัญชี?",
      answer: "ไม่จำกัดจำนวน แต่ขึ้นอยู่กับนโยบายของแต่ละอีเวนต์ ส่วนใหญ่จำกัดที่ 8 ใบต่อคำสั่งซื้อ"
    },
    {
      question: "หากมีปัญหาในวันงานจะติดต่อใครได้บ้าง?",
      answer: "สามารถติดต่อ Hotline 02-123-4567 หรือ Line Official @ticketthai ซึ่งมีทีมงานคอยช่วยเหลือตลอด 24 ชั่วโมง"
    },
    {
      question: "การชำระเงินปลอดภัยหรือไม่?",
      answer: "ปลอดภัย 100% ระบบการชำระเงินมีการเข้ารหัสด้วย SSL และได้รับการรับรองจากธนาคารชั้นนำ"
    },
    {
      question: "สามารถถ่ายโอนตั๋วให้ผู้อื่นได้หรือไม่?",
      answer: "ได้ แต่ต้องแจ้งล่วงหน้าอย่างน้อย 24 ชั่วโมงพร้อมเอกสารประกอบ และอาจมีค่าธรรมเนียม"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold mb-4">ติดต่อเรา</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            มีคำถามหรือต้องการความช่วยเหลือ? ทีมงานของเรายินดีให้บริการตลอด 24 ชั่วโมง
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  ส่งข้อความถึงเรา
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">ชื่อ *</Label>
                      <Input id="firstName" placeholder="กรอกชื่อ" required />
                    </div>
                    <div>
                      <Label htmlFor="lastName">นามสกุล *</Label>
                      <Input id="lastName" placeholder="กรอกนามสกุล" required />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email">อีเมล *</Label>
                    <Input id="email" type="email" placeholder="example@email.com" required />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">เบอร์โทรศัพท์</Label>
                    <Input id="phone" type="tel" placeholder="08X-XXX-XXXX" />
                  </div>
                  
                  <div>
                    <Label htmlFor="subject">หัวข้อ *</Label>
                    <select 
                      id="subject" 
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      required
                    >
                      <option value="">เลือกหัวข้อ</option>
                      <option value="ticket">เกี่ยวกับตั๋ว</option>
                      <option value="payment">เกี่ยวกับการชำระเงิน</option>
                      <option value="event">เกี่ยวกับอีเวนต์</option>
                      <option value="technical">ปัญหาทางเทคนิค</option>
                      <option value="other">อื่นๆ</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="message">รายละเอียด *</Label>
                    <Textarea 
                      id="message" 
                      placeholder="กรุณาอธิบายปัญหาหรือข้อสงสัยของคุณ..."
                      className="min-h-32"
                      required 
                    />
                  </div>
                  
                  <Button variant="hero" size="lg" type="submit" className="w-full">
                    ส่งข้อความ
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Contact Methods */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>ช่องทางการติดต่อ</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="font-medium">โทรศัพท์</div>
                    <div className="text-sm text-muted-foreground">02-123-4567</div>
                    <div className="text-xs text-muted-foreground">24 ชั่วโมง</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="font-medium">อีเมล</div>
                    <div className="text-sm text-muted-foreground">support@ticketthai.com</div>
                    <div className="text-xs text-muted-foreground">ตอบกลับภายใน 2 ชั่วโมง</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <MessageSquare className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="font-medium">Line Official</div>
                    <div className="text-sm text-muted-foreground">@ticketthai</div>
                    <div className="text-xs text-muted-foreground">แชทสด 24 ชั่วโมง</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="font-medium">ที่อยู่สำนักงาน</div>
                    <div className="text-sm text-muted-foreground">
                      123/456 ถนนสุขุมวิท แขวงคลองตัน<br />
                      เขตวัฒนา กรุงเทพมหานคร 10110
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Office Hours */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  เวลาทำการ
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>จันทร์ - ศุกร์</span>
                    <span>09:00 - 18:00 น.</span>
                  </div>
                  <div className="flex justify-between">
                    <span>เสาร์ - อาทิตย์</span>
                    <span>10:00 - 16:00 น.</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Hotline</span>
                    <span className="text-primary font-medium">24 ชั่วโมง</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>การช่วยเหลือด่วน</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  ตรวจสอบสถานะตั๋ว
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  ดาวน์โหลดตั๋ว
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  คำขอคืนเงิน
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  รายงานปัญหา
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold mb-4 flex items-center justify-center gap-2">
              <HelpCircle className="h-8 w-8" />
              คำถามที่พบบ่อย
            </h2>
            <p className="text-muted-foreground">
              คำตอบสำหรับคำถามที่ลูกค้าถามบ่อยที่สุด
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;