import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { GraduationCap, Mail, Lock, User, Users, Settings, ArrowLeft } from "lucide-react";

interface LoginProps {
  onLogin: (role: 'faculty' | 'student' | 'staff') => void;
}

type UserRole = 'faculty' | 'student' | 'staff';

export default function Login({ onLogin }: LoginProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (selectedRole) {
      // This will connect to Supabase authentication
      onLogin(selectedRole);
    }
  };

  const handleBackToRoleSelection = () => {
    setSelectedRole(null);
    setEmail("");
    setPassword("");
  };

  const roleOptions = [
    {
      id: 'faculty' as UserRole,
      name: 'Faculty',
      description: 'Professors and instructors',
      icon: User,
      gradient: 'from-mba-navy to-mba-navy-light',
      bgClass: 'bg-mba-navy/5',
      borderClass: 'border-mba-navy/10 hover:border-mba-navy/25'
    },
    {
      id: 'student' as UserRole,
      name: 'Student',
      description: 'MBA program students',
      icon: GraduationCap,
      gradient: 'from-mba-success to-emerald-500',
      bgClass: 'bg-mba-success/5',
      borderClass: 'border-mba-success/10 hover:border-mba-success/25'
    },
    {
      id: 'staff' as UserRole,
      name: 'Administrative Staff',
      description: 'Administrative personnel',
      icon: Settings,
      gradient: 'from-mba-gold to-mba-gold-light',
      bgClass: 'bg-mba-gold/5',
      borderClass: 'border-mba-gold/10 hover:border-mba-gold/25'
    }
  ];

  const currentRole = roleOptions.find(role => role.id === selectedRole);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8 animate-fade-in">
        {/* Logo and Title */}
        <div className="text-center space-y-6 animate-slide-up">
          <div className="flex justify-center">
            <div className="p-5 bg-gradient-primary rounded-2xl shadow-elegant">
              <GraduationCap className="h-14 w-14 text-primary-foreground" />
            </div>
          </div>
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-3 tracking-tight">MBA Business School</h1>
            <h2 className="text-2xl font-semibold text-mba-navy mb-2">Academic Portal</h2>
            <p className="text-muted-foreground text-lg">
              {selectedRole ? 'Sign in to your account' : 'Choose your role to access the portal'}
            </p>
          </div>
        </div>

        {!selectedRole ? (
          /* Role Selection Screen */
          <Card className="shadow-elegant border-border bg-card backdrop-blur-xl animate-scale-in">
            <CardHeader className="space-y-3 text-center pb-6">
              <CardTitle className="text-2xl font-semibold text-foreground">Welcome to the Academic Portal</CardTitle>
              <CardDescription className="text-base">
                Please select your role to access the appropriate dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {roleOptions.map((role) => {
                const IconComponent = role.icon;
                return (
                  <Button
                    key={role.id}
                    variant="outline"
                    className={`w-full h-24 flex items-center justify-start space-x-6 p-6 text-left transition-all duration-300 hover:shadow-app-card hover:-translate-y-1 ${role.borderClass} ${role.bgClass} group`}
                    onClick={() => setSelectedRole(role.id)}
                  >
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${role.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground">{role.name}</h3>
                      <p className="text-sm text-muted-foreground">{role.description}</p>
                    </div>
                  </Button>
                );
              })}
            </CardContent>
          </Card>
        ) : (
          /* Login Form Screen */
          <Card className="shadow-elegant border-border bg-card backdrop-blur-xl animate-scale-in">
            <CardHeader className="space-y-1">
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleBackToRoleSelection}
                  className="h-8 w-8 p-0"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div className="flex items-center space-x-2">
                  {currentRole && (
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${currentRole.gradient}`}>
                      <currentRole.icon className="h-4 w-4 text-white" />
                    </div>
                  )}
                  <div>
                    <CardTitle className="text-xl">Sign in as {currentRole?.name}</CardTitle>
                    <CardDescription className="text-sm">
                      {currentRole?.description}
                    </CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* SSO Buttons */}
              <div className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full h-12 text-base font-medium border-border bg-background hover:bg-secondary transition-all duration-300"
                  onClick={() => {/* SSO with Google - needs Supabase */}}
                >
                  <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continue with Google
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full h-12 text-base font-medium border-border bg-background hover:bg-secondary transition-all duration-300"
                  onClick={() => {/* SSO with Microsoft - needs Supabase */}}
                >
                  <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zM24 11.4H12.6V0H24v11.4z"/>
                  </svg>
                  Continue with Microsoft
                </Button>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator className="w-full" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or sign in with email</span>
                </div>
              </div>

              {/* Email/Password Form */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 bg-background border-border focus:border-primary transition-all duration-300"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 bg-background border-border focus:border-primary transition-all duration-300"
                    />
                  </div>
                </div>
              </div>

              <Button
                onClick={handleLogin}
                className={`w-full h-12 text-base font-medium bg-gradient-to-r ${currentRole?.gradient} text-white border-0 hover:opacity-90 transition-all duration-300 shadow-lg`}
              >
                Sign in as {currentRole?.name}
              </Button>

              <div className="text-center text-sm text-muted-foreground">
                Need help? Contact{" "}
                <a href="mailto:support@mbaschool.edu" className="text-primary hover:underline">
                  support@mbaschool.edu
                </a>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}