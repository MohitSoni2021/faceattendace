import Navigation from '@/components/Navigation';
import StatCard from '@/components/StatCard';
import AttendanceChart from '@/components/AttendanceChart';
import RecentActivity from '@/components/RecentActivity';
import { Button } from '@/components/ui/button';
import { Users, UserCheck, UserX, Activity, Scan, Plus, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-tech.jpg';
import faceScanIcon from '@/assets/face-scan-icon.jpg';
import liveDetectionIcon from '@/assets/live-detection-icon.jpg';
import reportsIcon from '@/assets/reports-icon.jpg';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section 
        className="relative h-96 bg-gradient-tech flex items-center justify-center text-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(59, 130, 246, 0.9), rgba(147, 51, 234, 0.9)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Smart Facial Recognition
            <span className="block text-3xl mt-2 text-primary-glow">Attendance System</span>
          </h1>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Automate attendance tracking with cutting-edge AI technology. 
            Real-time face detection, seamless integration, and comprehensive reporting.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/live-detection">
              <Button variant="hero" size="lg" className="gap-2">
                <Scan className="h-5 w-5" />
                Start Detection
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="outline" size="lg" className="gap-2 bg-white/10 border-white/20 text-primary-foreground hover:bg-white/20">
                <Plus className="h-5 w-5" />
                Register User
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Users"
            value="1,234"
            description="Registered in system"
            icon={Users}
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="Present Today"
            value="956"
            description="77.5% attendance rate"
            icon={UserCheck}
            trend={{ value: 5, isPositive: true }}
          />
          <StatCard
            title="Absent Today"
            value="278"
            description="22.5% absence rate"
            icon={UserX}
            trend={{ value: -3, isPositive: false }}
          />
          <StatCard
            title="Active Sessions"
            value="45"
            description="Live detection running"
            icon={Activity}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AttendanceChart />
          <RecentActivity />
        </div>

        {/* Features Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-surface rounded-xl p-6 shadow-card border border-border/50 hover:shadow-tech transition-all duration-300">
            <div className="flex items-center gap-4 mb-4">
              <img src={faceScanIcon} alt="Face Registration" className="w-12 h-12 rounded-lg" />
              <h3 className="text-xl font-semibold text-foreground">Face Registration</h3>
            </div>
            <p className="text-muted-foreground mb-4">
              Quick and secure face enrollment process with multiple angle capture for improved accuracy.
            </p>
            <Link to="/register">
              <Button variant="tech" className="w-full">
                Register New User
              </Button>
            </Link>
          </div>

          <div className="bg-gradient-surface rounded-xl p-6 shadow-card border border-border/50 hover:shadow-tech transition-all duration-300">
            <div className="flex items-center gap-4 mb-4">
              <img src={liveDetectionIcon} alt="Live Detection" className="w-12 h-12 rounded-lg" />
              <h3 className="text-xl font-semibold text-foreground">Live Detection</h3>
            </div>
            <p className="text-muted-foreground mb-4">
              Real-time facial recognition with automatic attendance marking and anti-spoofing protection.
            </p>
            <Link to="/live-detection">
              <Button variant="tech" className="w-full">
                Start Live Detection
              </Button>
            </Link>
          </div>

          <div className="bg-gradient-surface rounded-xl p-6 shadow-card border border-border/50 hover:shadow-tech transition-all duration-300">
            <div className="flex items-center gap-4 mb-4">
              <img src={reportsIcon} alt="Analytics & Reports" className="w-12 h-12 rounded-lg" />
              <h3 className="text-xl font-semibold text-foreground">Analytics & Reports</h3>
            </div>
            <p className="text-muted-foreground mb-4">
              Comprehensive attendance analytics with exportable reports and trend analysis.
            </p>
            <Link to="/reports">
              <Button variant="tech" className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Reports
              </Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
