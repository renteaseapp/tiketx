import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Header from "@/components/Header";
import { ArrowLeft, CreditCard, Wallet, QrCode, Shield, Trash2, Plus, Minus } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Checkout = () => {
  const { toast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState("credit-card");
  const [cartItems, setCartItems] = useState([
    {
      id: "1",
      eventTitle: "Concert Under The Stars 2024",
      ticketType: "VIP Zone",
      price: 2500,
      quantity: 2,
      eventDate: "15 กุมภาพันธ์ 2024"
    },
    {
      id: "2", 
      eventTitle: "Concert Under The Stars 2024",
      ticketType: "Premium Zone",
      price: 1800,
      quantity: 1,
      eventDate: "15 กุมภาพันธ์ 2024"
    }
  ]);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(prev => prev.filter(item => item.id !== id));
      return;
    }
    setCartItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const serviceFee = Math.round(subtotal * 0.03); // 3% service fee
  const total = subtotal + serviceFee;

  const handleCheckout = () => {
    toast({
      title: "การชำระเงินสำเร็จ!",
      description: "ตั๋วของคุณจะถูกส่งไปยังอีเมลภายใน 5 นาที",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" size="sm" asChild className="mb-6">
          <Link to="/events/1">
            <ArrowLeft className="h-4 w-4 mr-2" />
            กลับไปยังอีเวนต์
          </Link>
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  🎫 ตั๋วที่เลือก ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} ใบ)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold">{item.eventTitle}</h4>
                      <p className="text-sm text-muted-foreground">{item.ticketType}</p>
                      <p className="text-xs text-muted-foreground">{item.eventDate}</p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="text-right min-w-20">
                        <div className="font-semibold">฿{(item.price * item.quantity).toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">฿{item.price.toLocaleString()}/ใบ</div>
                      </div>
                      
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Customer Info */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>ข้อมูลผู้ซื้อ</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">ชื่อ *</Label>
                    <Input id="firstName" placeholder="กรอกชื่อ" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">นามสกุล *</Label>
                    <Input id="lastName" placeholder="กรอกนามสกุล" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">อีเมล *</Label>
                  <Input id="email" type="email" placeholder="example@email.com" />
                </div>
                <div>
                  <Label htmlFor="phone">เบอร์โทรศัพท์ *</Label>
                  <Input id="phone" type="tel" placeholder="08X-XXX-XXXX" />
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>วิธีการชำระเงิน</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Credit Card */}
                <div className={`p-4 border rounded-lg cursor-pointer transition-smooth ${
                  paymentMethod === 'credit-card' ? 'border-primary bg-primary-light' : 'border-border'
                }`} onClick={() => setPaymentMethod('credit-card')}>
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-5 w-5" />
                    <span className="font-medium">บัตรเครดิต/เดบิต</span>
                    <Badge variant="outline" className="ml-auto">ปลอดภัย</Badge>
                  </div>
                </div>

                {paymentMethod === 'credit-card' && (
                  <div className="space-y-3 pl-8">
                    <div>
                      <Label htmlFor="cardNumber">หมายเลขบัตร</Label>
                      <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="expiry">วันหมดอายุ</Label>
                        <Input id="expiry" placeholder="MM/YY" />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input id="cvv" placeholder="123" />
                      </div>
                    </div>
                  </div>
                )}

                {/* PromptPay */}
                <div className={`p-4 border rounded-lg cursor-pointer transition-smooth ${
                  paymentMethod === 'promptpay' ? 'border-primary bg-primary-light' : 'border-border'
                }`} onClick={() => setPaymentMethod('promptpay')}>
                  <div className="flex items-center gap-3">
                    <QrCode className="h-5 w-5" />
                    <span className="font-medium">พร้อมเพย์ (PromptPay)</span>
                    <Badge variant="secondary" className="ml-auto">รวดเร็ว</Badge>
                  </div>
                </div>

                {/* TrueMoney Wallet */}
                <div className={`p-4 border rounded-lg cursor-pointer transition-smooth ${
                  paymentMethod === 'truemoney' ? 'border-primary bg-primary-light' : 'border-border'
                }`} onClick={() => setPaymentMethod('truemoney')}>
                  <div className="flex items-center gap-3">
                    <Wallet className="h-5 w-5" />
                    <span className="font-medium">TrueMoney Wallet</span>
                    <Badge variant="outline" className="ml-auto">สะดวก</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="shadow-hover sticky top-24">
              <CardHeader>
                <CardTitle>สรุปคำสั่งซื้อ</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>ยอดรวม</span>
                    <span>฿{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>ค่าธรรมเนียมการบริการ</span>
                    <span>฿{serviceFee.toLocaleString()}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-semibold">
                  <span>รวมทั้งสิ้น</span>
                  <span className="text-primary">฿{total.toLocaleString()}</span>
                </div>

                <Button 
                  variant="hero" 
                  size="lg" 
                  className="w-full"
                  onClick={handleCheckout}
                  disabled={cartItems.length === 0}
                >
                  ยืนยันการชำระเงิน
                </Button>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span>การชำระเงินของคุณปลอดภัยด้วย SSL</span>
                </div>

                <div className="pt-4 border-t border-border">
                  <h4 className="font-medium mb-2">นโยบายการคืนเงิน</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• คืนเงินได้ 100% หากยกเลิกก่อน 7 วัน</li>
                    <li>• คืนเงิน 50% หากยกเลิกก่อน 3 วัน</li>
                    <li>• ไม่สามารถคืนเงินได้หากยกเลิกใน 48 ชั่วโมง</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;