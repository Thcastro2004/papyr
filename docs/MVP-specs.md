# Papyr MVP Specifications

## 0. Document Metadata

**Project name:** Papyr
**Document type:** MVP product and technical specifications
**Version:** v0.1 MVP
**Owner:** Thomas Cottereau
**Status:** Draft
**Initial domain:** Technology and computer science research

---

# 1. Product Summary

## 1.1 One-Sentence Description

Papyr is a research-paper discovery platform, similar in spirit to Hacker News, but focused on newly released academic papers, preprints, and technical research.

## 1.2 Elevator Speech

Every day, new research papers are released across universities, journals, conferences, repositories, and preprint platforms. But discovering them is fragmented. Researchers use one set of tools, engineers use another, students rely on social media or newsletters, and many important papers disappear unless they are already popular.

Papyr gives users one clean place to discover what was recently published in science and technology. It automatically gathers new papers from trusted sources, organizes them by topic and source, and lets the community vote on what feels important, useful, or interesting.

The MVP focuses on computer science and technology. The goal is simple: open Papyr once a day and quickly understand what new research was released.

## 1.3 MVP Goal

The MVP should prove that users want a daily research discovery feed.

The MVP is successful if users can:

* Open the app and immediately understand the concept.
* Browse the newest research papers.
* Search for papers by keyword, title, author, source, or subject.
* Filter papers by tag, subject, source, and date.
* Vote on papers to help surface what matters.
* Submit missing papers through a separated community-submission flow.
* Return regularly because the feed updates automatically.

## 1.4 MVP Positioning

Papyr is not trying to replace arXiv, Google Scholar, Semantic Scholar, PubMed, OpenAlex, Crossref, or journal websites.

Papyr is a discovery layer above them.

Existing tools are mostly optimized for indexing, archiving, citation lookup, formal academic search, or publisher access. Papyr is optimized for:

* Freshness
* Daily discovery
* Community ranking
* Cross-source visibility
* Simple exploration
* Topic-based browsing
* Public discussion later, if included in the MVP scope

---

# 2. MVP Scope

## 2.1 Initial Domain

The MVP focuses on technology and computer science.

Included areas:

* Computer science
* Artificial intelligence
* Machine learning
* Software engineering
* Systems
* Databases
* Cybersecurity
* Robotics
* Computer vision
* Natural language processing
* Human-computer interaction
* Data science
* Programming languages
* Distributed systems
* Hardware-adjacent computing research

The app should be architected so other scientific fields can be added later, but the first public version should stay focused.

## 2.2 Core MVP Principle

The MVP should be useful even without advanced AI features.

The core value is not automatic summarization. The core value is a trusted, constantly updated, searchable feed of new papers.

AI summaries, recommendation engines, personalized feeds, author profiles, map-based discovery, saved folders, and complex social features should be considered post-MVP unless they are extremely simple to add.

## 2.3 MVP Must-Have Features

The MVP must include:

1. Public landing page with the Papyr concept.
2. New paper feed.
3. Paper detail pages.
4. Automatic paper ingestion from trusted sources.
5. Database storage for paper metadata and source links.
6. Hourly or scheduled ingestion loop.
7. Search.
8. Filters by subject, tag, source, and date.
9. Google login.
10. Upvote and downvote system.
11. Trending tab.
12. Explore tab.
13. Community paper submission flow.
14. Basic moderation/status system for community submissions.
15. Basic admin/source management tools.

## 2.4 MVP Should-Have Features

These are valuable, but not strictly required for the first deploy:

* Comment section on paper pages.
* Basic paper deduplication dashboard for admin review.
* Basic source health dashboard.
* Basic analytics for most-viewed and most-upvoted papers.
* Simple open-access label.
* Simple paper type label: preprint, journal article, conference paper, thesis, report, dataset paper, white paper.

## 2.5 Out of Scope for MVP

The MVP should not include:

* Personalized recommendation engine.
* Following authors, institutions, tags, or countries.
* Saved folders and paper collections.
* Regional map dashboard.
* Full country-of-origin verification.
* Complex author identity resolution.
* AI-generated summaries as a central feature.
* Citation graph visualization.
* Mobile app.
* Premium subscription.
* Advanced moderation system.
* Full multilingual interface.
* Full global science coverage.

---

# 3. Homepage and Dashboard

## 3.1 Homepage Goal

The first page should explain Papyr quickly and clearly.

A new visitor should understand within a few seconds:

* What Papyr is.
* Why it exists.
* What problem it solves.
* How to access the paper feed.

## 3.2 Homepage Structure

### Hero Section

**Headline example:**

> Discover the latest research papers, every day.

**Subheadline example:**

> Papyr gathers newly released papers from trusted academic sources and turns them into a clean daily discovery feed for computer science and technology research.

**Primary CTA:**

> Browse newest papers

**Secondary CTA:**

> Explore topics

### Concept Section

Explain the problem in 3 short points:

* Research is released across many disconnected sources.
* Most people only see papers that become popular on social media or newsletters.
* Papyr gives users a single place to follow new research as it appears.

### How It Works Section

Use a simple 3-step explanation:

1. Papyr gathers new papers from trusted sources.
2. Papers are tagged, stored, and made searchable.
3. Users browse, filter, vote, and discover what is new.

### MVP Domain Notice

Make clear that the first version focuses on computer science and technology.

Example:

> Papyr currently focuses on computer science and technology research. More scientific fields will be added over time.

## 3.3 Dashboard Goal

After the landing page, the main dashboard should be the research feed.

The dashboard should prioritize newest papers first because the main MVP promise is daily discovery.

## 3.4 Dashboard Navigation

Main tabs:

* **Newest**
* **Trending**
* **Explore**
* **Search**
* **Community submissions**

Optional admin-only tab:

* **Admin**

---

# 4. Core User Flows

## 4.1 Browse New Papers

1. User opens Papyr.
2. User clicks **Browse newest papers** or lands directly on the feed.
3. User sees papers ordered by newest first.
4. User scans titles, sources, subjects, dates, and vote scores.
5. User opens a paper detail page.
6. User clicks the external source link to read the original paper.

## 4.2 Search for Papers

1. User opens the search field.
2. User enters a keyword, title fragment, author name, source name, or subject.
3. Papyr searches stored metadata.
4. User can filter results by date, source, subject, and tag.
5. User opens a paper detail page.

Search should feel closer to a lightweight Google Scholar or arXiv search than a basic website search.

## 4.3 Filter and Explore Papers

1. User opens **Explore**.
2. User sees available subjects, tags, and sources.
3. User selects one or more filters.
4. Papyr shows matching papers.
5. User can sort by newest, most voted, or trending.

## 4.4 Vote on Papers

1. User logs in with Google.
2. User sees upvote and downvote controls on paper cards and detail pages.
3. User votes once per paper.
4. Vote changes update the paper score.
5. Trending uses the vote score and recency.

## 4.5 Submit a Missing Paper

1. User logs in.
2. User opens **Submit paper**.
3. User provides a DOI, arXiv ID, URL, or source link.
4. Papyr tries to fetch metadata automatically.
5. User confirms or completes missing metadata.
6. Submission enters the community-submission queue.
7. The submission is marked as pending, accepted, rejected, duplicate, or needs review.

Community submissions should not immediately appear in the main feed unless automatically validated by a trusted source rule.

## 4.6 Admin Reviews Sources and Submissions

1. Admin opens admin dashboard.
2. Admin sees ingestion status, failed fetches, duplicate candidates, and community submissions.
3. Admin can approve, reject, merge, or mark submissions as duplicates.
4. Admin can enable or disable sources.

---

# 5. Paper Definition

## 5.1 What Counts as a Paper in the MVP

Papyr should define “paper” broadly enough to avoid excluding legitimate research, but strictly enough to keep trust.

Accepted paper-like records:

* Peer-reviewed journal articles.
* Conference papers.
* Preprints.
* Technical reports.
* University repository papers.
* Research institute papers.
* Theses and dissertations, if metadata quality is good.
* Dataset papers.
* Software papers.
* Technical white papers from recognized research organizations.

## 5.2 What Does Not Count in the MVP

Do not include by default:

* Blog posts about papers.
* News articles about papers.
* Opinion essays.
* GitHub repositories without an associated paper.
* Random PDFs with no trusted source.
* Corporate marketing documents pretending to be research.
* Social media threads.
* Slides without a paper or research output.

## 5.3 Trust Rule

A paper does not need a DOI to be accepted.

A paper is trusted if it comes from at least one recognized scholarly source, such as:

* Journal
* Conference
* Preprint repository
* University repository
* National research index
* Regional research index
* Scholarly metadata aggregator
* Research institute repository
* Verified open-access repository

---

# 6. Source Strategy for the MVP

## 6.1 Source Goal

The MVP should start with many sources, not just one or two. The target is at least 20 sources available in the source registry, with at least one source connected to each continent or major world region.

The MVP does not need perfect coverage on day one, but the source system must be designed to grow.

## 6.2 MVP Source List

The first MVP source registry should include at least the following sources.

| Source                                                                        |                Region / Scope | Type                          | MVP Use                                           | Access Method                     |
| ----------------------------------------------------------------------------- | ----------------------------: | ----------------------------- | ------------------------------------------------- | --------------------------------- |
| OpenAlex                                                                      |                        Global | Scholarly graph               | Main metadata backbone, enrichment, deduplication | API                               |
| Crossref                                                                      |                        Global | DOI metadata registry         | DOI validation and metadata                       | REST API / OAI-PMH                |
| DataCite                                                                      |                        Global | DOI metadata registry         | Datasets, software, reports, theses               | REST API / OAI-PMH                |
| Semantic Scholar                                                              |                        Global | Scholarly graph               | Enrichment, citations, related work               | API                               |
| DOAJ                                                                          |                        Global | Open-access journal directory | Trusted OA journal metadata                       | API / data dump                   |
| CORE                                                                          |                        Global | Repository aggregator         | Institutional repositories and OA metadata        | API                               |
| OpenAIRE                                                                      |               Global / Europe | Research graph                | Publications, datasets, projects                  | API / dumps                       |
| BASE                                                                          |               Global / Europe | Repository aggregator         | Repository metadata coverage                      | API / OAI-PMH                     |
| arXiv                                                                         |        Global / North America | Preprint repository           | CS, AI, ML, systems, math-adjacent papers         | API / RSS                         |
| Papers With Code                                                              |                        Global | ML paper index                | ML papers with code links                         | API / scraping only if allowed    |
| ACL Anthology                                                                 |                        Global | NLP conference repository     | NLP and computational linguistics papers          | API / metadata files              |
| DBLP                                                                          |               Global / Europe | CS bibliography               | CS conference and journal metadata                | API / XML dump                    |
| IEEE Xplore                                                                   |                        Global | Publisher / digital library   | Engineering and CS papers                         | API if available                  |
| ACM Digital Library                                                           |                        Global | Publisher / digital library   | CS conference and journal papers                  | API if available                  |
| HAL                                                                           |      Europe / France / Global | Open repository               | European and French research outputs              | API / OAI-PMH                     |
| Zenodo                                                                        |               Europe / Global | Research repository           | Papers, software, datasets, reports               | API / OAI-PMH                     |
| Europe PMC                                                                    |               Europe / Global | Biomedical metadata           | Useful later for bio/medical expansion            | REST API                          |
| AJOL                                                                          |                        Africa | Journal platform              | African-published peer-reviewed journals          | Platform / metadata investigation |
| AfricArXiv                                                                    |                        Africa | Preprint platform             | African preprints and visibility                  | Platform / partnerships           |
| African Index Medicus                                                         |                        Africa | Health index                  | African health literature, later expansion        | WHO / GIM platform                |
| SciELO                                                                        |  Latin America / Global South | Journal platform              | Latin American and Global South journals          | API / OAI-PMH                     |
| Redalyc                                                                       |                 Latin America | Journal platform              | Latin American OA journals                        | Platform / metadata investigation |
| Latindex                                                                      | Latin America / Ibero-America | Journal directory             | Journal validation and discovery                  | Directory                         |
| J-STAGE                                                                       |                  Asia / Japan | Journal platform              | Japanese scholarly publications                   | API / metadata investigation      |
| China National Knowledge Infrastructure equivalent / national Chinese sources |                  Asia / China | National scholarly index      | China research visibility                         | Access investigation              |
| KoreaScience / KCI                                                            |                  Asia / Korea | Journal index                 | Korean research visibility                        | API / metadata investigation      |
| Neliti                                                                        |              Asia / Indonesia | Repository / index            | Indonesian research and reports                   | Platform / API investigation      |
| Trove / National Library of Australia                                         |                       Oceania | National discovery platform   | Australian research outputs                       | API                               |
| NZResearch.org.nz / New Zealand repositories                                  |                       Oceania | Repository network            | New Zealand university research                   | OAI-PMH / platform investigation  |
| Pacific repositories / regional university repositories                       |             Oceania / Pacific | Repository network            | Pacific research outputs                          | OAI-PMH / manual registry         |

This list intentionally mixes easy technical sources with harder regional sources. The MVP can start by implementing the easiest APIs first while keeping the registry ready for broader coverage.

## 6.3 Recommended MVP Implementation Order

### Phase 1: Easiest and Highest Value

Implement first:

1. OpenAlex
2. Crossref
3. arXiv
4. Semantic Scholar
5. DOAJ
6. CORE
7. DataCite
8. DBLP
9. ACL Anthology
10. Zenodo

### Phase 2: Broader Open-Access and Regional Coverage

Implement after the first ingestion loop is stable:

11. OpenAIRE
12. BASE
13. HAL
14. SciELO
15. Redalyc
16. AJOL
17. AfricArXiv
18. Trove
19. J-STAGE
20. Neliti

### Phase 3: Harder Sources and Partnerships

Investigate later:

* IEEE Xplore
* ACM Digital Library
* national Chinese sources
* KoreaScience / KCI
* New Zealand repositories
* Pacific regional repositories
* African Index Medicus
* Latindex

## 6.4 Source Registry Fields

Each source should be stored in a `sources` table.

Recommended fields:

* `id`
* `name`
* `slug`
* `homepage_url`
* `api_base_url`
* `source_type`
* `region_scope`
* `continent`
* `country_code`, nullable
* `access_method`: api, rss, oai_pmh, dataset, manual, partnership
* `rate_limit_notes`
* `is_active`
* `is_trusted`
* `supports_incremental_fetch`
* `supports_historical_fetch`
* `last_successful_fetch_at`
* `last_failed_fetch_at`
* `created_at`
* `updated_at`

---

# 7. Ingestion System

## 7.1 Ingestion Goal

Papyr should automatically gather the latest papers and store their metadata and access links in the database.

The ingestion system should support:

* Scheduled fetching.
* Source-specific API/RSS/OAI-PMH connectors.
* Deduplication.
* Metadata normalization.
* Error logging.
* Historical backfill.
* Source health monitoring.

## 7.2 Fresh Paper Fetching

The main ingestion loop should run every hour by default.

However, timing should depend on source limits:

* RSS feeds can be checked more frequently if allowed.
* APIs with strict rate limits should be checked less frequently.
* Expensive historical backfills should run during off-peak times.
* Sources with no incremental fetch support may need slower polling.

## 7.3 Historical Backfill

When API limits allow, Papyr should fetch older papers during off-peak windows.

Backfill limit:

* Maximum historical target: 2010.
* MVP priority: recent papers first.
* Backfill should not block fresh ingestion.

Backfill strategy:

1. Fetch current papers first.
2. For each source, maintain a backfill cursor.
3. Move backward month by month or year by year depending on the API.
4. Stop at 2010 unless a source has a strong reason to go further.
5. Store backfill progress per source.

## 7.4 Ingestion Frequency Rules

Each source should have a configurable ingestion interval.

Example intervals:

| Source Type               | Suggested Fresh Fetch Interval |
| ------------------------- | -----------------------------: |
| RSS feed                  |               15 to 60 minutes |
| Generous API              |                         1 hour |
| Strict API                |                  3 to 12 hours |
| OAI-PMH repository        |                  6 to 24 hours |
| Dataset dump              |      Daily, weekly, or monthly |
| Manual/partnership source |                   As available |

## 7.5 Ingestion Pipeline

Recommended pipeline:

1. Select active sources due for fetch.
2. Fetch latest records from source connector.
3. Normalize source-specific metadata.
4. Generate candidate paper record.
5. Deduplicate against existing papers.
6. Enrich metadata where possible.
7. Assign initial subjects and tags.
8. Store paper metadata.
9. Store source-specific identifiers.
10. Log ingestion run result.

## 7.6 Metadata Normalization

Every source returns metadata differently. Papyr should normalize all records into one internal format.

Minimum normalized metadata:

* `title`
* `abstract`
* `authors`
* `publication_date`
* `source_name`
* `source_id`
* `external_url`
* `paper_url`
* `doi`, nullable
* `arxiv_id`, nullable
* `openalex_id`, nullable
* `semantic_scholar_id`, nullable
* `datacite_id`, nullable
* `subjects`
* `tags`
* `paper_type`
* `language`, nullable
* `license`, nullable
* `open_access_status`, nullable

## 7.7 Deduplication Rules

Deduplication should be simple at first, but reliable enough to avoid obvious duplicates.

Deduplication priority:

1. Exact DOI match.
2. Exact arXiv ID match.
3. Exact OpenAlex ID match.
4. Exact Semantic Scholar ID match.
5. Exact source-specific identifier match.
6. Normalized title plus first author plus publication year.
7. Similar title match with manual/admin review.

The MVP should not attempt perfect deduplication. It should flag uncertain duplicates for review.

## 7.8 Subject and Tag Assignment

The MVP can use a simple tag system.

Tag sources:

* Source-provided categories.
* arXiv categories.
* OpenAlex topics.
* Author keywords.
* Conference/journal subject areas.
* Simple keyword matching.
* Manual admin correction.

MVP tags should remain simple and readable.

Example top-level subjects:

* Artificial intelligence
* Machine learning
* Computer vision
* Natural language processing
* Systems
* Security
* Databases
* Software engineering
* Robotics
* Human-computer interaction
* Data science
* Theory
* Programming languages
* Hardware

---

# 8. Data Model

## 8.1 Core Tables

Recommended MVP tables:

* `users`
* `papers`
* `paper_authors`
* `authors`
* `sources`
* `paper_sources`
* `subjects`
* `tags`
* `paper_tags`
* `votes`
* `comments`, optional but recommended if discussion is included
* `community_submissions`
* `ingestion_runs`
* `ingestion_errors`
* `source_fetch_state`

## 8.2 Papers Table

Recommended fields:

* `id`
* `title`
* `abstract`
* `publication_date`
* `first_seen_at`
* `paper_type`
* `primary_source_id`
* `external_url`
* `pdf_url`, nullable
* `doi`, nullable
* `arxiv_id`, nullable
* `openalex_id`, nullable
* `semantic_scholar_id`, nullable
* `datacite_id`, nullable
* `language`, nullable
* `open_access_status`, nullable
* `license`, nullable
* `score`
* `upvote_count`
* `downvote_count`
* `comment_count`
* `is_auto_ingested`
* `is_community_submitted`
* `status`: active, hidden, duplicate, pending_review
* `created_at`
* `updated_at`

## 8.3 Community Submissions Table

Recommended fields:

* `id`
* `submitted_by_user_id`
* `submitted_url`
* `submitted_identifier`
* `detected_doi`
* `detected_arxiv_id`
* `title`
* `abstract`
* `authors_raw`
* `source_name`
* `status`: pending, accepted, rejected, duplicate, needs_review
* `linked_paper_id`, nullable
* `admin_notes`, nullable
* `created_at`
* `updated_at`

## 8.4 Ingestion Runs Table

Recommended fields:

* `id`
* `source_id`
* `run_type`: fresh_fetch, historical_backfill, manual_retry
* `started_at`
* `finished_at`
* `status`: success, partial_success, failed
* `records_fetched`
* `records_inserted`
* `records_updated`
* `duplicates_found`
* `errors_count`
* `next_cursor`, nullable
* `error_summary`, nullable

---

# 9. Feature Specifications

## 9.1 Authentication

### MVP Requirement

Support Google login only.

### User Can

* Sign in with Google.
* Sign out.
* Have a basic user account created automatically.
* Vote only when logged in.
* Submit papers only when logged in.
* Comment only when logged in, if comments are included.

### User Model Fields

* `id`
* `email`
* `display_name`
* `avatar_url`
* `role`: user, moderator, admin
* `created_at`
* `last_login_at`

## 9.2 Newest Feed

### Goal

Show the most recently discovered papers.

### Sorting

Default sort:

1. `first_seen_at` descending
2. `publication_date` descending

This distinction matters because some papers may be published earlier but discovered later.

### Paper Card Fields

Each card should display:

* Title
* Authors, shortened if needed
* Source
* Publication date
* First seen time, optional
* Tags or subjects
* Vote score
* Upvote/downvote buttons
* Comment count, if comments exist
* External paper link

## 9.3 Trending Feed

### Goal

Show papers receiving attention recently.

### MVP Trending Formula

Use a simple formula first:

```text
trending_score = vote_score / pow(hours_since_first_seen + 2, 1.2)
```

Where:

```text
vote_score = upvotes - downvotes
```

This gives recent papers a chance while still rewarding community interest.

### Trending Window

Default window:

* Last 7 days

Optional tabs later:

* Today
* This week
* This month

## 9.4 Explore

### Goal

Let users browse without knowing exact keywords.

Explore should provide:

* Subject list
* Tag list
* Source list
* Date filters
* Sort options

Sort options:

* Newest
* Trending
* Most upvoted

## 9.5 Search

### Goal

Let users find papers in Papyr’s database.

Search should support:

* Title
* Abstract
* Author names
* DOI
* arXiv ID
* Source name
* Tags
* Subjects

### MVP Search Implementation

Start with database full-text search if using PostgreSQL/Supabase.

Suggested search behavior:

* Full-text index on title and abstract.
* Trigram or simple fuzzy search on title and authors, if possible.
* Exact matching for DOI and arXiv ID.
* Filters layered on top of search results.

## 9.6 Paper Detail Page

Each paper should have a detail page.

Page sections:

* Title
* Authors
* Abstract
* Source
* Publication date
* Tags and subjects
* Paper type
* DOI / arXiv ID / source identifiers
* External links
* Open-access or PDF link if available
* Vote controls
* Comments, if included
* Related metadata from source, optional

## 9.7 Voting

### Rules

* Only logged-in users can vote.
* One vote per user per paper.
* A vote can be changed from upvote to downvote or removed.
* Score is calculated from upvotes minus downvotes.

### Vote Table Fields

* `id`
* `user_id`
* `paper_id`
* `vote_value`: 1 or -1
* `created_at`
* `updated_at`

## 9.8 Comments

Comments are optional for the strict MVP, but they match the Hacker News inspiration.

If included:

* Logged-in users can comment on paper detail pages.
* Comments can be nested later, but MVP can use flat comments.
* Admins can hide comments.

MVP comment fields:

* `id`
* `paper_id`
* `user_id`
* `body`
* `status`: active, hidden, deleted
* `created_at`
* `updated_at`

## 9.9 Community Submissions

Community submissions should be separated from the main feed.

Submission statuses:

* `pending`
* `accepted`
* `rejected`
* `duplicate`
* `needs_review`

MVP behavior:

* User submits a DOI, arXiv ID, URL, or source link.
* App tries to fetch metadata.
* Submission appears in community submissions tab.
* Admin can approve it into the main paper database.
* If duplicate, it links to the existing paper.

## 9.10 Admin Tools

Minimum admin tools:

* View sources.
* Enable or disable a source.
* View last fetch status.
* View ingestion errors.
* Retry a failed source fetch.
* Review pending community submissions.
* Mark duplicate papers.
* Hide inappropriate papers or comments.

---

# 10. Technical Architecture

# 10. Design System and Visual Identity

## 10.1 Design Goal

Papyr should feel like a serious, modern, efficient research app. The design should not look like an old academic database, but it also should not feel playful or unserious.

The visual direction should combine:

* The clarity and trust of a financial app.
* The technical precision of a developer tool.
* The reading comfort of a research platform.
* A slightly futuristic interface that makes the app feel new and efficient.

Papyr should feel like the place where research is organized for the next generation of students, engineers, scientists, and builders.

## 10.2 Brand Personality

Papyr should feel:

* Modern
* Intelligent
* Fast
* Trustworthy
* Clean
* Technical
* Global
* Calm
* Efficient
* Slightly futuristic

It should avoid feeling:

* Too academic and old-fashioned
* Too playful
* Too corporate
* Too crypto-like
* Too cluttered
* Too generic
* Too much like a basic Hacker News clone

## 10.3 Visual References

The design should take inspiration from two directions.

### Wise-Inspired Direction

From Wise, Papyr can borrow:

* Strong typography
* Large confident headlines
* Clear spacing
* Rounded buttons
* Simple navigation
* High contrast between black text and white background
* Green as a strong brand color
* A clean landing page that explains the product quickly

This direction is useful for the homepage and public-facing pages.

### Futuristic App Direction

From the second reference, Papyr can borrow:

* Dark UI sections
* Soft glowing gradients
* Rounded panels
* Card-based layouts
* Green highlights on black backgrounds
* A sense of technical control and precision
* Smooth, premium-feeling interface elements

This direction is useful for dashboard sections, search, explore, admin tools, and possibly the paper feed.

## 10.4 Color Palette

Papyr should mainly use:

* Green
* Brown
* Black
* White

The palette should feel natural and intellectual, while still being modern.

### Primary Colors

| Role          | Color Idea           | Usage                                         |
| ------------- | -------------------- | --------------------------------------------- |
| Primary green | Bright, modern green | Main CTAs, active states, votes, highlights   |
| Deep green    | Dark forest green    | Dark sections, logo variants, selected states |
| Black         | Near-black           | Text, dark UI, headers                        |
| White         | Clean white          | Main background, cards, readable surfaces     |
| Warm brown    | Paper/earth tone     | Secondary accents, warmth, visual identity    |
| Soft beige    | Light paper tone     | Background alternative to pure white          |

### Suggested Color Tokens

These can be adjusted during design implementation.

```css
--color-green-primary: #8EEA5A;
--color-green-bright: #9CFF6A;
--color-green-deep: #12351F;
--color-black: #080A07;
--color-charcoal: #111511;
--color-white: #FFFFFF;
--color-paper: #F6F1E8;
--color-brown: #7A5A38;
--color-brown-dark: #3A2A1A;
--color-muted: #6B6B63;
--color-border: #E5E0D6;
```

## 10.5 Light and Dark Modes

Papyr can use both light and dark design areas, even before a full theme toggle exists.

### Light Mode Usage

Use light UI for:

* Landing page hero
* Main paper feed
* Paper detail reading pages
* Search results
* Abstract reading
* Public source pages

Light mode should feel readable, clean, and trustworthy.

### Dark Mode Usage

Use dark UI for:

* Feature previews
* Dashboard modules
* Explore visualization sections
* Admin/source health panels
* Technical ingestion status
* Optional future map interface

Dark mode should feel futuristic, but not distracting.

## 10.6 Typography

Papyr needs strong typography because papers are text-heavy.

### Headings

Use large, bold, modern headings for the landing page.

The homepage can use oversized headlines similar to Wise, but the words should remain readable and professional.

Example headline style:

* Very large
* Bold or extra-bold
* Tight line height
* Mostly black text on white or paper background

### Body Text

Body text should prioritize readability.

Use:

* Comfortable line height
* Medium contrast gray for secondary text
* Clear hierarchy between title, abstract, authors, and metadata

### Possible Font Direction

Good font categories:

* Modern grotesk or geometric sans for interface and headlines
* Highly readable sans for abstracts and body text
* Optional mono font for identifiers, DOIs, source IDs, and technical metadata

Possible choices:

* Inter
* Geist
* Satoshi
* Neue Haas Grotesk-style alternatives
* IBM Plex Sans
* IBM Plex Mono for identifiers

## 10.7 Logo Direction

The Papyr logo should communicate research, paper, discovery, and modernity.

Possible logo directions:

### Option A: Folded Paper Mark

A minimal paper-sheet icon with a folded corner, but made more modern using sharp geometry and rounded edges.

Pros:

* Immediately connected to papers.
* Simple and recognizable.
* Easy to use as an app icon.

### Option B: Letter P as Paper Stack

A stylized “P” built from layered sheets or cards.

Pros:

* Strong brand recognition.
* Works well in small sizes.
* Can become a distinctive app icon.

### Option C: Paper Signal / Discovery Mark

A paper icon combined with a small signal, spark, orbit, or feed symbol.

Pros:

* Shows that Papyr is not just storage, but discovery.
* Connects to the idea of new paper releases.

### Option D: Abstract Research Node

A minimal node-and-paper shape, suggesting connected papers, sources, authors, and institutions.

Pros:

* More futuristic.
* Good fit for future citation graphs, maps, and global discovery.

Recommended MVP direction:

> Start with a clean wordmark plus a simple paper/feed icon. Avoid making the logo too complex early.

## 10.8 UI Shape Language

Papyr should use rounded edges, but not overly soft ones.

Suggested radius system:

```css
--radius-sm: 8px;
--radius-md: 12px;
--radius-lg: 18px;
--radius-xl: 24px;
--radius-pill: 999px;
```

Usage:

* Buttons: pill or medium rounded
* Paper cards: 16px to 20px radius
* Dashboard panels: 20px to 24px radius
* Input fields: 12px to 16px radius
* Tags: pill shape

## 10.9 Layout Principles

Papyr should feel spacious but information-dense enough for serious research browsing.

Use:

* Clear margins
* Strong grid alignment
* Card-based paper feed
* Sticky search/filter bar on desktop
* Large homepage hero
* Compact metadata rows
* Expandable abstracts
* Consistent tag chips

Avoid:

* Overly thin text
* Too many borders
* Too many colors
* Dense academic-database layouts
* Unstructured walls of text

## 10.10 Paper Card Design

Paper cards are one of the most important UI components.

Each card should feel like a clean research object.

Recommended card content:

* Paper title
* Short author list
* Source name
* Publication date
* First seen date or “new today” label
* 2 to 4 tags
* Short abstract preview, optional
* Vote score
* Upvote/downvote controls
* External link icon

Suggested visual style:

* White or paper-toned card on a light background
* Rounded corners
* Thin subtle border
* Slight hover lift
* Green accent for active votes or selected state
* Brown or muted accent for source metadata

## 10.11 Dashboard Design

The dashboard should not feel like a static database. It should feel like a live research feed.

Important dashboard elements:

* Top navigation with Papyr logo
* Main tabs: Newest, Trending, Explore, Search, Community
* Search bar near the top
* Filter chips for subjects and sources
* Paper feed as the main focus
* Sidebar or top panel for trending tags/sources, depending on layout

Visual direction:

* Mostly light interface for readability
* Dark futuristic modules can be used for special panels
* Green used sparingly to highlight action and activity

## 10.12 Homepage Design

The homepage should be more expressive than the feed.

Recommended structure:

1. Navigation bar
2. Large hero headline
3. Short concept explanation
4. Primary CTA to browse newest papers
5. Secondary CTA to explore sources/topics
6. Visual preview of the paper feed
7. “How Papyr works” section
8. Source/network credibility section
9. MVP domain note: CS and tech first

Example homepage headline directions:

* “Discover new research as it happens.”
* “A daily feed for the world’s newest papers.”
* “Research discovery, rebuilt for daily reading.”
* “One place to follow new computer science research.”

## 10.13 Interaction Style

Papyr should feel responsive and precise.

Recommended interactions:

* Smooth hover states
* Fast tab switching
* Clear loading states
* Skeleton cards while loading
* Animated filter chips
* Subtle card hover lift
* Smooth expand/collapse for abstracts
* Clear success/error states for submissions

Avoid heavy animations that slow down reading.

## 10.14 Iconography

Use simple line icons or solid geometric icons.

Icon themes:

* Paper
* Search
* Filter
* Source
* Tag
* External link
* Vote
* Trend
* Clock/newness
* Globe/source diversity
* Database/ingestion for admin

Icons should be functional, not decorative.

## 10.15 Design Acceptance Criteria

The MVP design is ready when:

* A new visitor understands the product from the homepage in under 10 seconds.
* The paper feed is readable and fast to scan.
* The app feels modern and trustworthy.
* Green is clearly the primary brand color.
* Brown adds warmth without making the app feel old.
* Black and white provide strong contrast.
* The design does not feel like a generic Hacker News clone.
* The design can scale to future features like maps, saved papers, and source dashboards.

---

# 11. Technical Architecture

## 11.1 Suggested Stack

Current likely stack:

* Frontend: Next.js
* Hosting: Vercel
* Database: Supabase PostgreSQL
* Auth: Supabase Auth with Google provider
* Scheduled jobs: Vercel Cron, Supabase Edge Functions, GitHub Actions, or external worker
* Ingestion workers: server-side scripts or background jobs

## 10.2 Architecture Overview

Main components:

1. **Frontend app**

   * Landing page
   * Paper feed
   * Search and filters
   * Paper detail pages
   * Login
   * Submission flow
   * Admin pages

2. **Database**

   * Stores papers, sources, users, votes, tags, ingestion state, and submissions.

3. **Ingestion worker**

   * Fetches new papers from active sources.
   * Normalizes metadata.
   * Deduplicates records.
   * Stores new records.

4. **Scheduler**

   * Triggers ingestion jobs every hour or according to source-specific rules.

5. **Admin system**

   * Monitors ingestion.
   * Reviews community submissions.
   * Manages sources.

## 10.3 Ingestion Job Design

Each source should have its own connector.

Connector interface:

```ts
type SourceConnector = {
  sourceSlug: string;
  fetchLatest: (state: SourceFetchState) => Promise<RawPaperRecord[]>;
  fetchHistorical?: (state: SourceFetchState) => Promise<RawPaperRecord[]>;
  normalize: (record: RawPaperRecord) => NormalizedPaperRecord;
};
```

This keeps source-specific logic isolated.

## 10.4 Scheduler Design

The scheduler should:

* Check which sources are active.
* Check which sources are due for fetching.
* Start ingestion runs.
* Avoid running two jobs for the same source at the same time.
* Respect rate limits.
* Save run logs.

## 10.5 Historical Backfill Worker

Historical backfill should run separately from fresh fetching.

Rules:

* Fresh fetching has priority.
* Backfill runs only when rate limits allow.
* Backfill progress is saved per source.
* Backfill can be paused and resumed.
* Backfill stops at 2010.

---

# 11. Regional Origin and Bias Handling

## 11.1 MVP Reality

The MVP should not overpromise regional filtering.

It may be difficult to reliably prove where a paper “comes from” because research can involve:

* Authors from multiple institutions.
* Multiple countries.
* International collaborations.
* Journals hosted in a different country than the authors.
* Repositories that are global rather than local.

## 11.2 MVP Approach

For the MVP, Papyr should store regional metadata when available but avoid making it a primary user-facing filter unless confidence is high.

Possible region-related metadata:

* Source region.
* Source country.
* Institution country, if available.
* Author affiliation country, if available.
* Publisher country, if available.
* Repository country, if available.

## 11.3 User-Facing Rule

For the MVP:

* Show source and institution metadata when available.
* Do not heavily filter by country yet.
* Do not claim a paper is “from” a country unless the source is clear.
* Build the data model so country and region features can be added later.

---

# 12. MVP Pages

## 12.1 Public Pages

Required pages:

* `/` landing page
* `/papers` newest feed
* `/papers/[id]` paper detail page
* `/trending` trending feed
* `/explore` explore page
* `/search` search page
* `/submit` community submission page
* `/login` login page

Optional:

* `/community` community-submitted papers
* `/about` concept page
* `/sources` public source transparency page

## 12.2 Admin Pages

Required admin pages:

* `/admin`
* `/admin/sources`
* `/admin/ingestion-runs`
* `/admin/submissions`
* `/admin/duplicates`

---

# 13. MVP Acceptance Criteria

## 13.1 Product Acceptance Criteria

The MVP is ready when:

* A user can understand Papyr from the homepage.
* A user can access the newest paper feed.
* A user can search papers.
* A user can filter by subject, tag, source, and date.
* A user can open paper detail pages.
* A user can click through to the original paper.
* A logged-in user can vote.
* A logged-in user can submit a missing paper.
* Admin can review community submissions.
* Admin can see ingestion status.

## 13.2 Ingestion Acceptance Criteria

The ingestion system is ready when:

* At least 20 sources exist in the source registry.
* At least one source is represented for each major continent/region.
* At least 5 sources are actively ingesting papers.
* New papers are fetched automatically on a schedule.
* Failed ingestion runs are logged.
* Duplicate detection catches DOI and arXiv duplicates.
* Historical backfill can run without blocking fresh ingestion.

## 13.3 Data Acceptance Criteria

The database is ready when:

* Papers can be inserted from multiple sources.
* Source-specific identifiers are preserved.
* Papers can have multiple tags and subjects.
* Papers can have multiple source identifiers.
* Votes are stored per user per paper.
* Community submissions are separated from auto-ingested papers.
* Ingestion state is stored per source.

---

# 14. Recommended Build Order

## Phase 1: Foundation

1. Create Supabase schema.
2. Set up Google authentication.
3. Create landing page.
4. Create source registry table.
5. Create paper table and paper detail page.
6. Create newest feed with mock or seeded data.

## Phase 2: First Real Ingestion

1. Implement OpenAlex connector.
2. Implement arXiv connector.
3. Implement Crossref connector.
4. Normalize metadata into the `papers` table.
5. Add ingestion logs.
6. Add simple deduplication.
7. Schedule hourly fetches.

## Phase 3: Discovery Features

1. Add tags and subjects.
2. Add filters.
3. Add search.
4. Add Explore page.
5. Add Trending page.
6. Add voting.

## Phase 4: Community and Admin

1. Add submit paper page.
2. Add community submissions table.
3. Add admin review page.
4. Add duplicate review page.
5. Add source health dashboard.

## Phase 5: Source Expansion

1. Add DOAJ.
2. Add CORE.
3. Add DataCite.
4. Add Semantic Scholar enrichment.
5. Add DBLP.
6. Add ACL Anthology.
7. Add Zenodo.
8. Add first regional sources.

---

# 15. Open Questions

These should be decided before or during early implementation:

1. Should comments be included in the strict MVP or delayed to V1?
2. Should downvotes be visible or only affect ranking privately?
3. Should the landing page and feed be the same page or separate pages?
4. Should community submissions be public while pending or admin-only until approved?
5. Should Papyr display abstracts fully on cards or only on detail pages?
6. Should Papyr allow non-English papers in the MVP if metadata is available?
7. Should AI summaries be completely excluded from MVP or added as an experimental label later?
8. What minimum metadata is required for a paper to be displayed publicly?
9. How strict should trusted-source validation be during the first public release?
10. Should users be able to report incorrect metadata?

---

# 16. MVP Summary

Papyr MVP should be a focused proof of concept for daily research discovery.

The main user experience is:

1. User opens Papyr.
2. User immediately understands the concept.
3. User browses the newest research papers.
4. User searches or filters by topic, source, or date.
5. User votes on interesting papers.
6. User submits missing papers when needed.
7. The app automatically keeps the feed fresh through scheduled ingestion.

The MVP should not try to solve every research discovery problem immediately. Its job is to prove that a clean, trusted, constantly updated research feed is valuable enough for users to return to regularly.
