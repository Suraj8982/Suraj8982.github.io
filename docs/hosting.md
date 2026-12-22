# How this site is built and hosted

## No backend

- **Interview requests:** the form writes an email with the details filled in. The visitor sends it from their own email app, Gmail or Outlook. The site stores nothing and sends nothing itself.
- **Control Tower:** the seat race runs in the visitor's browser, with eight Web Workers, IndexedDB and the Web Locks API. The page says so, and links to LeaseLedger's PostgreSQL test for the server version.

## Hosting: GitHub Pages, $0

Every push to `main` runs [the workflow](../.github/workflows/deploy.yml): build, unit tests, browser tests, then publish. A failed test stops the release.

GitHub Pages was chosen over S3 and CloudFront because the site is only files. It is free for public repositories, needs no cloud account or stored keys, and includes HTTPS. The trade-offs are a soft limit of 100 GB of traffic a month and a public repository.
