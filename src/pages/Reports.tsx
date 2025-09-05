import Navigation from '@/components/Navigation';
import AttendanceChart from '@/components/AttendanceChart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Download, 
  Calendar, 
  Search, 
  Filter, 
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Clock
} from 'lucide-react';

const Reports = () => {
  const attendanceData = [
    { id: 1, name: 'John Doe', department: 'Engineering', checkIn: '09:15 AM', checkOut: '05:30 PM', status: 'Present', date: '2024-01-15' },
    { id: 2, name: 'Sarah Wilson', department: 'Marketing', checkIn: '09:10 AM', checkOut: '05:25 PM', status: 'Present', date: '2024-01-15' },
    { id: 3, name: 'Mike Johnson', department: 'Sales', checkIn: '09:30 AM', checkOut: '05:45 PM', status: 'Late', date: '2024-01-15' },
    { id: 4, name: 'Emily Davis', department: 'HR', checkIn: '-', checkOut: '-', status: 'Absent', date: '2024-01-15' },
    { id: 5, name: 'Alex Smith', department: 'Engineering', checkIn: '08:55 AM', checkOut: '05:20 PM', status: 'Present', date: '2024-01-15' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Present':
        return <Badge variant="outline" className="text-success border-success/20 bg-success/10">Present</Badge>;
      case 'Absent':
        return <Badge variant="outline" className="text-destructive border-destructive/20 bg-destructive/10">Absent</Badge>;
      case 'Late':
        return <Badge variant="outline" className="text-warning border-warning/20 bg-warning/10">Late</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Attendance Reports</h1>
            <p className="text-muted-foreground">Comprehensive analytics and attendance tracking</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button variant="tech" className="gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-surface border-border/50 shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Today's Attendance</p>
                  <p className="text-2xl font-bold text-foreground">87.5%</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-success" />
                    <span className="text-xs text-success">+2.3%</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-surface border-border/50 shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Average Check-in</p>
                  <p className="text-2xl font-bold text-foreground">9:12 AM</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingDown className="h-3 w-3 text-destructive" />
                    <span className="text-xs text-destructive">+5 min</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-surface border-border/50 shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Late Arrivals</p>
                  <p className="text-2xl font-bold text-foreground">12</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingDown className="h-3 w-3 text-success" />
                    <span className="text-xs text-success">-8.3%</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-surface border-border/50 shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold text-foreground">1,234</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-success" />
                    <span className="text-xs text-success">+45</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Section */}
          <div className="lg:col-span-2">
            <AttendanceChart />
          </div>

          {/* Quick Actions */}
          <div>
            <Card className="bg-gradient-surface border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="tech" className="w-full justify-start gap-2">
                  <Calendar className="h-4 w-4" />
                  Generate Monthly Report
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Download className="h-4 w-4" />
                  Export to CSV
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Download className="h-4 w-4" />
                  Export to PDF
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Custom Analytics
                </Button>
              </CardContent>
            </Card>

            {/* Date Range Selector */}
            <Card className="mt-6 bg-gradient-surface border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="text-lg">Date Range</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground">From Date</label>
                  <Input type="date" className="mt-1" defaultValue="2024-01-01" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">To Date</label>
                  <Input type="date" className="mt-1" defaultValue="2024-01-31" />
                </div>
                <Button variant="tech" className="w-full">
                  Apply Filter
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Attendance Table */}
        <Card className="mt-8 bg-gradient-surface border-border/50 shadow-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Detailed Attendance Log</CardTitle>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search users..." 
                    className="pl-9 w-64"
                  />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Check In</TableHead>
                  <TableHead>Check Out</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendanceData.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">{record.name}</TableCell>
                    <TableCell>{record.department}</TableCell>
                    <TableCell>{record.checkIn}</TableCell>
                    <TableCell>{record.checkOut}</TableCell>
                    <TableCell>{getStatusBadge(record.status)}</TableCell>
                    <TableCell>{record.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Reports;