import { motion } from 'framer-motion';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ResumeSettings } from '@/types/resume';
import { cn } from '@/lib/utils';
import { Palette, Type, Layout, FileText } from 'lucide-react';

interface SettingsPanelProps {
  settings: ResumeSettings;
  onChange: (settings: Partial<ResumeSettings>) => void;
}

const templates: { value: ResumeSettings['template']; label: string; description: string }[] = [
  { value: 'modern', label: 'Modern', description: 'Two-column with accent sidebar' },
  { value: 'minimal', label: 'Minimal', description: 'Clean single-column layout' },
  { value: 'creative', label: 'Creative', description: 'Bold sidebar with skill bars' },
  { value: 'professional', label: 'Professional', description: 'Structured layout with clear sections' },
  { value: 'classic', label: 'Classic', description: 'Traditional resume layout' },
];

const accentColors: { value: ResumeSettings['accentColor']; label: string; class: string }[] = [
  { value: 'teal', label: 'Teal', class: 'bg-resume-teal' },
  { value: 'blue', label: 'Blue', class: 'bg-resume-blue' },
  { value: 'purple', label: 'Purple', class: 'bg-resume-purple' },
  { value: 'orange', label: 'Orange', class: 'bg-resume-orange' },
  { value: 'green', label: 'Green', class: 'bg-resume-green' },
  { value: 'red', label: 'Red', class: 'bg-resume-red' },
];

const fontStyles: { value: ResumeSettings['fontStyle']; label: string }[] = [
  { value: 'sans', label: 'Sans-Serif' },
  { value: 'serif', label: 'Serif' },
];

const layouts: { value: ResumeSettings['layout']; label: string }[] = [
  { value: 'single', label: 'Single Column' },
  { value: 'two-column', label: 'Two Column' },
];

export function SettingsPanel({ settings, onChange }: SettingsPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Template Selection */}
      <Card className="p-4 border-border/50 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <FileText className="w-4 h-4 text-primary" />
          <Label className="text-sm font-medium">Template</Label>
        </div>
        <div className="grid gap-2">
          {templates.map(template => (
            <button
              key={template.value}
              onClick={() => onChange({ template: template.value })}
              className={cn(
                "text-left p-3 rounded-lg border-2 transition-smooth",
                settings.template === template.value
                  ? "border-primary bg-accent"
                  : "border-border hover:border-primary/50"
              )}
            >
              <p className="font-medium text-sm">{template.label}</p>
              <p className="text-xs text-muted-foreground">{template.description}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Color Selection */}
      <Card className="p-4 border-border/50 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <Palette className="w-4 h-4 text-primary" />
          <Label className="text-sm font-medium">Accent Color</Label>
        </div>
        <div className="flex flex-wrap gap-2">
          {accentColors.map(color => (
            <button
              key={color.value}
              onClick={() => onChange({ accentColor: color.value })}
              className={cn(
                "w-10 h-10 rounded-full transition-smooth flex items-center justify-center",
                color.class,
                settings.accentColor === color.value
                  ? "ring-2 ring-offset-2 ring-foreground scale-110"
                  : "hover:scale-105"
              )}
              title={color.label}
            >
              {settings.accentColor === color.value && (
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </Card>

      {/* Font Selection */}
      <Card className="p-4 border-border/50 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <Type className="w-4 h-4 text-primary" />
          <Label className="text-sm font-medium">Font Style</Label>
        </div>
        <div className="flex gap-2">
          {fontStyles.map(font => (
            <Button
              key={font.value}
              variant={settings.fontStyle === font.value ? "default" : "outline"}
              size="sm"
              onClick={() => onChange({ fontStyle: font.value })}
              className="flex-1"
            >
              {font.label}
            </Button>
          ))}
        </div>
      </Card>

      {/* Layout Selection */}
      <Card className="p-4 border-border/50 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <Layout className="w-4 h-4 text-primary" />
          <Label className="text-sm font-medium">Layout</Label>
        </div>
        <div className="flex gap-2">
          {layouts.map(layout => (
            <Button
              key={layout.value}
              variant={settings.layout === layout.value ? "default" : "outline"}
              size="sm"
              onClick={() => onChange({ layout: layout.value })}
              className="flex-1"
            >
              {layout.label}
            </Button>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}
