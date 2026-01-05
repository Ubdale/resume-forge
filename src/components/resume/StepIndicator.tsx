import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { formSteps, FormStepId } from './FormSteps';
import { cn } from '@/lib/utils';

interface StepIndicatorProps {
  currentStep: FormStepId;
  onStepClick: (step: FormStepId) => void;
  completedSteps: Set<FormStepId>;
}

export function StepIndicator({ currentStep, onStepClick, completedSteps }: StepIndicatorProps) {
  return (
    <nav className="flex items-center justify-between gap-2 px-4 py-6" aria-label="Form progress">
      {formSteps.map((step, index) => {
        const isActive = currentStep === step.id;
        const isCompleted = completedSteps.has(step.id);
        const Icon = step.icon;

        return (
          <div key={step.id} className="flex items-center flex-1">
            <button
              onClick={() => onStepClick(step.id)}
              className={cn(
                "relative flex flex-col items-center gap-2 transition-smooth group",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg p-2"
              )}
              aria-current={isActive ? 'step' : undefined}
            >
              <motion.div
                className={cn(
                  "relative w-12 h-12 rounded-full flex items-center justify-center transition-smooth",
                  isActive && "bg-primary text-primary-foreground shadow-glow",
                  isCompleted && !isActive && "bg-accent text-accent-foreground",
                  !isActive && !isCompleted && "bg-secondary text-muted-foreground group-hover:bg-muted"
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isCompleted && !isActive ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-primary/20"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>
              <span
                className={cn(
                  "text-sm font-medium transition-smooth hidden sm:block",
                  isActive && "text-primary",
                  !isActive && "text-muted-foreground group-hover:text-foreground"
                )}
              >
                {step.label}
              </span>
            </button>

            {index < formSteps.length - 1 && (
              <div className="flex-1 h-0.5 mx-2 hidden sm:block">
                <div
                  className={cn(
                    "h-full rounded-full transition-smooth",
                    isCompleted ? "bg-primary/40" : "bg-border"
                  )}
                />
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
