import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { day: 'Mon', present: 85, absent: 15 },
  { day: 'Tue', present: 92, absent: 8 },
  { day: 'Wed', present: 78, absent: 22 },
  { day: 'Thu', present: 88, absent: 12 },
  { day: 'Fri', present: 95, absent: 5 },
  { day: 'Sat', present: 70, absent: 30 },
  { day: 'Sun', present: 82, absent: 18 },
];

const AttendanceChart = () => {
  return (
    <Card className="bg-gradient-surface border-border/50 shadow-card">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground">
          Weekly Attendance Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="day" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  color: 'hsl(var(--foreground))'
                }}
              />
              <Bar 
                dataKey="present" 
                fill="hsl(var(--primary))" 
                radius={[4, 4, 0, 0]}
                name="Present"
              />
              <Bar 
                dataKey="absent" 
                fill="hsl(var(--muted))" 
                radius={[4, 4, 0, 0]}
                name="Absent"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default AttendanceChart;