import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Upload, 
  Briefcase, 
  BarChart3, 
  Sparkles, 
  ArrowRight,
  Brain,
  Target,
  Zap,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import heroImage from '@/assets/hero-ai-jobs.jpg';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Analysis',
    description: 'Advanced machine learning algorithms analyze your resume and match you with perfect opportunities.',
    color: 'from-primary to-ai-accent'
  },
  {
    icon: Target,
    title: 'Smart Job Matching',
    description: 'Get personalized job recommendations based on your skills, experience, and career goals.',
    color: 'from-ai-accent to-success'
  },
  {
    icon: Zap,
    title: 'Instant Insights',
    description: 'Receive immediate feedback on your resume with actionable improvement suggestions.',
    color: 'from-success to-warning'
  }
];

const stats = [
  { label: 'Jobs Analyzed', value: '50K+', change: '+12%' },
  { label: 'Perfect Matches', value: '2.3K', change: '+23%' },
  { label: 'Success Rate', value: '94%', change: '+5%' },
  { label: 'Avg. Match Score', value: '87%', change: '+8%' }
];

const Home = () => {
  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-12">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="AI-powered job matching"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/80 to-background/90" />
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 sm:top-20 left-4 sm:left-20 w-20 h-20 sm:w-32 sm:h-32 bg-primary/10 rounded-full blur-xl"
          />
          <motion.div
            animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 sm:bottom-20 right-4 sm:right-20 w-24 h-24 sm:w-40 sm:h-40 bg-ai-accent/10 rounded-full blur-xl"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full glass-card border border-primary/30 mb-6 sm:mb-8">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs sm:text-sm font-medium text-primary">Powered by Advanced AI</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
              Find Your Perfect{' '}
              <span className="text-ai-gradient animate-pulse-glow">Career Match</span>
              {' '}with AI
            </h1>
            
            <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-2">
              Upload your resume, get instant AI-powered analysis, and discover job opportunities 
              that perfectly match your skills and aspirations.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12"
          >
            <Link to="/analyze" className="w-full sm:w-auto">
              <Button size="lg" className="btn-ai-gradient w-full sm:w-auto px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg font-semibold hover-lift group">
                <Upload className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Analyze My Resume
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            
            <Link to="/jobs" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="btn-ai-glass w-full sm:w-auto px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg font-semibold hover-lift">
                <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Browse Jobs
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <Card key={index} className="glass-card hover-lift">
                <CardContent className="p-3 sm:p-6 text-center">
                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-ai-gradient mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground mb-1 sm:mb-2">
                    {stat.label}
                  </div>
                  <div className="text-xs text-success font-medium">
                    {stat.change}
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              Why Choose <span className="text-ai-gradient">AI Jobs</span>?
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
              Experience the future of job searching with our cutting-edge AI technology 
              that understands your career aspirations.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card hover-lift h-full">
                  <CardContent className="p-6 sm:p-8">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-r ${feature.color} p-3 sm:p-4 mb-4 sm:mb-6`}>
                      <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <Card className="glass-card-strong overflow-hidden">
            <CardContent className="p-6 sm:p-8 lg:p-12 text-center relative">
              <div className="absolute inset-0 bg-gradient-ai opacity-10" />
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative z-10"
              >
                <Sparkles className="w-12 h-12 sm:w-16 sm:h-16 text-primary mx-auto mb-4 sm:mb-6 animate-pulse-glow" />
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">
                  Ready to Transform Your Career?
                </h2>
                <p className="text-lg sm:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto">
                  Join thousands of professionals who have found their dream jobs 
                  using our AI-powered platform. Your next opportunity is waiting.
                </p>
                <Link to="/analyze">
                  <Button size="lg" className="btn-ai-gradient px-6 sm:px-10 py-4 sm:py-6 text-base sm:text-lg font-semibold hover-lift">
                    Get Started Now
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                  </Button>
                </Link>
              </motion.div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;