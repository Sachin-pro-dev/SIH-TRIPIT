import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Navigation } from "@/components/Navigation";
import {
  Bot,
  Send,
  Mic,
  AlertTriangle,
  MapPin,
  Shield,
  Globe,
  MessageCircle,
  User,
  Zap,
  MicOff,
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  type?: "emergency" | "safety" | "travel" | "general";
}

const quickActions = [
  { label: "Emergency Help", icon: AlertTriangle, type: "emergency" },
  { label: "Travel Planning", icon: MapPin, type: "travel" },
  { label: "Safety Advice", icon: Shield, type: "safety" },
  { label: "Local Info", icon: Globe, type: "general" },
];

const sampleMessages: Message[] = [
  {
    id: "1",
    content: "Hello! I'm your AI travel safety assistant. I'm here to help you with travel planning, safety advice, emergency support, and any questions about using TripIt SafeGuard. How can I assist you today?",
    sender: "ai",
    timestamp: new Date(Date.now() - 300000),
    type: "general",
  },
];

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>(sampleMessages);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (content: string, type?: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      sender: "user",
      timestamp: new Date(),
      type: type as any,
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: generateAIResponse(content, type),
        sender: "ai",
        timestamp: new Date(),
        type: type as any,
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const generateAIResponse = (userInput: string, type?: string) => {
    const responses = {
      emergency: "I understand this might be an emergency situation. I'm here to help. Please tell me more about your current situation and location so I can provide the most appropriate assistance. If this is a life-threatening emergency, please also contact local emergency services immediately.",
      travel: "I'd be happy to help you plan your trip! Could you tell me more about your destination, travel dates, and what type of experience you're looking for? I can provide recommendations for safe accommodations, local attractions, and cultural guidance.",
      safety: "Safety is our top priority. Based on your current location and travel plans, I can provide specific safety recommendations. What particular safety concerns do you have? I can help with everything from local crime statistics to weather alerts and emergency protocols.",
      general: "I'm here to help with any questions about your travels or using the TripIt SafeGuard platform. Feel free to ask me about local information, platform features, or anything else you need assistance with.",
    };

    return responses[type as keyof typeof responses] || 
           "Thank you for your message. I'm processing your request and will provide you with helpful information shortly. Is there anything specific you'd like me to focus on?";
  };

  const handleQuickAction = (action: typeof quickActions[0]) => {
    const prompts = {
      emergency: "I need emergency assistance. What should I do?",
      travel: "Help me plan a safe trip",
      safety: "What safety precautions should I take for my current location?",
      general: "Tell me about local customs and information",
    };
    
    sendMessage(prompts[action.type as keyof typeof prompts], action.type);
  };

  const handleVoiceInput = () => {
    setIsListening(!isListening);
    // Voice input implementation would go here
    setTimeout(() => setIsListening(false), 3000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputText);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto p-6 max-w-4xl">
        <div className="flex flex-col h-[calc(100vh-8rem)]">
          {/* Header */}
          <div className="mb-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-2">
              <div className="border border-border rounded-lg p-2">
                <Bot className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">AI Travel Assistant</h1>
                <p className="text-muted-foreground">
                  Your intelligent companion for safe travels
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-2 mt-4">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Button
                    key={action.label}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickAction(action)}
                    className="flex items-center gap-2"
                  >
                    <Icon className="h-4 w-4" />
                    {action.label}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Messages Area */}
          <Card className="flex-1 flex flex-col border border-border">
            <CardContent className="flex-1 flex flex-col p-0">
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.sender === "user" ? "justify-end" : "justify-start"
                      } animate-fade-in`}
                    >
                      <div
                        className={`max-w-[80%] flex gap-3 ${
                          message.sender === "user" ? "flex-row-reverse" : "flex-row"
                        }`}
                      >
                        {/* Avatar */}
                        <div className="flex-shrink-0">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            message.sender === "user" 
                              ? "bg-primary text-primary-foreground" 
                              : "bg-accent"
                          }`}>
                            {message.sender === "user" ? (
                              <User className="h-4 w-4" />
                            ) : (
                              <Bot className="h-4 w-4" />
                            )}
                          </div>
                        </div>

                        {/* Message */}
                        <div className={`space-y-1 ${
                          message.sender === "user" ? "text-right" : "text-left"
                        }`}>
                          <div className={`inline-block p-3 rounded-lg ${
                            message.sender === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-accent text-accent-foreground"
                          }`}>
                            <p className="text-sm whitespace-pre-wrap">
                              {message.content}
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>
                              {message.timestamp.toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                            {message.type && message.type !== "general" && (
                              <Badge variant="secondary" className="text-xs">
                                {message.type}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Typing indicator */}
                  {isTyping && (
                    <div className="flex justify-start animate-fade-in">
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                          <Bot className="h-4 w-4" />
                        </div>
                        <div className="bg-accent text-accent-foreground p-3 rounded-lg">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"></div>
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse" style={{ animationDelay: "0.2s" }}></div>
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse" style={{ animationDelay: "0.4s" }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Input Area */}
              <div className="border-t border-border p-4">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Textarea
                      ref={textareaRef}
                      placeholder="Ask me about travel safety, planning, emergencies, or anything else..."
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="min-h-[44px] max-h-32 resize-none pr-12"
                      rows={1}
                    />
                    
                    {/* Character count */}
                    <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">
                      {inputText.length}/1000
                    </div>
                  </div>

                  {/* Voice input button */}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleVoiceInput}
                    className={`px-3 ${isListening ? "bg-destructive text-destructive-foreground" : ""}`}
                  >
                    {isListening ? (
                      <MicOff className="h-4 w-4" />
                    ) : (
                      <Mic className="h-4 w-4" />
                    )}
                  </Button>

                  {/* Send button */}
                  <Button
                    onClick={() => sendMessage(inputText)}
                    disabled={!inputText.trim() || isTyping}
                    size="sm"
                    className="px-3"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>

                {/* Emergency escalation */}
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    For immediate emergencies, use the SOS button or contact local authorities
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-emergency border-emergency hover:bg-emergency hover:text-emergency-foreground"
                  >
                    <Zap className="h-3 w-3 mr-1" />
                    Emergency Escalation
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}