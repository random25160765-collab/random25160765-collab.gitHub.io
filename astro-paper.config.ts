import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://random25160765-collab.github.io",
    title: "rd",
    description: "rd的博客",
    author: "random25160765",
    profile: "https://github.com/random25160765-collab",
    ogImage: "default-og.jpg",
    lang: "zh-CN",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
    scheduledPostMargin: 0,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/random25160765-collab/random25160765-collab.github.io/edit/main/",
    },
    search: "pagefind",
    comments: {
      enabled: true,
      repo: "random25160765-collab/random25160765-collab.github.io",
      repoId: "R_kgDOS6imPA",
      category: "Comments",
      categoryId: "DIC_kwDOS6imPM4DFp1s",
      mapping: "pathname",
      strict: false,
      reactionsEnabled: true,
      lazyLoading: true,
      inputPosition: "bottom",
      // theme is intentionally omitted: comments follow the site's light/dark toggle.
      lang: "zh-CN",
    },
  },
  socials: [
    { name: "github",   url: "https://github.com/random25160765-collab" },
    { name: "mail",     url: "mailto:random25160765@gmail.com" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x",        url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
