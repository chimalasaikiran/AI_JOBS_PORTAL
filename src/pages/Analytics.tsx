import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  Target, 
  Users, 
  Clock,
  Award,
  Zap,
  Brain,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/store/useAppStore';

const Analytics = () => {
  const { analytics } = useAppStore();

  // Mock data for charts
  const jobTrendData = [
    { date: 'Jan 1', applications: 3, interviews: 1, offers: 0 },
    { date: 'Jan 8', applications: 5, interviews: 2, offers: 0 },
    { date: 'Jan 15', applications: 4, interviews: 1, offers: 1 },
    { date: 'Jan 22', applications: 6, interviews: 3, offers: 1 },
    { date: 'Jan 29', applications: 8, interviews: 4, offers: 2 },
  ];

  const skillsRadarData = [
    { skill: 'Frontend', current: 95, market: 85 },
    { skill: 'Backend', current: 75, market: 80 },
    { skill: 'DevOps', current: 45, market: 70 },
    { skill: 'Mobile', current: 30, market: 65 },
    { skill: 'Cloud', current: 55, market: 90 },
    { skill: 'AI/ML', current: 25, market: 85 },
  ];

  const industryMatchData = [
    { name: 'Technology', value: 45, color: '#8B5CF6' },
    { name: 'Fintech', value: 25, color: '#06D6A0' },
    { name: 'Healthcare', value: 15, color: '#FFD60A' },
    { name: 'E-commerce', value: 10, color: '#F72585' },
    { name: 'Other', value: 5, color: '#495057' },
  ];

  const matchScoreDistribution = [
    { range: '90-100%', count: 12, color: '#06D6A0' },
    { range: '80-89%', count: 18, color: '#8B5CF6' },
    { range: '70-79%', count: 15, color: '#FFD60A' },
    { range: '60-69%', count: 8, color: '#F72585' },
    { range: '<60%', count: 5, color: '#495057' },
  ];

  const statCards = [
    {
      title: 'Total Applications',
      value: '58',
      change: '+12%',
      trend: 'up',
      icon: Target,
      description: 'Applications sent this month'
    },
    {
      title: 'Interview Rate',
      value: '31%',
      change: '+8%',
      trend: 'up',
      icon: Users,
      description: 'Above industry average'
    },
    {
      title: 'Avg Response Time',
      value: '3.2 days',
      change: '-1.2 days',
      trend: 'up',
      icon: Clock,
      description: 'Faster than last month'
    },
    {
      title: 'Skill Match Score',
      value: '87%',
      change: '+5%',
      trend: 'up',
      icon: Award,
      description: 'AI-calculated compatibility'
    }
  ];

  return (
    <div className="min-h-screen p-3 sm:p-4 md:p-6 lg:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8"
        >
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-ai flex items-center justify-center">
              <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-ai-gradient">Analytics Dashboard</h1>
              <p className="text-sm sm:text-base text-muted-foreground">Track your job search progress and optimize your strategy</p>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
          {statCards.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              >
                <Card className="glass-card hover-lift">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                        <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                      </div>
                      <Badge 
                        variant="outline" 
                        className={`
                          text-xs
                          ${stat.trend === 'up' ? 'text-success border-success/30' : 'text-destructive border-destructive/30'}
                        `}
                      >
                        {stat.trend === 'up' ? <ArrowUp className="w-2 h-2 sm:w-3 sm:h-3 mr-1" /> : <ArrowDown className="w-2 h-2 sm:w-3 sm:h-3 mr-1" />}
                        {stat.change}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xl sm:text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs sm:text-sm font-medium text-foreground">{stat.title}</p>
                      <p className="text-xs text-muted-foreground">{stat.description}</p>
                    </div>
                  </CardContent>
                </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Application Trends */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-card h-80 sm:h-96">
              <CardHeader className="pb-2 sm:pb-4">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  Application Trends
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height="75%">
                  <LineChart data={jobTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis 
                      dataKey="date" 
                      stroke="#9CA3AF" 
                      fontSize={12}
                      tick={{ fontSize: 10 }}
                    />
                    <YAxis 
                      stroke="#9CA3AF" 
                      fontSize={12}
                      tick={{ fontSize: 10 }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }} 
                    />
                    <Line type="monotone" dataKey="applications" stroke="#8B5CF6" strokeWidth={2} />
                    <Line type="monotone" dataKey="interviews" stroke="#06D6A0" strokeWidth={2} />
                    <Line type="monotone" dataKey="offers" stroke="#FFD60A" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Skills Radar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="glass-card h-80 sm:h-96">
              <CardHeader className="pb-2 sm:pb-4">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  Skills vs Market Demand
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height="75%">
                  <RadarChart data={skillsRadarData}>
                    <PolarGrid stroke="#374151" />
                    <PolarAngleAxis dataKey="skill" tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                    <Radar name="Your Skills" dataKey="current" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.3} strokeWidth={2} />
                    <Radar name="Market Demand" dataKey="market" stroke="#06D6A0" fill="#06D6A0" fillOpacity={0.1} strokeWidth={2} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Industry Match */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="glass-card">
              <CardHeader className="pb-2 sm:pb-4">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Target className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  Industry Match
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie
                      data={industryMatchData}
                      cx="50%"
                      cy="50%"
                      innerRadius={30}
                      outerRadius={60}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {industryMatchData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-3 sm:mt-4 space-y-2">
                  {industryMatchData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-xs sm:text-sm">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-2 h-2 sm:w-3 sm:h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-muted-foreground">{item.name}</span>
                      </div>
                      <span className="font-medium">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Match Score Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="glass-card">
              <CardHeader className="pb-2 sm:pb-4">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  Match Score Distribution
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={matchScoreDistribution} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis type="number" stroke="#9CA3AF" fontSize={10} />
                    <YAxis dataKey="range" type="category" stroke="#9CA3AF" width={50} fontSize={10} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }} 
                    />
                    <Bar dataKey="count" fill="#8B5CF6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="sm:col-span-2 lg:col-span-1 space-y-4 sm:space-y-6"
          >
            <Card className="glass-card">
              <CardHeader className="pb-2 sm:pb-4">
                <CardTitle className="text-base sm:text-lg">AI Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4 pt-0">
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <div className="w-2 h-2 rounded-full bg-success mt-1.5 sm:mt-2 flex-shrink-0" />
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Your interview rate is <span className="text-success font-medium">31%</span> - 
                      significantly above industry average of 18%.
                    </p>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-3">
                    <div className="w-2 h-2 rounded-full bg-warning mt-1.5 sm:mt-2 flex-shrink-0" />
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Focus on <span className="text-warning font-medium">cloud computing skills</span> to 
                      increase match scores by 15-20%.
                    </p>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-1.5 sm:mt-2 flex-shrink-0" />
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      <span className="text-primary font-medium">Technology sector</span> shows 
                      highest compatibility with your profile.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader className="pb-2 sm:pb-4">
                <CardTitle className="text-base sm:text-lg">Skill Progress</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3 sm:space-y-4">
                  {Object.entries(analytics.skillsProgress).slice(0, 4).map(([skill, progress]) => (
                    <div key={skill} className="space-y-1.5 sm:space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs sm:text-sm font-medium">{skill}</span>
                        <span className="text-xs sm:text-sm text-muted-foreground">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-1.5 sm:h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;