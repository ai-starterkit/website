---
# This page's words, as an ordered list of sections. CONTRIBUTING.md explains each section type.
# Links take a page ID (a file name in _pages/, such as policy), a web address or an email address.
browser_title: AI Maturity Assessment
description: Openly accessible AI maturity assessments for broad-access colleges and universities.
sections:
  - type: hero
    kicker: AI Maturity Assessment
    heading: Find out where your institution stands with AI, and what to do next
    lead: Every institution starts from a different place. This page brings trusted assessments together so you can see where you stand, compare your options, and leave with concrete next steps for your students, faculty and staff.
    body: Readiness is your capacity to adopt AI well. Maturity is how far you have already gone. Most tools here measure one or both.
    on_this_page_label: On this page
    parts:
      - type: quadrant
        id: where-you-stand
        label: "**Interactive** · select a quadrant"
        grid_label: Four places an institution can stand on readiness and maturity
        y_axis: Readiness
        x_axis: Maturity
        low: Low
        high: High
        intro_title: Four places an institution can stand
        intro_text: Select a quadrant to see what it means. The deeper the green, the further along the institution is.
        footnote: "One of the assessments below, the [AI Readiness and Maturity Framework ↗](https://self-assessment.lynnerupansell.ai) from Lynnerup & Ansell, shows where your institution sits on this grid."
        caption: "The assessments below help you find where your institution stands. [Compare assessments →](#assess-overall)"
        quadrants:
          - title: Untapped upside
            where: High readiness, low maturity
            text: The capacity is in place and the value is still to be captured.
            icon: rise
          - title: Leading the field
            where: High readiness, high maturity
            text: Practice and capacity reinforce each other, and the work now is to extend the lead.
            icon: flag
          - title: Catching up
            where: Low readiness, low maturity
            text: Both are early, and there is a clear place to start.
            icon: sprout
          - title: Foundations will pay off fast
            where: Low readiness, high maturity
            text: Use is ahead of the supports, so investment in governance, data and skills pays off quickly.
            icon: columns
  - type: group
    id: get-started
    on_this_page: "1 · Get started"
    heading: Get started
    body: Choose a way in, and set your institution up for a useful assessment.
    parts:
      - type: cards
        id: start
        style: learn
        heading: This page is for you if…
        items:
          - title: You want the full picture
            label: Start here
            details: Assess your institution overall
            text: Compare the comprehensive assessments side by side and pick the one that fits your goals and your context.
            link_text: See the assessments →
            link: "#assess-overall"
          - title: You have one area in mind
            label: Start here
            details: Examine a specific area or project
            text: Take a closer look at one area or proposed project, starting with how one university chose an AI platform.
            link_text: See focused resources →
            link: "#specific-area-or-project"
          - title: You are not sure where to start
            label: Coming soon
            details: Answer five quick questions
            text: Get two or three good places to begin. It is optional, and nothing you enter is saved.
      - type: text
        id: principles
        style: note
        body: |
          **Neutral by design.** The Starter Kit team built one of these assessments, and it sits alongside the others as one option among many.

          **A short, trusted list.** The AI Maturity Assessment working group chooses a small set of tools with broad-access institutions in mind, so you can choose quickly. Each card names its publisher, license and year. Last reviewed November 2026.

          **More on the way.** Partners including UNCF, Ed Advancement and SRI are developing further assessments, which we will add as they become available.
      - type: text
        id: what-to-do-first
        heading: Before you start
        points:
          - Start with what you want to improve for students and how you will measure success, including when you are improving operations behind the scenes.
          - Involve colleagues across campus, with support from your leadership, and keep in mind that people in different roles may need different preparation.
          - Check whether you can access reliable data securely and connect the systems you need.
          - Finish with concrete next steps, whether you can begin a project now or need to address gaps first.
  - type: group
    id: choose-an-assessment
    on_this_page: "2 · Choose an assessment"
    heading: Choose an assessment
    body: Compare tools that look across your whole institution, or take a closer look at one area or project.
    parts:
      - type: cards
        id: assess-overall
        style: source
        columns: 3
        heading: Assess your institution overall
        body: Comprehensive assessments look across strategy, governance, data, people and practice. When comparing options, consider how the developers tested their approach and how much time your team would need to complete it, and check the permissions before adapting any materials.
        button: Visit ↗
        parts:
          - type: license_key
            id: license-key
            label: License key
            body: "Each card lists its license. Creative Commons (CC) licenses combine these terms:"
            terms:
              - term: BY
                text: Credit the author
              - term: NC
                text: No commercial use
              - term: ND
                text: Share it as is, without changes
              - term: SA
                text: Share any changes under the same license
              - term: All rights reserved, or no license stated
                text: Free to read; ask the publisher before adapting or sharing it
          - type: cards
            id: for-context
            style: context
            heading: Background reading before you assess
            subheading: Research on AI readiness across HBCUs, and one university's statement of AI principles, to read alongside an assessment.
            button: Visit ↗
      - type: text
        id: specific-area-or-project
        heading: Examine a specific area or project
        body: "You may already know where you might use AI and want a closer look at what it would take, such as how prepared instructors are to use AI in their courses, or whether a proposed project needs AI at all. These resources support focused reviews like these, starting with how one university chose an AI platform."
      - type: cards
        id: choosing-a-platform
        style: source
        columns: 2
        heading: Choosing an AI platform
        subheading: How the University of New Mexico evaluated vendors, shared for other institutions to adapt.
        button: Download ↗
  - type: group
    id: learn-from-peers
    on_this_page: "3 · Learn from peers"
    heading: Learn from peers
    body: See how other institutions got started, and share what's working at yours.
    parts:
      - type: case_studies
        id: case-studies
        heading: Who has already done it?
        subheading: Institutions in the AI Starter Kit Implementation Pilot are completing a readiness assessment this winter, and we will share what they learn here. In the meantime, see how one system office got started.
        open_label: Read the use case ↓
        close_label: Hide the use case ↑
        fallback:
          - title: Where they started
            text: Institution type, size, and what was already in place.
          - title: What they did first
            text: The first three steps, and why those came first.
          - title: What changed
            text: Results so far, and what they would do differently.
        cards:
          - label: Could be yours
            title: Has your institution used an assessment?
            link_text: Share your story ↓
            link: "#input-from-the-group"
      - type: callout
        id: input-from-the-group
        label: Help us improve this page
        heading: Know an assessment we missed, or an institution that used one well?
        body: Your suggestions shape the next update. If a colleague is working on AI strategy, send them this page too.
        buttons:
          - label: Suggest an assessment
            link: contact
          - label: Share a case study
            link: contact
  - type: cta
    id: join
    style: join
    kicker: Open to everyone
    heading: Join the AI Maturity Assessment initiative
    body: Help shape how institutions assess their readiness for AI and decide what to do next.
    button: Join the initiative →
    link: contact
    points:
      - Join discussions with peers working through the same questions.
      - Give feedback on the assessments and guidance on this page.
      - Suggest assessments and resources we should add.
      - Share how your institution assessed its readiness, so others can learn from it.
---
