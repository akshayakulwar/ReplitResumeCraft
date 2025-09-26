import { Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import profileImage from '@assets/generated_images/Professional_PM_headshot_portrait_ba187089.png';

export default function About() {
  const skills = [
    { category: 'Product Management', items: ['Roadmapping', 'Discovery Interviews', 'PRDs', 'A/B Testing', 'Experiment Design', 'Agile Sprints'] },
    { category: 'Analytics', items: ['SQL', 'Looker', 'Mixpanel', 'Tableau'] },
    { category: 'Collaboration & Ops', items: ['Jira', 'Confluence', 'Miro', 'MS Project', 'Google Workspace'] },
    { category: 'Design & Adoption', items: ['Figma', 'Appcues', 'Loom'] },
    { category: 'Domains', items: ['E-commerce', 'SaaS', 'Supply Chain', 'FinTech', 'AI Automation'] }
  ];

  const certifications = [
    'Agile Project Management – Google (2025)',
    'AI Product Management – Duke University (2025)',
    'Google AI Essentials – Google (2025)',
    'Supply Chain Management – USC Marshall (2019)'
  ];

  const education = [
    {
      degree: 'MS, Industrial & Systems Engineering',
      school: 'University of Southern California (USC)',
      years: '2017–2019'
    },
    {
      degree: 'BE, Mechanical Engineering',
      school: 'G.H. Raisoni College of Engineering (India)',
      years: '2012–2016'
    }
  ];

  const handleDownloadResume = () => {
    console.log('Download resume clicked');
    // TODO: Implement resume download functionality
  };

  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">About Me</h1>
            <p className="text-lg text-muted-foreground">
              Product Manager passionate about building scalable solutions
            </p>
          </div>

          {/* Profile Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1">
              <Card className="p-6">
                <div className="text-center space-y-4">
                  <Avatar className="w-32 h-32 mx-auto">
                    <AvatarImage src={profileImage} alt="Akshay Akulwar" />
                    <AvatarFallback className="text-2xl">AA</AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">Akshay Akulwar</h2>
                    <p className="text-muted-foreground">Senior Product Manager</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Los Angeles, CA • +1 (213) 344-6624
                    </p>
                  </div>
                  <Button 
                    onClick={handleDownloadResume}
                    data-testid="button-download-resume"
                    className="w-full"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Resume
                  </Button>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-2 space-y-6">
              {/* Bio */}
              <Card className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">Professional Summary</h3>
                <div className="prose prose-sm max-w-none text-muted-foreground space-y-4">
                  <p>
                    Product Manager with 6+ years of experience across B2B SaaS and B2C commerce, 
                    skilled at taking products from discovery → execution → adoption. I blend 
                    data-driven decision making, cross-functional collaboration, and customer journey 
                    insights to build scalable platforms and features.
                  </p>
                  <p>
                    My experience spans launching ERP systems, mobile commerce platforms, and fintech 
                    integrations that improved reliability, reduced operational inefficiencies, and 
                    drove measurable growth. I'm passionate about using frameworks like OKRs, JTBD, 
                    and experiment design to solve complex product challenges.
                  </p>
                  <p>
                    Currently focused on AI-powered product experiences and supply chain optimization, 
                    with recent certifications in AI Product Management from Duke University and 
                    Google AI Essentials.
                  </p>
                </div>
              </Card>

              {/* Contact Info */}
              <Card className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">Contact Information</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Email:</span>
                    <a 
                      href="mailto:akshay.akulwar4@gmail.com" 
                      className="text-sm text-primary hover:underline"
                      data-testid="link-email-about"
                    >
                      akshay.akulwar4@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">LinkedIn:</span>
                    <a 
                      href="https://linkedin.com/in/akshay-akulwar" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline flex items-center gap-1"
                      data-testid="link-linkedin-about"
                    >
                      linkedin.com/in/akshay-akulwar
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Skills Matrix */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold text-foreground mb-6">Skills & Tools</h3>
            <div className="space-y-6">
              {skills.map((skillGroup) => (
                <div key={skillGroup.category}>
                  <h4 className="text-sm font-medium text-foreground mb-3">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <Badge key={skill} variant="secondary" data-testid={`skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}>
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Education</h3>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div key={index} className="border-l-2 border-primary/20 pl-4">
                    <h4 className="font-medium text-foreground">{edu.degree}</h4>
                    <p className="text-sm text-muted-foreground">{edu.school}</p>
                    <p className="text-xs text-muted-foreground">{edu.years}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Recent Certifications</h3>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <div 
                    key={index} 
                    className="text-sm text-muted-foreground"
                    data-testid={`certification-${index}`}
                  >
                    {cert}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}