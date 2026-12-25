<script setup lang="ts">
	import { jumpLink } from "@/utils/getUrl"
	import { useRouter, useData,useRoute } from "vitepress"
	import { NMenu,NButton } from "naive-ui"
	import { ref } from "vue"
	const route = useRoute()
	console.log("route.path",route.path)
	const activeKey = ref<string | null>(route.path)
	const { isDark } = useData()
	const router = useRouter()
	const menuOptions = [
		{
			label: "首页",
			key: "/notebook/",
		},
		{
			label: "数据要素",
			key: "/notebook/navPage/DataElements",
		},
		{
			label: "公司数据",
			key: "/notebook/navPage/CompanyData",
		},
		{
			label: "工作台账",
			key: "/notebook/workHour/",
		},
		{
			label: "Git",
			key: "/notebook/git/",
		},
	]
	const jumpHandle = (path: string) => {
		console.log("path",path)
		activeKey.value = path
		router.go(path)
	}
	defineOptions({
		name: "Header",
	})
</script>

<template>
	<div class="header_wrap" :class="{ header_wrap_dark: isDark }">
		<n-menu :options="menuOptions" v-model:value="activeKey" mode="horizontal" :on-update:value="jumpHandle" />
		<div class="right_action">
			<n-button text @click="isDark = !isDark">切换主题</n-button>
		</div>
	</div>
</template>

<style lang="scss" scoped>
	.header_wrap {
		background-color: var(--vp-local-search-bg);
		width: 100%;
		height: 60px;
		box-shadow: 0 0 10px var(--vp-local-search-result-border);
		display: flex;
		align-items: center;
		padding: 0 20px;
		z-index: 999 !important;
		.header_nav {
			display: flex;
			align-items: center;
		}
		.header_nav div {
			margin-right: 20px;
			color: var(--vp-carbon-ads-text-color);
			cursor: pointer;
		}
		.right_action {
			display: flex;
			align-items: center;
			margin-left: auto;
			gap: 20px;
			.back_btn,
			.theme_switch {
				cursor: pointer;
				flex-shrink: 0;
			}
		}
	}
</style>
