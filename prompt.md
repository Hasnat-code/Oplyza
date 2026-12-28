Codex Prompt --- Add AI Services Content to the Existing Company Website
Objective
Update the existing frontend so it clearly presents our company as a
software and AI automation services provider.

The company offers: - AI Voice Agents. - AI Website Chatbots. - WhatsApp
and Messaging AI Assistants. - AI Agents and Business Workflow
Automation. - Custom AI Integrations. - Additional AI automation
services such as email automation, CRM automation, document processing,
reporting, invoice extraction, and e-commerce support.

The full service and business specification is in agent.md. Read that
file completely before making changes and use it as the source of truth
for service names, descriptions, use cases, and content rules.
Critical: Preserve the Existing Frontend
Keep the existing frontend as it is. Do not redesign it.

This is a content and service-presentation update, not a redesign or
rebuild.

You MUST: 1. Inspect the existing project before editing. 2. Identify
its framework, routing, components, styling system, assets, and current
page structure. 3. Preserve the current layout, section order, page
structure, spacing system, typography, colours, visual identity,
animations, responsive behavior, and component style. 4. Reuse existing
components and patterns wherever possible. 5. Add or replace only the
content and the minimum UI elements needed to present the AI services.
6. Keep existing working functionality intact.

You MUST NOT: - Replace the current design with a new template. - Change
the overall layout or page structure. - Change the theme, brand colours,
typography, or visual direction. - Remove existing sections just because
you prefer a different structure. - Replace the current frontend
framework or styling system. - Rewrite the project from scratch. - Add
unnecessary dependencies. - Add a new dashboard or SaaS application
interface. - Add fake statistics, testimonials, client logos, case
studies, awards, or company credentials. - Add buttons or forms that
look functional but do not work.

If the current design has a section that can naturally hold the new
service content, update that section rather than creating a new layout.
If a required service category has no suitable place, add it using the
same existing design patterns and visual language.
Step 1 --- Inspect Before Editing
Before writing code: - Review the folder and file structure. - Read the
package/configuration files and relevant existing components. - Find the
home page, services section/page, navigation, footer, contact section,
and reusable cards. - Identify existing CTA destinations and form
behavior. - Identify the actual company name, logo, contact details,
brand colours, and assets from the project. - Check which content is
already present and should be retained.

Do not assume the project uses a particular framework. Follow the
existing implementation.
Step 2 --- Update the Website Positioning
The website should communicate this business positioning:

We build AI-powered solutions that help businesses automate customer
communication, capture and manage leads, and streamline everyday
operations.

Use a concise supporting message explaining that the company builds
practical AI voice agents, website chatbots, messaging assistants, and
custom business automation workflows.

Keep the existing hero layout and design. Update only the copy and CTA
labels if necessary to make the company's services clear.

Suggested CTA labels, subject to existing functionality: - Explore Our
Services - Request a Demo - Discuss Your Project - Contact Us

Do not invent a booking link or consultation process. Link CTAs to the
existing working services/contact destinations.
Step 3 --- Present the Main Service Categories
Use the existing service cards, grid, tabs, sections, or page patterns.
Present these five primary categories prominently:
1. AI Voice Agents
Explain that we build AI phone assistants for: - AI receptionists. -
Appointment booking and reminders. - Customer support calls. - Lead
qualification calls. - Outbound follow-ups and reminders. - Order-taking
and reservation inquiries.

Emphasize natural voice conversations, business-specific knowledge,
integrations, and human handoff.
2. AI Website Chatbots
Include: - Customer support chatbots. - Sales and lead-generation
chatbots. - Appointment and booking assistants. - Knowledge-base
chatbots. - E-commerce product assistants. - Property and service
discovery assistants.

Emphasize answering visitor questions, guiding users, collecting leads,
and connecting to business systems.
3. WhatsApp and Messaging AI
Include: - WhatsApp AI customer assistants. - Sales and product inquiry
assistants. - Order and booking updates. - Customer follow-up
workflows. - Human handoff and conversation routing.

Do not imply that a WhatsApp integration is already active unless the
project contains a real integration. Present it as a service we can
implement.
4. AI Agents and Workflow Automation
Include: - AI email assistants. - AI sales and lead-management agents. -
AI CRM assistants. - AI document-processing agents. - AI
recruitment-support assistants. - AI reporting agents. - Custom
multi-step workflow automation.

Explain that agents can use approved tools and integrations to perform
business tasks, with permissions, logs, and human approval where needed.
5. Custom AI Integrations and Business Automation
Include: - CRM and database integrations. - API integrations. - Invoice
and receipt extraction. - Data-entry automation. - Internal knowledge
assistants. - E-commerce support automation. - Custom business
workflows.

Keep the presentation concise. Do not put every sub-service in the main
navigation. Use detail sections, expandable content, or service detail
pages only if they fit the existing architecture.
Step 4 --- Add Industry Use Cases
If the existing frontend has an industries, solutions, or use-cases
section, update it to show relevant examples for:
- Clinics and Healthcare: AI receptionist, appointment booking,
  reminders, inquiry handling.
- Real Estate: property inquiry chatbot, lead qualification,
  viewing requests, follow-ups.
- E-commerce and Retail: product assistant, order inquiries,
  returns/policy support, WhatsApp assistance.
- Restaurants: reservation inquiries, order taking, menu
  questions, notifications.
- Hotels and Hospitality: guest inquiries, reservation support,
  request routing.
- Marketing and Professional Services: lead management, email
  automation, CRM updates, reporting.
- Education: course inquiries, admission FAQs, lead capture,
  consultation booking.
These are example industries and use cases. Do not present them as
existing clients or completed projects.

If the current frontend has no appropriate section, add a compact
section using the existing components and styling. Do not restructure
the website.
Step 5 --- Explain How We Work
If the existing page has a process/how-it-works section, update its
content to describe:
1. Discover: Understand the client's business, problems, and
   current workflow.
2. Plan: Define the AI solution, scope, integrations, and approval
   rules.
3. Build: Develop and configure the chatbot, voice agent, or
   automation.
4. Integrate: Connect approved business tools and communication
   channels.
5. Test: Validate normal cases, edge cases, and human handoff.
6. Launch and Improve: Deploy, monitor, and refine the solution.
Preserve the current process-section design.
Step 6 --- Improve Service Detail and Conversion Content
Every service card or detail section should make these points
understandable: - What the service is. - What business problem it
solves. - What it can do. - Which businesses may benefit. - What the
visitor should do next.

Use concise business-focused copy. Prefer outcomes over technical
jargon.

Where appropriate, use a consistent CTA such as "Discuss This Solution"
or "Request a Demo". All CTAs must point to an existing working contact
route, form, or destination.

If a contact form already exists, preserve its fields and submission
behavior. Do not create a fake form or claim a message was sent if no
backend submission exists.
Step 7 --- Trust, Accuracy, and Safety
Use the following content rules: - Never invent customers, client logos,
testimonials, reviews, awards, certifications, or case studies. - Never
invent company history, team size, years of experience, or performance
statistics. - Do not promise guaranteed revenue, perfect AI accuracy, or
complete replacement of human staff. - Describe integrations as
available implementation capabilities unless they are already
connected. - Explain that complex or uncertain conversations can be
handed to a human. - Do not expose API keys, credentials, or secrets in
frontend code. - Do not add claims of compliance or certification unless
verified in the project. - Do not add fake live dashboards, fake
counters, or fake chatbot/voice demos.
Step 8 --- Responsive and Accessibility Requirements
Maintain the existing responsive behavior. Check: - Desktop, tablet, and
mobile layouts. - Service cards and headings at narrow widths. -
Navigation and CTA usability. - Text contrast and readable line
lengths. - Keyboard accessibility for interactive elements. - Semantic
headings and descriptive link text. - Existing animations and hover
states.

Do not introduce horizontal overflow or layout shifts.
Step 9 --- SEO and Content Structure
Without changing the design: - Use one clear primary page heading. -
Maintain a logical heading hierarchy. - Use descriptive page titles and
meta descriptions if the project already manages them. - Use meaningful
service-related wording naturally. - Preserve existing URLs and routes
where possible. - Add or update metadata only in the project's
established pattern. - Do not add keyword stuffing.
Step 10 --- Implementation and Verification
After making changes: 1. Run the project's existing lint, type-check,
and build commands when available. 2. Fix errors introduced by your
changes. 3. Check that all existing routes still work. 4. Check every
updated CTA and navigation link. 5. Confirm existing forms still behave
as before. 6. Verify desktop and mobile layouts. 7. Confirm no existing
design system or unrelated component was unnecessarily changed.

Do not claim tests passed unless you actually ran them.
Final Response Required from Codex
When finished, report: - Which files were changed. - Which service
categories and sections were updated. - Any new components or routes
added, with reasons. - Which checks/build commands were run and their
actual results. - Any missing information that still needs to be
supplied by the company owner (for example, real contact details,
verified testimonials, or working integrations).
Final Priority
If any instruction conflicts, follow this priority:
1. Preserve the existing frontend design and layout.
2. Keep existing functionality working.
3. Use agent.md as the source of truth for business services and
   content.
4. Add the service content in the smallest, cleanest way that fits the
   existing frontend.
Do not redesign. Do not rebuild. Do not change the layout. Update the
existing frontend so it clearly shows all the AI services our company
offers.