import { computed, defineComponent, h, provide } from 'vue'
import { dataSymbol, useData } from 'vitepress'
import Teek from "vitepress-theme-teek";
import "vitepress-theme-teek/index.css";
import "./custom.css";
import Confetti from "./components/Confetti.vue";
import HeroTypewriter from "./components/HeroTypewriter.vue";
import UpdateLog from "./components/UpdateLog.vue";
import HomeColumns from "./components/HomeColumns.vue";
import HomeChatShowcase from "./components/HomeChatShowcase.vue";
import ShowcaseFigure from "./components/ShowcaseFigure.vue";
import LanguageSuggestion from "./components/LanguageSuggestion.vue";
import AskChatGPT from "./components/AskChatGPT.vue";

export default {
  extends: Teek,
  Layout: defineComponent({
    setup() {
      const data = useData()
      // VitePress 的桌面及移动语言菜单均从 site.locales 生成链接。
      const site = computed(() => {
        const keys: string[] | undefined = data.frontmatter.value.availableLocaleKeys
        const current = data.site.value
        if (!keys) return current
        const locales = Object.fromEntries(Object.entries(current.locales).filter(([key]) => keys.includes(key)))
        return { ...current, locales }
      })
      provide(dataSymbol, { ...data, site })
      return () => h(Teek.Layout, null, {
        'home-hero-info': () => h(HeroTypewriter),
        'home-features-before': () => h(HomeChatShowcase),
        'home-features-after': () => h(Confetti),
        'teek-right-bottom-before': () => h(AskChatGPT),
        'layout-bottom': () => h(LanguageSuggestion),
      });
    },
  }),
  enhanceApp({ app }) {
    app.component("UpdateLog", UpdateLog);
    app.component("HomeColumns", HomeColumns);
    app.component("ShowcaseFigure", ShowcaseFigure);
  },
};
