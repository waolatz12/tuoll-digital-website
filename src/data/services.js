import { AppWindow, Workflow, ServerCog, Plug, Sparkles } from 'lucide-react'

export const services = [
  {
    id: 'custom-business-software',
    icon: AppWindow,
    title: 'Custom Business Software',
    summary:
      'Web applications and business websites built around the way you work, so your team can operate with less friction and more clarity.',
    description:
      'We design and develop practical software tailored to your business processes. This can include inventory management systems, business management platforms, customer management systems, dashboards, and other web applications built for day-to-day operations. We also build custom websites for small and medium businesses that need a clear, professional online presence.',
    points: [
      'Business management platforms and internal tools',
      'Inventory, customer, and operations dashboards',
      'Tailored web applications for specific workflows',
      'Custom websites for small and medium businesses',
    ],
  },
  {
    id: 'business-process-automation',
    icon: Workflow,
    title: 'Business Process Automation',
    summary:
      'Reduce repetitive manual work by automating the routine steps that slow your team down.',
    description:
      'We help businesses cut down on repetitive tasks and manual handoffs. By connecting the right steps and tools, we make everyday processes faster, more consistent, and easier to manage.',
    points: [
      'Automated notifications, approvals, and reminders',
      'Reporting and data processing workflows',
      'Task handoffs between teams and systems',
      'Integrations between existing business tools',
    ],
  },
  {
    id: 'backend-api-development',
    icon: ServerCog,
    title: 'Backend & API Development',
    summary:
      'Reliable backend systems and APIs that keep your products, data, and integrations working smoothly.',
    description:
      'We build the behind-the-scenes systems that power web and mobile applications. From data structure to secure access, we focus on dependable foundations that support your business as it grows.',
    points: [
      'REST API design and development',
      'Database architecture and data modeling',
      'Authentication and access control',
      'Backend services for web and mobile applications',
    ],
  },
  {
    id: 'software-integrations',
    icon: Plug,
    title: 'Software Integrations',
    summary:
      'Connect the tools you already use so information flows where it needs to, without constant manual copying.',
    description:
      'When your business relies on multiple tools, disconnected systems create extra work and mistakes. We build integrations that help your software work together as one dependable system.',
    points: [
      'Connect existing business tools and platforms',
      'Sync data between systems reliably',
      'Reduce duplicate data entry and manual transfers',
      'Create a clearer flow of information across operations',
    ],
  },
  {
    id: 'ai-solutions-integrations',
    icon: Sparkles,
    title: 'AI Solutions & Integrations',
    summary:
      'Practical AI features added where they make sense—to support your team, not complicate your systems.',
    description:
      'We explore AI where it can solve a real business problem. That might mean helping your team respond faster, find information more easily, or handle repetitive document work. Not every application needs AI, and we only recommend it when it adds clear value.',
    points: [
      'AI-powered customer support assistants',
      'Document processing and data extraction',
      'Intelligent information retrieval',
      'AI-assisted business workflows',
    ],
  },
]
