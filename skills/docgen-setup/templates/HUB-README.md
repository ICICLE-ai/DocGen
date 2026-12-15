# {{Hub name}} documentation hub

{{One sentence: whose projects this hub documents and who it is for.}}

**Live site:** {{https://<owner>.github.io/<repo>/}}

<!--
Written by the docgen-setup skill. This README describes THIS hub, not DocGen.
Fill the {{…}} placeholders only with facts from the user. Do not copy DocGen's
citation, authors, funding line or Tags line into this file.
-->

## What's in it

Documentation generated from the READMEs of these public GitHub repositories:
{{the source from docgen.config.json, e.g. "every public repo of github.com/acme" or a list}}.
Each project has an Overview and, where its README provides them, Tutorials, How-to guides,
Reference and Explanation pages ([Diátaxis](https://diataxis.fr/)).

## Update the site

The site rebuilds and redeploys on every push to `main`. To pull in new commits and releases
from the documented repos, ask your AI agent to "update the docs" (`docgen-update` skill), or run:

```bash
npm ci
npm run site      # ingest + build + link check + leak scan
npm run serve     # preview locally
```

Configuration lives in `docgen.config.json`; section mapping decisions in `docgen.mapping.json`.

## License

The DocGen engine in this repository (`scripts/`, `site/`, `skills/`) is MIT-licensed. See
[LICENSE](LICENSE), which must be kept with it. The documentation content belongs to the
authors of each source repository and is under their licenses.

## Acknowledgements

Built with [DocGen](https://github.com/ICICLE-ai/DocGen) (MIT, © ICICLE AI Institute), which
uses [Docusaurus](https://docusaurus.io/) and the [Diátaxis](https://diataxis.fr/) framework.
To cite DocGen itself, use the citation in the DocGen repository.
