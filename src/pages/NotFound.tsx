import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md mx-auto"
      >
        <Card className="glass-card border-primary/20">
          <CardContent className="p-12">
            {/* Floating Elements */}
            <div className="relative mb-8">
              <motion.div
                animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -left-4 w-16 h-16 bg-primary/20 rounded-full blur-xl"
              />
              <motion.div
                animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-2 -right-2 w-12 h-12 bg-ai-accent/20 rounded-full blur-xl"
              />
              
              <div className="relative">
                <h1 className="text-8xl font-bold text-ai-gradient mb-4">404</h1>
                <Sparkles className="w-8 h-8 text-primary mx-auto animate-pulse" />
              </div>
            </div>
            
            <h2 className="text-2xl font-bold mb-4">Page Not Found</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              The page you're looking for seems to have vanished into the digital void. 
              Let's get you back on track with your career journey.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/">
                <Button className="btn-ai-gradient hover-lift group">
                  <Home className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <Link to="/jobs">
                <Button variant="outline" className="btn-ai-glass hover-lift">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Browse Jobs
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default NotFound;
