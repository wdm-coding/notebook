<script setup lang='ts'>
  import { ref } from 'vue'
  import { useData } from 'vitepress'
  const { isDark } = useData()
  defineOptions({
    name: 'InfoCopy'
  })

  interface InfoRow {
    label: string
    value: string
    isUrl?: boolean
  }
  interface InfoCard {
    title: string
    rows: InfoRow[]
  }
  interface InfoGroup {
    title: string
    cards: InfoCard[]
  }

  // 数据提取自 src/pages/company/dcp.md
  const groups: InfoGroup[] = [
    {
      title: '数据要素项目',
      cards: [
        {
          title: 'dodo账号',
          rows: [
            { label: '网站', value: 'https://dodo.dtsphere.com/web/user/manager', isUrl: true },
            { label: '账号', value: 'CSYY018' },
            { label: '密码', value: 'Wdm-shumei0620' }
          ]
        },
        {
          title: '云桌面账号',
          rows: [
            { label: '账号', value: 'CSYY018' },
            { label: '密码', value: 'Wdm-shumei0620' }
          ]
        },
        {
          title: '云桌面WiFi',
          rows: [
            { label: 'WiFi', value: 'DT-office' },
            { label: '账号', value: 'srv-openapi' },
            { label: '密码', value: 'Dtfdas7fds5#' }
          ]
        },
        {
          title: '云桌面网站',
          rows: [
            { label: '网站', value: 'https://10.80.2.66/', isUrl: true },
            { label: '账号', value: 'CSYY018' },
            { label: '密码', value: 'WDM-shumei0620' }
          ]
        },
        {
          title: 'npm镜像源',
          rows: [
            { label: '网站', value: 'http://registry.reta-develop.dophz.dtdream.com/', isUrl: true }
          ]
        },
        {
          title: '登记平台互联网地址',
          rows: [
            { label: '网站', value: 'https://118.183.58.134:16201/register-client/', isUrl: true }
          ]
        },
        {
          title: '授权运营平台门户',
          rows: [
            { label: '网站', value: 'https://gsdataop.com/ops-portal/home', isUrl: true }
          ]
        },
        {
          title: '功能节点门户',
          rows: [
            { label: '网站', value: 'https://gansu-ndi.com/', isUrl: true }
          ]
        },
        {
          title: '甘肃环境生产上包地址',
          rows: [
            { label: '网站', value: 'https://118.183.58.131:8000/webappv2/index.html#/repository/compose', isUrl: true },
            { label: '镜像包', value: '/data/global-compose/appsupport-V1.0.0.23092401-image.tar.gz' },
            { label: '账号', value: 'cbbadmin' },
            { label: '密码', value: 'Ysadmin@123' }
          ]
        },
        {
          title: '甘肃环境测试上包地址',
          rows: [
            { label: '网站', value: 'https://172.23.129.56:8000/webappv2/index.html#/admin/app-detail', isUrl: true },
            { label: '账号', value: 'cbbadmin' },
            { label: '密码', value: 'Ysadmin@123' }
          ]
        },
        {
          title: '甘肃省应用市场平台',
          rows: [
            { label: '账号', value: 'admin' },
            { label: '密码', value: 'admin123' },
            { label: '账号', value: 'user' },
            { label: '密码', value: 'admin123' }
          ]
        }
      ]
    },
    {
      title: '互联网测账号',
      cards: [
        {
          title: '互联网测账号',
          rows: [
            { label: '账号', value: 'zhengxiao' },
            { label: '密码', value: 'ZhengXiao110' }
          ]
        }
      ]
    },
    {
      title: '测试环境',
      cards: [
        {
          title: '登记平台客户端',
          rows: [
            { label: '网站', value: 'https://118.183.58.134:16201/register-client', isUrl: true },
            { label: '账号', value: '91620000MA74W8AH20' },
            { label: '密码', value: 'Admin123#$' },
            { label: '账号', value: '91620000MA74W8AH21' },
            { label: '密码', value: 'Wdm-shumei0620' },
            { label: '账号', value: '620122199412121212' },
            { label: '密码', value: 'Admin123#$' }
          ]
        },
        {
          title: '登记平台后管',
          rows: [
            { label: '网站', value: 'https://118.183.58.134:16206/register-mng/RegOverview', isUrl: true },
            { label: '账号', value: 'admin' },
            { label: '密码', value: 'Admin123#$' },
            { label: '账号', value: 'gansu' },
            { label: '密码', value: 'QK6D0fnV' }
          ]
        }
      ]
    },
    {
      title: '部署环境',
      cards: [
        {
          title: '运行分析',
          rows: [{ label: '服务器', value: '172.23.130.90' }]
        },
        {
          title: '应用市场',
          rows: [{ label: '服务器', value: '172.23.131.73' }]
        },
        {
          title: '测试验证',
          rows: [{ label: '服务器', value: '172.23.130.164' }]
        },
        {
          title: '计费清算',
          rows: [{ label: '服务器', value: '172.23.131.43' }]
        },
        {
          title: '基础设施',
          rows: [{ label: '服务器', value: '172.23.131.50' }]
        },
        {
          title: '登记平台',
          rows: [{ label: '服务器', value: '172.23.129.56' }]
        },
        {
          title: '前端部署',
          rows: [
            { label: '门户路径', value: '/usr/app/nginx/dist/front' },
            { label: '后管路径', value: '/usr/app/nginx/dist/admin' },
            { label: '部署脚本', value: './build_nginx_push.sh' },
            { label: '说明', value: '替换原来的 html assets 后执行部署脚本' }
          ]
        }
      ]
    }
  ]

  const copiedKey = ref('')
  let copyTimer: ReturnType<typeof setTimeout> | undefined
  const rowKey = (gi: number, ci: number, ri: number) => `${gi}-${ci}-${ri}`
  const copyText = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      // 非安全上下文（如局域网 http）回退到 execCommand
      const textarea = document.createElement('textarea')
      textarea.value = value
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    copiedKey.value = key
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copiedKey.value = ''
    }, 1500)
  }
</script>


<template>
  <div class='info_copy' :class='{ info_copy_dark: isDark }'>
    <div v-for='(group, gi) in groups' :key='group.title' class='info_group'>
      <h2 class='group_title'>{{ group.title }}</h2>
      <div class='card_list'>
        <div v-for='(card, ci) in group.cards' :key='card.title' class='info_card'>
          <div class='card_title'>{{ card.title }}</div>
          <div v-for='(row, ri) in card.rows' :key='ri' class='card_row'>
            <span class='row_label'>{{ row.label }}:</span>
            <a
              v-if='row.isUrl'
              class='row_value'
              :href='row.value'
              target='_blank'
              rel='noopener noreferrer'
            >{{ row.value }}</a>
            <span v-else class='row_value'>{{ row.value }}</span>
            <button class='copy_btn' type='button' @click='copyText(row.value, rowKey(gi, ci, ri))'>
              <svg
                v-if='copiedKey === rowKey(gi, ci, ri)'
                viewBox='0 0 24 24'
                width='14'
                height='14'
                fill='none'
                stroke='currentColor'
                stroke-width='2'
                stroke-linecap='round'
                stroke-linejoin='round'
              >
                <path d='M20 6 9 17l-5-5' />
              </svg>
              <svg
                v-else
                viewBox='0 0 24 24'
                width='14'
                height='14'
                fill='none'
                stroke='currentColor'
                stroke-width='2'
                stroke-linecap='round'
                stroke-linejoin='round'
              >
                <rect x='9' y='9' width='11' height='11' rx='2' />
                <path d='M5 15V5a2 2 0 0 1 2-2h10' />
              </svg>
              <span>{{ copiedKey === rowKey(gi, ci, ri) ? '已复制' : '复制' }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<style lang='scss' scoped>
  .info_copy{
    display: flex;
    flex-direction: column;
    gap: 32px;
    .info_group{
      .group_title{
        margin: 0 0 16px;
        font-size: 22px;
        font-weight: 700;
        color: #1f2329;
      }
      .card_list{
        display: flex;
        flex-direction: column;
        gap: 20px;
        .info_card{
          display: flex;
          flex-direction: column;
          gap: 18px;
          padding: 24px 28px;
          background-color: #f6f8fa;
          border: 1px solid #e5e9ec;
          border-radius: 10px;
          .card_title{
            font-size: 20px;
            font-weight: 700;
            color: #1f2329;
          }
          .card_row{
            display: flex;
            align-items: center;
            gap: 16px;
            .row_label{
              flex: 0 0 64px;
              font-size: 15px;
              color: #1f2329;
            }
            .row_value{
              min-width: 0;
              font-family: Consolas, Monaco, 'Courier New', monospace;
              font-size: 15px;
              font-weight: 700;
              color: #1f2329;
              word-break: break-all;
              text-decoration: none;
              &:hover{
                text-decoration: underline;
              }
            }
            .copy_btn{
              flex: none;
              display: inline-flex;
              align-items: center;
              gap: 6px;
              padding: 7px 14px;
              background-color: #e9edf0;
              border: 1px solid #d8dde2;
              border-radius: 6px;
              color: #5b6670;
              font-size: 14px;
              cursor: pointer;
              &:hover{
                background-color: #dfe4e9;
              }
            }
          }
        }
      }
    }
  }
  .info_copy_dark{
    .group_title{
      color: #e8eaed;
    }
    .info_card{
      background-color: #1e2228;
      border-color: #333a43;
      .card_title{
        color: #e8eaed;
      }
      .card_row{
        .row_label{
          color: #e8eaed;
        }
        .row_value{
          color: #e8eaed;
        }
        .copy_btn{
          background-color: #2a3038;
          border-color: #3d4550;
          color: #aab4c0;
          &:hover{
            background-color: #333a43;
          }
        }
      }
    }
  }
</style>
