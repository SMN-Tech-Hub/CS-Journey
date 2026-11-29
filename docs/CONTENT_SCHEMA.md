# Content Schema

Blog entries use `BlogPost` with `id`, `category`, `orderLabel`, `semester`, `date`, `readTime`, `title`, `subtitle`, `tags`, `featured`, and typed `content` blocks.

Content block variants are `heading`, `paragraph`, `code`, and `callout`. Heading IDs become article anchors.

To add a post, append a `BlogPost`-compatible object to `src/data/posts.ts`. Static routes will include it on the next build. Also add the matching category to `PostCategory` only if a new taxonomy value is required.
