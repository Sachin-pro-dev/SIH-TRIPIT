import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MapPin, Calendar, Users, Shield, Star, Clock, AlertTriangle } from "lucide-react";

const destinations = [
  {
    id: 1,
    name: "Goa",
    safetyScore: 85,
    weather: "Sunny, 32°C",
    riskLevel: "Low",
    image: "/placeholder.svg",
    features: ["Beach Safety", "Tourist Police", "Medical Facilities"]
  },
  {
    id: 2,
    name: "Manali",
    safetyScore: 78,
    weather: "Cool, 15°C",
    riskLevel: "Medium",
    image: "/placeholder.svg",
    features: ["Mountain Rescue", "Weather Alerts", "Guide Network"]
  },
  {
    id: 3,
    name: "Kerala Backwaters",
    safetyScore: 92,
    weather: "Humid, 28°C",
    riskLevel: "Low",
    image: "/placeholder.svg",
    features: ["Water Safety", "Local Guides", "Emergency Boats"]
  }
];

const itinerary = [
  { day: 1, location: "Mumbai Airport", activity: "Departure", time: "10:00 AM" },
  { day: 1, location: "Goa", activity: "Check-in & Beach", time: "2:00 PM" },
  { day: 2, location: "North Goa", activity: "Sightseeing", time: "9:00 AM" },
  { day: 3, location: "South Goa", activity: "Relaxation", time: "All Day" },
];

export default function PlanTrip() {
  const [searchQuery, setSearchQuery] = useState("");

  const getSafetyColor = (score: number) => {
    if (score >= 85) return "text-success";
    if (score >= 70) return "text-warning";
    return "text-destructive";
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low": return "success";
      case "Medium": return "warning";
      case "High": return "destructive";
      default: return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto p-6">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">Plan Your Trip</h1>
          <p className="text-muted-foreground">
            Create safe itineraries with community-verified intelligence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Destination Search & Selection */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Destination Search
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="destination">Where do you want to go?</Label>
                    <Input
                      id="destination"
                      placeholder="Search destinations..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="startDate">Start Date</Label>
                      <Input id="startDate" type="date" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="endDate">End Date</Label>
                      <Input id="endDate" type="date" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recommended Destinations */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Recommended Destinations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {destinations.map((dest) => (
                    <div key={dest.id} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                      <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                        <MapPin className="h-8 w-8 text-muted-foreground" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{dest.name}</h3>
                          <Badge variant={getRiskColor(dest.riskLevel) as any}>
                            {dest.riskLevel} Risk
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                          <span className="flex items-center gap-1">
                            <Shield className={`h-3 w-3 ${getSafetyColor(dest.safetyScore)}`} />
                            Safety: {dest.safetyScore}/100
                          </span>
                          <span>{dest.weather}</span>
                        </div>
                        
                        <div className="flex gap-1">
                          {dest.features.map((feature, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <Button variant="outline" size="sm">
                        Select
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Itinerary Builder */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Your Itinerary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {itinerary.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-3 border rounded-lg">
                      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                        <span className="font-bold text-sm">D{item.day}</span>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{item.location}</h4>
                          <Badge variant="outline" className="text-xs">
                            <Clock className="h-3 w-3 mr-1" />
                            {item.time}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.activity}</p>
                      </div>
                      
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </div>
                  ))}
                  
                  <Button variant="outline" className="w-full">
                    <MapPin className="h-4 w-4 mr-2" />
                    Add Destination
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Safety & Travel Companions */}
          <div className="space-y-6">
            {/* Safety Intelligence */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Safety Intelligence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success mb-2">92/100</div>
                    <Progress value={92} className="mb-2" />
                    <p className="text-sm text-muted-foreground">Overall Trip Safety Score</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-2 bg-success/20 rounded-lg">
                      <Shield className="h-4 w-4 text-success" />
                      <span className="text-sm">Route verified by community</span>
                    </div>
                    
                    <div className="flex items-center gap-3 p-2 bg-warning/20 rounded-lg">
                      <AlertTriangle className="h-4 w-4 text-warning" />
                      <span className="text-sm">Weather alert for Day 2</span>
                    </div>
                    
                    <div className="flex items-center gap-3 p-2 bg-success/20 rounded-lg">
                      <Users className="h-4 w-4 text-success" />
                      <span className="text-sm">Guardian Angels available</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Travel Companions */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Travel Companions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-3">
                      Find verified travel companions for safer journeys
                    </p>
                    
                    <Button variant="outline" className="w-full mb-4">
                      Find Companions
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    {[
                      { name: "Sarah K.", rating: 4.9, trips: 12, location: "Mumbai" },
                      { name: "Priya M.", rating: 4.8, trips: 8, location: "Pune" }
                    ].map((companion, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 border rounded-lg">
                        <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                          <Users className="h-4 w-4" />
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-sm">{companion.name}</span>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 text-warning fill-current" />
                              <span className="text-xs">{companion.rating}</span>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {companion.trips} trips • {companion.location}
                          </p>
                        </div>
                        
                        <Button variant="outline" size="sm">
                          Connect
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Book Trip */}
            <Card className="dashboard-card border border-border">
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <h3 className="font-semibold">Ready to Book?</h3>
                  <p className="text-sm text-muted-foreground">
                    Your trip is planned and safety-verified
                  </p>
                  <Button className="w-full">
                    <Shield className="h-4 w-4 mr-2" />
                    Book Secure Trip
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}