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
  }
]