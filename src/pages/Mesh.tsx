import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Wifi, 
  WifiOff, 
  Users, 
  MessageCircle, 
  Battery, 
  Signal,
  Smartphone,
  Radio,
  Shield,
  Zap,
  Clock,
  AlertTriangle
} from "lucide-react";

const connectedNodes = [
  { id: "node-1", name: "Sarah's Phone", distance: "15m", signalStrength: 85, battery: 67, lastSeen: "2 min ago" },
  { id: "node-2", name: "Rajesh's Phone", distance: "32m", signalStrength: 72, battery: 89, lastSeen: "5 min ago" },
  { id: "node-3", name: "Local Hub-1", distance: "45m", signalStrength: 58, battery: 95, lastSeen: "1 min ago" },
  { id: "node-4", name: "Emergency Relay", distance: "67m", signalStrength: 43, battery: 78, lastSeen: "3 min ago" },
];

const messageQueue = [
  { id: 1, to: "Sarah's Phone", message: "Are you safe? Weather is getting worse.", status: "delivered", time: "2 min ago" },
  { id: 2, to: "Emergency Relay", message: "Need assistance at current location", status: "pending", time: "5 min ago" },
  { id: 3, to: "Rajesh's Phone", message: "Found safe shelter, sharing coordinates", status: "delivered", time: "8 min ago" },
];

export default function Mesh() {
  const [isEnabled, setIsEnabled] = useState(true);
  const [newMessage, setNewMessage] = useState("");
  const [selectedNode, setSelectedNode] = useState("");

  const getSignalColor = (strength: number) => {
    if (strength >= 70) return "text-success";
    if (strength >= 40) return "text-warning";
    return "text-destructive";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered": return "success";
      case "pending": return "warning";
      case "failed": return "destructive";
      default: return "secondary";
    }
  };

  const sendMessage = () => {
    if (newMessage.trim() && selectedNode) {
      setNewMessage("");
      setSelectedNode("");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto p-6">
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
          <div className="border border-border rounded-lg p-3">
            <Radio className="h-6 w-6 text-primary" />
          </div>
            <div>
              <h1 className="text-3xl font-bold">BitChat Mesh Network</h1>
              <p className="text-muted-foreground">
                Decentralized peer-to-peer communication • No internet required
              </p>
            </div>
          </div>
        </div>

        {/* About BitChat */}
        <Card className="dashboard-card mb-6 border border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              About BitChat
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm">
              <p>
                <strong>BitChat</strong> is a decentralized peer-to-peer messaging application that operates over bluetooth mesh networks. 
                No internet required, no servers, no phone numbers.
              </p>
              
              <p>
                Traditional messaging apps depend on centralized infrastructure that can be monitored, censored, or disabled. 
                BitChat creates ad-hoc communication networks using only the devices present in physical proximity. 
                Each device acts as both client and server, automatically discovering peers and relaying messages across 
                multiple hops to extend the network's reach.
              </p>
              
              <p>
                This approach provides <strong>surveillance resistance</strong> - the network remains functional during internet outages, 
                natural disasters, protests, or in regions with limited connectivity.
              </p>
              
              <div className="flex gap-2 mt-4">
                <Badge variant="secondary">No Internet Required</Badge>
                <Badge variant="secondary">Peer-to-Peer</Badge>
                <Badge variant="secondary">Surveillance Resistant</Badge>
                <Badge variant="secondary">Disaster Proof</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Network Status & Controls */}
          <div className="lg:col-span-2 space-y-6">
            {/* Network Status */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    {isEnabled ? <Wifi className="h-5 w-5 text-success" /> : <WifiOff className="h-5 w-5 text-destructive" />}
                    Mesh Network Status
                  </span>
                  <Button
                    variant={isEnabled ? "destructive" : "default"}
                    size="sm"
                    onClick={() => setIsEnabled(!isEnabled)}
                  >
                    {isEnabled ? "Disable" : "Enable"}
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  <div className="text-center">
                    <div className={`text-2xl font-bold mb-2 ${isEnabled ? 'text-success' : 'text-destructive'}`}>
                      {isEnabled ? 'ACTIVE' : 'DISABLED'}
                    </div>
                    <p className="text-sm text-muted-foreground">Network Status</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-2">{connectedNodes.length}</div>
                    <p className="text-sm text-muted-foreground">Connected Nodes</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold text-warning mb-2">150m</div>
                    <p className="text-sm text-muted-foreground">Network Range</p>
                  </div>
                </div>
                
                {isEnabled && (
                  <div className="mt-6 p-4 bg-success/20 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Radio className="h-4 w-4 text-success" />
                      <span className="font-medium text-sm">Mesh Network Active</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Broadcasting on all available frequencies • Auto-discovering peers • Ready for emergency communication
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Connected Nodes */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Connected Nodes ({connectedNodes.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {connectedNodes.map((node) => (
                    <div key={node.id} className="flex items-center gap-4 p-4 border rounded-lg mesh-glow">
                      <div className="p-2 bg-primary/20 rounded-full">
                        <Smartphone className="h-4 w-4 text-primary" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm">{node.name}</span>
                          <Badge variant="outline" className="text-xs">
                            {node.distance}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Signal className={`h-3 w-3 ${getSignalColor(node.signalStrength)}`} />
                            <span>{node.signalStrength}%</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Battery className="h-3 w-3" />
                            <span>{node.battery}%</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{node.lastSeen}</span>
                          </div>
                        </div>
                      </div>
                      
                      <Button variant="outline" size="sm">
                        Message
                      </Button>
                    </div>
                  ))}
                  
                  {connectedNodes.length === 0 && (
                    <div className="text-center py-8">
                      <WifiOff className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No nodes detected in range</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Move closer to other devices or enable mesh networking to discover peers
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Message Queue */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Message Queue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {messageQueue.map((msg) => (
                    <div key={msg.id} className="flex items-start gap-3 p-3 border rounded-lg">
                      <div className="p-2 bg-accent rounded-full">
                        <MessageCircle className="h-3 w-3" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm">To: {msg.to}</span>
                          <Badge variant={getStatusColor(msg.status) as any} className="text-xs">
                            {msg.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{msg.message}</p>
                        <p className="text-xs text-muted-foreground">{msg.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Controls & Emergency */}
          <div className="space-y-6">
            {/* Send Message */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Send Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Recipient</label>
                    <select
                      className="w-full p-2 border rounded-lg bg-background"
                      value={selectedNode}
                      onChange={(e) => setSelectedNode(e.target.value)}
                    >
                      <option value="">Select node...</option>
                      {connectedNodes.map((node) => (
                        <option key={node.id} value={node.name}>
                          {node.name}
                        </option>
                      ))}
                      <option value="broadcast">Broadcast to All</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Message</label>
                    <Input
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                    />
                  </div>
                  
                  <Button 
                    onClick={sendMessage}
                    disabled={!newMessage.trim() || !selectedNode}
                    className="w-full"
                  >
                    Send Message
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Broadcast */}
            <Card className="dashboard-card border-destructive">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                  <Zap className="h-5 w-5" />
                  Emergency Broadcast
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Send emergency alert to all connected nodes in the mesh network
                  </p>
                  
                  <Button className="sos-button w-full h-12">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    EMERGENCY ALERT
                  </Button>
                  
                  <p className="text-xs text-muted-foreground">
                    Includes GPS coordinates and emergency information
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Network Settings */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Radio className="h-5 w-5" />
                  Network Settings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Power Level</label>
                    <Progress value={75} className="mb-2" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Battery Saver</span>
                      <span>Maximum Range</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Discovery Mode</label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <input type="radio" name="discovery" id="aggressive" defaultChecked />
                        <label htmlFor="aggressive" className="text-sm">Aggressive (Fast discovery, higher battery usage)</label>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="radio" name="discovery" id="balanced" />
                        <label htmlFor="balanced" className="text-sm">Balanced (Recommended)</label>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="radio" name="discovery" id="stealth" />
                        <label htmlFor="stealth" className="text-sm">Stealth (Low power, harder to detect)</label>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Auto-relay messages</span>
                      <input type="checkbox" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Store messages offline</span>
                      <input type="checkbox" defaultChecked />
                    </div>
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