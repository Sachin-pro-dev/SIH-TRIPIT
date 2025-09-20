import { useAccount, useConnect } from "wagmi";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Shield, CheckCircle, Globe, Wallet, Mail, Lock } from "lucide-react";
import { useEffect, useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const { isConnected } = useAccount();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (isConnected) {
      navigate("/role-selection");
    }
  }, [isConnected, navigate]);

  const handleGoogleLogin = () => {
    // Placeholder for Google login implementation
    console.log("Google login clicked");
  };

  const handleEmailLogin = () => {
    // Placeholder for email login implementation
    console.log("Email login clicked", { email, password });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-accent/5"></div>
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl"></div>
      
      <div className="w-full max-w-md relative z-10">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="mx-auto mb-6 w-20 h-20 flex items-center justify-center glass-card border-primary/20">
            <Shield className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
            TripIt SafeGuard
          </h1>
          <p className="text-muted-foreground text-lg">
            Secure your travels with blockchain-verified identity
          </p>
        </div>

        {/* Main login card */}
        <div className="glass-card animate-slide-up border-white/20 backdrop-blur-xl bg-white/5 p-8 rounded-2xl shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold mb-2 text-white">Welcome Back</h2>
            <p className="text-white/70">
              Sign in to your account
            </p>
          </div>

          <div className="space-y-6">
            {/* Email/Password Form */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white/90 text-sm font-medium">
                  Email (optional)
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-12 glass-card border-white/20 bg-white/10 text-white placeholder:text-white/50 focus:border-white/40 focus:bg-white/15"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-white/90 text-sm font-medium">
                  Password (optional)
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 h-12 glass-card border-white/20 bg-white/10 text-white placeholder:text-white/50 focus:border-white/40 focus:bg-white/15"
                  />
                </div>
              </div>

              <Button 
                onClick={handleEmailLogin}
                className="w-full h-12 bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/30 transition-all duration-300"
                variant="outline"
              >
                Sign In
              </Button>
            </div>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/20"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-black/50 px-3 text-white/70">Or continue with</span>
              </div>
            </div>

            {/* Social Login Options */}
            <div className="space-y-4">
              {/* Google login */}
              <Button 
                onClick={handleGoogleLogin}
                variant="outline" 
                size="lg" 
                className="w-full h-12 glass-card border-white/20 bg-white/10 hover:bg-white/20 text-white hover:border-white/30 transition-all duration-300"
              >
                <svg className="h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </Button>

              {/* Wallet connection */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium text-white/70">
                  <Wallet className="h-4 w-4" />
                  <span>Web3 Authentication</span>
                </div>
                <div className="flex justify-center [&>div]:w-full [&_button]:w-full [&_button]:h-12 [&_button]:border [&_button]:border-white/20 [&_button]:bg-white/10 [&_button]:text-white">
                  <ConnectButton />
                </div>
              </div>
            </div>

            {/* Privacy notice */}
            <div className="text-center pt-4">
              <p className="text-xs text-white/60">
                By signing in, you agree to our{" "}
                <a href="#" className="underline hover:text-white/80 transition-colors">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="underline hover:text-white/80 transition-colors">
                  Privacy Policy
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Features preview */}
        <div className="mt-8 text-center space-y-6 animate-fade-in">
          <h3 className="font-semibold text-white/90">Why choose TripIt SafeGuard?</h3>
          <div className="grid grid-cols-1 gap-4">
            <div className="glass-card bg-white/5 border-white/20 p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/20 rounded-lg border border-green-500/30">
                  <Shield className="h-5 w-5 text-green-400" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-sm text-white">Blockchain Security</p>
                  <p className="text-xs text-white/60">Decentralized identity verification</p>
                </div>
              </div>
            </div>
            <div className="glass-card bg-white/5 border-white/20 p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-500/30">
                  <Globe className="h-5 w-5 text-blue-400" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-sm text-white">AI-Powered Safety</p>
                  <p className="text-xs text-white/60">Real-time travel assistance</p>
                </div>
              </div>
            </div>
            <div className="glass-card bg-white/5 border-white/20 p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-500/20 rounded-lg border border-yellow-500/30">
                  <CheckCircle className="h-5 w-5 text-yellow-400" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-sm text-white">Emergency Network</p>
                  <p className="text-xs text-white/60">24/7 support when you need it</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Language selector */}
        <div className="mt-8 text-center">
          <Button variant="ghost" size="sm" className="text-white/60 hover:bg-white/10 hover:text-white/80 transition-colors border border-white/20">
            <Globe className="h-4 w-4 mr-2" />
            English (US)
          </Button>
        </div>
      </div>
    </div>
  );
}