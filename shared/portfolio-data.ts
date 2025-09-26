import type { CaseStudy, Framework, BlogPost } from './portfolio-schema';

export const caseStudies: CaseStudy[] = [
  {
    id: 'erp-rollout',
    title: 'ERP 2.0 Rollout & Shopify Integration',
    subtitle: 'Scaling commerce infrastructure for 5,000+ brands',
    domain: 'B2B SaaS',
    role: 'Senior Product Manager',
    duration: '15 months',
    tags: ['ERP', 'Integration', 'Shopify', 'Operations'],
    kpis: [
      { label: 'Brands Onboarded', value: '5,000+', trend: 'up' },
      { label: 'SKUs Managed', value: '300k+', trend: 'up' },
      { label: 'PO Error Reduction', value: '20%', trend: 'up' },
      { label: 'Fulfillment Accuracy', value: '+35%', trend: 'up' }
    ],
    situation: "Flip's legacy ERP was unstable and not scalable enough to onboard thousands of merchants and SKUs. The system was becoming a bottleneck for business growth.",
    task: "Rebuild ERP modules for vendor onboarding, order flow, and finance reconciliation while ensuring zero downtime during the transition.",
    action: "Partnered with engineering, design, and operations to rebuild ERP modules. Integrated Shopify via Canal & Convictional, enabling direct supplier onboarding and order-to-cash automation. Documented processes in Confluence, mapped flows in Miro, and managed rollouts via Agile sprints in Jira.",
    result: "Successfully onboarded 5,000+ brands and 300k+ SKUs in 15 months. Reduced PO errors by 20% and boosted fulfillment accuracy by 35%. Established ERP as the system of record for finance and operations.",
    nextSteps: "Implement predictive analytics for demand forecasting and expand integration capabilities to include additional marketplace platforms.",
    stakeholders: ['Engineering Team', 'Operations', 'Finance', 'Design', 'Vendor Partners'],
    timeline: [
      {
        phase: 'Discovery & Planning',
        duration: '2 months',
        activities: ['Stakeholder interviews', 'Technical architecture review', 'Process mapping']
      },
      {
        phase: 'Development & Integration',
        duration: '8 months',
        activities: ['ERP module rebuild', 'Shopify integration', 'Testing & validation']
      },
      {
        phase: 'Rollout & Optimization',
        duration: '5 months',
        activities: ['Phased rollout', 'Training', 'Performance optimization']
      }
    ]
  },
  {
    id: 'customer-engagement',
    title: 'Customer Engagement Features',
    subtitle: 'Friends Finder & Mega Deals for mobile commerce',
    domain: 'B2C Mobile',
    role: 'Product Manager',
    duration: '8 months',
    tags: ['Mobile', 'Social Commerce', 'A/B Testing', 'Growth'],
    kpis: [
      { label: 'New User Engagement', value: '+25%', trend: 'up' },
      { label: 'Revenue Lift', value: '$250k', trend: 'up' },
      { label: 'CSAT Improvement', value: '+20%', trend: 'up' },
      { label: 'Feature Adoption', value: '+15%', trend: 'up' }
    ],
    situation: "User engagement on Flip's mobile commerce app needed a boost during holiday and high-volume sales periods. Customer retention was declining.",
    task: "Design and implement social shopping features and dynamic discount mechanisms to increase engagement and drive revenue during peak periods.",
    action: "Designed and tested Friends Finder (social shopping) and Mega Deals (dynamic discounts) based on merchant feedback and behavioral analytics in Mixpanel. Partnered with data science to run A/B tests, track CTRs, and optimize user journeys. Evangelized features through Appcues in-app guides, tutorials, and Loom demos.",
    result: "Increased new user engagement by 25%, added $250k in revenue lift during holiday promotions. Boosted CSAT by 20% and feature adoption by 15% across 2,000+ merchants.",
    nextSteps: "Expand social features with user-generated content and implement AI-powered personalized deals based on user behavior patterns.",
    stakeholders: ['Data Science', 'Mobile Dev Team', 'Marketing', 'Merchants', 'UX Design'],
    timeline: [
      {
        phase: 'Research & Design',
        duration: '2 months',
        activities: ['User research', 'Competitive analysis', 'Feature design']
      },
      {
        phase: 'Development & Testing',
        duration: '4 months',
        activities: ['Feature development', 'A/B test setup', 'Quality assurance']
      },
      {
        phase: 'Launch & Optimization',
        duration: '2 months',
        activities: ['Feature launch', 'Performance monitoring', 'Optimization']
      }
    ]
  },
  {
    id: 'payout-reconciliation',
    title: 'Payout Reconciliation & Merchant Trust',
    subtitle: 'Real-time transaction transparency for millions of transactions',
    domain: 'FinTech',
    role: 'Product Manager',
    duration: '6 months',
    tags: ['FinTech', 'Reconciliation', 'Finance Operations', 'Trust'],
    kpis: [
      { label: 'Finance Time Saved', value: '40+ hrs/week', trend: 'up' },
      { label: 'Avoided Headcount', value: '1 FTE', trend: 'up' },
      { label: 'Merchant Trust Score', value: '+30%', trend: 'up' },
      { label: 'Transaction Visibility', value: '100%', trend: 'up' }
    ],
    situation: "Vendors demanded transaction IDs for reconciliation, but Flip's ERP couldn't generate them without heavy re-architecture. This created friction and trust issues with merchants.",
    task: "Provide real-time payout and transaction visibility without major system changes while maintaining merchant trust and reducing finance team workload.",
    action: "Ran joint workshops with finance, engineering, and vendor groups to uncover root pain points. Designed a Payout Activity Log showing real-time payout and order flow visibility. Validated with UAT alongside finance and vendor pilot groups before rollout.",
    result: "Saved 40+ hours/week of finance team reconciliation time and avoided the need for an additional hire. Restored merchant trust by providing real-time transparency into millions of transactions.",
    nextSteps: "Implement automated reconciliation alerts and expand reporting capabilities with advanced analytics dashboard.",
    stakeholders: ['Finance Team', 'Engineering', 'Vendor Partners', 'Operations'],
    timeline: [
      {
        phase: 'Problem Discovery',
        duration: '1 month',
        activities: ['Stakeholder workshops', 'Pain point analysis', 'Requirements gathering']
      },
      {
        phase: 'Solution Design',
        duration: '2 months',
        activities: ['Activity log design', 'Technical feasibility', 'UX wireframes']
      },
      {
        phase: 'Development & Testing',
        duration: '2 months',
        activities: ['Feature development', 'UAT with pilot groups', 'Performance testing']
      },
      {
        phase: 'Rollout',
        duration: '1 month',
        activities: ['Full rollout', 'Training', 'Monitoring']
      }
    ]
  },
  {
    id: 'ai-support',
    title: 'AI-Powered Customer Support',
    subtitle: 'Automated workflows reducing response times by 30%',
    domain: 'AI/Automation',
    role: 'Product Manager',
    duration: '10 months',
    tags: ['AI', 'Automation', 'Customer Support', 'NLP'],
    kpis: [
      { label: 'Auto-resolved Inquiries', value: '1,000+/month', trend: 'up' },
      { label: 'Response Time Reduction', value: '30%', trend: 'up' },
      { label: 'Agent Productivity', value: '+45%', trend: 'up' },
      { label: 'Customer Satisfaction', value: '+25%', trend: 'up' }
    ],
    situation: "Customer support response times were slow, and high inquiry volumes were overwhelming CX agents. The team needed scalable automation to handle routine inquiries.",
    task: "Design and implement AI-driven chat automation and refund logic to reduce response times while maintaining service quality and handling complex escalations.",
    action: "Partnered with CX and engineering to design AI-driven chat automation and refund logic using NLP models and decision trees. Integrated workflows into Flip's support stack, tested with UAT to handle exceptions and escalation paths.",
    result: "Auto-resolved 1,000+ monthly inquiries, reduced average response time by 30%, and significantly improved user satisfaction scores post-resolution.",
    nextSteps: "Expand AI capabilities to handle more complex queries and implement predictive support to proactively address customer issues.",
    stakeholders: ['Customer Experience', 'Engineering', 'Data Science', 'QA Team'],
    timeline: [
      {
        phase: 'AI Strategy & Planning',
        duration: '2 months',
        activities: ['AI capability assessment', 'Use case identification', 'Technical planning']
      },
      {
        phase: 'Model Development',
        duration: '4 months',
        activities: ['NLP model training', 'Decision tree logic', 'Integration development']
      },
      {
        phase: 'Testing & Optimization',
        duration: '3 months',
        activities: ['UAT with CX team', 'Performance tuning', 'Exception handling']
      },
      {
        phase: 'Launch & Monitoring',
        duration: '1 month',
        activities: ['Full deployment', 'Performance monitoring', 'Continuous optimization']
      }
    ]
  },
  {
    id: 'supply-demand',
    title: 'Supply & Demand Signal Capture',
    subtitle: 'Waitlist feature reducing stockouts by 15%',
    domain: 'Supply Chain',
    role: 'Product Manager',
    duration: '12 months',
    tags: ['Supply Chain', 'Forecasting', 'Inventory', 'Optimization'],
    kpis: [
      { label: 'Stockout Reduction', value: '15%', trend: 'up' },
      { label: 'Procurement Speed', value: '+20%', trend: 'up' },
      { label: 'Waste Reduction', value: '10%', trend: 'up' },
      { label: 'Forecast Accuracy', value: '+30%', trend: 'up' }
    ],
    situation: "Stockouts on high-demand products and waste from expiry-prone SKUs were hurting both customers and vendors. The supply chain lacked real-time demand signals.",
    task: "Implement demand capture mechanisms and optimize inventory management to reduce stockouts while minimizing waste from expired products.",
    action: "Added 'Notify Me' waitlist feature to capture real-time demand. Integrated supplier lead-time windows, safety stock rules, and expiry-driven logic into ERP forecasting. Shifted warehouse logic to first-expiry-first-out (FEFO) shipments.",
    result: "Stockouts dropped by 15% across top 100 SKUs, procurement speed improved by 20%, and waste from expired products decreased by 10%.",
    nextSteps: "Implement machine learning for demand prediction and expand supplier integration for real-time inventory updates.",
    stakeholders: ['Supply Chain', 'Warehouse Operations', 'Vendor Partners', 'Data Analytics'],
    timeline: [
      {
        phase: 'Supply Chain Analysis',
        duration: '3 months',
        activities: ['Current state analysis', 'Vendor interviews', 'Data collection']
      },
      {
        phase: 'Waitlist & Logic Development',
        duration: '4 months',
        activities: ['Notify Me feature', 'FEFO logic', 'Forecasting integration']
      },
      {
        phase: 'Integration & Testing',
        duration: '3 months',
        activities: ['ERP integration', 'Warehouse testing', 'Performance validation']
      },
      {
        phase: 'Optimization & Scale',
        duration: '2 months',
        activities: ['Performance optimization', 'Scale testing', 'Continuous improvement']
      }
    ]
  }
];

export const frameworks: Framework[] = [
  {
    id: 'okrs',
    name: 'OKRs (Objectives & Key Results)',
    description: 'Goal-setting framework for measurable outcomes',
    category: 'Strategy',
    useCase: 'Aligning teams on quarterly objectives with measurable key results',
    example: 'Objective: Improve user engagement. KR1: Increase DAU by 25%. KR2: Reduce churn by 15%.'
  },
  {
    id: 'jtbd',
    name: 'Jobs-to-be-Done (JTBD)',
    description: 'Framework for understanding customer motivations',
    category: 'Research',
    useCase: 'Discovering what customers are trying to accomplish',
    example: 'When I want to reconcile payments, I want real-time visibility so I can trust the platform.'
  },
  {
    id: 'ice-rice',
    name: 'ICE/RICE Scoring',
    description: 'Prioritization framework based on Impact, Confidence, Ease',
    category: 'Prioritization',
    useCase: 'Ranking features and initiatives for roadmap planning',
    example: 'Feature A: Impact(8) × Confidence(7) × Ease(6) = 336 score'
  },
  {
    id: 'opportunity-solution-tree',
    name: 'Opportunity-Solution Tree',
    description: 'Visual framework for connecting opportunities to solutions',
    category: 'Problem Solving',
    useCase: 'Mapping customer problems to potential solutions',
    example: 'Opportunity: Slow support response → Solutions: AI chat, self-service, agent tools'
  },
  {
    id: 'prd-specs',
    name: 'PRD & Technical Specs',
    description: 'Detailed product requirements and technical specifications',
    category: 'Documentation',
    useCase: 'Communicating product vision and technical requirements',
    example: 'User story: As a merchant, I want to see payout status so I can track earnings'
  },
  {
    id: 'experiment-design',
    name: 'Experiment Design',
    description: 'A/B testing and hypothesis-driven development',
    category: 'Validation',
    useCase: 'Testing product hypotheses with controlled experiments',
    example: 'Hypothesis: Adding social proof will increase conversion by 15%'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'erp-lessons',
    title: 'Lessons from Scaling ERP Systems',
    excerpt: 'Key insights from rebuilding core infrastructure while maintaining business continuity.',
    date: '2024-03-15',
    readTime: '8 min read',
    tags: ['ERP', 'Scale', 'Infrastructure'],
    slug: 'erp-lessons'
  },
  {
    id: 'ai-product-management',
    title: 'AI in Product Management: Beyond the Hype',
    excerpt: 'Practical applications of AI in product workflows and decision-making processes.',
    date: '2024-02-28',
    readTime: '6 min read',
    tags: ['AI', 'Product Management', 'Automation'],
    slug: 'ai-product-management'
  },
  {
    id: 'customer-trust-fintech',
    title: 'Building Customer Trust in FinTech Products',
    excerpt: 'How transparency and real-time data can transform customer relationships.',
    date: '2024-01-20',
    readTime: '5 min read',
    tags: ['FinTech', 'Trust', 'UX'],
    slug: 'customer-trust-fintech'
  }
];