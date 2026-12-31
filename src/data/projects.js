export const projects = [
  {
    slug: 'inventmap',
    kind: 'independent',
    kindLabel: 'Independent Project',
    name: 'InventMap',
    category: 'Inventory Management Software & REST API',
    status: 'In development',
    summary:
      'A multi-tenant inventory management platform designed to help businesses manage products, stock, warehouses, and day-to-day inventory operations.',
    overview:
      'InventMap is an API-first internal business management platform currently being developed to help organizations keep track of their products, warehouses, stock levels, and related operations in one place. It is built as a multi-tenant system—allowing multiple businesses to operate securely within the same platform with their own data and teams. It is a business operations tool, not an e-commerce store.',
    problem:
      'Many growing businesses still manage stock using spreadsheets, notebooks, or disconnected tools. That makes it easy to lose track of stock levels, mix up warehouse records, or give team members more access than they should have. When purchasing, sales, and warehouse teams are not working from the same information, avoiding stockouts and reconciling records becomes much harder.',
    solution:
      'InventMap is being built as a centralized inventory management platform with a structured REST API at its core. Each business can create its own organization, operate multiple warehouses, and manage team members with clear roles and permissions. By recording inventory as a set of controlled business operations rather than manual edits, InventMap aims to give owners and managers reliable visibility and a solid foundation that other applications can connect to.',
    targetUsers: [
      'Business owners',
      'Administrators',
      'Inventory managers',
      'Warehouse staff',
      'Sales staff',
      'Procurement officers',
    ],
    keyCapabilities: [
      'Organizations and multi-tenant workspaces',
      'Multiple warehouses per business',
      'Products and inventory records',
      'Stock movements and warehouse transfers',
      'Purchase orders, suppliers, and receiving',
      'Sales orders, customers, and fulfillment',
      'Employees, roles, and permissions',
      'Inventory and operational reports',
    ],
    completedFeatures: [
      'User registration with automatic organization (company) creation',
      'API authentication with login, logout, and current-user endpoints (Laravel Sanctum tokens)',
      'Email verification endpoint with signed-link validation',
      'Multi-organization membership: users can belong to multiple organizations and view their organizations, roles, and permissions',
      'Organization context validation and tenant membership checks (via request header verification)',
      'Role and permission foundation with seeded permissions (products, inventory, transfers, orders, reports, etc.)',
      'Database structure for core inventory entities (companies, products, categories, product variants, warehouses, and inventory records)',
      'Feature test coverage for organization membership and permissions retrieval',
    ],
    plannedFeatures: [
      'Full product catalog management endpoints and workflows',
      'Stock receiving, deductions, adjustments, and stock movement history',
      'Multi-warehouse stock transfers and approval workflows',
      'Suppliers, purchase orders, and purchase receiving',
      'Customers, sales orders, and order fulfillment',
      'Employee invitation and team management workflows',
      'Inventory and operational reporting module',
      'Customer-facing application interface and production deployment',
    ],
    technologies: ['PHP', 'Laravel', 'MySQL', 'REST APIs', 'Laravel Sanctum'],
    contribution: [
      'Product planning and domain modeling for multi-tenant inventory operations',
      'Backend architecture and REST API design (PHP / Laravel)',
      'Database schema design for organizations, products, warehouses, and stock records',
      'Authentication, organization membership, and role-based permission setup',
      'Writing feature tests to verify organization and permission behavior',
    ],
    challenges: [
      'Designing a multi-tenant data model where each business\'s data stays isolated and secure.',
      'Representing inventory as reliable stock movements rather than simple quantity edits, to support traceability.',
      'Balancing a clear API structure with practical business workflows (roles, permissions, warehouses, orders).',
    ],
    outcome:
      'In active development. Core identity, authentication, and organization foundations are in place; inventory domain modules and the user interface are still being built. Not yet deployed.',
    note: 'Verified against the InventMap codebase: core identity, authentication, and organization foundations are in place, while inventory domain modules and the user interface are still being developed. Not yet deployed.',
    image: null,
    liveUrl: null,
  },
  {
    slug: 'olarms',
    kind: 'professional-contribution',
    kindLabel: 'Professional Contribution',
    name: 'OLARMS',
    category: 'Land Administration Platform (Public Sector)',
    status: 'Live platform',
    summary:
      'A land administration platform supporting digital application processing, approval workflows, payment operations, and related government processes.',
    overview:
      'OLARMS (Ogun State Land Administration and Revenue Management System) is a public-sector land administration platform used for digitizing land-related application and revenue processes. This is a professional project I contributed to as part of a team; it is not owned or independently delivered by Tuoll Digital.',
    problem:
      'Land administration processes often involve multiple application steps, approvals, records, and payments. Manual or fragmented handling can make processing slower, harder to track, and more difficult for stakeholders to manage consistently.',
    solution:
      'The platform supports digital application handling, workflow-driven approvals, and payment-related processes in a centralized system. (Publicly accessible platform; details below reflect my contribution areas, not full platform ownership.)',
    contribution: [
      'Backend development using PHP and Laravel (team contribution).',
      'REST API development to support application features and integrations.',
      'Implementation of application and approval workflow logic.',
      'Payment processing and integration support.',
      'Database operations and business-logic implementation.',
    ],
    technologies: ['PHP', 'Laravel', 'REST APIs', 'MySQL'],
    challenges: [
      'Working within established workflows and business rules while keeping changes reliable.',
      'Supporting integrations and data handling with care for accuracy and consistency.',
    ],
    outcome:
      'Publicly accessible platform. My role was a professional engineering contribution within a team; specific outcomes and internal metrics are not disclosed.',
    note: 'Professional contribution (employment/team project). Listed to describe my engineering role only—Tuoll Digital does not claim ownership or sole delivery of this platform.',
    image: null,
    liveUrl: 'https://olarms.ogunstate.gov.ng/',
    // Set to true once permission to link publicly is confirmed.
    publicLinkApproved: false,
  },
  {
    slug: 'monievault',
    kind: 'professional-contribution',
    kindLabel: 'Professional Contribution',
    name: 'Monievault',
    category: 'Cooperative Financial Management Platform',
    status: 'Live platform',
    summary:
      'A cooperative management platform that helps cooperatives manage member savings, loans, contributions, wallets, and reporting in one place.',
    overview:
      'MoniVault is a cooperative management platform built primarily for Nigerian staff, thrift, and multipurpose cooperatives. It replaces manual ledgers and spreadsheets with tools for member wallets, savings tracking, loan workflows, and admin reporting. This is a professional project I contributed to as part of a team; it is not owned or independently delivered by Tuoll Digital.',
    problem:
      'Many cooperatives manage member contributions, savings, loans, and records using manual ledgers or spreadsheets. This can create reconciliation issues, slow approvals, limited visibility, and operational errors as membership grows.',
    solution:
      'MoniVault provides a centralized platform for cooperative operations, including member/scheme management, savings and loan workflows, wallet and payment operations, and reporting. (Description based on publicly available product information; my role was a backend engineering contribution.)',
    contribution: [
      'Laravel backend development (team contribution).',
      'API development and integrations.',
      'Financial reporting and data-processing support.',
      'Database operations and business-logic implementation.',
      'Support for application workflows around cooperative operations.',
    ],
    technologies: ['PHP', 'Laravel', 'REST APIs', 'MySQL'],
    challenges: [
      'Handling financial and member data with care for accuracy and consistency.',
      'Supporting configurable workflows (such as approvals and reporting) within a real product codebase.',
    ],
    outcome:
      'Publicly accessible platform. My role was a professional engineering contribution within a team; specific outcomes and internal metrics are not disclosed.',
    note: 'Professional contribution (employment/team project). Listed to describe my engineering role only—Tuoll Digital does not claim ownership or sole delivery of this platform.',
    image: null,
    liveUrl: 'https://monivault.ng/',
    // Set to true once permission to link publicly is confirmed.
    publicLinkApproved: false,
  },
]
