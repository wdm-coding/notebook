## 数据要素项目

1.	dodo账号  CSYY018  密码  Wdm-shumei0620
https://dodo.dtsphere.com/web/user/manager

2.  云桌面账号 CSYY018  密码  Wdm-shumei0620.

3. 云桌面wife: DT-office 账号： srv-openapi   密码   Dtfdas7fds5#    网站  ：https://10.80.2.66/   账号     CSYY018    密码   WDM-shumei0620.

4. npm 镜像源 http://registry.reta-develop.dophz.dtdream.com/

5. 登记平台互联网地址
+ https://118.183.58.134:16201/register-client/

6. 授权运营平台门户
+ https://gsdataop.com/ops-portal/home

7. 功能节点门户：
+ https://gansu-ndi.com/  

8. 甘肃环境生产上包地址：
+ https://118.183.58.131:8000/webappv2/index.html#/repository/compose
+ /data/global-compose/appsupport-V1.0.0.23092401-image.tar.gz  
+ cbbadmin Ysadmin@123

9.  甘肃环境测试上包地址：
+ https://172.23.129.56:8000/webappv2/index.html#/admin/app-detail
+ cbbadmin Ysadmin@123

9. 甘肃省应用市场平台 
+  admin   admin123;  user  admin123  

## 互联网测账号
+ zhengxiao /  ZhengXiao110

## 测试环境
1. https://118.183.58.134:16201/register-client
+ 91620000MA74W8AH20 Admin123#$  
+ 91620000MA74W8AH21 Wdm-shumei0620.
+ 620122199412121212 Admin123#$

2. https://118.183.58.134:16206/register-mng/RegOverview
+ admin Admin123#$   
+ gansu QK6D0fnV

3. 部署环境
::: tip
+ 应用名称   部署服务器
+ 运行分析   172.23.130.90
+ 应用市场   172.23.131.73
+ 测试验证   172.23.130.164
+ 计费清算   172.23.131.43
+ 基础设施   172.23.131.50
+ 登记平台   172.23.129.56
+ 前端部署门户-进入 /usr/app/nginx/dist/front
+ 前端部署后管-进入 /usr/app/nginx/dist/admin
+ 替换原来的 html assets ,然后执行 ./build_nginx_push.sh
:::

## 代码交接
::: tip 前端参与代码应有清单 (node:18.20.8)
    项目名称               项目文件名称                  甘肃分支
  + 统一登录平台         ucbb-third-webapp           gansu-web-dev-third
  + 登记平台用户端       register-web                gansu-main
  + 登记平台管理端       management-web              gansu-main  
  + 功能节点门户         functionnode-ui-portal      gansu-main-prod
  + 功能节点后管         functionnode-ui             gansu-main-prod 
  + 授权运营门户+后管   dvp-dao-ui-devportal          gansu-main
  + 数据产品开发       dev-dao-ui-dev                 gansu-main
  
  + dtd前端依赖包     npm install dtd --save
:::

