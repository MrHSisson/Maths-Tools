# Knowledge Base reader

**Read when:** Changing the MC reader, its server-side catalogue or its access checks.

Choose the Knowledge Base tab between Playbooks and Features, then expand an option and select an available chapter. The full-screen sidebar follows the same order. The Knowledge Base and MC cards open the same reader. Back returns to the topic list or originating card. Direct links to `/knowledge` remain available. The default article is Mathematics. Developing tools access is required. The review panel shows the recorded scope and links to the private Drive index. Drive checks access separately.

`GET /api/knowledge?topic=MC&section=mathematics` checks the signed Developing tools session before reading one allowlisted Markdown file and selected fields from the topic handoff. The response is private and uncached. The menu uses the chapter matrix and enables only entries in `api/_knowledgeTopics.ts`. Keep that allowlist, section mappings and Vercel includeFiles in step. Keep the records out of client imports. Check this route on a deployment or with a local functions server. Vite alone does not run the API.

Review history and the source register contain dated observations. Use the current handoff for the decision. The reader neither updates claims nor grants approval.
