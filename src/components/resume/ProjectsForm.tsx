import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Project } from '@/types/resume';
import { Plus, Trash2, FolderKanban, Link, Calendar, Code } from 'lucide-react';

interface ProjectsFormProps {
  data: Project[];
  onChange: (data: Project[]) => void;
}

const itemAnimation = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -20, scale: 0.95 },
};

export function ProjectsForm({ data, onChange }: ProjectsFormProps) {
  const addProject = () => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: '',
      description: '',
      technologies: '',
      link: '',
      startDate: '',
      endDate: '',
    };
    onChange([...data, newProject]);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    onChange(data.map(proj => (proj.id === id ? { ...proj, ...updates } : proj)));
  };

  const removeProject = (id: string) => {
    onChange(data.filter(proj => proj.id !== id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Projects</h2>
        <p className="text-muted-foreground">Showcase your notable projects</p>
      </div>

      <AnimatePresence mode="popLayout">
        {data.map((project, index) => (
          <motion.div
            key={project.id}
            variants={itemAnimation}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.2 }}
          >
            <Card className="p-6 space-y-4 border-border/50 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">
                  Project #{index + 1}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeProject(project.id)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor={`projectName-${project.id}`} className="flex items-center gap-2">
                    <FolderKanban className="w-4 h-4 text-primary" />
                    Project Name
                  </Label>
                  <Input
                    id={`projectName-${project.id}`}
                    placeholder="E-commerce Platform"
                    value={project.name}
                    onChange={(e) => updateProject(project.id, { name: e.target.value })}
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor={`projectDesc-${project.id}`}>Description</Label>
                  <Textarea
                    id={`projectDesc-${project.id}`}
                    placeholder="Describe your project and its impact..."
                    value={project.description}
                    onChange={(e) => updateProject(project.id, { description: e.target.value })}
                    className="min-h-20 resize-none"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor={`technologies-${project.id}`} className="flex items-center gap-2">
                    <Code className="w-4 h-4 text-primary" />
                    Technologies Used
                  </Label>
                  <Input
                    id={`technologies-${project.id}`}
                    placeholder="React, Node.js, PostgreSQL"
                    value={project.technologies}
                    onChange={(e) => updateProject(project.id, { technologies: e.target.value })}
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor={`projectLink-${project.id}`} className="flex items-center gap-2">
                    <Link className="w-4 h-4 text-primary" />
                    Project Link (optional)
                  </Label>
                  <Input
                    id={`projectLink-${project.id}`}
                    placeholder="https://github.com/username/project"
                    value={project.link || ''}
                    onChange={(e) => updateProject(project.id, { link: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`projStartDate-${project.id}`} className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    Start Date
                  </Label>
                  <Input
                    id={`projStartDate-${project.id}`}
                    type="month"
                    value={project.startDate}
                    onChange={(e) => updateProject(project.id, { startDate: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`projEndDate-${project.id}`} className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    End Date
                  </Label>
                  <Input
                    id={`projEndDate-${project.id}`}
                    type="month"
                    value={project.endDate}
                    onChange={(e) => updateProject(project.id, { endDate: e.target.value })}
                  />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>

      <Button
        variant="outline"
        onClick={addProject}
        className="w-full h-14 border-dashed border-2 hover:border-primary hover:bg-accent/50"
      >
        <Plus className="w-5 h-5 mr-2" />
        Add Project
      </Button>
    </motion.div>
  );
}
