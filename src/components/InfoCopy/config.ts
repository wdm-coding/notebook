export interface infoDataItem {
  title: string
  key: string
  desc?: string
  url?: string
  image?: string
  logo?: string
  loginInfo?: {
    account: string
    password: string
  }[]
}
export const infoData: infoDataItem[] = [
  {
    title: 'dodo 管理系统',
    key: 'dodo',
    desc: 'dodo 管理系统登录信息',
    url:'https://dodo.dtsphere.com/web/login',
    loginInfo: [
      {
        account:'CSYY018',
        password:'Wdm-shumei0620'
      }
    ]
  },
  {
    title: '云桌面系统',
    key: 'cloudDesktop',
    desc: '云桌面系统登录信息',
    url:'https://10.80.2.66/',
    loginInfo: [
      {
        account:'CSYY018',
        password:'Wdm-shumei0620.'
      }
    ]
  },
  {
    title: '登记平台客户端-生产环境',
    key: 'registerClientProd',
    desc: '登记平台客户端生产环境登录信息',
    url:'https://sjdj.gansu.gov.cn/register-client/',
    loginInfo: [
      {
        account:'91620000MA74W8AH20',
        password:'GSdsj1234@'
      },
      {
        account:'91620103MA73CK0N0P',
        password:'19841013ddGG'
      },
      {
        account:'zhengxiao',
        password:'ZhengXiao110'
      }
    ]
  },
  {
    title: '登记平台客户端-测试环境',
    key: 'registerClientTest',
    desc: '登记平台客户端测试环境登录信息',
    url:'https://118.183.58.134:16201/register-client/',
    loginInfo: [
      {
        account:'91620000MA74W8AH20',
        password:'Admin123#$'
      },
      {
        account:'91620000MA74W8AH21',
        password:'Wdm-shumei0620'
      },
      {
        account:'620122199412121212',
        password:'Admin123#$'
      }
    ]
  },
  {
    title: '登记平台管理端-测试环境',
    key: 'registerMngTest',
    desc: '登记平台管理端测试环境登录信息',
    url:'https://118.183.58.134:16206/register-mng/',
    loginInfo: [
      {
        account:'admin',
        password:'Admin123#$'
      },
      {
        account:'gansu',
        password:'QK6D0fnV'
      }
    ]
  },
  {
    title: '授权运营平台门户-生产环境',
    key: 'authPortalProd',
    desc: '授权运营平台门户生产环境登录信息',
    url:'https://sjdj.gansu.gov.cn/portal/',
    loginInfo: [
      {
        account:'91620000MA74W8AH20',
        password:'GSdsj1234@'
      },
      {
        account:'91620103MA73CK0N0P',
        password:'19841013ddGG'
      },
      {
        account:'zhengxiao',
        password:'ZhengXiao110'
      }
    ]
  },
  {
    title:'功能节点门户-生产环境',
    key: 'functionNodeProd',
    desc:'功能节点门户生产环境登录信息',
    url:'https://sjdj.gansu.gov.cn/portal/',
    loginInfo: [
      {
        account:'91620000MA74W8AH20',
        password:'GSdsj1234@'
      },
      {
        account:'91620103MA73CK0N0P',
        password:'19841013ddGG'
      },
      {
        account:'zhengxiao',
        password:'ZhengXiao110'
      }
    ]
  },
  {
    title:'运行支撑平台-生成环境',
    key: 'appsupportProd',
    desc:'运行支撑平台生成环境登录信息',
    url:'https://118.183.58.131:8000/webappv2/index.html#/user/login',
    image:'/data/global-compose/appsupport-V1.0.0.23092401-image.tar.gz',
    loginInfo: [
      {
        account:'cbbadmin',
        password:'Ysadmin@123'
      }
    ]
  },
  {
    title:'运行支撑平台-测试环境',
    key: 'appsupportTest',
    desc:'运行支撑平台测试环境登录信息',
    url:'https://172.23.129.56:8000/webappv2/index.html#/user/login',
    loginInfo: [
      {
        account:'cbbadmin',
        password:'Ysadmin@123'
      }
    ]
  },
  {
    title:'eTrust-VPN',
    key: 'etrustVPN',
    desc:'eTrust-VPN登录信息',
    loginInfo: [
      {
        account:'weideming',
        password:'Wdm-shumei0620.'
      }
    ]
  }
]