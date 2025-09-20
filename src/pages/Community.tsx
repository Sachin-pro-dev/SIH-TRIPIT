import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Users, 
  MessageCircle, 
  Heart, 
  Share, 
  MapPin, 
  Star, 
  Shield, 
  Camera,
  Filter,
  TrendingUp,
  AlertTriangle
} from "lucide-react";

const posts = [
  {
    id: 1,
    user: "Sarah K.",
    avatar: "SK",
    verified: true,
    rating: 4.9,
    location: "Goa, India",
    time: "2 hours ago",
    content: "Just had an amazing experience at Anjuna Beach! The new safety patrol system is working great. Met some wonderful people and felt completely secure even during late evening walks. Highly recommend this spot for solo female travelers! 🏖️✨",
    image: "/placeholder.svg",
    likes: 24,
    comments: 8,
    shares: 3,
    safetyScore: 92,
    tags: ["Beach Safety", "Solo Travel", "Night Safety"]
  },
  {
    id: 2,
    user: "Rajesh M.",
    avatar: "RM",
    verified: true,
    rating: 4.7,
    location: "Manali, Himachal Pradesh",
    time: "5 hours ago",
    content: "⚠️ IMPORTANT SAFETY ALERT: Heavy snowfall expected in Rohtang Pass area from Dec 20-22. Local authorities advising against travel. Those already in the area should contact nearest guardian angel for assistance. Stay safe everyone! ❄️",
    likes: 156,
    comments: 42,
    shares: 87,
    safetyScore: 45,
    tags: ["Weather Alert", "Road Safety", "Emergency"],
    isAlert: true
  },
  {
    id: 3,
    user: "Priya S.",
    avatar: "PS",
    verified: true,
    rating: 4.8,
    location: "Kerala Backwaters",
    time: "1 day ago",
    content: "Found the most incredible local guide for houseboat tours! Mr. Kumar has been verified by our community and knows all the safe routes. His contact: +91-9876543210. Great rates and prioritizes safety over everything. Booking through TripIt gives additional insurance! 🛶",
    likes: 67,
    comments: 23,
    shares: 34,
    safetyScore: 88,
    tags: ["Local Guide", "Water Safety", "Verified Service"]
  }
];

const guardianAngels = [
  {
    name: "Arjun P.",
    avatar: "AP",
    rating: 4.9,
    location: "Mumbai",
    responseTime: "< 5 min",
    specialties: ["Emergency Response", "Local Navigation", "Language Support"],
    available: true
  },
  {
    name: "Meera K.",
    avatar: "MK",
    rating: 4.8,
    location: "Delhi",
    responseTime: "< 10 min",
    specialties: ["Women Safety", "Medical Assistance", "Tourist Guide"],
    available: true
  },
  {
    name: "David R.",
    avatar: "DR",
    rating: 4.7,
    location: "Bangalore",
    responseTime: "< 15 min",
    specialties: ["Tech Support", "Adventure Sports", "Night Safety"],
    available: false
  }
];

export default function Community() {
  const [newPost, setNewPost] = useState("");
  const [filter, setFilter] = useState("all");

  const handlePost = () => {
    setNewPost("");
  };

  const getSafetyColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto p-6">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">Community</h1>
          <p className="text-muted-foreground">
            Connect with verified travelers and share safety intelligence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create Post */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Share Your Experience
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Textarea
                    placeholder="Share safety tips, route updates, or travel experiences..."
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    rows={3}
                  />
                  
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Camera className="h-4 w-4 mr-2" />
                        Photo
                      </Button>
                      <Button variant="outline" size="sm">
                        <MapPin className="h-4 w-4 mr-2" />
                        Location
                      </Button>
                    </div>
                    
                    <Button onClick={handlePost} disabled={!newPost.trim()}>
                      Post
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Filters */}
            <Card className="dashboard-card">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <div className="flex gap-2">
                    {["all", "safety", "experiences", "alerts"].map((filterType) => (
                      <Button
                        key={filterType}
                        variant={filter === filterType ? "default" : "outline"}
                        size="sm"
                        onClick={() => setFilter(filterType)}
                      >
                        {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Posts Feed */}
            <div className="space-y-6">
              {posts.map((post) => (
                <Card key={post.id} className={`dashboard-card ${post.isAlert ? 'border-warning' : ''}`}>
                  <CardContent className="pt-6">
                    {/* User Header */}
                    <div className="flex items-start gap-3 mb-4">
                      <Avatar>
                        <AvatarFallback>{post.avatar}</AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{post.user}</span>
                          {post.verified && (
                            <Shield className="h-4 w-4 text-success" />
                          )}
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-warning fill-current" />
                            <span className="text-xs">{post.rating}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>{post.location}</span>
                          <span>•</span>
                          <span>{post.time}</span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className={`text-sm font-medium ${getSafetyColor(post.safetyScore)}`}>
                          Safety: {post.safetyScore}/100
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="mb-4">
                      <p className="text-sm mb-3">{post.content}</p>
                      
                      {post.image && (
                        <div className="w-full h-48 bg-muted rounded-lg flex items-center justify-center mb-3">
                          <Camera className="h-8 w-8 text-muted-foreground" />
                        </div>
                      )}
                      
                      <div className="flex gap-2">
                        {post.tags.map((tag, idx) => (
                          <Badge 
                            key={idx} 
                            variant={post.isAlert ? "destructive" : "secondary"}
                            className="text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="flex gap-6">
                        <Button variant="ghost" size="sm" className="flex items-center gap-2">
                          <Heart className="h-4 w-4" />
                          <span>{post.likes}</span>
                        </Button>
                        
                        <Button variant="ghost" size="sm" className="flex items-center gap-2">
                          <MessageCircle className="h-4 w-4" />
                          <span>{post.comments}</span>
                        </Button>
                        
                        <Button variant="ghost" size="sm" className="flex items-center gap-2">
                          <Share className="h-4 w-4" />
                          <span>{post.shares}</span>
                        </Button>
                      </div>
                      
                      {post.isAlert && (
                        <Badge variant="destructive">
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Alert
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Community Stats */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Community Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">15,247</div>
                    <p className="text-sm text-muted-foreground">Active Travelers</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-success">1,856</div>
                      <p className="text-xs text-muted-foreground">Safety Reports</p>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-warning">342</div>
                      <p className="text-xs text-muted-foreground">Guardian Angels</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Guardian Angels */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Guardian Angels Nearby
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {guardianAngels.map((guardian, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 border rounded-lg">
                      <Avatar>
                        <AvatarFallback>{guardian.avatar}</AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm">{guardian.name}</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-warning fill-current" />
                            <span className="text-xs">{guardian.rating}</span>
                          </div>
                          <Badge 
                            variant={guardian.available ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {guardian.available ? "Available" : "Busy"}
                          </Badge>
                        </div>
                        
                        <p className="text-xs text-muted-foreground mb-2">
                          {guardian.location} • Response: {guardian.responseTime}
                        </p>
                        
                        <div className="flex gap-1">
                          {guardian.specialties.slice(0, 2).map((specialty, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <Button 
                        variant="outline" 
                        size="sm"
                        disabled={!guardian.available}
                      >
                        Contact
                      </Button>
                    </div>
                  ))}
                  
                  <Button variant="outline" className="w-full">
                    View All Guardians
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Join Groups */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Join Travel Groups
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Solo Female Travelers", members: 1247, type: "Women Only" },
                    { name: "Budget Backpackers", members: 892, type: "All Welcome" },
                    { name: "Adventure Seekers", members: 634, type: "Sports" }
                  ].map((group, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium text-sm">{group.name}</h4>
                        <p className="text-xs text-muted-foreground">
                          {group.members} members • {group.type}
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        Join
                      </Button>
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