import { CaseStudyCard } from '../CaseStudyCard';
import { caseStudies } from '@shared/portfolio-data';

export default function CaseStudyCardExample() {
  const handleClick = (title: string) => {
    console.log(`Clicked on case study: ${title}`);
  };

  return (
    <div className="p-6 space-y-6">
      <h3 className="text-lg font-semibold">Case Study Card Examples</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {caseStudies.slice(0, 3).map((study) => (
          <CaseStudyCard
            key={study.id}
            caseStudy={study}
            onClick={() => handleClick(study.title)}
          />
        ))}
      </div>
    </div>
  );
}