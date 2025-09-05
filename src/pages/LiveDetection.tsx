import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Camera, 
  Play, 
  Pause, 
  Square, 
  CheckCircle, 
  XCircle, 
  Users, 
  Clock,
  AlertTriangle
} from 'lucide-react';
import { useState, useEffect } from 'react';

const LiveDetection = () => {
  const [isActive, setIsActive] = useState(false);
  const [detectedPersons, setDetectedPersons] = useState<any[]>([]);
  const [sessionStats, setSessionStats] = useState({
    detected: 0,
    recognized: 0,
    unknown: 0,
    duration: '00:00:00'
  });

  // Simulate detection activity
  useEffect(() => {
    if (isActive) {
      const interval = setInterval(() => {
        // Simulate random detections
        if (Math.random() > 0.7) {
          const mockPerson = {
            id: Date.now(),
            name: ['John Doe', 'Sarah Wilson', 'Mike Johnson', 'Emily Davis'][Math.floor(Math.random() * 4)],
            confidence: (85 + Math.random() * 15).toFixed(1),
            status: Math.random() > 0.2 ? 'recognized' : 'unknown',
            timestamp: new Date().toLocaleTimeString()
          };
          
          setDetectedPersons(prev => [mockPerson, ...prev.slice(0, 4)]);
          setSessionStats(prev => ({
            ...prev,
            detected: prev.detected + 1,
            recognized: mockPerson.status === 'recognized' ? prev.recognized + 1 : prev.recognized,
            unknown: mockPerson.status === 'unknown' ? prev.unknown + 1 : prev.unknown
          }));
        }
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [isActive]);

  const handleStart = () => {
    setIsActive(true);
    setDetectedPersons([]);
    setSessionStats({ detected: 0, recognized: 0, unknown: 0, duration: '00:00:00' });
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleStop = () => {
    setIsActive(false);
    setDetectedPersons([]);
    setSessionStats({ detected: 0, recognized: 0, unknown: 0, duration: '00:00:00' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto p-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">Live Face Detection</h1>
          <p className="text-muted-foreground">Real-time facial recognition and attendance tracking</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Camera Feed */}
          <div className="lg:col-span-2">
            <Card className="bg-gradient-surface border-border/50 shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Camera className="h-5 w-5 text-primary" />
                    Camera Feed
                    {isActive && (
                      <Badge variant="outline" className="text-success border-success/20 bg-success/10 animate-pulse-glow">
                        Live
                      </Badge>
                    )}
                  </CardTitle>
                  <div className="flex gap-2">
                    {!isActive ? (
                      <Button variant="hero" size="sm" onClick={handleStart}>
                        <Play className="h-4 w-4 mr-2" />
                        Start
                      </Button>
                    ) : (
                      <>
                        <Button variant="warning" size="sm" onClick={handlePause}>
                          <Pause className="h-4 w-4 mr-2" />
                          Pause
                        </Button>
                        <Button variant="destructive" size="sm" onClick={handleStop}>
                          <Square className="h-4 w-4 mr-2" />
                          Stop
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <div className={`w-full h-96 rounded-lg flex items-center justify-center relative overflow-hidden ${
                    isActive ? 'bg-gradient-tech' : 'bg-muted'
                  }`}>
                    {isActive ? (
                      <>
                        <div className="text-primary-foreground text-lg font-medium">
                          Camera Active - Scanning for faces...
                        </div>
                        {/* Scanning overlay effect */}
                        <div className="absolute inset-0">
                          <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary-glow"></div>
                          <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-primary-glow"></div>
                          <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-primary-glow"></div>
                          <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary-glow"></div>
                        </div>
                        {/* Scanning line animation */}
                        <div className="absolute inset-0 overflow-hidden">
                          <div className="absolute w-full h-0.5 bg-primary-glow animate-scan-line"></div>
                        </div>
                      </>
                    ) : (
                      <div className="text-center">
                        <Camera className="h-16 w-16 text-muted-foreground mb-4 mx-auto" />
                        <p className="text-muted-foreground">Click Start to begin live detection</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Session Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
              <Card className="bg-gradient-surface border-border/50 shadow-card">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary">{sessionStats.detected}</div>
                  <div className="text-sm text-muted-foreground">Total Detected</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-surface border-border/50 shadow-card">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-success">{sessionStats.recognized}</div>
                  <div className="text-sm text-muted-foreground">Recognized</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-surface border-border/50 shadow-card">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-warning">{sessionStats.unknown}</div>
                  <div className="text-sm text-muted-foreground">Unknown</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-surface border-border/50 shadow-card">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-foreground">{sessionStats.duration}</div>
                  <div className="text-sm text-muted-foreground">Duration</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Detection Log */}
          <div>
            <Card className="bg-gradient-surface border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Recent Detections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {detectedPersons.length === 0 ? (
                    <div className="text-center py-8">
                      <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No detections yet</p>
                      <p className="text-sm text-muted-foreground">Start the camera to begin</p>
                    </div>
                  ) : (
                    detectedPersons.map((person) => (
                      <div key={person.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-primary/10 text-primary font-medium text-xs">
                            {person.name.split(' ').map((n: string) => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium text-foreground truncate">
                              {person.status === 'recognized' ? person.name : 'Unknown Person'}
                            </p>
                            {person.status === 'recognized' ? (
                              <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                            ) : (
                              <AlertTriangle className="h-4 w-4 text-warning flex-shrink-0" />
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>{person.timestamp}</span>
                            <span>•</span>
                            <span>{person.confidence}% confidence</span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Settings Panel */}
            <Card className="mt-6 bg-gradient-surface border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="text-lg">Detection Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Confidence Threshold</label>
                  <div className="mt-1 flex items-center gap-2">
                    <input 
                      type="range" 
                      min="70" 
                      max="99" 
                      defaultValue="85"
                      className="flex-1"
                    />
                    <span className="text-sm text-muted-foreground w-12">85%</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Auto-mark Attendance</span>
                  <div className="w-10 h-6 bg-primary rounded-full relative">
                    <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 transition-transform"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Unknown Alert</span>
                  <div className="w-10 h-6 bg-muted rounded-full relative">
                    <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 transition-transform"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LiveDetection;