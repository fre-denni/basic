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
    return md;
  });

  eleventyConfig.setInputDirectory("src");
  eleventyConfig.setOutputDirectory("dist");
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy({ "src/favicons": "/" });
  eleventyConfig.addPassthroughCopy("src/fonts/ABCAreal-Medium.woff2");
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
