import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useResumeData } from '@/hooks/useResumeData';
import { StepIndicator } from './StepIndicator';
import { PersonalInfoForm } from './PersonalInfoForm';
import { ExperienceForm } from './ExperienceForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { ProjectsForm } from './ProjectsForm';
import { SettingsPanel } from './SettingsPanel';
import { ResumePreview } from './ResumePreview';
import { DownloadButton } from './DownloadButton';
import { formSteps, FormStepId } from './FormSteps';
import { ChevronLeft, ChevronRight, Settings2, Eye, RotateCcw, Save } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export function ResumeBuilder() {
  const [currentStep, setCurrentStep] = useState<FormStepId>('personal');
  const [completedSteps, setCompletedSteps] = useState<Set<FormStepId>>(new Set());
  const [showPreview, setShowPreview] = useState(true);
  const [previewScale, setPreviewScale] = useState(0.5);
  const resumeRef = useRef<HTMLDivElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const {
    resumeData,
    settings,
    updatePersonal,
    updateExperience,
    updateEducation,
    updateSkills,
    updateProjects,
    updateSettings,
    resetData,
  } = useResumeData();

  // Calculate preview scale based on container size
  useEffect(() => {
    const updateScale = () => {
      if (previewContainerRef.current) {
        const containerWidth = previewContainerRef.current.clientWidth - 48;
        const resumeWidth = 210 * 3.7795275591; // mm to px
        const scale = Math.min(containerWidth / resumeWidth, 0.9);
        setPreviewScale(scale);
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [showPreview]);

  const currentStepIndex = formSteps.findIndex(s => s.id === currentStep);
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === formSteps.length - 1;

  const goToNextStep = () => {
    if (!isLastStep) {
      setCompletedSteps(prev => new Set([...prev, currentStep]));
      setCurrentStep(formSteps[currentStepIndex + 1].id);
    }
  };

  const goToPrevStep = () => {
    if (!isFirstStep) {
      setCurrentStep(formSteps[currentStepIndex - 1].id);
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      resetData();
      setCompletedSteps(new Set());
      setCurrentStep('personal');
      toast({
        title: 'Data reset',
        description: 'All resume data has been cleared.',
      });
    }
  };

  const renderCurrentForm = () => {
    switch (currentStep) {
      case 'personal':
        return <PersonalInfoForm data={resumeData.personal} onChange={updatePersonal} />;
      case 'experience':
        return <ExperienceForm data={resumeData.experience} onChange={updateExperience} />;
      case 'education':
        return <EducationForm data={resumeData.education} onChange={updateEducation} />;
      case 'skills':
        return <SkillsForm data={resumeData.skills} onChange={updateSkills} />;
      case 'projects':
        return <ProjectsForm data={resumeData.projects} onChange={updateProjects} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-border/50 print:hidden">
        <div className="container flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
              <span className="text-lg font-bold text-primary-foreground">R</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">ResumeForge</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">Build your perfect resume</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowPreview(!showPreview)}
              className="lg:hidden"
            >
              <Eye className="w-4 h-4 mr-1" />
              {showPreview ? 'Hide' : 'Show'} Preview
            </Button>
            <Button variant="ghost" size="icon" onClick={handleReset} title="Reset all data">
              <RotateCcw className="w-4 h-4" />
            </Button>
            <DownloadButton resumeRef={resumeRef} data={resumeData} settings={settings} />
          </div>
        </div>
      </header>

      <div className="container px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-5">
          {/* Form Panel */}
          <div className={cn("xl:col-span-2 print:hidden", !showPreview && "lg:col-span-2")}>
            <Card className="overflow-hidden border-border/50 shadow-elegant">
              {/* Step Indicator */}
              <StepIndicator
                currentStep={currentStep}
                onStepClick={setCurrentStep}
                completedSteps={completedSteps}
              />

              {/* Tabs for Form/Settings */}
              <Tabs defaultValue="form" className="border-t border-border/50">
                <TabsList className="w-full justify-start rounded-none border-b border-border/50 bg-transparent h-12 px-4">
                  <TabsTrigger
                    value="form"
                    className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                  >
                    Form
                  </TabsTrigger>
                  <TabsTrigger
                    value="settings"
                    className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                  >
                    <Settings2 className="w-4 h-4 mr-1" />
                    Customize
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="form" className="p-6 m-0">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStep}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                    >
                      {renderCurrentForm()}
                    </motion.div>
                  </AnimatePresence>

                  {/* Navigation */}
                  <div className="flex justify-between mt-8 pt-6 border-t border-border/50">
                    <Button
                      variant="outline"
                      onClick={goToPrevStep}
                      disabled={isFirstStep}
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" />
                      Previous
                    </Button>
                    <Button
                      onClick={goToNextStep}
                      disabled={isLastStep}
                    >
                      Next
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="settings" className="p-6 m-0">
                  <SettingsPanel settings={settings} onChange={updateSettings} />
                </TabsContent>
              </Tabs>
            </Card>

            {/* Autosave indicator */}
            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
              <Save className="w-3 h-3" />
              <span>Autosaved to your browser</span>
            </div>
          </div>

          {/* Preview Panel */}
          <div
            ref={previewContainerRef}
            className={cn(
              "xl:col-span-3 lg:block",
              !showPreview && "hidden"
            )}
          >
            <div className="sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-medium text-muted-foreground">Live Preview</h2>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                  {Math.round(previewScale * 100)}%
                </span>
              </div>

              <div className="bg-muted/30 rounded-xl p-6 overflow-auto max-h-[calc(100vh-180px)] scrollbar-thin">
                <div className="flex justify-center">
                  <ResumePreview
                    ref={resumeRef}
                    data={resumeData}
                    settings={settings}
                    scale={previewScale}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
