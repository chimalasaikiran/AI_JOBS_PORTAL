import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Settings, 
  FileText, 
  Heart, 
  Bell,
  Shield,
  Download,
  Edit3,
  MapPin,
  Briefcase,
  GraduationCap,
  Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';

const Profile = () => {
  // Mock user data
  const user = {
    name: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    title: 'Senior Frontend Developer',
    location: 'San Francisco, CA',
    experience: '5+ years',
    avatar: '/placeholder.svg',
    profileCompletion: 87,
    preferences: {
      emailNotifications: true,
      jobAlerts: true,
      weeklyReport: false,
      publicProfile: true
    },
    stats: {
      resumesAnalyzed: 12,
      jobsApplied: 58,
      savedJobs: 23,
      interviewsScheduled: 7
    },
    skills: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'AWS', 'GraphQL', 'CSS', 'HTML'],
    recentActivity: [
      { action: 'Applied to Senior React Developer at TechCorp', date: '2 hours ago' },
      { action: 'Saved Frontend Engineer position at StartupXYZ', date: '1 day ago' },
      { action: 'Updated resume with new certifications', date: '3 days ago' },
      { action: 'Completed AWS Cloud Practitioner course', date: '1 week ago' }
    ]
  };

  const profileSections = [
    {
      title: 'Personal Information',
      icon: User,
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Full Name</label>
              <p className="font-medium">{user.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Email</label>
              <p className="font-medium">{user.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Current Title</label>
              <p className="font-medium">{user.title}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Experience Level</label>
              <p className="font-medium">{user.experience}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{user.location}</span>
          </div>
        </div>
      )
    },
    {
      title: 'Notification Preferences',
      icon: Bell,
      content: (
        <div className="space-y-4">
          {Object.entries(user.preferences).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <p className="font-medium capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </p>
                <p className="text-sm text-muted-foreground">
                  {key === 'emailNotifications' && 'Receive notifications via email'}
                  {key === 'jobAlerts' && 'Get notified about new job matches'}
                  {key === 'weeklyReport' && 'Weekly summary of your job search activity'}
                  {key === 'publicProfile' && 'Make your profile visible to recruiters'}
                </p>
              </div>
              <Switch checked={value} />
            </div>
          ))}
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen p-3 sm:p-4 md:p-6 lg:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8"
        >
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-ai flex items-center justify-center">
              <User className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-ai-gradient">Profile Settings</h1>
              <p className="text-sm sm:text-base text-muted-foreground">Manage your account and preferences</p>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Profile Overview */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1"
          >
            <Card className="glass-card">
              <CardContent className="p-6">
                {/* Profile Header */}
                <div className="text-center mb-6">
                  <Avatar className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 border-4 border-primary/20">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="text-xl sm:text-2xl bg-gradient-ai text-white">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <h2 className="text-xl sm:text-2xl font-bold mb-1">{user.name}</h2>
                  <p className="text-sm sm:text-base text-muted-foreground mb-2">{user.title}</p>
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{user.location}</span>
                  </div>
                </div>

                {/* Profile Completion */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Profile Completion</span>
                    <span className="text-sm text-muted-foreground">{user.profileCompletion}%</span>
                  </div>
                  <Progress value={user.profileCompletion} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    Complete your profile to increase visibility to recruiters
                  </p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
                  {Object.entries(user.stats).map(([key, value], index) => (
                    <div key={key} className="text-center p-2 sm:p-3 glass-light rounded-lg">
                      <div className="text-lg sm:text-2xl font-bold text-primary">{value}</div>
                      <div className="text-xs text-muted-foreground capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button className="w-full btn-ai-gradient text-sm sm:text-base">
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                  <Button variant="outline" className="w-full btn-ai-glass text-sm sm:text-base">
                    <Download className="w-4 h-4 mr-2" />
                    Download Resume
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Skills Overview */}
            <Card className="glass-card mt-6">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg">Your Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((skill, index) => (
                    <Badge key={index} variant="outline" className="text-xs sm:text-sm text-primary border-primary/30">
                      {skill}
                    </Badge>
                  ))}
                </div>
                <Button size="sm" variant="outline" className="w-full mt-4 btn-ai-glass text-sm">
                  <Star className="w-4 h-4 mr-2" />
                  Manage Skills
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Settings Sections */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {profileSections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <section.icon className="w-5 h-5 text-primary" />
                      {section.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {section.content}
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {user.recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 glass-light rounded-lg">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{activity.action}</p>
                          <p className="text-xs text-muted-foreground">{activity.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Account Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="glass-card border-destructive/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-destructive">
                    <Shield className="w-5 h-5" />
                    Account Management
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Export Account Data</p>
                        <p className="text-sm text-muted-foreground">
                          Download all your data including resumes, applications, and analytics
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        Export
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-destructive">Delete Account</p>
                        <p className="text-sm text-muted-foreground">
                          Permanently delete your account and all associated data
                        </p>
                      </div>
                      <Button variant="destructive" size="sm">
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;