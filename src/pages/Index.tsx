import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { ViewToggle } from "@/components/ViewToggle";
import { EmployeeGrid } from "@/components/EmployeeGrid";
import { EmployeeTile } from "@/components/EmployeeTile";
import { EmployeeDetail } from "@/components/EmployeeDetail";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Search, Filter, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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

const Index = () => {
  const [view, setView] = useState<"grid" | "tile">("tile");
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState<string>("all");
  const [classFilter, setClassFilter] = useState<string>("all");

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    filterEmployees();
  }, [searchQuery, departmentFilter, classFilter, employees]);

  const fetchEmployees = async () => {
    try {
      const { data, error } = await supabase
        .from('employees')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;
      setEmployees(data || []);
    } catch (error) {
      console.error('Error fetching employees:', error);
      toast.error('Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  const filterEmployees = () => {
    let filtered = [...employees];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(emp =>
        emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.position.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Department filter
    if (departmentFilter !== "all") {
      filtered = filtered.filter(emp => emp.department === departmentFilter);
    }

    // Class filter
    if (classFilter !== "all") {
      filtered = filtered.filter(emp => emp.class === classFilter);
    }

    setFilteredEmployees(filtered);
  };

  const handleEdit = (employee: Employee) => {
    toast.info(`Edit functionality for ${employee.name} (to be implemented)`);
  };

  const handleFlag = (employee: Employee) => {
    toast.warning(`${employee.name} flagged for review`);
  };

  const handleDelete = async (employee: Employee) => {
    if (confirm(`Are you sure you want to delete ${employee.name}?`)) {
      try {
        const { error } = await supabase
          .from('employees')
          .delete()
          .eq('id', employee.id);

        if (error) throw error;
        
        toast.success(`${employee.name} deleted successfully`);
        fetchEmployees();
      } catch (error) {
        console.error('Error deleting employee:', error);
        toast.error('Failed to delete employee');
      }
    }
  };

  const departments = [...new Set(employees.map(e => e.department))];
  const classes = [...new Set(employees.map(e => e.class))];
  const avgAttendance = employees.length > 0 
    ? (employees.reduce((sum, e) => sum + e.attendance, 0) / employees.length).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-8 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                Employee Management
              </h1>
              <p className="text-muted-foreground">
                Manage and track your team's performance
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border shadow-sm">
                <TrendingUp className="h-5 w-5 text-accent" />
                <div>
                  <p className="text-xs text-muted-foreground">Avg. Attendance</p>
                  <p className="text-lg font-bold text-accent">{avgAttendance}%</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border shadow-sm">
                <p className="text-xs text-muted-foreground">Total Employees</p>
                <p className="text-2xl font-bold text-primary">{employees.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="mb-6 flex flex-wrap items-center gap-4 p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex-1 min-w-[300px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search employees..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Departments" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map(dept => (
                  <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={classFilter} onValueChange={setClassFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="All Levels" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                {classes.map(cls => (
                  <SelectItem key={cls} value={cls}>{cls}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <ViewToggle view={view} onViewChange={setView} />
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
          </div>
        ) : (
          <>
            {view === "grid" ? (
              <EmployeeGrid
                employees={filteredEmployees}
                onEmployeeClick={setSelectedEmployee}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredEmployees.map((employee) => (
                  <EmployeeTile
                    key={employee.id}
                    employee={employee}
                    onEmployeeClick={setSelectedEmployee}
                    onEdit={handleEdit}
                    onFlag={handleFlag}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {filteredEmployees.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No employees found matching your criteria</p>
          </div>
        )}
      </main>

      <EmployeeDetail
        employee={selectedEmployee}
        open={!!selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
      />
    </div>
  );
};

export default Index;