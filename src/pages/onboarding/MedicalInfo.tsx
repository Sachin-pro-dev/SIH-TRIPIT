import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Heart, ChevronRight, AlertTriangle } from "lucide-react";

export default function MedicalInfo() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    bloodType: "",
    allergies: "",
    medications: "",
    medicalConditions: "",
    emergencyMedicalInfo: "",
    shareWithEmergencyServices: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/onboarding/emergency");
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="mx-auto mb-4 w-16 h-16 flex items-center justify-center border border-border rounded-lg">
            <Heart className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Medical Information</h1>
          <p className="text-muted-foreground">
            Optional but recommended for emergency situations
          </p>
          
          {/* Progress indicator */}
          <div className="max-w-md mx-auto mt-6">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
              <span>Step 2 of 3</span>
              <span>66% Complete</span>
            </div>
            <Progress value={66} className="h-2" />
          </div>
        </div>

        {/* Form */}
        <Card className="border border-border animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5" />
              Health & Safety Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="bloodType">Blood Type</Label>
                <Input
                  id="bloodType"
                  value={formData.bloodType}
                  onChange={(e) => handleInputChange("bloodType", e.target.value)}
                  placeholder="e.g., A+, B-, O+, AB-"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="allergies">Allergies</Label>
                <Textarea
                  id="allergies"
                  value={formData.allergies}
                  onChange={(e) => handleInputChange("allergies", e.target.value)}
                  placeholder="List any allergies to food, medications, or other substances"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="medications">Current Medications</Label>
                <Textarea
                  id="medications"
                  value={formData.medications}
                  onChange={(e) => handleInputChange("medications", e.target.value)}
                  placeholder="List current medications and dosages"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="medicalConditions">Medical Conditions</Label>
                <Textarea
                  id="medicalConditions"
                  value={formData.medicalConditions}
                  onChange={(e) => handleInputChange("medicalConditions", e.target.value)}
                  placeholder="Any chronic conditions, disabilities, or important medical history"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="emergencyMedicalInfo">Emergency Medical Information</Label>
                <Textarea
                  id="emergencyMedicalInfo"
                  value={formData.emergencyMedicalInfo}
                  onChange={(e) => handleInputChange("emergencyMedicalInfo", e.target.value)}
                  placeholder="Critical information for first responders"
                  rows={2}
                />
              </div>

              {/* Privacy control */}
              <div className="flex items-center justify-between p-4 bg-accent/50 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                  <div>
                    <Label htmlFor="shareWithEmergencyServices" className="font-medium">
                      Share with Emergency Services
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Allow emergency responders to access this information during crises
                    </p>
                  </div>
                </div>
                <Switch
                  id="shareWithEmergencyServices"
                  checked={formData.shareWithEmergencyServices}
                  onCheckedChange={(checked) => handleInputChange("shareWithEmergencyServices", checked)}
                />
              </div>

              <div className="flex justify-between pt-6">
                <Button type="button" variant="outline" onClick={() => navigate("/onboarding/personal")}>
                  Back
                </Button>
                <Button type="submit" className="px-8">
                  <span>Continue</span>
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}