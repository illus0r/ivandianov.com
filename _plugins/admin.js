import fs from "node:fs";

export default function (eleventyConfig) {
  eleventyConfig.addFilter("admin", function (page, threadName) {
    const source = page.inputPath.replace(/^\.\//, "");
    const lang = source.match(/^content\/(ru|en)\//)?.[1];
    let filename = "";

    if (source === `content/${lang}/blog.njk`) {
      filename = `content/${lang}/posts/new-post.md`;
    } else if (lang && threadName) {
      const folder = `content/${lang}/threads/${threadName}`;
      // Include drafts and empty files, which may be absent from collections.
      const numbers = fs.readdirSync(folder)
        .map(name => Number(name.match(/^(\d+)-.*\.md$/)?.[1] || 0));
      const next = String(Math.max(0, ...numbers) + 1).padStart(2, "0");
      filename = `${folder}/${next}-new-post.md`;
    }

    return { source, filename };
  });
}
