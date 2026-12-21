<script setup lang="ts">
	import { NGrid, NGridItem } from "naive-ui"
	import { infoData } from "./config.ts"
	import InfoCard from "../InfoCard/index.vue"
	defineOptions({
		name: "InfoCopy",
	})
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
