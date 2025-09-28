import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  DollarSign, 
  Briefcase,
  Heart,
  ExternalLink,
  Sparkles,
  TrendingUp,
  Star,
  Building
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/store/useAppStore';

const Jobs = () => {
  const { filteredJobs, jobFilters, filterJobs } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('');

  const jobTypes = ['all', 'full-time', 'part-time', 'contract', 'remote'];

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    // In a real app, this would trigger API call
  };

  const handleTypeFilter = (type: string) => {
    setSelectedType(type);
    if (type === 'all') {
      filterJobs({ type: [] });
    } else {
      filterJobs({ type: [type] });
    }
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 75) return 'text-ai-accent';
    if (score >= 60) return 'text-warning';
    return 'text-muted-foreground';
  };

  const getMatchScoreBg = (score: number) => {
    if (score >= 90) return 'bg-success/20 border-success/30';
    if (score >= 75) return 'bg-ai-accent/20 border-ai-accent/30';
    if (score >= 60) return 'bg-warning/20 border-warning/30';
    return 'bg-muted/20 border-muted/30';
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8 xl:p-12">
      <div className="container-responsive">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-ai flex items-center justify-center flex-shrink-0">
              <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-ai-gradient leading-tight">
                Job Recommendations
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground mt-1">
                AI-curated opportunities based on your profile
              </p>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
              <Input
                placeholder="Search jobs, companies, or skills..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-9 sm:pl-10 glass-card border-white/20 h-11 sm:h-12 text-sm sm:text-base"
              />
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
              {jobTypes.map((type) => (
                <Button
                  key={type}
                  variant={selectedType === type ? 'default' : 'outline'}
                  onClick={() => handleTypeFilter(type)}
                  className={`
                    ${selectedType === type ? 'btn-ai-gradient' : 'btn-ai-glass'}
                    capitalize flex-shrink-0 h-11 sm:h-12 px-3 sm:px-4 text-xs sm:text-sm
                  `}
                >
                  {type === 'all' ? 'All Types' : type.replace('-', ' ')}
                </Button>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Jobs List */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
              <p className="text-sm sm:text-base text-muted-foreground">
                <span className="font-medium text-foreground">{filteredJobs.length}</span> jobs match your profile
              </p>
              <Button variant="outline" size="sm" className="btn-ai-glass mobile-full sm:w-auto">
                <Filter className="w-4 h-4 mr-2" />
                <span className="text-xs sm:text-sm">Advanced Filters</span>
              </Button>
            </div>

            <AnimatePresence>
              {filteredJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass-card hover-lift group cursor-pointer">
                    <CardHeader className="pb-3 sm:pb-4 p-4 sm:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3">
                            <h3 className="text-lg sm:text-xl font-bold group-hover:text-primary transition-colors leading-tight">
                              {job.title}
                            </h3>
                            <Badge className={`${getMatchScoreBg(job.matchScore)} border text-xs sm:text-sm self-start sm:self-auto flex-shrink-0`}>
                              <Star className="w-3 h-3 mr-1" />
                              {job.matchScore}% Match
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 text-muted-foreground text-xs sm:text-sm mb-3">
                            <div className="flex items-center gap-1">
                              <Building className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                              <span className="truncate">{job.company}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                              <span className="truncate">{job.location}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                              <span className="truncate">{job.salary}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                              <span className="truncate">{job.posted_date}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          <Button size="sm" variant="outline" className="btn-ai-glass touch-target">
                            <Heart className="w-4 h-4" />
                            <span className="sr-only">Save job</span>
                          </Button>
                          <Button size="sm" className="btn-ai-gradient touch-target">
                            <ExternalLink className="w-4 h-4" />
                            <span className="sr-only">View job</span>
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      {/* Match Score Visualization */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">AI Match Score</span>
                          <span className={`text-sm font-bold ${getMatchScoreColor(job.matchScore)}`}>
                            {job.matchScore}%
                          </span>
                        </div>
                        <Progress value={job.matchScore} className="h-2" />
                      </div>

                      {/* Job Description */}
                      <p className="text-muted-foreground mb-4 line-clamp-2">
                        {job.description}
                      </p>

                      {/* Required Skills */}
                      <div className="mb-4">
                        <p className="text-sm font-medium mb-2">Required Skills:</p>
                        <div className="flex flex-wrap gap-2">
                          {job.requirements.slice(0, 5).map((skill, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {job.requirements.length > 5 && (
                            <Badge variant="outline" className="text-xs">
                              +{job.requirements.length - 5} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* AI Insights */}
                      <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Sparkles className="w-4 h-4 text-primary" />
                          <span className="text-sm font-medium text-primary">AI Insights</span>
                        </div>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {job.aiInsights.slice(0, 2).map((insight, idx) => (
                            <li key={idx} className="flex items-start gap-1">
                              <TrendingUp className="w-3 h-3 mt-0.5 flex-shrink-0 text-primary" />
                              {insight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <div className="space-y-4 sm:space-y-6 order-first lg:order-last">
            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <h3 className="font-bold">Your Job Search Stats</h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Applications Sent</span>
                    <span className="font-bold text-lg">23</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Interviews Scheduled</span>
                    <span className="font-bold text-lg text-success">7</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Avg. Match Score</span>
                    <span className="font-bold text-lg text-ai-accent">82%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Response Rate</span>
                    <span className="font-bold text-lg text-primary">31%</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Skill Recommendations */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <h3 className="font-bold flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Trending Skills
                  </h3>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { skill: 'TypeScript', demand: 95, salary: '+15%' },
                      { skill: 'AWS', demand: 87, salary: '+22%' },
                      { skill: 'Docker', demand: 82, salary: '+18%' },
                      { skill: 'GraphQL', demand: 76, salary: '+12%' }
                    ].map((item, idx) => (
                      <div key={idx} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-sm">{item.skill}</span>
                          <Badge variant="outline" className="text-xs text-success">
                            {item.salary}
                          </Badge>
                        </div>
                        <Progress value={item.demand} className="h-2" />
                      </div>
                    ))}
                  </div>
                  <Button size="sm" className="w-full mt-4 btn-ai-gradient">
                    Learn New Skills
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* AI Tips */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="glass-card border-primary/20">
                <CardHeader>
                  <h3 className="font-bold flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                    AI Career Tips
                  </h3>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <p>Companies in your target roles are actively hiring. Apply within 48 hours for better visibility.</p>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-2 h-2 rounded-full bg-ai-accent mt-2 flex-shrink-0" />
                      <p>Your profile shows 94% compatibility with Senior Frontend roles in the San Francisco area.</p>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-2 h-2 rounded-full bg-success mt-2 flex-shrink-0" />
                      <p>Adding cloud computing skills could increase your match score by 15-20%.</p>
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

export default Jobs;