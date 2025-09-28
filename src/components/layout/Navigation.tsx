import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  FileText, 
  Briefcase, 
  BarChart3, 
  User, 
  Sparkles,
  Menu,
  X,
  LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/useAppStore';
import { useAuth } from '@/hooks/useAuth';

const navItems = [
  { href: '/', icon: Home, label: 'Home', id: 'home' },
  { href: '/analyze', icon: FileText, label: 'Resume Analyzer', id: 'analyze' },
  { href: '/jobs', icon: Briefcase, label: 'Job Recommendations', id: 'jobs' },
  { href: '/analytics', icon: BarChart3, label: 'Analytics', id: 'analytics' },
  { href: '/profile', icon: User, label: 'Profile', id: 'profile' },
];

const Navigation = () => {
  const location = useLocation();
  const { sidebarOpen, toggleSidebar, user, profile } = useAppStore();
  const { signOut } = useAuth();
  
  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 h-16 glass-card border-b border-white/10">
        <div className="flex items-center justify-between h-full px-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-ai-accent" />
            <span className="font-bold text-lg text-ai-gradient">AI Jobs</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleSidebar}
            className="text-white hover:bg-white/10"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{
          x: sidebarOpen ? 0 : '-100%'
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className={`
          fixed top-0 left-0 h-screen w-64 z-40
          glass-card border-r border-white/10
          lg:translate-x-0 lg:static lg:z-auto
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-ai flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-ai-gradient">AI Jobs</h1>
              <p className="text-xs text-muted-foreground">Smart Career Assistant</p>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;
              
              return (
                <li key={item.id}>
                  <Link
                    to={item.href}
                    className={`
                      flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200
                      ${isActive 
                        ? 'bg-primary/20 text-primary border border-primary/30 shadow-glow' 
                        : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                      }
                    `}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : ''}`} />
                    <span className="font-medium">{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="ml-auto w-2 h-2 rounded-full bg-primary"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-white/10">
          {user ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-ai flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {profile?.full_name || user.email}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {profile?.target_role || 'Job Seeker'}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground"
                onClick={() => signOut()}
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Button>
            </div>
          ) : (
            <div className="glass-card p-4 rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-gradient-ai flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="text-xs">
                  <p className="text-foreground font-medium">AI Assistant</p>
                  <p className="text-muted-foreground">Online & Ready</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Get personalized career insights and recommendations.
              </p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={toggleSidebar}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
        />
      )}
    </>
  );
};

export default Navigation;