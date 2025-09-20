import { useAccount, useConnect } from "wagmi";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Shield, CheckCircle, Globe } from "lucide-react";
import { useEffect } from "react";

export default function Login() {
  const navigate = useNavigate();
  const { isConnected } = useAccount();

  useEffect(() => {
    if (isConnected) {
      navigate("/role-selection");
    }
  }, [isConnected, navigate]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md relative">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="mx-auto mb-4 w-16 h-16 flex items-center justify-center border border-border rounded-lg">
            <Shield className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-2">TripIt SafeGuard</h1>
          <p className="text-muted-foreground">
            Secure your travels with blockchain-verified identity
          </p>
        </div>

        {/* Main login card */}
        <Card className="animate-slide-up border border-border">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <Shield className="h-5 w-5" />
              Connect Your Wallet
            </CardTitle>
            <CardDescription>
              Connect your wallet to create your secure travel identity
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Security notice */}
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                Your data is encrypted and stored securely on the blockchain. We never store private keys.
              </AlertDescription>
            </Alert>

            {/* Wallet connection */}
            <div className="flex justify-center">
              <ConnectButton />
            </div>

            {/* Privacy notice */}
            <div className="text-center">
              <p className="text-xs text-muted-foreground">
                By connecting, you agree to our{" "}
                <a href="#" className="underline hover:text-foreground">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="underline hover:text-foreground">
                  Privacy Policy
                </a>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Features preview */}
        <div className="mt-8 text-center space-y-4 animate-fade-in">
          <h3 className="font-semibold text-sm">What you get:</h3>
          <div className="grid grid-cols-1 gap-2 text-sm text-muted-foreground">
            <div className="flex items-center justify-center gap-2">
              <Shield className="h-4 w-4 text-success" />
              <span>Blockchain-verified travel identity</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Globe className="h-4 w-4 text-success" />
              <span>AI-powered safety assistance</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>Emergency response network</span>
            </div>
          </div>
        </div>

        {/* Language selector */}
        <div className="mt-6 text-center">
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <Globe className="h-4 w-4 mr-2" />
            English (US)
          </Button>
        </div>
      </div>
    </div>
  );
}