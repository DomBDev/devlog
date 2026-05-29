# devlog

markdown source for the devlog on [domb.dev](https://domb.dev). the site pulls from this repo via `raw.githubusercontent.com` and renders client side. no backend, no build step on the site side.

## structure

```
posts/                   one .md file per post
images/                  assets referenced in posts
scripts/
  build-manifest.js      reads posts/, writes manifest.json
.github/workflows/
  update-manifest.yml    runs on push to posts/, rebuilds manifest
manifest.json            generated automatically
```

## writing a post

create `posts/{slug}.md`. frontmatter:

```
---
title:
date: YYYY-MM-DD
summary:
tags: [tag1, tag2]
slug:
---
```

`slug` has to match the filename exactly. push to main, the workflow updates the manifest.

## images

drop files in `images/` and reference them with the raw url:

```
![alt](https://raw.githubusercontent.com/DomBDev/devlog/main/images/foo.png)
```

## local build

```
npm install
npm run build
```
