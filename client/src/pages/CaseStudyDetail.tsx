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
• Learned the value of embedding analytics (Looker, Mixpanel) early in the rollout to monitor adoption and iterate faster.`,

  'customer-engagement': `# Case Study: Customer Engagement Features – Friends Finder & Mega Deals

## Context

Flip, a fast-growing mobile commerce platform, needed to improve user engagement and drive revenue growth. Two critical initiatives—Friends Finder (social commerce) and Mega Deals (personalized promotions)—were designed to boost new-user activation, feature adoption, and retention across a marketplace of 5,000+ brands.

## Problem

User research and analytics revealed key challenges:
• New users weren't discovering products quickly enough, reducing engagement.
• Social features lacked awareness and adoption.
• Retention in key categories (Electronics, Home Décor) was lagging.
• CSAT scores were low during new feature launches due to unclear usability.

## Approach & Process

1. **Discovery & Requirements Gathering**
   • Analyzed funnels in Mixpanel and Looker to track drop-offs in engagement and adoption.
   • Conducted user interviews and usability tests to identify friction in discovery flows.
   • Collaborated with CX teams to gather feedback on feature confusion.

2. **Solution Design**
   • Redesigned the Shop surface to highlight Friends Finder and Mega Deals.
   • Built Figma prototypes and interactive flows for faster product discovery.
   • Designed A/B test variations for placement, copy, and incentives.

3. **Execution & Collaboration**
   • Partnered with engineering, design, and content teams in Agile sprints using Jira.
   • Launched phased rollouts with in-app tutorials and Appcues onboarding flows.
   • Monitored adoption metrics daily using Looker dashboards.

## Implementation

• Integrated Friends Finder social feature directly into Shop, boosting social discovery.
• Launched Mega Deals modules with real-time personalization for high-intent users.
• Created onboarding and in-app nudges to educate users on new features.
• Built KPI dashboards for engagement, adoption, and revenue tracking.

## Outcomes

• +25% New User Engagement within 8 months.
• $250k Revenue Lift from deal-driven conversions.
• +20% CSAT improvement through usability optimizations and onboarding support.
• +15% Feature Adoption for Friends Finder and Mega Deals.

## Real-World Impact

This case study highlights how blending social commerce mechanics with personalized deal surfaces can accelerate growth. The framework can be applied to other consumer platforms where user retention and monetization rely on a balance of discovery, social proof, and incentives.

## Learnings

• Embedding social features directly in discovery flows improved visibility and usage.
• Clear onboarding (Appcues + in-app guidance) reduced friction and improved CSAT.
• Iterative A/B testing was essential to optimize placement, copy, and timing for adoption.`,

  'payout-reconciliation': `# Case Study: Payout Reconciliation & Merchant Trust

## Context

As Flip scaled to millions of transactions, finance teams struggled to reconcile payouts across multiple payment providers and the ERP system. Manual reconciliation caused delays, created disputes, and reduced merchant trust in the platform. A solution was needed to automate reconciliation, improve transparency, and provide merchants with real-time payout visibility.

## Problem

• Finance teams spent 40+ hours/week reconciling transactions manually.
• Lack of real-time visibility increased dispute resolution times.
• Manual processes risked errors, requiring an additional FTE to manage reconciliation.
• Merchants lacked confidence due to opaque payout statements and delayed issue resolution.

## Approach & Process

1. **Discovery & Requirements Gathering**
   • Interviewed Finance, CX, and Merchant teams to map pain points in payout workflows.
   • Analyzed transaction data to identify mismatch patterns and reconciliation bottlenecks.
   • Defined success criteria: automation, transparency, audit trails, and 100% visibility.

2. **Solution Design**
   • Built a reconciliation service with a rules engine to auto-match transactions, fees, and adjustments.
   • Designed audit trails and exception queues for unresolved items.
   • Created merchant-facing payout dashboards for real-time transparency.

3. **Execution & Collaboration**
   • Partnered with Finance and Engineering teams in Agile sprints using Jira.
   • Implemented backfill migration plans to cover historical data.
   • Developed Looker dashboards for Finance Ops to monitor reconciliation coverage.

## Implementation

• Unified payout ledger integrating ERP + payment provider APIs.
• Exception handling with SLA alerts to flag unresolved items.
• Merchant portal module showing real-time payout statements and transaction status.
• Weekly risk reviews and progress updates with Finance leadership.

## Outcomes

• Saved 40+ hours/week of Finance Ops workload.
• Avoided the need for 1 full-time hire (FTE) through automation.
• Increased Merchant Trust Score by +30% through transparent payout visibility.
• Achieved 100% transaction visibility, reducing disputes and escalation times.

## Real-World Impact

By automating reconciliation, Flip improved both internal efficiency and external merchant trust. This framework can be applied across fintech, SaaS, or marketplace businesses where payout integrity and transparency are critical to scaling.

## Learnings

• Data contracts and clear tolerances prevented mismatches and rework.
• Finance teams valued traceability and searchability as much as totals.
• Proactive merchant-facing dashboards reduced tickets before they escalated to support.`,

  'ai-support': `# Case Study: AI-Powered Customer Support

## Context

As Flip expanded its merchant and customer base, support volumes surged. Agents spent too much time on repetitive queries such as order status, refunds, and returns. To scale efficiently and maintain service quality, Flip invested in AI-powered automation to handle routine inquiries while freeing human agents for complex cases.

## Problem

• Rising support volume created longer response times.
• 60–70% of tickets were repetitive and rule-based.
• Agent productivity was capped, requiring potential headcount increases.
• Customer satisfaction (CSAT) dropped due to delayed resolutions.

## Approach & Process

1. **Discovery & Requirements Gathering**
   • Analyzed ticket data in Looker to identify the top 10 recurring inquiry types.
   • Partnered with CX teams to map workflows for refunds, order tracking, and cancellations.
   • Defined success metrics: reduced response time, higher FCR (First Contact Resolution), and improved CSAT.

2. **Solution Design**
   • Designed decision-tree automation for structured inquiries.
   • Integrated NLP models to detect intent and route queries automatically.
   • Built escalation triggers for complex or ambiguous tickets.

3. **Execution & Collaboration**
   • Implemented automation flows in CX platforms, tested via sandbox environments.
   • Trained models using historical ticket data to refine intent recognition.
   • Partnered with engineering to integrate ERP/Order APIs for real-time lookups.

## Implementation

• Automated workflows for refunds, returns, and shipping status inquiries.
• AI-powered chatbot with fallback-to-human escalation for edge cases.
• Weekly monitoring of confusion matrix and retraining based on misclassified tickets.
• Embedded Appcues tips for CX agents to understand automation coverage.

## Outcomes

• 1,000+ inquiries auto-resolved each month.
• Response times reduced by 30%, improving SLA adherence.
• Agent productivity +45%, as time shifted to complex, high-value tickets.
• Customer satisfaction +25% due to faster and more consistent resolutions.

## Real-World Impact

The project showed how AI can absorb routine customer support volume while preserving empathy for high-touch cases. Similar frameworks can be applied in e-commerce, SaaS, or fintech where scalability and cost efficiency are critical to customer experience.

## Learnings

• Guardrails (confidence thresholds and clear escalation paths) were as critical as automation itself.
• Transparency in refund policies reduced error cases and escalations.
• Human + AI collaboration delivered better outcomes than full automation.`,

  'supply-demand': `# Case Study: Supply & Demand Signal Capture

## Context

Flip's rapid growth exposed inefficiencies in inventory management. Stockouts caused lost sales and poor customer experience, while over-ordering led to waste and excess holding costs. To address this, the team developed a demand signal capture feature (waitlists and demand scoring) that proactively identified and responded to demand patterns.

## Problem

• Frequent stockouts reduced conversion rates and sales opportunities.
• Procurement teams lacked real-time demand visibility.
• Forecasting was reactive, based on historical sales rather than active intent signals.
• Overstocking led to 10% excess inventory waste in certain categories.

## Approach & Process

1. **Discovery & Requirements Gathering**
   • Analyzed out-of-stock (OOS) events and estimated lost GMV.
   • Mined user behavior (searches, add-to-carts, waitlist sign-ups) for intent signals.
   • Interviewed procurement and planning teams to identify gaps in current forecasting.

2. **Solution Design**
   • Built a "Notify Me" waitlist feature to capture unmet demand at the SKU level.
   • Designed demand scoring models combining behavioral and historical data.
   • Created dashboards to visualize high-risk SKUs and prioritize replenishment.

3. **Execution & Collaboration**
   • Partnered with engineering and data science teams to integrate demand signals into ERP workflows.
   • Conducted A/B tests on waitlist placement and messaging to maximize sign-ups.
   • Delivered weekly demand reports to planners, synced via Looker dashboards.

## Implementation

• Embedded "Notify Me" and back-in-stock alerts into the product pages.
• Developed procurement dashboards in Looker to track SKU-level demand vs. supply.
• Integrated demand scores into ERP procurement logic for smarter reordering.
• Automated email/SMS restock notifications to convert waitlisted users.

## Outcomes

• 15% stockout reduction across targeted categories.
• +20% faster procurement cycles for high-demand SKUs.
• 10% waste reduction by aligning orders with real demand.
• +30% forecast accuracy improvement by blending behavioral and sales data.

## Real-World Impact

This initiative transformed OOS moments from lost sales into actionable insights. The framework can be applied in e-commerce, retail, and supply chain planning systems, enabling more resilient inventory strategies and better customer experience.

## Learnings

• Real-time intent capture proved more reliable than relying solely on historical data.
• Cross-functional collaboration (Ops + Data + Procurement) ensured actionable insights.
• Customer-facing transparency (waitlist notifications) both recovered sales and built trust.`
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