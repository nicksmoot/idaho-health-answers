import "server-only";
import type { Article } from "@prisma/client";
import { buildPackage, escapeHtml, siteUrl } from "./syndication";

export function buildRss(articles: Article[], opts?: { title?: string; partner?: string; selfPath?: string }): string {
  const title = opts?.title || "Idaho Health Answers — Weekly Health Column";
  const desc = opts?.partner
    ? `Syndication feed for ${opts.partner}. Finished, print- and web-ready health columns from Idaho Health Answers.`
    : "Finished, print- and web-ready health columns from Idaho Health Answers — free to publish, artwork and resources included.";
  const self = `${siteUrl()}${opts?.selfPath || "/feed.xml"}`;

  const items = articles
    .map((a) => {
      const pkg = buildPackage(a);
      const pub = a.publishedAt ? a.publishedAt.toUTCString() : new Date().toUTCString();
      return `    <item>
      <title>${escapeHtml(a.title)}</title>
      <link>${pkg.webUrl}</link>
      <guid isPermaLink="true">${pkg.webUrl}</guid>
      <category>${escapeHtml(a.topic)}</category>
      <dc:creator>${escapeHtml(pkg.byline)}</dc:creator>
      <pubDate>${pub}</pubDate>
      <description>${escapeHtml(pkg.summary150)}</description>
      <content:encoded><![CDATA[${pkg.html}]]></content:encoded>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(title)}</title>
    <link>${siteUrl()}</link>
    <atom:link href="${self}" rel="self" type="application/rss+xml" />
    <description>${escapeHtml(desc)}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;
}

export function buildJsonFeed(articles: Article[], opts?: { partner?: string; selfPath?: string }) {
  return {
    version: "https://jsonfeed.org/version/1.1",
    title: "Idaho Health Answers — Weekly Health Column",
    home_page_url: siteUrl(),
    feed_url: `${siteUrl()}${opts?.selfPath || "/api/feed"}`,
    description: opts?.partner ? `Syndication feed for ${opts.partner}.` : "Finished health columns, free to publish.",
    items: articles.map((a) => {
      const pkg = buildPackage(a);
      return {
        id: pkg.webUrl,
        url: pkg.webUrl,
        title: a.title,
        content_html: pkg.html,
        content_text: pkg.plainText,
        summary: pkg.summary150,
        date_published: pkg.publishedAt,
        author: { name: pkg.byline },
        tags: [a.topic],
        _idaho_health_answers: {
          topic: a.topic,
          print_headline: pkg.printHeadline,
          summary_50: pkg.summary50,
          summary_150: pkg.summary150,
          pull_quote: pkg.pullQuote,
          byline: pkg.byline,
          column_text: pkg.columnText,
          resource_box: pkg.resourceBox,
          resources_box: pkg.sponsorBox,
          disclaimer: pkg.disclaimer,
          submission_url: pkg.submissionUrl,
        },
      };
    }),
  };
}
