# Papyr Research Metadata Source Map

## Goal

Papyr should aggregate metadata from trusted scholarly sources across the world, without depending only on Western publishers, English-language databases, or DOI-rich ecosystems.

**Core rule**

- A paper does not need a DOI to be trusted.
- A paper is trusted if it comes from a recognized scholarly source: a journal, conference, repository, university platform, national index, regional index, or verified metadata aggregator.

---

## 1. Core global metadata backbone

These are the foundations. They help deduplicate records, enrich metadata, map authors/institutions, and connect identifiers.

| Source | Type | Best use | Access method | Importance |
| --- | --- | --- | --- | --- |
| OpenAlex | Global scholarly graph | Works, authors, institutions, sources, topics, citations, countries | API + data snapshot | Essential |
| Crossref | DOI metadata registry | Journal papers, conference papers, DOI validation, publisher metadata | REST API, OAI-PMH | Essential |
| DataCite | DOI metadata registry | Datasets, software, theses, reports, preprints, institutional outputs | REST API, OAI-PMH | Essential |
| Semantic Scholar | Scholarly graph | Citation graph, paper recommendations, author profiles, related works | API | High |
| Unpaywall | Open-access status layer | Free vs paywalled classification, legal OA locations | REST API, data dump | High for v1 |
| ORCID | Researcher identity registry | Author identity disambiguation | API | High |
| ROR | Research Organization Registry | Institution identity, country mapping | API / dataset | High |
| ISSN Portal / ROAD | Journal identity | Journal identification, OA journal discovery | Database/API depending on access | Medium |
| Wikidata | Open knowledge graph | Extra identifiers, institutions, countries, author disambiguation | SPARQL/API | Medium |

Notes:

- OpenAlex is especially useful as a backbone because it exposes scholarly works, authors, sources, institutions, topics, and more through its API.
- Crossref exposes deposited scholarly metadata from members and trusted sources, including bibliographic metadata, funding data, license information, ORCID/ROR IDs, abstracts, and more.
- DataCite provides DOI metadata for research outputs beyond classic papers.
- Unpaywall is useful for open-access status and legal OA locations.

---

## 2. Open-access and repository aggregators

These are critical for global equity because they include university repositories, open-access journals, and smaller publishers that may not be well represented in commercial databases.

| Source | Type | Best use | Access method | Importance |
| --- | --- | --- | --- | --- |
| DOAJ | Open-access journal directory | Quality-screened OA journals and article metadata | API / data dump | Essential |
| CORE | OA repository aggregator | Institutional repository papers, OA full text metadata, theses, preprints | API | Essential |
| OpenAIRE Graph | Research graph / repository aggregator | Publications, datasets, software, organizations, projects, repositories | API / dumps | High |
| BASE | Repository search / OAI aggregator | Metadata from thousands of repositories | OAI-PMH / API | High |
| OpenDOAR | Repository directory | Discover trusted repositories by country/institution | Directory/API-like data access | High |
| ROAR | Repository directory | Repository discovery | Directory | Medium |
| re3data | Research data repository registry | Dataset repositories, data sources | API | Medium |
| FAIRsharing | Standards/databases/policies | Source discovery and metadata standards | API | Medium |
| Zenodo | General research repository | Papers, preprints, datasets, software, reports | API / OAI-PMH | High |
| Figshare | Research repository | Papers, datasets, posters, reports | API | Medium |
| OSF Preprints / OSF | Preprints and research projects | Preprints, project metadata | API | Medium |
| HAL | French / European repository | Articles, preprints, theses, reports | API / OAI-PMH | High for Europe |
| OpenEdition | Humanities/social sciences | Journals, books, blogs, events | OAI-PMH / metadata API | High for HSS |

Notes:

- DOAJ describes itself as a diverse index of open-access journals from around the world and makes its data freely available.
- CORE indexes metadata and full-text content from many open-access journals and repositories.
- OpenAIRE provides APIs over a graph aggregating metadata from scholarly resources.
- OAI-PMH is the standard protocol many repositories use to expose harvestable metadata.

---

## 3. Metadata protocols and standards to support

Papyr should support multiple ingestion methods because global scholarly infrastructure is uneven.

| Protocol / format | Why it matters |
| --- | --- |
| DOI lookup | Standard identifier for many journal/conference papers |
| OAI-PMH | Main protocol for harvesting repository metadata |
| RSS / Atom feeds | Useful for journals, preprints, conference sites |
| JATS XML | Common journal article metadata/full-text format |
| Dublin Core | Common simple repository metadata format |
| DataCite metadata schema | Research outputs with DataCite DOIs |
| Crossref metadata schema | Scholarly publication metadata |
| MARC / library metadata | Useful for older or library-managed records |
| JSON-LD / schema.org | Useful for web-exposed scholarly metadata |
| Sitemaps | Fallback discovery mechanism |
| Static data dumps | Best for large-scale periodic ingestion |
| APIs | Best for incremental enrichment and updates |

OAI-PMH is particularly important because it is designed for repository interoperability: repositories expose structured metadata, and service providers harvest it.

---

## 4. Preprint servers

Preprints are important because many papers become visible before formal publication.

| Source | Region / scope | Best use | Access method | Importance |
| --- | --- | --- | --- | --- |
| arXiv | Global, strong in CS/math/physics/AI | CS, AI, math, physics, statistics | API + OAI-PMH | Essential |
| bioRxiv | Global life sciences | Biology preprints | RSS/API-like access, Crossref/metadata sources | High |
| medRxiv | Global medicine | Medical preprints | RSS/API-like access, Crossref/metadata sources | High |
| ChemRxiv | Global chemistry | Chemistry preprints | Metadata feeds/API depending access | Medium |
| SSRN | Global social sciences/business/law | Working papers, social sciences | Platform/API depending access | Medium |
| OSF Preprints | Global | Multidisciplinary preprints | API | Medium |
| Research Square | Global | Preprints, especially biomedical/science | Crossref/metadata feeds | Medium |
| Preprints.org | Global | Multidisciplinary preprints | Crossref/metadata feeds | Medium |
| HAL | Europe/France/global | Preprints and accepted manuscripts | API/OAI-PMH | High |
| SciELO Preprints | Latin America/global South | Latin American and open science preprints | Platform/API/OAI depending access | High |
| AfricArXiv | Africa | African preprints and research visibility | Platform/metadata partnerships | High for Africa |
| Arabixiv / Arabic-focused preprint initiatives | MENA | Arabic/MENA preprints where active | Investigate | Investigate |

For arXiv specifically, bulk metadata should be harvested with OAI-PMH; arXiv says its OAI-PMH endpoint provides metadata for all articles and is updated daily.

---

## 5. Computer science, AI, and engineering sources

Since Papyr started around tech/CS, this category is important.

| Source | Type | Best use | Access method | Importance |
| --- | --- | --- | --- | --- |
| arXiv cs.* | Preprint server | CS/AI/ML preprints | API/OAI-PMH | Essential |
| OpenReview | Conference/review platform | ICLR, NeurIPS workshops, ML venues, public reviews | API | Essential for AI |
| PMLR | Conference proceedings | ICML, AISTATS, COLT, ML workshops | Web metadata / structured proceedings | Essential for ML |
| ACL Anthology | Conference anthology | NLP/computational linguistics papers | GitHub metadata / Python library | Essential for NLP |
| DBLP | Bibliographic CS database | CS conference/journal metadata, author disambiguation | API / dumps | Essential |
| ACM Digital Library | Publisher/conference platform | CS conferences and journals | API/licensing, Crossref metadata | High |
| IEEE Xplore | Publisher/conference platform | Engineering, CS, robotics, EE | API/licensing, Crossref metadata | High |
| USENIX | Conference proceedings | Systems, security, networking | Web metadata | High |
| CVF Open Access | Conference proceedings | CVPR, ICCV, ECCV-related papers | Web metadata | High |
| NeurIPS Proceedings | Conference proceedings | ML/AI papers | Web metadata/OpenReview for recent years | High |
| ICLR | Conference proceedings | ML/AI papers | OpenReview | High |
| ICML | Conference proceedings | ML papers | PMLR | High |
| AAAI Proceedings | Conference proceedings | AI papers | Web metadata | Medium |
| IJCAI Proceedings | Conference proceedings | AI papers | Web metadata | Medium |
| LIPIcs / Dagstuhl | CS proceedings | Theoretical CS, formal methods | Web metadata/Crossref | High |
| CEUR Workshop Proceedings | Workshop proceedings | CS workshops, smaller venues | Web metadata | High |
| Schloss Dagstuhl | CS proceedings | CS conference series | Web metadata | Medium |
| Cryptology ePrint Archive | Preprint/report archive | Cryptography papers | Web metadata | Medium |
| IACR proceedings | Conference proceedings | Crypto/security papers | Web metadata | Medium |

Notes:

- PMLR publishes machine-learning research papers from conferences and workshops.
- ACL Anthology exposes metadata through a public GitHub repository and a Python package.

---

## 6. Biomedical, health, and life sciences sources

This category is important for global coverage because many regions have strong regional health indexes.

| Source | Region / scope | Best use | Access method | Importance |
| --- | --- | --- | --- | --- |
| PubMed | Global biomedical | Biomedical journal metadata | NCBI E-utilities API | Essential |
| PubMed Central | Global biomedical OA | OA biomedical full text and metadata | OAI-PMH/API | High |
| Europe PMC | Global/Europe biomedical | Publications, grants, citations, biomedical metadata | REST API | High |
| Global Index Medicus | Global South / WHO regions | Biomedical and public health literature from LMICs | Search/API availability to investigate | Essential for equity |
| African Index Medicus | Africa | African health literature | WHO/GIM platform | Essential for Africa health |
| LILACS | Latin America/Caribbean | Health sciences literature | BIREME/GIM platform | Essential for LatAm health |
| IMEMR | Eastern Mediterranean / MENA | Health and biomedical literature | WHO/GIM platform | Essential for MENA health |
| IMSEAR | South-East Asia | Health literature | WHO/GIM platform | High |
| WPRIM | Western Pacific | Health literature | WHO/GIM platform | High |
| AGRIS | Global agriculture | Agriculture and food science literature | API/RDF/OAI-like access | High |
| CAB Abstracts / CABI | Global agriculture/health | Agriculture, environment, applied life sciences | Commercial/licensed | Medium |
| ClinicalTrials.gov | Global trials | Clinical trial records, linked publications | API | Medium |
| WHO IRIS | WHO publications | Reports, technical documents | Repository/API/OAI investigation | Medium |

Notes:

- NCBI E-utilities are the public API for Entrez databases including PubMed and PMC.
- Global Index Medicus brings together WHO regional indexes, including AIM, IMEMR, IMSEAR, LILACS, and WPRIM.

---

## 7. Africa-focused sources

| Source | Type | Countries / region | Best use | Access method | Importance |
| --- | --- | --- | --- | --- | --- |
| AJOL | Journal platform | Africa-wide | African-published peer-reviewed journals | Platform, metadata partnerships, possible OAI/API investigation | Essential |
| African Index Medicus | Health index | Africa-wide | African biomedical/public health literature | WHO/GIM platform | Essential |
| AfricArXiv | Preprint platform | Africa-wide | African preprints | Platform/metadata partnerships | High |
| Africa Portal | Policy/research repository | Africa-wide | Policy papers, research reports | Platform/API investigation | Medium |
| CAMES-indexed journals | Journal validation | Francophone Africa | Journal trust validation | Directory/manual source registry | High for Francophone Africa |
| African Journals Partnership Project sources | Journal network | Africa | Journal discovery | Manual registry | Medium |
| South African institutional repositories | Repository network | South Africa | University papers, theses, reports | OAI-PMH | High |
| University of Cape Town OpenUCT | Repository | South Africa | Institutional research | OAI-PMH/DSpace | High |
| University of Pretoria UPSpace | Repository | South Africa | Institutional research | OAI-PMH/DSpace | High |
| Wits Institutional Repository | Repository | South Africa | Institutional research | OAI-PMH | Medium |
| Stellenbosch SUNScholar | Repository | South Africa | Institutional research | OAI-PMH | Medium |
| Makerere University repository | Repository | Uganda | Institutional research | OAI-PMH investigation | High |
| University of Ghana repository | Repository | Ghana | Institutional research | OAI-PMH investigation | High |
| University of Nairobi repository | Repository | Kenya | Institutional research | OAI-PMH investigation | High |
| Addis Ababa University repository | Repository | Ethiopia | Institutional research | OAI-PMH investigation | High |
| Cairo University repository | Repository | Egypt | Institutional research | OAI-PMH investigation | High |
| Moroccan university repositories | Repositories | Morocco | Institutional research | OAI-PMH registry | High |
| Algerian university repositories | Repositories | Algeria | Institutional research | OAI-PMH registry | High |
| Tunisian university repositories | Repositories | Tunisia | Institutional research | OAI-PMH registry | High |

AJOL is a particularly important Africa-specific source. It is described as a major platform for African-published, peer-reviewed research, and another source notes that it hosts more than 500 peer-reviewed journals from 31 African countries.

---

## 8. Latin America and Caribbean sources

| Source | Type | Countries / region | Best use | Access method | Importance |
| --- | --- | --- | --- | --- | --- |
| SciELO | Journal platform | Latin America + other collections | OA journal articles, regional metadata | ArticleMeta API/OAI-PMH | Essential |
| Redalyc | Journal platform | Ibero-America | OA journals, especially non-commercial OA | OAI-PMH / platform metadata | Essential |
| AmeliCA | OA infrastructure | Latin America / Global South | Diamond OA journal discovery | Platform/registry | High |
| LA Referencia | Repository network | Latin America | Institutional repositories, theses, papers | OAI-PMH harvesting network | Essential |
| Latindex | Journal directory/catalog | Latin America, Caribbean, Spain, Portugal | Journal validation and source discovery | Directory | Essential |
| LILACS | Health index | Latin America/Caribbean | Health sciences literature | BIREME/GIM platform | Essential |
| CLACSO | Repository/network | Latin America | Social sciences and humanities | Repository/platform | High |
| BDTD Brazil | Thesis repository network | Brazil | Theses/dissertations | OAI-PMH investigation | High |
| Portal de Periódicos CAPES | Journal portal | Brazil | Journal discovery/access context | Mostly portal/licensing | Medium |
| PePSIC | Psychology journals | Latin America | Psychology OA journals | Platform metadata | Medium |
| BVS / Virtual Health Library | Health portal | Latin America/Caribbean | Regional health literature | BIREME platform | High |
| institutional repositories by country | Repository network | Brazil, Mexico, Argentina, Chile, Colombia, Peru, etc. | University research | OAI-PMH | Essential long-term |

Notes:

- SciELO provides an ArticleMeta RESTful API for article, journal, issue, and collection metadata.
- LA Referencia is a Latin American network of open-access repositories using OAI-PMH harvesting and metadata validation.
- Latindex is useful for journal discovery and validation, with a Directory and Catalog 2.0 for higher-quality journals.

---

## 9. MENA / Arab-region sources

This region is more fragmented. Combine global sources, WHO regional indexes, DOAJ filters, and direct university repositories.

| Source | Type | Countries / region | Best use | Access method | Importance |
| --- | --- | --- | --- | --- | --- |
| IMEMR | Health index | Eastern Mediterranean / MENA | Biomedical and health literature | WHO/GIM platform | Essential |
| DOAJ MENA journals | Journal directory | MENA | OA journal discovery and validation | DOAJ API/data | Essential |
| Arab university repositories | Repositories | MENA-wide | Institutional research, theses, reports | OAI-PMH registry | Essential |
| Egyptian Knowledge Bank | National platform | Egypt | National scholarly content | Access/API investigation | High |
| Iraqi Academic Scientific Journals | Journal platform | Iraq | Local journals | Platform/OAI/API investigation | High |
| Algeria ASJP | Journal platform | Algeria | Algerian scientific journals | Platform/OAI/API investigation | High |
| Moroccan journals / IMIST | Journal/repository platform | Morocco | Moroccan journals and research | Platform/OAI investigation | High |
| Tunisian university repositories | Repositories | Tunisia | Institutional research | OAI-PMH | High |
| Lebanese university repositories | Repositories | Lebanon | Institutional research | OAI-PMH | High |
| Jordanian university repositories | Repositories | Jordan | Institutional research | OAI-PMH | Medium |
| Saudi Digital Library / university repositories | Repository/discovery | Saudi Arabia | Institutional research | Access/API investigation | Medium |
| Qatar National Library / HBKU repositories | Repository/discovery | Qatar | Institutional research | OAI/API investigation | Medium |
| Al Manhal | Commercial database | Arab world | Arabic journals/books/theses | Commercial/licensed | Investigate |
| e-Marefa | Commercial/index database | Arab world | Arabic scholarly content | Commercial/licensed | Investigate |
| AskZad | Commercial database | Arab world | Arabic scholarly content | Commercial/licensed | Investigate |
| Arab Citation & Impact Factor initiatives | Index/metrics | Arab world | Journal discovery/validation | Investigate | Medium |

IMEMR is a key MENA health source because it is designed to provide access to health and biomedical information from the Eastern Mediterranean region and increase the visibility of regional work.

---

## 10. Europe-focused sources

Even though Europe is better represented than many regions, include non-commercial and non-English European sources.

| Source | Type | Region | Best use | Access method | Importance |
| --- | --- | --- | --- | --- | --- |
| OpenAIRE | Research graph | Europe/global | Publications, datasets, software, projects | API/dumps | Essential |
| HAL | Repository | France/global | Articles, preprints, theses | API/OAI-PMH | High |
| OpenEdition | Publishing platform | Europe/Francophone | HSS journals, books, blogs | OAI-PMH/API | High |
| DARIAH / CLARIN repositories | Infrastructure | Europe | Humanities/social sciences data and publications | Registry/API/OAI | Medium |
| Zenodo | Repository | Europe/global | Papers, software, datasets, reports | API/OAI-PMH | High |
| arXiv | Preprint server | Global | STEM preprints | OAI-PMH/API | High |
| Europe PMC | Biomedical | Europe/global | Biomedical literature | REST API | High |
| PubMed/PMC | Biomedical | Global | Biomedical metadata/OA | API/OAI-PMH | High |
| national repositories | Repositories | Europe | University outputs | OAI-PMH | High |
| theses.fr | Thesis registry | France | French theses | API/investigate | Medium |
| DART-Europe | Thesis portal | Europe | European theses | OAI/portal | Medium |
| BASE | Repository aggregator | Europe/global | Repository metadata | OAI/API | High |
| The Lens | Scholarly/patent graph | Global | Papers + patents | API/licensing | Medium |
| RePEc | Economics | Global/Europe-heavy | Economics working papers | ReDIF metadata | High for economics |

OpenAIRE aggregates metadata from trusted data sources including DOAJ, Crossref, Unpaywall, ORCID, DataCite, repositories, and prominent repositories such as arXiv, HAL, Zenodo, Figshare, Dryad, and RePEc.

---

## 11. North America-focused sources

North America is well represented, but these sources are still useful for completeness.

| Source | Type | Region | Best use | Access method | Importance |
| --- | --- | --- | --- | --- | --- |
| PubMed / PMC | Biomedical | US/global | Biomedical literature | API/OAI-PMH | Essential |
| ERIC | Education | US/global | Education research | API/downloads | High |
| OSTI.GOV | Government research | US | Energy/science technical reports | API | High |
| NASA ADS | Astrophysics | US/global | Astronomy/physics papers | API | High |
| NSF Public Access Repository | Repository | US | NSF-funded outputs | API/investigate | Medium |
| NIH RePORTER | Grants/publications | US | Grant-linked publications | API | Medium |
| arXiv | Preprints | Global | STEM preprints | API/OAI-PMH | Essential |
| SSRN | Working papers | Global/US-heavy | Law, economics, business, social sciences | Platform/API/licensing | Medium |
| institutional repositories | Repositories | US/Canada | University research | OAI-PMH | High |
| Érudit | Publishing platform | Canada/Francophone | Canadian/Francophone journals | API/OAI investigation | High |
| NRC Publications Archive | Repository | Canada | Canadian government research | Repository/API | Medium |

---

## 12. Asia-focused sources

Asia needs a mixed strategy because some sources are open, some are commercial, and some are national-language indexes.

| Source | Type | Countries / region | Best use | Access method | Importance |
| --- | --- | --- | --- | --- | --- |
| CiNii Research / CiNii Articles | National scholarly index | Japan | Japanese articles, authors, metadata | OpenSearch/RDF/JSON-LD with registration | Essential for Japan |
| J-STAGE | Journal platform | Japan | Japanese journals and proceedings | Web API | Essential for Japan |
| KCI | Citation/index database | South Korea | Korean journal metadata and citations | Public data APIs / KCI services | Essential for Korea |
| RISS | Research information service | South Korea | Theses, articles, reports | Access/API investigation | Medium |
| CNKI | Scholarly database | China | Chinese journals, theses, proceedings | Commercial/licensed | Investigate |
| Wanfang Data | Scholarly database | China | Chinese papers, theses, conferences | Commercial/licensed | Investigate |
| VIP / CQVIP | Scholarly database | China | Chinese journals | Commercial/licensed | Investigate |
| CSTPCD / Chinese Science Citation Database | Index | China | Chinese science/tech papers | Access investigation | Medium |
| JAIRO Cloud / Japanese repositories | Repository network | Japan | Institutional repositories | OAI-PMH | High |
| Shodhganga | Thesis repository | India | Indian PhD theses | Repository/OAI investigation | High |
| Indian institutional repositories | Repositories | India | IITs, IISc, universities | OAI-PMH | High |
| National Digital Library of India | Digital library | India | Academic/educational metadata | Metadata standards/OAI investigation | Medium |
| IndMED | Biomedical index | India | Indian biomedical journals | Platform/API investigation | Medium |
| IMSEAR | Health index | South-East Asia | Regional health literature | WHO/GIM platform | High |
| WPRIM | Health index | Western Pacific | Regional health literature | WHO/GIM platform | High |
| ThaiJO | Journal platform | Thailand | Thai journals | OJS/OAI-PMH investigation | High |
| MyJurnal | Journal platform | Malaysia | Malaysian journals | Platform/OAI investigation | Medium |
| Neliti | Repository/index | Indonesia/Southeast Asia | Indonesian research, reports, journals | Platform/API investigation | High |
| Garuda | Scholarly portal | Indonesia | Indonesian academic publications | Platform/API investigation | High |
| Philippine E-Journals | Journal platform | Philippines | Philippine journals | Platform/API investigation | Medium |
| Vietnam journals/repositories | Repository/journal network | Vietnam | Local research | OAI-PMH registry | Medium |

Notes:

- CiNii exposes article metadata through OpenSearch, RDF, and JSON-LD formats.
- J-STAGE provides a Web API for metadata of volumes, issues, and partial article data.
- KCI provides Korean journal bibliographic/citation-related services through Korea’s public data portal.

---

## 13. Oceania and Pacific sources

Australia and New Zealand are relatively well covered by global metadata systems, but Pacific Island research needs extra attention through repositories and regional sources.

| Source | Type | Countries / region | Best use | Access method | Importance |
| --- | --- | --- | --- | --- | --- |
| Trove | National discovery platform | Australia | Books, articles, theses, reports | API | High |
| Research Data Australia | Data/repository discovery | Australia | Datasets and research outputs | API/OAI-PMH | Medium |
| Australian institutional repositories | Repositories | Australia | University papers, theses, reports | OAI-PMH | High |
| New Zealand institutional repositories | Repositories | New Zealand | University papers, theses, reports | OAI-PMH | High |
| University of the South Pacific repository | Repository | Pacific Islands | Pacific research | OAI/API investigation | Essential for Pacific |
| Pacific Data Hub | Data/research portal | Pacific Islands | Policy, climate, development, datasets | API/data portal | High |
| Secretariat of the Pacific Community publications | Regional organization | Pacific Islands | Reports, research, policy papers | Repository/API investigation | High |
| WPRIM | Health index | Western Pacific | Health literature | WHO/GIM platform | High |
| institutional repositories in Fiji, Samoa, PNG, Vanuatu | Repositories | Pacific Islands | Local university research | OAI-PMH/manual registry | High |

---

## 14. Global South / non-commercial open science sources

These are useful across regions because they fight bias caused by commercial indexing.

| Source | Type | Best use | Access method | Importance |
| --- | --- | --- | --- | --- |
| Diamond Discovery Hub | Diamond OA registry | Non-commercial open-access journals | OAI/API depending source | High |
| AmeliCA | Diamond OA infrastructure | Latin America / Global South OA journals | Platform/registry | High |
| DOAJ | OA journal index | Global OA journal validation | API/dump | Essential |
| Latindex | Journal catalog | Ibero-American journal validation | Directory | High |
| AJOL | Journal platform | African journals | Platform/metadata | Essential |
| SciELO | Journal platform | Latin America and other collections | API/OAI | Essential |
| Redalyc | Journal platform | Ibero-American OA journals | OAI/platform | Essential |
| COAR repository networks | Repository coordination | Repository best practices and discovery | Registry/manual | Medium |
| LIBSENSE | Repository/open science network | Africa repository infrastructure discovery | Manual/partnership | Medium |
| EIFL partner repositories | Repository network | Developing/emerging countries repository discovery | Manual/partnership | Medium |

---

## 15. Humanities and social sciences sources

These fields are often poorly covered by STEM-heavy databases.

| Source | Type | Region / scope | Best use | Access method | Importance |
| --- | --- | --- | --- | --- | --- |
| OpenEdition | Publishing platform | Europe/Francophone/global HSS | HSS journals/books | OAI/API | High |
| JSTOR | Archive/platform | Global | Older journals, HSS | Commercial/licensed metadata | Medium |
| Project MUSE | Publishing platform | Global/HSS | Humanities/social sciences journals/books | Commercial/licensed | Medium |
| SSRN | Working paper platform | Global | Law, economics, social science | Platform/API/licensing | Medium |
| RePEc | Field repository/index | Global economics | Economics papers, working papers | ReDIF metadata | High |
| SocArXiv | Preprint server | Social sciences | Social science preprints | OSF infrastructure | Medium |
| PhilPapers | Field index | Philosophy | Philosophy papers | API/investigate | Medium |
| Humanities Commons CORE | Repository | Humanities | HSS works | Repository/API | Medium |
| CLACSO | Repository/network | Latin America | Social sciences | Repository/platform | High |
| ERIC | Education | Global/US-heavy | Education research | API/download | High |
| EconStor | Repository | Economics | Working papers, reports | OAI/API | Medium |
| IDEAS/RePEc | Economics index | Global | Economics metadata | ReDIF/API-like | High |

---

## 16. Agriculture, climate, environment, and development sources

These are important for Africa, Latin America, Oceania, and Global South research visibility.

| Source | Type | Best use | Access method | Importance |
| --- | --- | --- | --- | --- |
| AGRIS | Agriculture index | Agriculture, food systems, environment | API/RDF/OAI investigation | High |
| CGIAR repositories | Research network | Agriculture, climate, food security | Repository/API | High |
| World Bank Documents & Reports | Policy/research | Development research | API/data access | Medium |
| FAO document repository | Policy/research | Agriculture, food, environment | Repository/API | Medium |
| UNEP document repository | Policy/research | Environment/climate | Repository/API | Medium |
| IPCC references/reports | Climate science | Climate reports and cited literature | Manual/API investigation | Medium |
| Pacific Data Hub | Regional data/research | Pacific climate/development | API/data portal | High |
| Africa Portal | Policy/research | African policy research | Platform/API investigation | Medium |
| ReliefWeb | Reports | Humanitarian/public policy research | API | Medium |
| WHO IRIS | Health/policy | WHO publications | Repository/API | Medium |
| IDS OpenDocs | Development studies | Global development research | Repository/OAI | Medium |

---

## 17. Theses and dissertation sources

You may not prioritize theses early, but they matter for institutional and regional coverage.

| Source | Region | Best use | Access method | Importance |
| --- | --- | --- | --- | --- |
| OATD | Global | Open-access theses discovery | Aggregator | High |
| NDLTD | Global | Thesis/dissertation discovery | Aggregator | High |
| EThOS | UK | UK theses | Platform/API investigation | Medium |
| DART-Europe | Europe | European theses | Portal/OAI | Medium |
| theses.fr | France | French theses | API/investigation | Medium |
| Shodhganga | India | Indian PhD theses | Repository/OAI investigation | High |
| BDTD | Brazil | Brazilian theses | OAI-PMH | High |
| ProQuest Dissertations & Theses | Global/commercial | Thesis metadata | Commercial/licensed | Investigate |
| institutional repositories | Global | Local theses | OAI-PMH | Essential long-term |

Shodhganga is an open-access Indian thesis repository designed to capture, index, store, disseminate, and preserve electronic theses and dissertations.

---

## 18. Publisher and commercial metadata sources

These are useful, but they should not be the only source layer because they can reinforce existing visibility bias.

| Source | Type | Best use | Access method | Importance |
| --- | --- | --- | --- | --- |
| Elsevier Scopus | Commercial index | Broad citation database | Licensed API | High but expensive |
| Web of Science | Commercial index | Citation indexing | Licensed API | High but expensive |
| Dimensions | Scholarly graph | Publications, grants, patents, clinical trials | API/licensed tiers | Medium/high |
| Lens.org | Scholarly + patent graph | Papers, patents, citation links | API/licensing | Medium |
| Elsevier ScienceDirect | Publisher platform | Journal metadata/full text | API/licensing | Medium |
| Springer Nature | Publisher platform | Journals, books, LNCS | API/Crossref | Medium |
| Wiley | Publisher platform | Journals | API/Crossref | Medium |
| Taylor & Francis | Publisher platform | Journals | API/Crossref | Medium |
| Oxford Academic | Publisher platform | Journals/books | API/Crossref | Medium |
| Cambridge Core | Publisher platform | Journals/books | API/Crossref | Medium |
| SAGE Journals | Publisher platform | Journals | API/Crossref | Medium |
| MDPI | OA publisher | OA journals | Crossref/OAI/site metadata | Medium |
| Frontiers | OA publisher | OA journals | Crossref/API/site metadata | Medium |
| PLOS | OA publisher | OA journals | API/Crossref | High |
| Hindawi/Wiley | OA journals | OA journals | Crossref/site metadata | Medium |

Use these mainly for enrichment, not for fairness.

---

## 19. Journal and source validation directories

These help decide whether a source is trusted.

| Source | Scope | Best use |
| --- | --- | --- |
| DOAJ | Global OA journals | OA journal trust signal |
| Latindex Catalog 2.0 | Ibero-American journals | Latin America/Iberian journal validation |
| AJOL inclusion | African journals | African journal validation |
| SciELO inclusion | Latin American/global South journals | Journal trust signal |
| Redalyc inclusion | Ibero-American journals | Journal trust signal |
| Scopus Source List | Global/commercial | Journal/conference validation |
| Web of Science Master Journal List | Global/commercial | Journal validation |
| Norwegian Register for Scientific Journals | Global-ish | Publication channel validation |
| ERIH PLUS | Humanities/social sciences | European HSS journal validation |
| Ulrichsweb | Global/commercial | Journal metadata validation |
| ISSN Portal | Global | Serial identity validation |
| Sherpa Romeo | Global | Publisher OA/self-archiving policies |
| COPE membership | Global | Publication ethics signal |
| OASPA membership | OA publishers | OA publisher quality signal |

---

## 20. Country-by-country repository registry

For serious source equity, Papyr should eventually maintain its own registry of trusted repositories.

Minimum schema (`trusted_sources`):

- `id`
- `name`
- `source_type`
- `region`
- `country`
- `institution_name`
- `source_url`
- `endpoint_url`
- `protocol`
- `languages`
- `subject_areas`
- `has_doi`
- `has_oai_pmh`
- `has_api`
- `metadata_formats`
- `trust_basis`
- `license_notes`
- `active`
- `last_checked_at`
- `last_harvested_at`

Recommended `source_type` values:

- `global_aggregator`
- `doi_registry`
- `open_access_index`
- `regional_index`
- `national_repository`
- `institutional_repository`
- `journal_platform`
- `conference_platform`
- `preprint_server`
- `publisher_platform`
- `thesis_repository`
- `health_index`
- `disciplinary_database`
- `government_research_repository`
- `commercial_index`

Recommended `trust_basis` values:

- `DOAJ_indexed`
- `SciELO_indexed`
- `AJOL_indexed`
- `Latindex_catalogued`
- `Crossref_member`
- `DataCite_repository`
- `university_repository`
- `national_repository`
- `government_research_institute`
- `recognized_conference`
- `recognized_publisher`
- `WHO_indexed`
- `OAI_PMH_repository`
- `manual_reviewed`

---

## 21. Practical master list by region

### Global

- OpenAlex
- Crossref
- DataCite
- Semantic Scholar
- Unpaywall
- DOAJ
- CORE
- OpenAIRE
- BASE
- OpenDOAR
- ORCID
- ROR
- ISSN Portal / ROAD
- Zenodo
- Figshare
- OSF
- arXiv
- bioRxiv
- medRxiv
- ChemRxiv
- PubMed
- PubMed Central
- Europe PMC
- Global Index Medicus
- RePEc
- DBLP
- SSRN
- The Lens
- Dimensions
- Scopus
- Web of Science

### Africa

- AJOL
- African Index Medicus
- AfricArXiv
- Africa Portal
- CAMES-indexed journals
- LIBSENSE-related repositories
- African university repositories via OAI-PMH
- South African institutional repositories
- University of Ghana repository
- University of Nairobi repository
- Makerere repository
- Addis Ababa University repository
- Moroccan university repositories
- Algerian university repositories
- Tunisian university repositories
- Egyptian university repositories

### Latin America and Caribbean

- SciELO
- Redalyc
- AmeliCA
- LA Referencia
- Latindex
- LILACS
- BVS / Virtual Health Library
- CLACSO
- BDTD Brazil
- PePSIC
- national repository networks
- Brazilian institutional repositories
- Mexican institutional repositories
- Argentinian institutional repositories
- Chilean institutional repositories
- Colombian institutional repositories
- Peruvian institutional repositories
- Caribbean university repositories

### MENA / Arab region

- IMEMR
- DOAJ MENA journals
- Arab university repositories via OAI-PMH
- Egyptian Knowledge Bank
- Iraqi Academic Scientific Journals
- Algeria ASJP
- Moroccan IMIST / journal platforms
- Tunisian university repositories
- Lebanese university repositories
- Jordanian university repositories
- Saudi university repositories
- Qatar university repositories
- Al Manhal
- e-Marefa
- AskZad
- Arab citation/index initiatives

### Europe

- OpenAIRE
- HAL
- OpenEdition
- Zenodo
- Europe PMC
- BASE
- DART-Europe
- theses.fr
- RePEc
- EconStor
- national repositories
- institutional repositories
- ERIH PLUS
- DARIAH / CLARIN repositories

### North America

- PubMed
- PubMed Central
- ERIC
- OSTI.GOV
- NASA ADS
- NSF Public Access Repository
- NIH RePORTER
- SSRN
- institutional repositories
- Érudit
- NRC Publications Archive

### Asia

- CiNii
- J-STAGE
- KCI
- RISS
- CNKI
- Wanfang
- VIP / CQVIP
- Shodhganga
- Indian institutional repositories
- National Digital Library of India
- IndMED
- IMSEAR
- WPRIM
- ThaiJO
- MyJurnal
- Neliti
- Garuda
- Philippine E-Journals
- Vietnamese university repositories
- Japanese institutional repositories
- Korean institutional repositories
- Chinese institutional repositories

### Oceania / Pacific

- Trove
- Research Data Australia
- Australian institutional repositories
- New Zealand institutional repositories
- University of the South Pacific repository
- Pacific Data Hub
- Secretariat of the Pacific Community publications
- WPRIM
- Fiji repositories
- Samoa repositories
- Papua New Guinea repositories
- Vanuatu repositories
- Pacific climate and development repositories

---

## 22. The best strategy for Papyr

Your source strategy should **not** be:

> Use one global database and hope it is fair.

It should be:

1. Use global aggregators for scale.
2. Use DOI registries for strong identifiers.
3. Use repository aggregators for institutional papers.
4. Use regional indexes for underrepresented regions.
5. Use direct OAI-PMH harvesting for universities and national repositories.
6. Use source validation directories to decide what is trusted.
7. Keep your own trusted source registry.

Most important technical decision:

> Do not make DOI required.

Use this trust model instead:

A paper can be trusted through:

- DOI
- arXiv ID
- PMID / PMCID
- OpenAlex ID
- Semantic Scholar ID
- OAI-PMH identifier
- repository URL
- source platform record ID
- manually approved trusted source

This gives Papyr the flexibility to cover major Western publishers and trusted regional/university research from Africa, Latin America, MENA, Asia, and the Pacific.
