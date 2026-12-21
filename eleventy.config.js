import { readFileSync } from "node:fs";
import pluginRss from "@11ty/eleventy-plugin-rss";

export default function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy({"public": "/"});
  eleventyConfig.addPassthroughCopy("src/css");
  
  // root README.md used to be the input root and rendered at /README/; keep that URL
  eleventyConfig.addTemplate("README.md", readFileSync("README.md", "utf8"));

  eleventyConfig.addPlugin(pluginRss);
  
  eleventyConfig.ignores.add("index.html");
  
  eleventyConfig.addFilter("dateDisplay", (dateObj) => {
    if (!dateObj) return "";
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    }).format(new Date(dateObj));
  });

  eleventyConfig.addFilter("limit", (arr, limit) => {
    return arr.slice(0, limit);
  });
  
  eleventyConfig.addCollection("posts", (collection) =>
    collection.getFilteredByGlob("src/blog/*.md").sort((a, b) => {
      return new Date(b.date) - new Date(a.date);
    })
  );
  
  return {
    dir: {
      input: "src",
      output: "_site"
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
}
