<script setup lang="ts">
	import { NGrid, NGridItem } from "naive-ui"
	import { infoData } from "./config"
	import LinkCard from "../LinkCard/index.vue"
	defineOptions({
		name: "CompanyInfo",
	})
</script>

<template>
	<div class="company_info_wrapper">
		<n-grid :cols="24" x-gap="20" y-gap="20">
			<n-grid-item v-for="item in infoData" :key="item.title" :span="8">
				<LinkCard :info="item" />
			</n-grid-item>
		</n-grid>
	</div>
</template>

<style lang="scss" scoped>
	.company_info_wrapper {
		padding: 30px;
	}
</style>
