# Distribution provenance

This is the lightweight Claude distribution, not the website source. Source: [airoasting/slide main at 3a5be5d39712](https://github.com/airoasting/slide/commit/3a5be5d3971273fb824317e9620747401e5a0176). Korean checker source: [airoasting/korean at 16c9963bdf21](https://github.com/airoasting/korean/commit/16c9963bdf21024c51da2e2bcb0d1f2ccf715009).

Retained: 50 original HTML templates, their design prompts and metadata, the template and chart catalogs, the bundled chart renderer and its source, instructions, reference documents, the local Korean copy checker, and licenses. Generated galleries and duplicate website prompt bundles are not installed.

Rebuild from a reviewed main commit when publishing a new version. Preserve the existing name and increment the manifest version for new releases. Do not merge this distribution branch back into main.

The runtime is packaged in `skills/slide-library/`, the standard Claude plugin layout. The manifest is intentionally compatible with older Claude Code clients as well as directory validation.
