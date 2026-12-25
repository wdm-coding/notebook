import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitepress'
const fileAndStyles: Record<string, string> = {}
export default async () => {
  return defineConfig({
    lang: 'en-ZH',
    title: "文档",
    titleTemplate: 'wdm',
    description: "文档",
    head: [['link', { rel: 'icon', href: '/notebook/favicon.ico' }]],
    base: '/notebook/',
    cleanUrls: true,
    srcDir: './src',
    // 显式声明无附加配置，避免 VitePress 扫描 srcDir 下组件的 config.ts 误当附加配置加载报错
    additionalConfig: {},
    outDir: './dist',
    appearance: 'dark',
    rewrites: {
      'pages/:path(.*)': ':path(.*)'
    },
    themeConfig: {
      nav: [
        { text: 'Home', link: '/' },
      ],

      sidebar: {
        '/navPage/': [
          { text: '数据要素', link: '/navPage/DataElements' },
          { text: '公司数据', link: '/navPage/CompanyData' },
        ],
        '/company/': [
          {
            text: 'Company',
            items: [
              { text: '城市大数据', link: '/company/cs/' },
              { text: '区域功能节点', link: '/company/dcp/' },
            ]
          },
        ],
        '/workHour/': [
          { text: '工作任务', link: '/workHour' },
        ],
        '/git/': [
          { text: 'Git', link: '/git/' },
        ]
      },

      socialLinks: [
        { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
      ]
    },
    vite: {
      ssr: {
        noExternal: ['naive-ui', 'date-fns', 'vueuc']
      },
      resolve: {
        alias: [
          {
            find: '@',
            replacement: fileURLToPath(new URL('../src', import.meta.url)),
          },
          {
            find: /^.*\/VPNavBar\.vue$/,
            replacement: fileURLToPath(new URL('../src/components/Header/index.vue', import.meta.url)),
          },
        ]
      },
      plugins: [
        {
          // 给插件起个名字，方便调试
          name: 'ignore-favicon-404',
          // 配置 Vite 的中间件
          configureServer(server) {
            // 拦截所有请求
            server.middlewares.use((req, res, next) => {
              // 当请求的 url 正好是浏览器默认的 favicon.ico 时
              if (req.url === '/favicon.ico') {
                // 设置状态码为 204 (No Content)
                // 204 表示请求成功但无需返回任何内容，浏览器会完美接受且不报错
                res.writeHead(204);
                res.end();
              } else {
                // 其他请求正常放行
                next();
              }
            });
          }
        }
      ]
    },
    postRender(context) {
      const styleRegex = /<css-render-style>((.|\s)+)<\/css-render-style>/
      const vitepressPathRegex = /<vitepress-path>(.+)<\/vitepress-path>/
      const style = styleRegex.exec(context.content)?.[1]
      const vitepressPath = vitepressPathRegex.exec(context.content)?.[1]
      if (vitepressPath && style) {
        fileAndStyles[vitepressPath] = style
      }
      context.content = context.content.replace(styleRegex, '')
      context.content = context.content.replace(vitepressPathRegex, '')
    },
    transformHtml(code, id) {
      const html = id.split('/').pop()
      if (!html)
        return
      const style = fileAndStyles[`/${html}`]
      if (style) {
        return code.replace(/<\/head>/, `${style}</head>`)
      }
    }
  })
}
