import pluginRss from "@11ty/eleventy-plugin-rss";

export default function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy({"public": "/"});
  eleventyConfig.addPassthroughCopy("css");
  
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
    collection.getFilteredByGlob("blog/*.md").sort((a, b) => {
      return new Date(b.date) - new Date(a.date);
    })
  );
  
  return {
    dir: {
      input: ".",
      includes: "_includes",
      output: "_site"
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
}
