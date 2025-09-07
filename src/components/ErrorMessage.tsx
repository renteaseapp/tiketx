import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorMessageProps {
  message?: string;
  onRetry?: () => void;
  className?: string;
}

const ErrorMessage = ({ 
  message = "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง", 
  onRetry, 
  className 
}: ErrorMessageProps) => {
  return (
    <Card className={`shadow-card ${className}`}>
      <CardContent className="p-8 text-center">
        <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">เกิดข้อผิดพลาด</h3>
        <p className="text-muted-foreground mb-4">{message}</p>
        {onRetry && (
          <Button variant="outline" onClick={onRetry}>
            <RefreshCw className="h-4 w-4 mr-2" />
            ลองใหม่
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default ErrorMessage;