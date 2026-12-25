<script setup lang="ts">
	import { ref } from "vue"
	import { NButton, NCard, NFlex, NTag, NIcon } from "naive-ui"
	import { Eye, EyeOff } from "@vicons/ionicons5"
  const props = defineProps({
    info: {
      type: Object,
      default: () => ({}),
    }
  })
  const showPwd = ref(false)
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
	defineOptions({
		name: "LinkCard",
	})
</script>

<template>
	<n-card
		:bordered="false"
		style="background: transparent; height: 100%"
		:header-style="{
			padding: '10px 16px',
			background: 'linear-gradient(120deg,#4f46e5,#06b6d4)',
			borderRadius: '8px 8px 0 0',
		}"
		:content-style="{ padding: '0' }"
	>
		<template #header>
			<n-flex align="center">
				<img v-if="info?.logo" :src="info?.logo" :alt="info?.title" style="height: 30px; margin-right: 10px;object-fit: contain;">
				<div v-if="info?.title" style="font-size: 20px; color: #fff; font-weight: bold">{{ info?.title }}</div>
			</n-flex>
			<div style="font-size: 14px; color: #fff;margin-top: 10px;">{{ info?.desc }}</div>
		</template>
		<template #default>
			<div class="link_card_content">
				<n-flex v-if="info?.url" align="center" :wrap="false" style="margin-bottom: 10px">
					<n-tag
						:color="{
							color: 'rgba(79, 70, 229, 0.1)',
							textColor: '#4f46e5',
							borderColor: '#eef2ff',
						}"
					>
						<span style="font-weight: bold">网站链接</span>
					</n-tag>
					<a :href="info.url" target="_blank">{{ info.url }}</a>
					<n-button
						size="small"
						@click="copyText(info?.url || '')"
						:style="{
							backgroundColor: '#4f46e5',
							color: '#fff',
							borderRadius: '4px',
							marginLeft: 'auto',
						}"
					>
						复制
					</n-button>
				</n-flex>
				<n-flex v-for="(child, index) in info?.infoList" :key="child?.account" vertical>
					<div style="border: 1px solid #eef2ff; margin-bottom: 10px; padding: 10px">
						<n-tag
							style="margin-bottom: 10px"
							:color="{
								color: 'rgba(79, 70, 229, 0.1)',
								textColor: '#4f46e5',
								borderColor: '#eef2ff',
							}"
						>
							<span style="font-weight: bold">{{  child?.label }}</span>
						</n-tag>
						<n-flex align="center" :wrap="false" style="width: 100%">
							<n-tag
								style="margin-bottom: 10px"
								:color="{
									color: 'rgba(79, 70, 229, 0.1)',
									textColor: '#4f46e5',
									borderColor: '#eef2ff',
								}"
							>
								<span style="font-weight: bold">账号</span>
							</n-tag>
							<span class="account">{{ child?.account || "" }}</span>
							<n-button
								size="small"
								@click="copyText(child?.account || '')"
								:style="{
									backgroundColor: '#4f46e5',
									color: '#fff',
									borderRadius: '4px',
									marginLeft: 'auto',
								}"
							>
								复制
							</n-button>
						</n-flex>
						<n-flex align="center" :wrap="false" style="width: 100%">
							<n-tag
								:color="{
									color: 'rgba(79, 70, 229, 0.1)',
									textColor: '#4f46e5',
									borderColor: '#eef2ff',
								}"
							>
								<span style="font-weight: bold">密码</span>
							</n-tag>
							<span class="password">{{
								showPwd
									? child?.password || ""
										: "******"
							}}</span>
							<div style="margin-left: auto; display: flex; align-items: center">
								<n-icon
									:component="showPwd ? EyeOff : Eye"
									style="margin-right: 10px; cursor: pointer"
									@click="showPwd = !showPwd"
									size="25"
									color="#4f46e5"
								/>
								<n-button
									size="small"
									@click="copyText(child?.password || '')"
									:style="{
										backgroundColor: '#4f46e5',
										color: '#fff',
										borderRadius: '4px',
									}"
								>
									复制
								</n-button>
							</div>
						</n-flex>
					</div>
				</n-flex>
			</div>
		</template>
	</n-card>
</template>

<style lang="scss" scoped>
	.link_card_content {
		height: 100%;
		padding: 16px;
		background: #fff;
		border-radius: 0 0 8px 8px;
		a {
			color: #4f46e5;
		}
		.account {
			color: #000;
			font-weight: bold;
		}
		.password {
			color: #000;
			font-weight: bold;
		}
	}
</style>
