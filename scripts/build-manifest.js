const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const POSTS_DIR = path.join(__dirname, '..', 'posts');
const MANIFEST_PATH = path.join(__dirname, '..', 'manifest.json');

function buildManifest() {
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md'));

  const posts = files
    .map((file) => {
      const full = path.join(POSTS_DIR, file);
      const raw = fs.readFileSync(full, 'utf8');
      const { data } = matter(raw);

      if (!data.slug || !data.title || !data.date) {
        console.warn(`skipping ${file}: missing required frontmatter`);
        return null;
      }

      return {
        slug: data.slug,
        title: data.title,
        date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date,
        summary: data.summary,
        tags: data.tags || [],
      };
    })
    .filter(Boolean);

  posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify({ posts }, null, 2) + '\n');
  console.log(`wrote ${posts.length} post(s) to manifest.json`);
}

buildManifest();
