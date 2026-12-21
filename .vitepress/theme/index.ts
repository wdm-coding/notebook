import DefaultTheme from 'vitepress/theme'
import { useRoute, useData, EnhanceAppContext, Theme } from 'vitepress'
import { defineComponent, h, inject } from 'vue'
import { setup } from '@css-render/vue3-ssr'
import { NConfigProvider,darkTheme } from 'naive-ui'
import Layout from '@/components/Layout/index.vue'
import installRouter from '@/router'
import './custom.scss'
const CssRenderStyle = defineComponent({
  setup() {
    const collect: () => string = inject('css-render-collect')!
    return {
      style: collect()
    }
  },
  render() {
    return h('css-render-style', {
      innerHTML: this.style
    })
  }
})
const VitepressPath = defineComponent({
  setup() {
    const route = useRoute()
    return () => {
      return h('vitepress-path', null, [route.path])
    }
  }
})
const NaiveUIProvider = defineComponent({
  setup(_props, { slots }) {
    // 跟随 VitePress 主题状态：appearance 配置初始化，头部切换实时联动；null 即 naive-ui 浅色主题
    const { isDark } = useData()
    return () =>
      h(
        NConfigProvider,
        { abstract: true, inlineThemeDisabled: true, theme: isDark.value ? darkTheme : null },
        {
          default: () => [
            h(Layout, null, { default: slots.default?.() }),
            import.meta.env.SSR ? [h(CssRenderStyle), h(VitepressPath)] : null
          ]
        }
      )
  }
})
export default {
  extends: DefaultTheme,
  Layout:NaiveUIProvider,
  enhanceApp({ router, app }: EnhanceAppContext) {
    if (import.meta.env.SSR) {
      const { collect } = setup(app)
      app.provide('css-render-collect', collect)
    }
    installRouter(router)
  }
} satisfies Theme