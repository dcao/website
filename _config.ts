import lume from "lume/mod.ts";
import feed from "lume/plugins/feed.ts";
import tailwindcss from "lume/plugins/tailwindcss.ts";
import date from "lume/plugins/date.ts";
import picture from "lume/plugins/picture.ts";
import transformImages from "lume/plugins/transform_images.ts";

import anchor from "markdown-it-anchor";
import sidenotePlugin from "./plugins/sidenotes/index.js";

const markdown = {
  options: { typographer: true },
  plugins: [
    [anchor, { permalink: anchor.permalink.headerLink() }],
    sidenotePlugin,
  ],
};
const site = lume({ src: "." }, { markdown });

site.use(tailwindcss());
site.use(date());
site.use(picture());
site.use(transformImages());

site.add("css/style.css");

// Add static resources
site.add("static");
site.add("img");

// Add blog resources.
site.add([".png", ".jpg", ".jpeg", ".mp4"]);

// Fix film titles.
site.preprocess([".md"], (pages) => {
  for (const page of pages) {
      if (!page.src.path.includes("films/")) continue;

      page.data.title = page.src.path.split("/")[2];
  }
});

// Film RSS feed.
site.use(feed({
  output: ["/films/feed.rss", "/films/feed.json"],
  query: "film",
  limit: null,
  sort: "watched=desc",
  info: {
    title: "David's film log",
    description: "We have Letterboxd at home",
  },
  items: {
    title: "=title",
    description: "=description",
    published: "=watched",
  },
}));

export default site;
