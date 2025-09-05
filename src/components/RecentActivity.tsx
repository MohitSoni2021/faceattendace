import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Clock, CheckCircle, XCircle } from 'lucide-react';

const recentActivities = [
  {
    id: 1,
    name: 'John Doe',
    action: 'Check In',
    time: '09:15 AM',
    status: 'present',
    initials: 'JD'
  },
  {
    id: 2,
    name: 'Sarah Wilson',
    action: 'Check In',
    time: '09:10 AM',
    status: 'present',
    initials: 'SW'
  },
  {
    id: 3,
    name: 'Mike Johnson',
    action: 'Check Out',
    time: '05:30 PM',
    status: 'left',
    initials: 'MJ'
  },
  {
    id: 4,
    name: 'Emily Davis',
    action: 'Check In',
    time: '09:05 AM',
    status: 'present',
    initials: 'ED'
  },
  {
    id: 5,
    name: 'Alex Smith',
    action: 'No Show',
    time: '09:00 AM',
    status: 'absent',
    initials: 'AS'
  }
];

const RecentActivity = () => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'absent':
        return <XCircle className="h-4 w-4 text-destructive" />;
      case 'left':
        return <Clock className="h-4 w-4 text-warning" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'present':
        return <Badge variant="outline" className="text-success border-success/20 bg-success/10">Present</Badge>;
      case 'absent':
        return <Badge variant="outline" className="text-destructive border-destructive/20 bg-destructive/10">Absent</Badge>;
      case 'left':
        return <Badge variant="outline" className="text-warning border-warning/20 bg-warning/10">Left</Badge>;
      default:
        return null;
    }
  };

  return (
    <Card className="bg-gradient-surface border-border/50 shadow-card">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground">
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary font-medium">
                    {activity.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-foreground">{activity.name}</p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    {getStatusIcon(activity.status)}
                    <span>{activity.action}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">{activity.time}</span>
                {getStatusBadge(activity.status)}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentActivity;