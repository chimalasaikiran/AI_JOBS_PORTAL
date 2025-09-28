import React, { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp,
  Brain,
  Target,
  Sparkles,
  Download,
  Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/store/useAppStore';
import { toast } from '@/hooks/use-toast';

const ResumeAnalyzer = () => {
  const { 
    currentResume, 
    isAnalyzing, 
    analysisProgress, 
    startAnalysis, 
    updateAnalysisProgress, 
    completeAnalysis 
  } = useAppStore();
  
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setUploadedFile(file);
      toast({
        title: "File uploaded successfully!",
        description: `${file.name} is ready for analysis.`
      });
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1
  });

  const startMockAnalysis = () => {
    if (!uploadedFile) return;
    
    startAnalysis();
    
    // Simulate analysis progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        // Mock analysis result
        const mockAnalysis = {
          id: '1',
          fileName: uploadedFile.name,
          uploadDate: new Date().toISOString(),
          overallScore: 87,
          skills: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'CSS', 'HTML', 'Git'],
          experience: ['Frontend Developer at TechCorp (2021-2024)', 'Junior Developer at StartupXYZ (2020-2021)'],
          education: ['B.S. Computer Science, University of Technology (2016-2020)'],
          aiInsights: {
            strengths: [
              'Strong technical skills in modern web technologies',
              'Progressive career growth from junior to senior roles', 
              'Solid educational background in computer science',
              'Experience with full-stack development'
            ],
            weaknesses: [
              'Limited cloud computing experience (AWS, Azure)',
              'No mention of leadership or team management skills',
              'Missing certifications in relevant technologies',
              'Could benefit from more quantified achievements'
            ],
            improvements: [
              'Add specific metrics and achievements (e.g., "Improved app performance by 40%")',
              'Include cloud platform certifications or projects',
              'Highlight any mentoring or leadership experiences',
              'Add a professional summary at the top',
              'Include relevant side projects or open source contributions'
            ],
            atsOptimization: [
              'Use standard section headings (Experience, Education, Skills)',
              'Include more keywords relevant to target job descriptions',
              'Use bullet points instead of paragraphs for better scanning',
              'Save as both PDF and Word format for different ATS systems',
              'Avoid headers, footers, and complex formatting'
            ]
          },
          skillGaps: {
            missing: ['AWS', 'Docker', 'Kubernetes', 'Python', 'System Design'],
            toImprove: ['Leadership', 'Project Management', 'DevOps', 'Testing']
          }
        };
        
        setTimeout(() => {
          completeAnalysis(mockAnalysis);
        }, 500);
      }
      updateAnalysisProgress(progress);
    }, 200);
  };

  return (
    <div className="min-h-screen p-3 sm:p-4 md:p-6 lg:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 sm:mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-ai flex items-center justify-center">
              <Brain className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-ai-gradient">Resume Analyzer</h1>
              <p className="text-sm sm:text-base text-muted-foreground">Get AI-powered insights to improve your resume</p>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="glass-card h-fit">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Upload Resume
                </CardTitle>
              </CardHeader>
              <CardContent>
                  <div
                    {...getRootProps()}
                    className={`
                      border-2 border-dashed rounded-lg p-4 sm:p-6 lg:p-8 text-center cursor-pointer
                      transition-all duration-200 hover:border-primary/50
                      ${isDragActive ? 'border-primary bg-primary/5' : 'border-white/20'}
                    `}
                  >
                    <input {...getInputProps()} />
                    <div className="space-y-3 sm:space-y-4">
                      {uploadedFile ? (
                        <>
                          <FileText className="w-12 h-12 sm:w-16 sm:h-16 text-primary mx-auto" />
                          <div>
                            <p className="font-medium text-foreground text-sm sm:text-base">{uploadedFile.name}</p>
                            <p className="text-xs sm:text-sm text-muted-foreground">
                              {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </>
                      ) : (
                        <>
                          <Upload className="w-12 h-12 sm:w-16 sm:h-16 text-muted-foreground mx-auto" />
                          <div>
                            <p className="font-medium text-foreground mb-2 text-sm sm:text-base">
                              {isDragActive ? 'Drop your resume here' : 'Upload your resume'}
                            </p>
                            <p className="text-xs sm:text-sm text-muted-foreground">
                              Supports PDF, DOC, and DOCX files up to 10MB
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                <AnimatePresence>
                  {uploadedFile && !isAnalyzing && !currentResume && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mt-4 sm:mt-6"
                    >
                      <Button 
                        onClick={startMockAnalysis}
                        className="w-full btn-ai-gradient hover-lift text-sm sm:text-base"
                        size="lg"
                      >
                        <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                        Analyze with AI
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Analysis Progress */}
                <AnimatePresence>
                  {isAnalyzing && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mt-4 sm:mt-6 space-y-3 sm:space-y-4"
                    >
                      <div className="flex items-center gap-3">
                        <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-primary animate-pulse" />
                        <span className="font-medium text-sm sm:text-base">AI Analysis in Progress...</span>
                      </div>
                      <Progress value={analysisProgress} className="h-2 sm:h-3" />
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        {analysisProgress < 30 && "Parsing document structure..."}
                        {analysisProgress >= 30 && analysisProgress < 60 && "Extracting skills and experience..."}
                        {analysisProgress >= 60 && analysisProgress < 90 && "Analyzing content quality..."}
                        {analysisProgress >= 90 && "Generating recommendations..."}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>

          {/* Analysis Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <AnimatePresence>
              {currentResume && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6"
                >
                  {/* Overall Score */}
                  <Card className="glass-card">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Target className="w-5 h-5" />
                          Overall Score
                        </span>
                        <Badge variant="secondary" className="text-lg px-3 py-1">
                          {currentResume.overallScore}/100
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Progress value={currentResume.overallScore} className="h-4 mb-4" />
                      <p className="text-sm text-muted-foreground">
                        Your resume shows strong technical skills but could benefit from more quantified achievements and ATS optimization.
                      </p>
                    </CardContent>
                  </Card>

                  {/* Skills */}
                  <Card className="glass-card">
                    <CardHeader>
                      <CardTitle>Detected Skills</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {currentResume.skills.map((skill, index) => (
                          <Badge key={index} variant="outline" className="text-primary border-primary/30">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1 btn-ai-glass">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" className="flex-1 btn-ai-glass">
                      <Download className="w-4 h-4 mr-2" />
                      Download Report
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Detailed Analysis */}
        <AnimatePresence>
          {currentResume && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-12"
            >
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Strengths & Improvements */}
                <div className="space-y-6">
                  <Card className="glass-card">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-success">
                        <CheckCircle className="w-5 h-5" />
                        Strengths
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {currentResume.aiInsights.strengths.map((strength, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="glass-card">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-warning">
                        <TrendingUp className="w-5 h-5" />
                        Improvements
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {currentResume.aiInsights.improvements.map((improvement, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <TrendingUp className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
                            {improvement}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                {/* Weaknesses & ATS Tips */}
                <div className="space-y-6">
                  <Card className="glass-card">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-destructive">
                        <AlertTriangle className="w-5 h-5" />
                        Areas to Address
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {currentResume.aiInsights.weaknesses.map((weakness, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                            {weakness}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="glass-card">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-ai-accent">
                        <Sparkles className="w-5 h-5" />
                        ATS Optimization
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {currentResume.aiInsights.atsOptimization.map((tip, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <Sparkles className="w-4 h-4 text-ai-accent mt-0.5 flex-shrink-0" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ResumeAnalyzer;