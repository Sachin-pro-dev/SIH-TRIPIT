import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Shield,
  User,
  Building,
  Crown,
  MapPin,
  Heart,
  Star,
  Users,
  ChevronRight,
  CheckCircle,
} from "lucide-react";

const roles = [
  {
    id: "tourist",
    title: "Tourist",
    description: "Explore safely with AI guidance and community support",
    icon: User,
    features: [
      "AI safety monitoring & real-time alerts",
      "Community intelligence & verified reviews",
      "Emergency response & 24/7 support",
      "Verified travel history & reputation building",
    ],
    color: "text-primary",
    popular: true,
  },
  {
    id: "guardian",
    title: "Guardian Angel",
    description: "Earn income by helping fellow travelers stay safe",
    icon: Heart,
    features: [
      "Income generation through safety services",
      "Local expertise & guide opportunities",
      "Emergency response coordination",
      "Community leadership & reputation rewards",
    ],
    color: "text-success",
    popular: false,
  },
  {
    id: "business",
    title: "Business Partner",
    description: "Verify customers and enhance safety standards",
    icon: Building,
    features: [
      "Customer identity verification system",
      "Safety certification programs",
      "Direct booking integration & analytics",
      "Verified review system & reputation management",
    ],
    color: "text-warning",
    popular: false,
  },
  {
    id: "authority",
    title: "Authority/Government",
    description: "Monitor safety and coordinate emergency responses",
    icon: Crown,
    features: [
      "Real-time monitoring dashboards",
      "Emergency coordination & resource management",
      "Compliance monitoring & reporting",
      "Multi-agency collaboration tools",
    ],
    color: "text-destructive",
    popular: false,
  },
];

export default function RoleSelection() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContinue = async () => {
    if (!selectedRole) return;

    setIsSubmitting(true);
    
    // Simulate role selection processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Navigate to personal details form
    navigate("/onboarding/personal");
  };

  const selectedRoleData = roles.find(role => role.id === selectedRole);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Progress header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="mx-auto mb-4 w-16 h-16 flex items-center justify-center border border-border rounded-lg">
            <Shield className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Choose Your Role</h1>
          <p className="text-muted-foreground mb-6">
            Select how you'll participate in the TripIt SafeGuard ecosystem
          </p>
          
          {/* Progress indicator */}
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
              <span>Step 2 of 4</span>
              <span>50% Complete</span>
            </div>
            <Progress value={50} className="h-2" />
          </div>
        </div>

        {/* Role selection */}
        <div className="animate-slide-up">
          <RadioGroup value={selectedRole} onValueChange={setSelectedRole}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {roles.map((role) => {
                const Icon = role.icon;
                const isSelected = selectedRole === role.id;
                
                return (
                  <Card
                    key={role.id}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-medium ${
                      isSelected 
                        ? 'ring-2 ring-primary shadow-medium border-primary' 
                        : 'hover:border-accent'
                    }`}
                    onClick={() => setSelectedRole(role.id)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`border border-border rounded-lg p-2 ${isSelected ? 'opacity-100' : 'opacity-70'}`}>
                            <Icon className={`h-6 w-6 ${role.color}`} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <CardTitle className="text-lg">{role.title}</CardTitle>
                              {role.popular && (
                                <Badge variant="secondary" className="text-xs">
                                  <Star className="h-3 w-3 mr-1" />
                                  Popular
                                </Badge>
                              )}
                            </div>
                            <CardDescription className="text-sm">
                              {role.description}
                            </CardDescription>
                          </div>
                        </div>
                        <RadioGroupItem value={role.id} id={role.id} className="mt-1" />
                      </div>
                    </CardHeader>

                    <CardContent>
                      <div className="space-y-2">
                        {role.features.map((feature, index) => (
                          <div key={index} className="flex items-start gap-2 text-sm">
                            <CheckCircle className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                              isSelected ? 'text-success' : 'text-muted-foreground'
                            }`} />
                            <span className={isSelected ? 'text-foreground' : 'text-muted-foreground'}>
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Role-specific info */}
                      {role.id === 'guardian' && (
                        <div className="mt-4 p-3 bg-accent/50 rounded-lg">
                          <p className="text-xs text-muted-foreground">
                            💰 Earn ₹500-2000 per assistance session based on complexity and duration
                          </p>
                        </div>
                      )}

                      {role.id === 'business' && (
                        <div className="mt-4 p-3 bg-accent/50 rounded-lg">
                          <p className="text-xs text-muted-foreground">
                            📊 Reduce customer verification costs by 60% with blockchain identity
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </RadioGroup>

          {/* Selection details */}
          {selectedRoleData && (
            <Card className="mt-6 border border-border animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  You've selected: {selectedRoleData.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Great choice! As a {selectedRoleData.title.toLowerCase()}, you'll have access to all the features 
                  listed above. You can always upgrade or change your role later from your profile settings.
                </p>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>Available globally</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Shield className="h-4 w-4" />
                    <span>Blockchain verified</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4" />
                    <span>Community driven</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Continue button */}
          <div className="flex justify-center mt-8">
            <Button
              onClick={handleContinue}
              disabled={!selectedRole || isSubmitting}
              size="lg"
              className="px-8"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full"></div>
                  <span>Processing...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span>Continue</span>
                  <ChevronRight className="h-4 w-4" />
                </div>
              )}
            </Button>
          </div>

          {/* Help text */}
          <div className="text-center mt-6">
            <p className="text-xs text-muted-foreground">
              Need help choosing? Check out our{" "}
              <a href="#" className="underline hover:text-foreground">
                role comparison guide
              </a>{" "}
              or{" "}
              <a href="#" className="underline hover:text-foreground">
                contact support
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}