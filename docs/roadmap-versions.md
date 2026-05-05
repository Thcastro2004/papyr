# Papyr App Roadmap

Papyr is a research-paper discovery platform inspired by Hacker News, but focused on newly released academic and scientific papers. The long-term goal is to make research easier to discover, discuss, organize, and follow across countries, fields, universities, and research communities.

The first versions should stay focused and realistic. The MVP and V1 should prove that people want a clean, trusted, constantly updated feed of research papers before expanding into broader science categories, social features, or publishing infrastructure.

---

## Version Overview

| Version | Main Goal | Scope | Core Identity |
|---|---|---|---|
| MVP | Prove the concept | Tech and computer science only | A simple feed of new research papers |
| V1 | Improve discovery and personalization | Tech and computer science only | A richer research discovery platform |
| V2 | Expand beyond CS and introduce premium summaries | Multiple scientific fields | A general research discovery hub |
| V3 | Add community and creator features | Broad scientific scope | A research-centered social platform |
| V4 | Explore publishing papers directly | Very ambitious, long-term | A research platform with journal-like features |

---

# MVP: Proof of Concept

## Goal

The MVP should validate the core idea: users want a simple, trusted place to discover new research papers, vote on what matters, and search through recent publications.

This version should stay intentionally simple. The goal is not to build the full vision immediately, but to prove that the automated paper flow, voting system, and discovery experience are useful.

## Scope

The MVP focuses only on:

- Technology
- Computer science
- AI and machine learning
- Software engineering
- Systems
- Security
- Data science
- Related technical research areas

The platform should not try to cover all scientific fields yet.

## Core Features

### 1. Automated Paper Flow

Papyr should automatically collect new papers from trusted sources.

The first version should focus on reliable and known sources for tech and CS papers. The system should regularly fetch papers and add them to the platform without manual work.

Each paper should include basic metadata such as:

- Title
- Authors
- Abstract
- Publication date
- Source
- Tags or subjects
- Link to the original paper
- DOI, arXiv ID, or another reliable identifier when available

### 2. Google Login Only

Authentication should be simple at first.

The MVP should support:

- Login with Google
- Basic user account creation
- One account per user
- No complex profile system yet

This keeps onboarding easy and avoids spending too much time on authentication complexity.

### 3. Voting System

The MVP should include a simple voting mechanism.

Users should be able to:

- Upvote papers
- Downvote papers

The goal is to start measuring what the community finds interesting, important, or useful.

At this stage, voting does not need to be highly complex. It simply needs to support ranking for trending and community relevance.

### 4. Main Tabs

The MVP should already include the main navigation structure of the app.

#### Newest

Shows the most recently added papers.

This tab should be chronological and useful for users who want to see what was just released.

#### Trending

Shows papers that are receiving attention.

Trending could be based on:

- Upvotes
- Downvotes
- Total score
- Recent activity
- Publication recency

At first, the trending algorithm can be simple. It can become more advanced later.

#### Explore

Allows users to discover papers based on:

- Tags
- Subjects
- Research areas
- Topics

This is important because many users will not know exactly what they are looking for.

#### Search

Allows users to find papers using:

- Title keywords
- Author names
- Abstract keywords
- Tags
- Subjects

Search should make the database feel useful even if the feed is still small.

## Monetization

The MVP monetization should remain light and non-invasive.

Possible monetization:

- Ads
- Donations

The priority should be user growth and validation, not aggressive revenue.

## MVP Success Criteria

The MVP is successful if:

- Papers are automatically added without constant manual work
- Users can browse new papers easily
- Users understand the value of the platform quickly
- Voting creates a meaningful trending section
- Search and explore make discovery easier
- A small community starts returning to the platform

---

# V1: Better Discovery, Personalization, and Community Submissions

## Goal

V1 should take the validated MVP and make it more useful for regular users. The platform should move from a simple paper feed to a personalized discovery tool.

This version still focuses only on tech and computer science, but the discovery experience becomes much richer.

## Scope

V1 remains focused on:

- Technology
- Computer science
- AI and machine learning
- Software engineering
- Systems
- Cybersecurity
- Data science
- Related technical fields

The goal is to improve depth before expanding to all sciences.

## Core Improvements

### 1. Enhanced Paper Feed

The feed should become more refined.

Possible improvements:

- Better tagging
- Better ranking
- Cleaner paper cards
- Better metadata
- More reliable deduplication
- Improved filtering
- Better handling of paper sources

### 2. Follow System

Users should be able to follow entities they care about.

A user could follow:

- Subjects
- Universities
- Research fields
- Researchers
- Research labs
- Journals or sources
- Tags

This allows users to build a personalized research environment.

### 3. Saved Papers

Users should be able to save papers for later.

A saved paper feature would make Papyr more useful as a research tool rather than only a news feed.

### 4. Folders and Organization

Users should be able to organize saved papers.

Possible organization tools:

- Folders
- Sections
- Collections
- Personal labels
- Reading lists

This could support use cases like:

- “Papers to read”
- “AI agents”
- “Computer vision”
- “Thesis references”
- “Interesting but not urgent”

### 5. Community Paper Submissions

Users should be able to propose papers manually.

Submission methods could include:

- DOI
- arXiv link
- Paper URL
- Title and metadata form

However, community-submitted papers should be separated from the main automated feed at first.

This separation matters because community submissions may be:

- More niche
- Less standardized
- Harder to verify
- More likely to need moderation

A separate community feed allows experimentation without lowering the quality of the main feed.

### 6. Map-Based Discovery

V1 should introduce a map-based research discovery system.

The map could allow users to explore research by:

- Country
- Region
- City
- University
- Research institution
- Lab

The goal is to give visibility to research communities outside the most visible countries and institutions.

This could become one of Papyr’s unique features.

### 7. Publications by Country or Region

Users should be able to explore what is being published across the world.

Examples:

- Research papers from Canada
- AI papers from France
- Cybersecurity papers from Germany
- Computer science papers from universities in Africa
- Publications from South America
- Papers from smaller or less visible institutions

This supports the broader mission of making global research more visible.

### 8. Map as a Possible Main Dashboard

In V1, the traditional feed may still be the default dashboard.

However, the map could eventually become the main dashboard if it creates a stronger identity for Papyr.

This should be tested carefully. A map is visually powerful, but the feed may still be faster and more practical for daily use.

## Monetization

V1 can continue with:

- Ads
- Donations

The platform should still avoid locking important discovery features behind a paywall too early.

## V1 Success Criteria

V1 is successful if:

- Users return because their personalized feed is useful
- Saved papers and folders become part of regular use
- The map creates a clear visual identity for Papyr
- Users begin submitting papers manually
- The platform becomes useful as both a feed and a research organization tool

---

# V2: Expansion to More Sciences and Premium Research Recaps

## Goal

V2 should expand Papyr beyond tech and computer science.

At this stage, the platform becomes a broader science discovery platform while keeping the main dashboard general and intellectually diverse.

## Scope

Papyr can begin expanding into fields such as:

- Biology
- Medicine
- Physics
- Chemistry
- Mathematics
- Engineering
- Environmental science
- Neuroscience
- Economics
- Social sciences
- Other academic fields

The expansion should be gradual. Each new field may require different sources, metadata standards, tags, and moderation expectations.

## Core Features

### 1. Multi-Discipline Discovery

Papyr should support more scientific subjects while keeping the experience understandable.

Users should be able to browse by:

- Field
- Subject
- Tag
- Institution
- Country
- Researcher
- Publication source

### 2. Better Personalization

The follow system should become more advanced.

Users should be able to define interests based on:

- Favorite fields
- Favorite subjects
- Favorite institutions
- Favorite researchers
- Favorite tags
- Saved-paper behavior
- Voting behavior

However, personalization should not trap users in a narrow bubble.

### 3. General Main Dashboard

The main dashboard should always expose users to interesting research outside their usual interests.

The platform should balance:

- Personalized recommendations
- General high-quality research
- Trending papers
- New discoveries
- Diverse scientific fields
- Geographic diversity

The goal is to help users discover things they did not know they were interested in.

### 4. Weekly Research Newsletter

V2 can introduce a paid version based on curated or automated weekly research recaps.

Subscribers could receive a weekly newsletter containing:

- Important new papers
- Research summaries
- Trends in their favorite fields
- Notable discoveries
- Recommended papers
- Links to full papers when legally available
- Saved-paper reminders
- Personalized subject recaps

This could become the first serious paid feature.

### 5. Legal and Access Considerations

Including full papers in newsletters may be legally complicated.

Before including full paper content, Papyr would need to consider:

- Copyright restrictions
- Publisher terms
- Open-access status
- Licensing
- Fair use limits
- Whether only abstracts and links should be included
- Whether PDFs can be stored or redistributed

A safer first version of the newsletter would include:

- Paper title
- Authors
- Short summary
- Abstract snippet when allowed
- Link to the original source
- Link to open-access version when available

## Monetization

V2 can introduce:

- Ads
- Donations
- Paid weekly newsletter
- Premium research recaps

The paid version should provide convenience and curation, not block basic access to discovery.

## V2 Success Criteria

V2 is successful if:

- Papyr can handle multiple scientific fields cleanly
- Users find value outside tech and CS
- The newsletter creates recurring revenue
- The platform still feels general and exploratory
- Personalization improves discovery without creating a closed bubble

---

# V3: Research-Centered Social Platform

## Goal

V3 should turn Papyr into a more social platform, closer to a research-centered Reddit.

The focus would shift from only discovering papers to discussing, teaching, explaining, and building community around research.

## Core Features

### 1. Comments

Users should be able to comment on papers.

Comments could support:

- Questions
- Explanations
- Critiques
- Related links
- Implementation notes
- Replication attempts
- Summaries
- Discussion threads

This would make Papyr more interactive and community-driven.

### 2. Discussion Quality

Because research discussions can become complex or low-quality, Papyr would need tools to maintain serious discussion.

Possible tools:

- Upvotes and downvotes on comments
- Threaded comments
- Moderation reports
- User reputation
- Expert badges
- Source requirements for claims
- Community guidelines

### 3. Creator and Teacher Accounts

Papyr could support creators, teachers, researchers, or science communicators.

They could provide:

- Paper breakdowns
- Courses
- Reading guides
- Explainer posts
- Video content
- Research field introductions
- Curated paper lists

This could make Papyr useful not only for researchers, but also for students and curious readers.

### 4. Courses and Learning Content

Papyr could eventually include educational content connected to papers.

Examples:

- “Understand this paper”
- “Background concepts”
- “Mathematics needed”
- “Implementation walkthrough”
- “Reading path for this field”
- “Beginner to advanced paper sequence”

This could become a strong bridge between research discovery and education.

## Moderation Challenges

V3 would require much more moderation.

Potential issues:

- Spam
- Self-promotion
- Low-quality comments
- Misinformation
- Overconfident interpretations
- Harassment
- Academic disputes
- AI-generated spam summaries
- Fake expertise
- Copyright issues

Because of this, V3 should only happen once the platform has enough structure, community standards, and moderation capacity.

## Monetization

Possible monetization in V3:

- Ads
- Donations
- Paid newsletter
- Premium creator content
- Paid courses
- Creator subscriptions
- Institutional accounts

## V3 Success Criteria

V3 is successful if:

- Discussions improve the value of papers
- Users trust the quality of comments
- Teachers and creators add useful explanations
- Moderation remains manageable
- Papyr becomes a place where people return to learn and discuss research

---

# V4: Journal-Like Publishing Platform

## Goal

V4 is a very ambitious long-term possibility.

At this stage, Papyr could explore becoming more than a discovery platform by allowing research to be published directly through Papyr.

This would move Papyr toward a journal-like or publishing-platform model.

## Possible Features

Papyr could eventually support:

- Direct paper submissions
- Peer review workflows
- Open review
- Researcher profiles
- Institutional verification
- Publication pages
- Version history
- DOI integration
- Citation tools
- Open-access publishing
- Review transparency
- Research collections or special issues

## Why This Is Difficult

This version is much harder than the previous ones.

Challenges include:

- Academic credibility
- Peer review quality
- Legal responsibility
- Institutional trust
- Publisher competition
- Research ethics
- Plagiarism detection
- Long-term archiving
- DOI registration
- Editorial boards
- Moderation and review abuse
- Conflict-of-interest management

Because of this, V4 should be treated as a long-term vision, not a near-term product goal.

## V4 Success Criteria

V4 would only make sense if:

- Papyr already has a strong research community
- Researchers trust the platform
- Institutions see value in it
- Moderation and review systems are mature
- The platform has enough credibility to support publication

---

# Suggested Development Strategy

## Build in Layers

Papyr should not try to become a social platform, newsletter company, map platform, and journal all at once.

A better approach is:

1. Build the paper feed
2. Add voting and search
3. Improve discovery
4. Add saving and organization
5. Add following and personalization
6. Add community submissions
7. Expand fields
8. Add premium summaries
9. Add comments
10. Add creator and education features
11. Explore publishing only much later

## Keep the MVP Small

The MVP should answer one question:

> Do users want a clean, trusted, automatically updated feed of new research papers?

If the answer is yes, then the later versions become much more justified.

## Avoid Early Overbuilding

Features like comments, creator content, courses, and publishing are powerful, but they also add complexity.

They should come after the core discovery experience works well.

## Protect Trust

Papyr’s most important asset will be trust.

The platform should prioritize:

- Reliable sources
- Clear paper metadata
- Transparent ranking
- Separation between verified and community-submitted content
- Respect for copyright
- Good moderation when social features arrive

---

# Product Philosophy

Papyr should not only show users what is popular.

It should help users discover important research that they may not have found otherwise.

The platform should balance:

- Freshness
- Quality
- Diversity
- Global visibility
- Personalization
- Intellectual exploration

The long-term mission is to make research more accessible, more discoverable, and more connected across the world.
