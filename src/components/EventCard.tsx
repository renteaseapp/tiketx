import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Calendar, Clock, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";

interface EventCardProps {
  id: string;
  title: string;
  date: string;
  time?: string;
  location: string;
  image?: string;
  price_from?: number;
  category?: string;
  attendees?: number;
  isPopular?: boolean;
  onClick?: () => void;
}

const EventCard = ({ 
  id, 
  title, 
  date, 
  time, 
  location, 
  image, 
  price_from, 
  category, 
  attendees,
  isPopular 
}: EventCardProps) => {
  return (
    <Card className="group overflow-hidden shadow-card hover:shadow-hover transition-smooth bg-gradient-card">
      <div className="relative">
        <img 
          src={image} 
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-smooth"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-smooth" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {isPopular && (
            <Badge variant="secondary" className="bg-gradient-secondary text-secondary-foreground shadow-card">
              🔥 ยอดนิยม
            </Badge>
          )}
          {category && (
            <Badge variant="outline" className="bg-white/90 text-foreground shadow-card">
              {category}
            </Badge>
          )}
        </div>

        {/* Price Badge */}
        {price_from && (
          <div className="absolute top-4 right-4">
            <Badge variant="default" className="bg-primary text-primary-foreground shadow-card">
              เริ่มต้น ฿{price_from.toLocaleString()}
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-3 line-clamp-2 group-hover:text-primary transition-smooth">
          {title}
        </h3>
        
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <span>{time}</span>
          </div>
          {location && (
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="line-clamp-1">{location}</span>
            </div>
          )}
          {attendees && (
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span>{attendees.toLocaleString()} คนสนใจ</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <div className="flex w-full gap-3">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1"
            asChild
          >
            <Link to={`/events/${id}`}>
              ดูรายละเอียด
            </Link>
          </Button>
          <Button 
            variant="ticket" 
            size="sm" 
            className="flex-1"
            asChild
          >
            <Link to={`/events/${id}`}>
              ซื้อตั๋ว
            </Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default EventCard;