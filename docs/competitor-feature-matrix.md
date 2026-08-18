# Competitor Feature Matrix — Abstract Management System (AMS)

This matrix compares popular existing abstract/paper management products and highlights the gaps our AMS targets.

| Product | API-first | Hosted free tier | Self-host | Embeddable widget | Anonymization (PDF/text) | Assignment algos | Integrations (ORCID/Payment/Plagiarism/SSO) | GDPR / Data Export | Mobile / Modern UX | Notes |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|---|
| EasyChair | No | No (trial/paid) | No | No | Partial | Manual | Limited | Limited | Legacy UI | Widely used, commercial, limited API |
| HotCRP | Partially (API limited) | Self-host only | Yes | No | Basic | Manual/Some automation | Plug-ins, limited | Basic | Classic UI | Strong for academic workflows, heavier to host |
| Indico | No (some APIs) | No (self-host) | Yes | No | Good (configurable) | Manual | Some integrations | Good (CERN) | Full-featured but heavy | Powerful but complex to adopt |
| ConfTool | No | Paid | No | No | Basic | Manual | Payment/Registration | Yes | Modern | Commercial enterprise features |
| OpenConf | No | Paid | Yes | No | Basic | Manual | Limited | Basic | Legacy | Niche product |
| PaperCall.io | Partial | Yes (paid tiers) | No | No | Basic | Manual | Some integrations | Limited | Modern | Simple SaaS, limited enterprise features |
| Our AMS (target) | Yes (headless API) | Free tier + paid | Self-host opt-in | Yes (embeddable widget) | Strong automated anonymization | Manual + smart auto (expertise/coi) | Pluggable marketplace | First-class (export/deletion) | Mobile-first & accessible | Differentiators: API-first, embeddable, privacy-first, free starter tier |

Key takeaways / gaps to target
- API-first and embeddability: most incumbents are either closed SaaS or self-hosted with little API support. An easily embeddable widget and SDK will attract developers.
- Free hosted tier + open-source option: reduces adoption friction vs expensive commercial products.
- Strong, automated anonymization and privacy controls: a notable pain for chairs and reviewers.
- Smarter assignment (expertise + COI) and workload balancing: many systems rely on manual assignment.
- Integrations marketplace and lightweight worker model for heavy tasks (plagiarism, PDF processing) will help grow and monetize.
