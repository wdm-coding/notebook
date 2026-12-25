export interface DataItem {
  title?: string
  key: string
  desc?: string
  url?: string
  image?: string
  logo?: string
  infoList?: {
    label?: string
    account?: string
    password?: string
  }[]
}
export const infoData: DataItem[] = [
  {
    title:'GitLab',
    logo:new URL('@/assets/logo/github.svg', import.meta.url).href,
    desc: 'GitLab代码管理系统',
    key: 'GitLab',
    url:'http://125.74.159.115:8778/dashboard/groups',
    infoList: [
      {
        label:'账号信息',
        account:'weideming',
        password:'P4@xM9!cV7#qA2'
      }
    ]
  },
  {
    logo:new URL('@/assets/logo/zadig.svg', import.meta.url).href,
    desc: '打包部署平台',
    key: 'zadig',
    url:'https://zadig.silkdo.com/v1/dashboard',
    infoList: [
      {
        label:'账号信息',
        account:'weideming',
        password:'Weideming@#$1212'
      }
    ]
  },
  {
    title: '禅道',
    logo:new URL('@/assets/logo/chandao.png', import.meta.url).href,
    key: 'chandao',
    desc: '项目管理平台',
    url:'http://125.74.159.115:8113/my.html',
    infoList: [
      {
        label:'账号信息',
        account:'weideming',
        password:'zP8[bU0^kP0{'
      }
    ]
  },
  {
    title: '蓝湖',
    logo:new URL('@/assets/logo/lanhu.svg', import.meta.url).href,
    key: 'lanhu',
    desc: '蓝湖UI管理系统',
    url:'https://lanhuapp.com/dashboard/#/item'
  }
]