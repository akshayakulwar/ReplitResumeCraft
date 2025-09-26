import { FrameworkCard } from '../FrameworkCard';
import { frameworks } from '@shared/portfolio-data';

export default function FrameworkCardExample() {
  const handleClick = (name: string) => {
    console.log(`Clicked on framework: ${name}`);
  };

  return (
    <div className="p-6 space-y-6">
      <h3 className="text-lg font-semibold">Framework Card Examples</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {frameworks.slice(0, 3).map((framework) => (
          <FrameworkCard
            key={framework.id}
            framework={framework}
            onClick={() => handleClick(framework.name)}
          />
        ))}
      </div>
    </div>
  );
}