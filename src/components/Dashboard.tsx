import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  GraduationCap, 
  BookOpen, 
  Clock, 
  Users, 
  LogOut, 
  ChevronDown,
  User,
  Settings
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DashboardProps {
  userRole: 'faculty' | 'student' | 'staff';
  onLogout: () => void;
}

export default function Dashboard({ userRole, onLogout }: DashboardProps) {
  const [userEmail] = useState("user@mbaschool.edu");
  const [userName] = useState(
    userRole === 'faculty' ? "Dr. John Smith" : 
    userRole === 'staff' ? "Sarah Wilson" : 
    "Jane Doe"
  );

  const apps = [
    {
      id: 'moodle',
      name: 'Learning Management',
      description: 
        userRole === 'faculty' ? 'Manage courses and student progress' : 
        userRole === 'staff' ? 'Course administration and oversight' : 
        'Access course materials and assignments',
      icon: BookOpen,
      color: 'from-mba-navy to-mba-navy-light',
      href: 'https://moodle.mbaschool.edu',
      available: true
    },
    {
      id: 'timesheet',
      name: 'Time Management',
      description: 
        userRole === 'faculty' ? 'Track teaching and research hours' : 
        userRole === 'staff' ? 'Administrative time tracking' : 
        'Log study and project hours',
      icon: Clock,
      color: 'from-mba-success to-emerald-500',
      href: 'https://timesheet.mbaschool.edu',
      available: true
    },
    {
      id: 'attendance',
      name: 'Attendance System',
      description: 
        userRole === 'faculty' ? 'Monitor and record attendance' : 
        userRole === 'staff' ? 'Attendance administration' : 
        'View attendance records',
      icon: Users,
      color: 'from-mba-gold to-mba-gold-light',
      href: 'https://attendance.mbaschool.edu',
      available: true
    }
  ];

  const handleAppClick = (app: typeof apps[0]) => {
    if (app.available) {
      window.open(app.href, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-gradient-primary rounded-xl">
                <GraduationCap className="h-7 w-7 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">MBA Business School</h1>
                <p className="text-sm text-muted-foreground capitalize">{userRole} Portal</p>
              </div>
            </div>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-3 h-auto p-2">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-foreground">{userName}</p>
                    <p className="text-xs text-muted-foreground">{userEmail}</p>
                  </div>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                      {userName.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="flex items-center space-x-2 p-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                      {userName.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{userName}</p>
                    <p className="text-xs text-muted-foreground">{userEmail}</p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout} className="text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-10">
            <h2 className="text-3xl font-bold text-foreground mb-3 tracking-tight">
              Welcome back, {userName.split(' ')[userRole === 'faculty' ? 1 : 0]}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {userRole === 'faculty' 
                ? 'Access your teaching tools and monitor student progress through our integrated academic platform.' 
                : userRole === 'staff'
                ? 'Manage institutional operations and access administrative tools through our comprehensive portal.'
                : 'Continue your MBA journey with access to courses, resources, and academic tracking tools.'
              }
            </p>
        </div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {apps.map((app) => {
            const IconComponent = app.icon;
            return (
              <Card 
                key={app.id}
                className="group cursor-pointer transition-all duration-300 hover:shadow-app-card hover:-translate-y-1 border-border bg-card animate-fade-in"
                onClick={() => handleAppClick(app)}
              >
                <CardContent className="p-8">
                  <div className="flex flex-col items-center text-center space-y-6">
                    {/* App Icon */}
                    <div className={`p-5 rounded-2xl bg-gradient-to-br ${app.color} shadow-app-card group-hover:scale-105 transition-transform duration-300`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    
                    {/* App Info */}
                    <div className="space-y-3">
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-mba-navy transition-colors">
                        {app.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {app.description}
                      </p>
                    </div>
                    
                    {/* Status */}
                    <div className="flex items-center space-x-2 pt-2">
                      <div className="h-2 w-2 bg-mba-success rounded-full animate-pulse"></div>
                      <span className="text-xs text-mba-success font-medium uppercase tracking-wide">Online</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

      </main>
    </div>
  );
}