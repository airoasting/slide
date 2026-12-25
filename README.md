# AI Roasting Slide Library

Create consistent business presentations with reusable designs instead of generating every slide from scratch. This plugin contains 50 HTML presentation templates and 50 chart types, including strategy consulting reviews, board pre-reads, quarterly business reviews, investment pitches, and workshops. It also extracts reusable design rules from existing PDF or PowerPoint presentations.

## Get started

Ask Claude to make a presentation with a named design, or describe the audience, purpose, and desired tone. Claude can propose three covers, then adapt the selected HTML template with your content. The original examples and copy-quality rules are primarily in Korean. The included charts use a local bundled renderer, and the included copy checker uses Python’s standard library. PowerPoint design analysis depends on the host’s file-reading and rendering capabilities.

- [Full source repository and development history](https://github.com/airoasting/slide)
- [Live slide gallery](https://slide.airoasting.com/)
- [Chart gallery](https://slide.airoasting.com/charts/)

This distribution excludes website screenshots and fonts, generated prompt bundles, and website build tools. Some HTML templates reference the public Pretendard stylesheet; generated slides can be viewed in a browser. The plugin does not need an API key or an MCP connector of its own. It works on files the user supplies and writes output in the user’s selected workspace.

MIT licensed. Template inspiration: [beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates). Chart inspiration: [ztd-charts](https://github.com/Junhan2/ztd-charts). The Korean copy checker is from [AI Roasting Korean](https://github.com/airoasting/korean), MIT licensed.
