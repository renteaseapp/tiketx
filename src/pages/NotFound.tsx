import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import { Home, Search, ArrowLeft, Frown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-2xl mx-auto shadow-hover text-center">
          <CardContent className="p-12">
            {/* 404 Icon */}
            <div className="relative mb-8">
              <div className="text-8xl font-bold text-primary/10">404</div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Frown className="h-16 w-16 text-muted-foreground" />
              </div>
            </div>

            {/* Error Message */}
            <h1 className="text-2xl lg:text-3xl font-bold mb-4">
              ขออภัย ไม่พบหน้าที่คุณต้องการ
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
              หน้าที่คุณกำลังมองหาอาจถูกย้าย ลบ หรือไม่มีอยู่จริง
            </p>

            {/* Current Path */}
            <div className="bg-muted/50 rounded-lg p-4 mb-8 text-sm">
              <span className="text-muted-foreground">เส้นทางที่คุณเข้า:</span>
              <br />
              <code className="text-primary font-mono">{location.pathname}</code>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <Link to="/">
                  <Home className="h-4 w-4 mr-2" />
                  กลับสู่หน้าหลัก
                </Link>
              </Button>
              
              <Button variant="outline" size="lg" asChild>
                <Link to="/search">
                  <Search className="h-4 w-4 mr-2" />
                  ค้นหาอีเวนต์
                </Link>
              </Button>
              
              <Button variant="ghost" size="lg" onClick={() => window.history.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                ย้อนกลับ
              </Button>
            </div>

            {/* Popular Links */}
            <div className="mt-12 pt-8 border-t border-border">
              <h3 className="font-semibold mb-4 text-muted-foreground">
                หน้าที่ได้รับความนิยม
              </h3>
              <div className="flex flex-wrap gap-2 justify-center">
                <Button variant="link" size="sm" asChild>
                  <Link to="/">อีเวนต์ทั้งหมด</Link>
                </Button>
                <span className="text-muted-foreground">•</span>
                <Button variant="link" size="sm" asChild>
                  <Link to="/my-tickets">ตั๋วของฉัน</Link>
                </Button>
                <span className="text-muted-foreground">•</span>
                <Button variant="link" size="sm" asChild>
                  <Link to="/contact">ติดต่อเรา</Link>
                </Button>
                <span className="text-muted-foreground">•</span>
                <Button variant="link" size="sm" asChild>
                  <Link to="/login">เข้าสู่ระบบ</Link>
                </Button>
              </div>
            </div>

            {/* Help Text */}
            <p className="text-xs text-muted-foreground mt-8">
              หากคุณคิดว่านี่เป็นข้อผิดพลาด กรุณา
              <Button variant="link" className="text-xs p-0 h-auto ml-1" asChild>
                <Link to="/contact">แจ้งให้เราทราบ</Link>
              </Button>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NotFound;
