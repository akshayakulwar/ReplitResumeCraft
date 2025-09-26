import { AnimatedCounter } from '../AnimatedCounter';

export default function AnimatedCounterExample() {
  return (
    <div className="p-6 space-y-8">
      <h3 className="text-lg font-semibold">Animated Counter Examples</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-4 border rounded-lg">
          <div className="text-2xl font-bold text-primary">
            <AnimatedCounter value="5,000+" />
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            Brands Onboarded
          </div>
        </div>
        
        <div className="text-center p-4 border rounded-lg">
          <div className="text-2xl font-bold text-chart-2">
            <AnimatedCounter value="+25%" />
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            Conversion Lift
          </div>
        </div>
        
        <div className="text-center p-4 border rounded-lg">
          <div className="text-2xl font-bold text-chart-3">
            <AnimatedCounter value="$250k" />
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            Revenue Impact
          </div>
        </div>
        
        <div className="text-center p-4 border rounded-lg">
          <div className="text-2xl font-bold text-primary">
            <AnimatedCounter value="40+" />
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            Hours Saved/Week
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Counters animate automatically when the component mounts. Each counter has a staggered delay for visual appeal.
      </p>
    </div>
  );
}