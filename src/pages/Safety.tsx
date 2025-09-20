import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Shield, 
  AlertTriangle, 
  Phone, 
  MapPin, 
  Heart, 
  Activity,
  Eye,
  Clock,
  CheckCircle,
  Users,
  Zap
} from "lucide-react";

const emergencyContacts = [
  { name: "Police", number: "100", responseTime: "< 5 min", type: "emergency" },
  { name: "Ambulance", number: "108", responseTime: "< 8 min", type: "medical" },
  { name: "Fire Brigade", number: "101", responseTime: "< 10 min", type: "fire" },
  { name: "Tourist Helpline", number: "1363", responseTime: "< 15 min", type: "tourist" },
];

const safetyChecklist = [
  { item: "Share location with emergency contacts", completed: true, category: "location" },
  { item: "Verify accommodation safety features", completed: true, category: "accommodation" },
  { item: "Register with local embassy", completed: false, category: "documentation" },
  { item: "Check travel insurance coverage", completed: true, category: "insurance" },
  { item: "Update emergency medical information", completed: false, category: "medical" },
  { item: "Identify nearest hospital", completed: true, category: "medical" },
  { item: "Download offline maps", completed: true, category: "navigation" },
  { item: "Set up Guardian Angel connection", completed: false, category: "guardian" },
];

const recentAlerts = [
  {
    id: 1,
    type: "weather",
    severity: "medium",
    title: "Heavy Rainfall Alert",
    location: "Goa",
    time: "2 hours ago",
    description: "Heavy rain expected in coastal areas. Avoid water activities."
  },
  {
    id: 2,
    type: "traffic",
    severity: "low", 
    title: "Road Closure",
    location: "Mumbai-Pune Highway",
    time: "4 hours ago",
    description: "Construction work causing delays. Alternative routes suggested."
  },
  {
    id: 3,
    type: "security",
    severity: "high",
    title: "Security Advisory",
    location: "Kashmir Region",
    time: "1 day ago",
    description: "Increased security checks. Carry valid ID at all times."
  }
];

export default function Safety() {
  const completedItems = safetyChecklist.filter(item => item.completed).length;
  const completionPercentage = Math.round((completedItems / safetyChecklist.length) * 100);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "destructive";
      case "medium": return "warning";
      case "low": return "secondary";
      default: return "secondary";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "weather": return <Activity className="h-4 w-4" />;
      case "traffic": return <MapPin className="h-4 w-4" />;
      case "security": return <Shield className="h-4 w-4" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto p-6">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">Safety Center</h1>
          <p className="text-muted-foreground">
            Your comprehensive safety monitoring and emergency response hub
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Safety Dashboard */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Safety Status */}
            <Card className="dashboard-card gradient-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Current Safety Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-success mb-2">SAFE</div>
                    <p className="text-sm text-muted-foreground">Overall Status</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-2">Mumbai</div>
                    <p className="text-sm text-muted-foreground">Current Location</p>
                    <Badge variant="default" className="mt-1">
                      <MapPin className="h-3 w-3 mr-1" />
                      Verified Safe Zone
                    </Badge>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold text-warning mb-2">85/100</div>
                    <p className="text-sm text-muted-foreground">Safety Score</p>
                    <Progress value={85} className="mt-2" />
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-success/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="font-medium text-sm">All Systems Active</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Location sharing enabled • Guardian Angel connected • Emergency contacts updated
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Emergency SOS */}
            <Card className="dashboard-card border-destructive">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                  <Zap className="h-5 w-5" />
                  Emergency Response
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <p className="text-sm text-muted-foreground">
                    In case of emergency, press the button below to alert all emergency contacts and services
                  </p>
                  
                  <Button className="sos-button w-full h-16 text-lg font-bold">
                    <Zap className="h-6 w-6 mr-3" />
                    EMERGENCY SOS
                  </Button>
                  
                  <p className="text-xs text-muted-foreground">
                    Long press for 3 seconds or double-tap to activate
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    Share Location
                  </Button>
                  <Button variant="outline" size="sm">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Guardian
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Safety Checklist */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5" />
                    Safety Checklist
                  </span>
                  <Badge variant="secondary">
                    {completedItems}/{safetyChecklist.length} Complete
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span>Completion Progress</span>
                    <span>{completionPercentage}%</span>
                  </div>
                  <Progress value={completionPercentage} />
                </div>
                
                <div className="space-y-3">
                  {safetyChecklist.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        item.completed 
                          ? 'bg-success border-success text-success-foreground' 
                          : 'border-muted-foreground'
                      }`}>
                        {item.completed && <CheckCircle className="h-3 w-3" />}
                      </div>
                      
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${
                          item.completed ? 'text-muted-foreground line-through' : ''
                        }`}>
                          {item.item}
                        </p>
                        <Badge variant="outline" className="text-xs mt-1">
                          {item.category}
                        </Badge>
                      </div>
                      
                      {!item.completed && (
                        <Button variant="outline" size="sm">
                          Complete
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Safety Alerts */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Recent Safety Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-start gap-3 p-4 border rounded-lg">
                      <div className={`p-2 rounded-full bg-${getSeverityColor(alert.severity)}/20`}>
                        {getTypeIcon(alert.type)}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-sm">{alert.title}</h4>
                          <Badge variant={getSeverityColor(alert.severity) as any}>
                            {alert.severity}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                          <MapPin className="h-3 w-3" />
                          <span>{alert.location}</span>
                          <span>•</span>
                          <Clock className="h-3 w-3" />
                          <span>{alert.time}</span>
                        </div>
                        
                        <p className="text-sm text-muted-foreground">{alert.description}</p>
                      </div>
                      
                      <Button variant="outline" size="sm">
                        Details
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Emergency Contacts Sidebar */}
          <div className="space-y-6">
            {/* Emergency Contacts */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-destructive" />
                  Emergency Contacts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {emergencyContacts.map((contact, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium text-sm">{contact.name}</h4>
                        <p className="text-xs text-muted-foreground">
                          Response: {contact.responseTime}
                        </p>
                      </div>
                      
                      <Button variant="outline" size="sm" className="text-destructive">
                        <Phone className="h-3 w-3 mr-1" />
                        {contact.number}
                      </Button>
                    </div>
                  ))}
                </div>
                
                <Button variant="outline" className="w-full mt-4">
                  Add Personal Contact
                </Button>
              </CardContent>
            </Card>

            {/* Guardian Angel Status */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Guardian Angel
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-muted rounded-full mx-auto flex items-center justify-center">
                    <Shield className="h-8 w-8 text-muted-foreground" />
                  </div>
                  
                  <div>
                    <h3 className="font-semibold">Arjun Patel</h3>
                    <p className="text-sm text-muted-foreground">Local Guardian • Mumbai</p>
                    <Badge variant="default" className="mt-1">
                      <Activity className="h-3 w-3 mr-1" />
                      Available
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" size="sm">
                      <Phone className="h-3 w-3 mr-1" />
                      Call
                    </Button>
                    <Button variant="outline" size="sm">
                      <Heart className="h-3 w-3 mr-1" />
                      Message
                    </Button>
                  </div>
                  
                  <p className="text-xs text-muted-foreground">
                    Response time: under 5 minutes • Rating: 4.9/5
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Safety Score Breakdown */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Safety Score Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { label: "Location Safety", score: 92, color: "success" },
                    { label: "Weather Conditions", score: 78, color: "warning" },
                    { label: "Community Rating", score: 88, color: "success" },
                    { label: "Emergency Readiness", score: 85, color: "success" }
                  ].map((item, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>{item.label}</span>
                        <span className={`font-medium text-${item.color}`}>{item.score}/100</span>
                      </div>
                      <Progress value={item.score} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}