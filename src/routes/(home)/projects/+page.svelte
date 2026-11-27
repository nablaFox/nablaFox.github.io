<script lang="ts">
	import ProjectCard from './ProjectCard.svelte'

	import { projects } from './projects'
</script>

<svelte:head>
	<title>Projects</title>
</svelte:head>

<div class="lg:border-b">
	{#each projects as project (project.name)}
		<ProjectCard {...project} />
	{/each}
</div>
