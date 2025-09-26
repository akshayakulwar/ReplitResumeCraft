import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import { useLocation } from "wouter";
import { caseStudies } from "@/../../shared/portfolio-data";
import { MetricCard } from "@/components/MetricCard";

interface CaseStudyDetailProps {
  id: string;
}

// Detailed content for each case study
const caseStudyDetails: Record<string, string> = {
  'erp-rollout': `# Case Study: ERP–Shopify Integration for Multi-Brand Onboarding

## Context

Flip, an e-commerce platform valued at $1B, needed to rapidly scale operations and onboard thousands of brands. The challenge was to integrate its custom ERP system with Shopify, ensuring seamless product sync, order flow, and tracking for 5,000+ vendors.

## Problem

Brand onboarding was slow and error-prone due to manual sync processes. This led to:
• 20% fulfillment delays caused by order-sync errors
• High dependency on Ops teams for manual reconciliation
• Lack of visibility into order status across 500+ global couriers

## Approach & Process

1. **Discovery & Requirements Gathering**
   • Conducted stakeholder interviews with Ops, CX, and vendor teams to identify recurring pain points.
   • Mapped workflows in Miro and validated requirements in Confluence.

2. **Solution Design**
   • Partnered with engineers to design API integration using Canal/Convictional middleware for Shopify–ERP data sync.
   • Designed order-tracking modules via Ship24 & 17Track APIs, resolving multi-courier visibility gaps.

3. **Execution & Collaboration**
   • Managed global Agile sprints using Jira & MS Project, aligning backend, QA, and UI/UX teams.
   • Conducted UAT with cross-functional stakeholders to validate workflows and ensure high reliability.

## Implementation

• Integrated ERP with Shopify, enabling real-time product and order sync for 5,000+ brands.
• Built order-tracking dashboards in Looker, surfacing KPIs like fill rate, stockouts, and SLA compliance.
• Created Appcues onboarding flows and interactive guides to help brands self-activate Ads, Deals, and Earnings tools.

## Outcomes

• Onboarded 5,000+ brands and 300,000 SKUs in 15 months.
• Boosted fulfillment speed and accuracy by 35%.
• Improved customer satisfaction scores (CSAT +20%) through proactive delivery visibility.
• Reduced Ops workload by automating 1,000+ support tickets monthly.

## Real-World Impact

This integration blueprint is scalable to any multi-vendor marketplace, enabling operational efficiency, faster merchant onboarding, and higher customer trust. The framework can be applied to e-commerce, logistics, or SaaS platforms dealing with large partner ecosystems.

## Learnings

• Early cross-team alignment cut design misalignment by 40%, saving weeks of rework.
• Building self-service enablement flows reduced vendor onboarding time by 25%.
• Learned the value of embedding analytics (Looker, Mixpanel) early in the rollout to monitor adoption and iterate faster.`
};

export function CaseStudyDetail({ id }: CaseStudyDetailProps) {
  const [, setLocation] = useLocation();
  const caseStudy = caseStudies.find(study => study.id === id);

  if (!caseStudy) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">Case Study Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The requested case study could not be found.
          </p>
          <Button onClick={() => setLocation('/case-studies')}>
            Back to Case Studies
          </Button>
        </div>
      </div>
    );
  }

  const detailedContent = caseStudyDetails[id];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => setLocation('/case-studies')}
            className="mb-6"
            data-testid="button-back-to-case-studies"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Case Studies
          </Button>

          {/* Case Study Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              {caseStudy.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-6">
              {caseStudy.subtitle}
            </p>

            <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4" />
                <span>{caseStudy.domain}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{caseStudy.duration}</span>
              </div>
              <div className="text-sm">
                <span className="font-medium">Role:</span> {caseStudy.role}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {caseStudy.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Key Metrics */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Key Results</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {caseStudy.kpis.map((kpi) => (
                    <MetricCard
                      key={kpi.label}
                      label={kpi.label}
                      value={kpi.value}
                      trend={kpi.trend}
                      size="md"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Content */}
          {detailedContent ? (
            <Card>
              <CardContent className="p-8">
                <div className="space-y-8">
                  {detailedContent.split('\n\n').map((section, index) => {
                    if (section.startsWith('# ')) {
                      return <h1 key={index} className="text-3xl font-bold mb-6">{section.slice(2)}</h1>;
                    }
                    if (section.startsWith('## ')) {
                      return <h2 key={index} className="text-2xl font-semibold mt-8 mb-4">{section.slice(3)}</h2>;
                    }
                    if (section.startsWith('### ')) {
                      return <h3 key={index} className="text-xl font-semibold mt-6 mb-3">{section.slice(4)}</h3>;
                    }
                    
                    // Handle numbered lists
                    if (/^\d+\.\s/.test(section)) {
                      const items = section.split('\n').filter(line => line.trim());
                      return (
                        <div key={index} className="space-y-3">
                          {items.map((item, idx) => {
                            if (/^\d+\.\s\*\*/.test(item)) {
                              const match = item.match(/^\d+\.\s\*\*(.+?)\*\*/);
                              const rest = item.replace(/^\d+\.\s\*\*(.+?)\*\*/, '').trim();
                              return (
                                <div key={idx} className="mb-3">
                                  <div className="font-semibold text-lg mb-2">{idx + 1}. {match?.[1]}</div>
                                  {rest && <p className="text-muted-foreground ml-4">{rest}</p>}
                                </div>
                              );
                            }
                            if (/^\d+\./.test(item)) {
                              return <div key={idx} className="font-semibold text-lg mb-2">{item}</div>;
                            }
                            if (item.startsWith('   •') || item.startsWith('   • ')) {
                              return <div key={idx} className="ml-6 text-muted-foreground mb-1">{item.slice(4)}</div>;
                            }
                            return null;
                          }).filter(Boolean)}
                        </div>
                      );
                    }
                    
                    // Handle bullet lists
                    if (section.includes('\n•') || section.startsWith('•')) {
                      const items = section.split('\n').filter(line => line.trim());
                      return (
                        <div key={index} className="space-y-2">
                          {items.map((item, idx) => {
                            if (item.startsWith('•')) {
                              return <div key={idx} className="ml-4 text-muted-foreground">{item}</div>;
                            }
                            return <p key={idx} className="text-muted-foreground leading-relaxed mb-3">{item}</p>;
                          })}
                        </div>
                      );
                    }
                    
                    // Regular paragraphs
                    if (section.trim()) {
                      return <p key={index} className="text-muted-foreground leading-relaxed">{section.trim()}</p>;
                    }
                    
                    return null;
                  }).filter(Boolean)}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold mb-4">Situation</h2>
                    <p className="text-muted-foreground leading-relaxed">{caseStudy.situation}</p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-semibold mb-4">Task</h2>
                    <p className="text-muted-foreground leading-relaxed">{caseStudy.task}</p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-semibold mb-4">Action</h2>
                    <p className="text-muted-foreground leading-relaxed">{caseStudy.action}</p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-semibold mb-4">Result</h2>
                    <p className="text-muted-foreground leading-relaxed">{caseStudy.result}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}