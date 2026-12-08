import htmlmin from "html-minifier-next";

const isProduction = process.env.NODE_ENV === "production";

export default function (eleventyConfig) {
  eleventyConfig.addCollection("alsoCollection", function (collection) {
    return collection.getFilteredByTag("also").sort(function (a, b) {
      return a.inputPath.localeCompare(b.inputPath);
    });
  });

  eleventyConfig.amendLibrary("md", (md) => {
    md.renderer.rules.paragraph_open = function () {
      return "<span>";
    };
    md.renderer.rules.paragraph_close = function () {
      return "</span>";
    };

    const defaultRender =
      md.renderer.rules.link_open ||
      function (tokens, idx, options, env, self) {
        return self.renderToken(tokens, idx, options);
      };

    md.renderer.rules.link_open = function (tokens, idx, options, env, self) {
      const href = tokens[idx].attrGet("href");
      // Applica target="_blank" solo ai link esterni (che iniziano con http)
      if (href && href.startsWith("http")) {
        tokens[idx].attrSet("target", "_blank");
        tokens[idx].attrSet("rel", "noopener noreferrer");
      }
      return defaultRender(tokens, idx, options, env, self);
    };

    return md;
  });

  eleventyConfig.setInputDirectory("src");
  eleventyConfig.setOutputDirectory("dist");
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/favicon");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/js");

  eleventyConfig.addPassthroughCopy("src/_data/quotes.json");
  if (isProduction) {
    eleventyConfig.addTransform("htmlmin", function (content) {
      if ((this.page.outputPath || "").endsWith(".html")) {
        return htmlmin.minify(content, {
          useShortDoctype: true,
          removeComments: true,
          collapseWhitespace: true,
        });
      }
      return content;
    });
  }
}

export const config = {
  markdownTemplateEngine: "njk",
  htmlTemplateEngine: "njk",
};
