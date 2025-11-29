import { X, Mail, Phone, Calendar, TrendingUp, Briefcase, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Employee {
  id: string;
  name: string;
  email: string;
  age: number;
  class: string;
  subjects: string[];
  attendance: number;
  department: string;
  position: string;
  phone: string;
  hire_date: string;
}

interface EmployeeDetailProps {
  employee: Employee | null;
  open: boolean;
  onClose: () => void;
}

export const EmployeeDetail = ({ employee, open, onClose }: EmployeeDetailProps) => {
  if (!employee) return null;

  const getAttendanceColor = (attendance: number) => {
    if (attendance >= 95) return "text-accent";
    if (attendance >= 85) return "text-warning";
    return "text-destructive";
  };

  const getClassVariant = (classLevel: string) => {
    switch (classLevel) {
      case "Senior": return "bg-primary/10 text-primary border-primary/20";
      case "Mid": return "bg-accent/10 text-accent border-accent/20";
      case "Junior": return "bg-muted text-muted-foreground border-border";
      default: return "bg-muted text-muted-foreground border-border";
    }
  };

  const yearsOfService = Math.floor(
    (new Date().getTime() - new Date(employee.hire_date).getTime()) / (1000 * 60 * 60 * 24 * 365)
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="sr-only">Employee Details</DialogTitle>
        </DialogHeader>

        {/* Header with gradient */}
        <div className="relative -mx-6 -mt-6 mb-6">
          <div className="h-32 bg-gradient-to-br from-primary via-primary/90 to-accent relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
          </div>

          {/* Avatar */}
          <div className="absolute -bottom-12 left-6">
            <div className="h-24 w-24 rounded-full bg-card border-4 border-card flex items-center justify-center text-3xl font-bold bg-gradient-to-br from-accent to-accent/80 text-white shadow-xl">
              {employee.name.split(' ').map(n => n[0]).join('')}
            </div>
          </div>

          {/* Close button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-4 right-4 h-8 w-8 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-6 pt-8">
          {/* Name and Title */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-1">{employee.name}</h2>
            <p className="text-lg text-muted-foreground">{employee.position}</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-muted/50 border border-border">
              <p className="text-xs font-medium text-muted-foreground mb-1">Department</p>
              <p className="text-lg font-semibold text-foreground">{employee.department}</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50 border border-border">
              <p className="text-xs font-medium text-muted-foreground mb-1">Experience Level</p>
              <Badge variant="outline" className={cn("text-sm border", getClassVariant(employee.class))}>
                {employee.class}
              </Badge>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium text-foreground">{employee.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-sm font-medium text-foreground">{employee.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Employment Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Employment Details</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="h-4 w-4 text-accent" />
                  <p className="text-xs text-muted-foreground">Hire Date</p>
                </div>
                <p className="text-sm font-medium text-foreground">
                  {new Date(employee.hire_date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-4 w-4 text-accent" />
                  <p className="text-xs text-muted-foreground">Years of Service</p>
                </div>
                <p className="text-sm font-medium text-foreground">
                  {yearsOfService} {yearsOfService === 1 ? 'year' : 'years'}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <Briefcase className="h-4 w-4 text-accent" />
                  <p className="text-xs text-muted-foreground">Age</p>
                </div>
                <p className="text-sm font-medium text-foreground">{employee.age} years</p>
              </div>
              <div className="p-3 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className={cn("h-4 w-4", getAttendanceColor(employee.attendance))} />
                  <p className="text-xs text-muted-foreground">Attendance</p>
                </div>
                <p className={cn("text-lg font-bold", getAttendanceColor(employee.attendance))}>
                  {employee.attendance}%
                </p>
              </div>
            </div>
          </div>

          {/* Subjects/Skills */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Subjects & Skills</h3>
            <div className="flex flex-wrap gap-2">
              {employee.subjects.map((subject, idx) => (
                <Badge 
                  key={idx} 
                  variant="secondary"
                  className="px-3 py-1.5 text-sm bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-colors"
                >
                  {subject}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};