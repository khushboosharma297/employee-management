import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MoreVertical, Mail, Phone, Calendar, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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

interface EmployeeTileProps {
  employee: Employee;
  onEmployeeClick: (employee: Employee) => void;
  onEdit: (employee: Employee) => void;
  onFlag: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
}

export const EmployeeTile = ({ 
  employee, 
  onEmployeeClick, 
  onEdit, 
  onFlag, 
  onDelete 
}: EmployeeTileProps) => {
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

  return (
    <Card 
      className="group relative overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer border-border hover:border-accent/50"
      onClick={() => onEmployeeClick(employee)}
    >
      {/* Header with gradient background */}
      <div className="h-24 bg-gradient-to-br from-primary via-primary/90 to-accent relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
        
        {/* Action Menu */}
        <div className="absolute top-2 right-2 z-10">
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button 
                size="icon" 
                variant="ghost" 
                className="h-8 w-8 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40 bg-popover/95 backdrop-blur-sm z-50">
              <DropdownMenuItem 
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(employee);
                }}
              >
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={(e) => {
                  e.stopPropagation();
                  onFlag(employee);
                }}
              >
                Flag for Review
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(employee);
                }}
                className="text-destructive focus:text-destructive"
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Avatar Circle */}
        <div className="absolute -bottom-10 left-6">
          <div className="h-20 w-20 rounded-full bg-card border-4 border-card flex items-center justify-center text-2xl font-bold bg-gradient-to-br from-accent to-accent/80 text-white shadow-lg">
            {employee.name.split(' ').map(n => n[0]).join('')}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 pt-12 space-y-4">
        {/* Name and Position */}
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-1">{employee.name}</h3>
          <p className="text-sm text-muted-foreground">{employee.position}</p>
        </div>

        {/* Department and Class Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="secondary" className="font-medium">
            {employee.department}
          </Badge>
          <Badge variant="outline" className={cn("border", getClassVariant(employee.class))}>
            {employee.class}
          </Badge>
        </div>

        {/* Contact Info */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="h-4 w-4 text-accent" />
            <span className="truncate">{employee.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4 text-accent" />
            <span>{employee.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 text-accent" />
            <span>Joined {new Date(employee.hire_date).toLocaleDateString()}</span>
          </div>
        </div>

        {/* Subjects */}
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">Subjects</p>
          <div className="flex flex-wrap gap-1">
            {employee.subjects.map((subject, idx) => (
              <span 
                key={idx} 
                className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent border border-accent/20"
              >
                {subject}
              </span>
            ))}
          </div>
        </div>

        {/* Attendance */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className={cn("h-4 w-4", getAttendanceColor(employee.attendance))} />
              <span className="text-sm font-medium text-muted-foreground">Attendance</span>
            </div>
            <span className={cn("text-lg font-bold", getAttendanceColor(employee.attendance))}>
              {employee.attendance}%
            </span>
          </div>
        </div>
      </div>

      {/* Hover effect overlay */}
      <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </Card>
  );
};