import { MetricCard } from '../MetricCard';

export default function MetricCardExample() {
  return (
    <div className="p-6 space-y-6">
      <h3 className="text-lg font-semibold">Metric Card Examples</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          label="Revenue Growth"
          value="+25%"
          trend="up"
          size="md"
        />
        
        <MetricCard
          label="Customer Churn"
          value="-15%"
          trend="up"
          size="md"
        />
        
        <MetricCard
          label="Active Users"
          value="50K"
          trend="neutral"
          size="md"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <MetricCard
          label="Conversion Rate"
          value="12.5%"
          trend="up"
          size="sm"
        />
        
        <MetricCard
          label="Support Tickets"
          value="-30%"
          trend="up"
          size="sm"
        />
        
        <MetricCard
          label="Load Time"
          value="2.1s"
          trend="down"
          size="sm"
        />
        
        <MetricCard
          label="Satisfaction"
          value="4.8/5"
          trend="up"
          size="sm"
        />
      </div>
    </div>
  );
}