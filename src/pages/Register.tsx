import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Camera, User, CheckCircle, Upload, RotateCcw } from 'lucide-react';
import { useState } from 'react';

const Register = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedImages, setCapturedImages] = useState(0);

  const handleStartCapture = () => {
    setIsCapturing(true);
    // Simulate capturing process
    const interval = setInterval(() => {
      setCapturedImages(prev => {
        if (prev >= 5) {
          clearInterval(interval);
          setIsCapturing(false);
          setCurrentStep(3);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-4xl mx-auto p-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">User Registration</h1>
          <p className="text-muted-foreground">Register a new user in the facial recognition system</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${
                  currentStep >= step 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {currentStep > step ? <CheckCircle className="h-5 w-5" /> : step}
                </div>
                {step < 3 && (
                  <div className={`w-16 h-1 mx-2 ${
                    currentStep > step ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <Card className="bg-gradient-surface border-border/50 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="fullName">Full Name</Label>
                <Input 
                  id="fullName" 
                  placeholder="Enter full name"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="employeeId">Employee/Student ID</Label>
                <Input 
                  id="employeeId" 
                  placeholder="Enter ID number"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="department">Department</Label>
                <Input 
                  id="department" 
                  placeholder="Enter department"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="Enter email address"
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>

          {/* Camera Section */}
          <Card className="bg-gradient-surface border-border/50 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5 text-primary" />
                Face Capture
              </CardTitle>
            </CardHeader>
            <CardContent>
              {currentStep === 1 && (
                <div className="text-center space-y-4">
                  <div className="w-64 h-48 bg-muted rounded-lg mx-auto flex items-center justify-center">
                    <Camera className="h-16 w-16 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Click the button below to start the camera and begin face capture
                  </p>
                  <Button 
                    variant="tech" 
                    className="w-full"
                    onClick={() => setCurrentStep(2)}
                  >
                    <Camera className="h-4 w-4 mr-2" />
                    Start Camera
                  </Button>
                </div>
              )}

              {currentStep === 2 && (
                <div className="text-center space-y-4">
                  <div className="relative">
                    <div className="w-64 h-48 bg-gradient-tech rounded-lg mx-auto flex items-center justify-center relative overflow-hidden">
                      {isCapturing && (
                        <div className="absolute inset-0 border-2 border-primary animate-pulse-glow rounded-lg" />
                      )}
                      <div className="text-primary-foreground text-sm">
                        Live Camera Feed
                      </div>
                    </div>
                    {isCapturing && (
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1">
                        <div className="w-full h-1 bg-primary animate-scan-line" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex justify-center gap-4">
                    <Badge variant="outline" className="text-primary border-primary/20 bg-primary/10">
                      Images Captured: {capturedImages}/5
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">
                    {isCapturing 
                      ? "Capturing face images from multiple angles..."
                      : "Position your face in the camera frame and click capture"
                    }
                  </p>
                  
                  {!isCapturing && capturedImages === 0 && (
                    <Button 
                      variant="hero" 
                      className="w-full"
                      onClick={handleStartCapture}
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      Start Capture
                    </Button>
                  )}
                  
                  {!isCapturing && capturedImages > 0 && capturedImages < 5 && (
                    <Button 
                      variant="tech" 
                      className="w-full"
                      onClick={handleStartCapture}
                    >
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Retake Images
                    </Button>
                  )}
                </div>
              )}

              {currentStep === 3 && (
                <div className="text-center space-y-4">
                  <div className="w-64 h-48 bg-success/10 rounded-lg mx-auto flex items-center justify-center">
                    <CheckCircle className="h-16 w-16 text-success" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Capture Complete!</h3>
                    <p className="text-sm text-muted-foreground">
                      5 high-quality face images captured successfully
                    </p>
                  </div>
                  <Button variant="success" className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    Complete Registration
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Instructions */}
        <Card className="mt-8 bg-gradient-surface border-border/50 shadow-card">
          <CardHeader>
            <CardTitle className="text-lg">Registration Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary font-medium text-xs">1</span>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">Fill Information</h4>
                  <p className="text-muted-foreground">Complete all required personal details accurately</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary font-medium text-xs">2</span>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">Face Capture</h4>
                  <p className="text-muted-foreground">Look directly at camera, ensure good lighting</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary font-medium text-xs">3</span>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">Confirmation</h4>
                  <p className="text-muted-foreground">Review and confirm registration details</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Register;