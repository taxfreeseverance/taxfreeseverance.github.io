# Tax-Free Severance

[TaxFreeSeverance.org](https://taxfreeseverance.org) is an independent public-interest initiative examining severance pay taxation and financial protection during involuntary unemployment, initially in India.

## Local development

Use Node.js 24 and npm. VitePress renders Markdown and YAML frontmatter into static HTML. A custom Vue and TypeScript theme supplies the editorial layout, Giscus and click-to-load YouTube embeds. The site has no database or backend.

```sh
npm install
npm run dev
npm run build
npm run preview
```

Use the URL printed by each server. `npm run preview` serves the built output in `.vitepress/dist/`, including the generated research feed and sitemap. For repeatable installs after checking out the repository, run `npm ci`. VitePress is pinned to a 2.0 prerelease to use a newer, patched Vite toolchain. Review the pin when a stable 2.0 release becomes available.

- `index.md` contains the homepage. Section directories contain the other public pages as `index.md`.
- `research/` and `conversations/` contain public articles and interviews in individual slug directories.
- `templates/` contains unpublished starter files. Keep in-progress work there or in a `drafts/` directory. These directories are excluded from the build. The build rejects publication frontmatter with a draft status on a public route.
- `.vitepress/` contains configuration, navigation, metadata and the theme. `public/` contains static assets and the domain marker.
- `.github/workflows/deploy.yml` builds and publishes GitHub Pages.

## Publish research

1. Copy `templates/research.md` into a drafts directory and complete the frontmatter and body. Keep dates quoted as `"YYYY-MM-DD"`. Identify the jurisdiction, category and author, and record reviewer and author credentials when relevant.
2. Check primary sources and current official guidance. Record the last-reviewed date after reviewing the article. Label existing law, analysis and policy recommendations clearly. Obtain appropriate expert review for legal or tax details before publishing.
3. Use `[[toc]]` for a contents list, standard Markdown footnotes, tables and quotations, and `references` entries with `title` and `url` fields. The research layout adds metadata and the tax and legal disclaimer.
4. Move the finished file to `research/<stable-slug>/index.md` and set `status: published`. The article is included automatically in the index, homepage, sitemap and research RSS feed. Keep its URL stable for links and Giscus.

For substantive corrections, add a dated note to the original article explaining what changed and why. Update `lastReviewed` when the article has been reviewed again. Keep the original publication date. Visitors can report issues in [GitHub Discussions](https://github.com/taxfreeseverance/community/discussions).

## Publish a conversation

Copy `templates/conversation.md` and fill in the verified title, description, guest, credentials, quoted publication date, YouTube ID and topics. Put an optional transcript in the Markdown body. Use `title` and `url` fields for related research, with trailing slashes for internal page links. Move the finished file to `conversations/<stable-slug>/index.md` and set `status: published`. The player connects to YouTube only after the visitor chooses to load it.

## Comments and moderation

The Support page uses the permanent `/support/` pathname. On published research, set `comments: true` to enable the widget or `comments: false` to disable it. The shared Vue component uses the supplied IDs for the `Announcements` category in `taxfreeseverance/community`. Leave the category and pathname mapping in place to retain discussions.

Moderate posts in the [community repository](https://github.com/taxfreeseverance/community/discussions) using GitHub Discussions controls. Apply the published community guidelines and remove inappropriate material when warranted. Disabling a widget leaves existing discussions in GitHub. After launch, verify the embed and sign-in on the canonical domain using an account authorized to participate.

## GitHub Pages and InternetBS

1. In the GitHub organization’s **Settings → Pages**, add and verify `taxfreeseverance.org`. Publish the TXT record GitHub supplies in InternetBS, complete verification in GitHub, and retain that TXT record.
2. In the website repository’s **Settings → Pages**, select **GitHub Actions** as the source and save `taxfreeseverance.org` as the custom domain. The build copies `public/CNAME` into the artifact. With Actions publishing, GitHub takes the custom domain from repository settings.
3. Add these InternetBS records after setting the domain in GitHub.

   | Type | Host | Target |
   | --- | --- | --- |
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | taxfreeseverance.github.io |

4. Push approved changes to `main`. The Actions workflow runs the locked npm install, builds from the repository root and uploads `.vitepress/dist` to Pages. You can also run the workflow manually on `main`.
5. Once DNS resolves and GitHub provisions the certificate, enable **Enforce HTTPS** in repository Pages settings. Check the apex domain, the `www` redirect and the live Support discussion.

See GitHub’s instructions for [domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages), [custom domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) and [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).
