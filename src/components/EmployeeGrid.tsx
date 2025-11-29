import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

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

interface EmployeeGridProps {
  employees: Employee[];
  onEmployeeClick: (employee: Employee) => void;
}

export const EmployeeGrid = ({ employees, onEmployeeClick }: EmployeeGridProps) => {
  const getAttendanceColor = (attendance: number) => {
    if (attendance >= 95) return "bg-accent/10 text-accent border-accent/20";
    if (attendance >= 85) return "bg-warning/10 text-warning border-warning/20";
    return "bg-destructive/10 text-destructive border-destructive/20";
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
    <div className="rounded-xl border bg-card overflow-hidden shadow-md">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="font-semibold">Name</TableHead>
              <TableHead className="font-semibold">Email</TableHead>
              <TableHead className="font-semibold">Age</TableHead>
              <TableHead className="font-semibold">Class</TableHead>
              <TableHead className="font-semibold">Department</TableHead>
              <TableHead className="font-semibold">Position</TableHead>
              <TableHead className="font-semibold">Phone</TableHead>
              <TableHead className="font-semibold">Subjects</TableHead>
              <TableHead className="font-semibold">Attendance</TableHead>
              <TableHead className="font-semibold">Hire Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {employees.map((employee) => (
              <TableRow
                key={employee.id}
                onClick={() => onEmployeeClick(employee)}
                className="cursor-pointer hover:bg-muted/50 transition-colors"
              >
                <TableCell className="font-medium">{employee.name}</TableCell>
                <TableCell className="text-muted-foreground">{employee.email}</TableCell>
                <TableCell>{employee.age}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn("border", getClassVariant(employee.class))}>
                    {employee.class}
                  </Badge>
                </TableCell>
                <TableCell className="font-medium">{employee.department}</TableCell>
                <TableCell className="text-muted-foreground">{employee.position}</TableCell>
                <TableCell className="text-muted-foreground">{employee.phone}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {employee.subjects.slice(0, 2).map((subject, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent">
                        {subject}
                      </span>
                    ))}
                    {employee.subjects.length > 2 && (
                      <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
                        +{employee.subjects.length - 2}
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn("border", getAttendanceColor(employee.attendance))}>
                    {employee.attendance}%
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(employee.hire_date).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};