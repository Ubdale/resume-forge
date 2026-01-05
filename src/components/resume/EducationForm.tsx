import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Education } from '@/types/resume';
import { Plus, Trash2, GraduationCap, BookOpen, MapPin, Calendar } from 'lucide-react';

interface EducationFormProps {
  data: Education[];
  onChange: (data: Education[]) => void;
}

const itemAnimation = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -20, scale: 0.95 },
};

export function EducationForm({ data, onChange }: EducationFormProps) {
  const addEducation = () => {
    const newEducation: Education = {
      id: crypto.randomUUID(),
      institution: '',
      degree: '',
      field: '',
      location: '',
      startDate: '',
      endDate: '',
      gpa: '',
    };
    onChange([...data, newEducation]);
  };

  const updateEducation = (id: string, updates: Partial<Education>) => {
    onChange(data.map(edu => (edu.id === id ? { ...edu, ...updates } : edu)));
  };

  const removeEducation = (id: string) => {
    onChange(data.filter(edu => edu.id !== id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Education</h2>
        <p className="text-muted-foreground">Add your educational background</p>
      </div>

      <AnimatePresence mode="popLayout">
        {data.map((education, index) => (
          <motion.div
            key={education.id}
            variants={itemAnimation}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.2 }}
          >
            <Card className="p-6 space-y-4 border-border/50 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">
                  Education #{index + 1}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeEducation(education.id)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor={`institution-${education.id}`} className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    Institution
                  </Label>
                  <Input
                    id={`institution-${education.id}`}
                    placeholder="Stanford University"
                    value={education.institution}
                    onChange={(e) => updateEducation(education.id, { institution: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`degree-${education.id}`} className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-primary" />
                    Degree
                  </Label>
                  <Input
                    id={`degree-${education.id}`}
                    placeholder="Bachelor of Science"
                    value={education.degree}
                    onChange={(e) => updateEducation(education.id, { degree: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`field-${education.id}`}>Field of Study</Label>
                  <Input
                    id={`field-${education.id}`}
                    placeholder="Computer Science"
                    value={education.field}
                    onChange={(e) => updateEducation(education.id, { field: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`eduLocation-${education.id}`} className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    Location
                  </Label>
                  <Input
                    id={`eduLocation-${education.id}`}
                    placeholder="Stanford, CA"
                    value={education.location}
                    onChange={(e) => updateEducation(education.id, { location: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`gpa-${education.id}`}>GPA (optional)</Label>
                  <Input
                    id={`gpa-${education.id}`}
                    placeholder="3.8/4.0"
                    value={education.gpa || ''}
                    onChange={(e) => updateEducation(education.id, { gpa: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`eduStartDate-${education.id}`} className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    Start Date
                  </Label>
                  <Input
                    id={`eduStartDate-${education.id}`}
                    type="month"
                    value={education.startDate}
                    onChange={(e) => updateEducation(education.id, { startDate: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`eduEndDate-${education.id}`} className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    End Date
                  </Label>
                  <Input
                    id={`eduEndDate-${education.id}`}
                    type="month"
                    value={education.endDate}
                    onChange={(e) => updateEducation(education.id, { endDate: e.target.value })}
                  />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>

      <Button
        variant="outline"
        onClick={addEducation}
        className="w-full h-14 border-dashed border-2 hover:border-primary hover:bg-accent/50"
      >
        <Plus className="w-5 h-5 mr-2" />
        Add Education
      </Button>
    </motion.div>
  );
}
