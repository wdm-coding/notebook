<script setup lang="ts">
	import { ref } from "vue"
	import { infoData } from "./config"
	import InfoCard from "./InfoCard.vue"
	defineOptions({
		name: "InfoCopy",
	})
	const showPwdMap = ref<Record<string, boolean>>({})
	const pwdKey = (ci: number, index: number) => `${ci}-${index}`
	const togglePwd = (key: string) => {
		showPwdMap.value[key] = !showPwdMap.value[key]
	}
	const copyText = async (value: string) => {
		try {
			await navigator.clipboard.writeText(value)
		} catch {
			// 非安全上下文（如局域网 http）回退到 execCommand
			const textarea = document.createElement("textarea")
			textarea.value = value
			textarea.style.position = "fixed"
			textarea.style.opacity = "0"
			document.body.appendChild(textarea)
			textarea.select()
			document.execCommand("copy")
			document.body.removeChild(textarea)
		}
	}
</script>

<template>
	<div class="info_copy_wrapper">
		<n-grid :cols="24" x-gap="20" y-gap="20">
			<n-grid-item v-for="item in infoData" :key="item.title" :span="12">
				<InfoCard :info="item" />
			</n-grid-item>
		</n-grid>
	</div>
</template>

<style lang="scss" scoped>
	.info_copy_wrapper {
		padding: 20px;
	}
</style>
