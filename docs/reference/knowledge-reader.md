# Knowledge Base reader

**Read when:** Changing the Knowledge Base reader, its server-side catalogue or its access checks.

Choose the Knowledge Base tab between Playbooks and Features, then expand an option and select an available chapter. The full-screen sidebar follows the same order. The Knowledge Base cards open the same reader. Direct links to `/knowledge` remain available. Admin access is required.

The reader shows the rebuilt records in `specs/knowledge/reruns/<code>/`, opening on each topic's first section (the Roadmap for a record). `E-overview` is a planning summary written from the three chapter E records, not a record of its own. Each topic's sections, title and audit status line are in `api/_knowledgeTopics.ts`; keep the status line honest and update it when an audit round or fix lands. Bracketed source references are hidden until "Show source references" is ticked (`src/knowledge/citations.ts`; tables and headings keep theirs). An A-level 7357 topic is keyed by its chapter letter (a second topic in the chapter adds a suffix, such as `E-further`, and is listed with it through `chapterTopics`) and names its own `folder` under `specs/knowledge/aqa-7357/topics/`; its `sources.json` gives the qualification only, because private file IDs stay out of the 7357 records. The older records under `specs/knowledge/mechanics/` are no longer shown.

`GET /api/knowledge?topic=MB&section=roadmap` checks the signed admin session before reading one allowlisted Markdown file (a section id is its file name) and the qualification and private source link from the topic handoff. The response is private and uncached. To add a topic, add it to `api/_knowledgeTopics.ts`; the Vercel includeFiles glob in `vercel.json` already covers every topic folder (Vercel rejects the deployment if that string passes 256 characters, so keep it a pattern rather than a list of folders). Keep the records out of client imports. Check this route on a deployment or with a local functions server. Vite alone does not run the API. The reader neither updates claims nor grants approval.

Each topic folder's `sources.json` gives the qualification and the private source link the reader shows.
