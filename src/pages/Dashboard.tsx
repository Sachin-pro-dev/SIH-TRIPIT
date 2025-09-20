import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Navigation } from "@/components/Navigation";
import {
  Shield,
  MapPin,
  Users,
  AlertTriangle,
  Clock,
  Star,
  MessageCircle,
  TrendingUp,
  Cloud,
  Thermometer,
  Eye,
  Heart,
  Activity,
} from "lucide-react";

const safetyScore = 85;
const currentLocation = "Mumbai, Maharashtra";
const weatherCondition = "Partly Cloudy, 28°C";

const recentActivity = [
  {
    id: 1,
    type: "safety",
    message: "Safety alert: Heavy rainfall expected in Goa",
    time: "2 hours ago",
    severity: "medium",
  },
  {
    id: 2,
    type: "community",
    message: "New review posted for Marina Beach, Chennai",
    time: "4 hours ago",
    severity: "low",
  },
  {
    id: 3,
    type: "achievement",
    message: "You've earned the 'Helpful Traveler' badge!",
    time: "1 day ago",
    severity: "success",
  },
];

const quickActions = [
  { title: "Plan New Trip", icon: MapPin, url: "/plan", gradient: true },
  { title: "Find Guardian", icon: Shield, url: "/community", gradient: false },
  { title: "Safety Check", icon: Activity, url: "/safety", gradient: false },
  { title: "AI Assistant", icon: MessageCircle, url: "/chat", gradient: true },
];

export default function Dashboard() {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "destructive";
      case "medium": return "warning";
      case "success": return "success";
      default: return "secondary";
    }
  };

  const getSafetyScoreColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto p-6">
        {/* Welcome header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">Welcome back, John!</h1>
          <p className="text-muted-foreground">
            Your travel safety command center. Stay protected, stay connected.
          </p>
        </div>

        {/* Status overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
          {/* Current Safety Score */}
          <Card className="dashboard-card animate-slide-up">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Safety Score</CardTitle>
              <Shield className={`h-4 w-4 ${getSafetyScoreColor(safetyScore)}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-2">
                <span className={getSafetyScoreColor(safetyScore)}>{safetyScore}/100</span>
              </div>
              <Progress value={safetyScore} className="mb-2" />
              <p className="text-xs text-muted-foreground">
                Based on {currentLocation}
              </p>
            </CardContent>
          </Card>

          {/* Current Location */}
          <Card className="dashboard-card animate-slide-up" style={{ animationDelay: "100ms" }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Location</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold mb-1">{currentLocation}</div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Thermometer className="h-3 w-3" />
                <span>{weatherCondition}</span>
              </div>
              <Badge variant="secondary" className="mt-2 text-xs">
                Last updated: 5 min ago
              </Badge>
            </CardContent>
          </Card>

          {/* Community Status */}
          <Card className="dashboard-card animate-slide-up" style={{ animationDelay: "200ms" }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Community Rank</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">Top 15%</div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                <Star className="h-3 w-3 text-warning fill-current" />
                <span>4.8 reputation score</span>
              </div>
              <p className="text-xs text-muted-foreground">
                127 helpful contributions
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <Card className="dashboard-card animate-slide-up" style={{ animationDelay: "300ms" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {quickActions.map((action, index) => {
                    const Icon = action.icon;
                    return (
                      <Button
                        key={action.title}
                        variant="outline"
                        className={`h-20 flex flex-col items-center justify-center gap-2 ${
                          action.gradient ? 'gradient-border' : ''
                        }`}
                        asChild
                      >
                        <a href={action.url}>
                          <Icon className="h-6 w-6" />
                          <span className="text-sm font-medium">{action.title}</span>
                        </a>
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Current Trip Status */}
            <Card className="dashboard-card mt-6 animate-slide-up" style={{ animationDelay: "400ms" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Active Trip
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold">Weekend Gateway to Goa</h3>
                    <p className="text-sm text-muted-foreground">Dec 15-17, 2024</p>
                  </div>
                  <Badge variant="secondary" className="status-badge safety-green">
                    <Activity className="h-3 w-3" />
                    Active
                  </Badge>
                </div>
                <Progress value={35} className="mb-2" />
                <p className="text-xs text-muted-foreground mb-4">
                  Day 1 of 3 • Next checkpoint: Panaji Beach (2 hours)
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                  <Button size="sm" variant="outline">
                    Check In
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Activity Feed */}
          <div>
            <Card className="dashboard-card animate-slide-up" style={{ animationDelay: "500ms" }}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Recent Activity
                  </span>
                  <Badge variant="secondary" className="text-xs">
                    {recentActivity.length} new
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((item) => (
                    <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg bg-accent/50">
                      <div className="mt-1">
                        {item.type === "safety" && (
                          <AlertTriangle className="h-4 w-4 text-warning" />
                        )}
                        {item.type === "community" && (
                          <MessageCircle className="h-4 w-4 text-primary" />
                        )}
                        {item.type === "achievement" && (
                          <Star className="h-4 w-4 text-success" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">{item.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {item.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" className="w-full mt-4 text-sm">
                  View all activity
                </Button>
              </CardContent>
            </Card>

            {/* Emergency Contacts */}
            <Card className="dashboard-card mt-6 animate-slide-up" style={{ animationDelay: "600ms" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-emergency" />
                  Emergency Contacts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Primary: Mom</span>
                    <Button size="sm" variant="outline">
                      Call
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Local Police</span>
                    <Button size="sm" variant="outline">
                      Call
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Guardian Angel</span>
                    <Badge variant="secondary" className="text-xs safety-green">
                      Available
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}