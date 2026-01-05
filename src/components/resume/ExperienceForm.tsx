import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Card } from '@/components/ui/card';
import { Experience } from '@/types/resume';
import { Plus, Trash2, Building2, Briefcase, MapPin, Calendar } from 'lucide-react';

interface ExperienceFormProps {
  data: Experience[];
  onChange: (data: Experience[]) => void;
}

const itemAnimation = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -20, scale: 0.95 },
};

export function ExperienceForm({ data, onChange }: ExperienceFormProps) {
  const addExperience = () => {
    const newExperience: Experience = {
      id: crypto.randomUUID(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    };
    onChange([...data, newExperience]);
  };

  const updateExperience = (id: string, updates: Partial<Experience>) => {
    onChange(data.map(exp => (exp.id === id ? { ...exp, ...updates } : exp)));
  };

  const removeExperience = (id: string) => {
    onChange(data.filter(exp => exp.id !== id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Work Experience</h2>
        <p className="text-muted-foreground">Add your professional experience</p>
      </div>

      <AnimatePresence mode="popLayout">
        {data.map((experience, index) => (
          <motion.div
            key={experience.id}
            variants={itemAnimation}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.2 }}
          >
            <Card className="p-6 space-y-4 border-border/50 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">
                  Experience #{index + 1}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeExperience(experience.id)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor={`company-${experience.id}`} className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary" />
                    Company
                  </Label>
                  <Input
                    id={`company-${experience.id}`}
                    placeholder="Google"
                    value={experience.company}
                    onChange={(e) => updateExperience(experience.id, { company: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`position-${experience.id}`} className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-primary" />
                    Position
                  </Label>
                  <Input
                    id={`position-${experience.id}`}
                    placeholder="Software Engineer"
                    value={experience.position}
                    onChange={(e) => updateExperience(experience.id, { position: e.target.value })}
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor={`location-${experience.id}`} className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    Location
                  </Label>
                  <Input
                    id={`location-${experience.id}`}
                    placeholder="San Francisco, CA"
                    value={experience.location}
                    onChange={(e) => updateExperience(experience.id, { location: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`startDate-${experience.id}`} className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    Start Date
                  </Label>
                  <Input
                    id={`startDate-${experience.id}`}
                    type="month"
                    value={experience.startDate}
                    onChange={(e) => updateExperience(experience.id, { startDate: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`endDate-${experience.id}`} className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    End Date
                  </Label>
                  <Input
                    id={`endDate-${experience.id}`}
                    type="month"
                    value={experience.endDate}
                    onChange={(e) => updateExperience(experience.id, { endDate: e.target.value })}
                    disabled={experience.current}
                  />
                </div>

                <div className="flex items-center space-x-2 sm:col-span-2">
                  <Checkbox
                    id={`current-${experience.id}`}
                    checked={experience.current}
                    onCheckedChange={(checked) =>
                      updateExperience(experience.id, {
                        current: checked as boolean,
                        endDate: checked ? '' : experience.endDate,
                      })
                    }
                  />
                  <Label htmlFor={`current-${experience.id}`} className="text-sm cursor-pointer">
                    I currently work here
                  </Label>
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor={`description-${experience.id}`}>Description</Label>
                  <Textarea
                    id={`description-${experience.id}`}
                    placeholder="Describe your responsibilities and achievements..."
                    value={experience.description}
                    onChange={(e) => updateExperience(experience.id, { description: e.target.value })}
                    className="min-h-24 resize-none"
                  />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>

      <Button
        variant="outline"
        onClick={addExperience}
        className="w-full h-14 border-dashed border-2 hover:border-primary hover:bg-accent/50"
      >
        <Plus className="w-5 h-5 mr-2" />
        Add Experience
      </Button>
    </motion.div>
  );
}
