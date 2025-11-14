<script lang="ts">
	import { useQuery } from 'convex-svelte';
	import { api } from '../convex/_generated/api.js';
	import * as Card from '$lib/components/ui/card';
	import { Checkbox } from '$lib/components/ui/checkbox';
	import { Badge } from '$lib/components/ui/badge';

	const query = useQuery(api.tasks.get, {});
</script>

<div class="container mx-auto max-w-2xl p-6">
	<h1 class="mb-6 text-3xl font-bold">Tasks</h1>

	{#if query.isLoading}
		<Card.Card>
			<Card.CardContent class="p-6">
				<p class="text-muted-foreground">Loading...</p>
			</Card.CardContent>
		</Card.Card>
	{:else if query.error}
		<Card.Card>
			<Card.CardContent class="p-6">
				<p class="text-destructive">Failed to load: {query.error.toString()}</p>
			</Card.CardContent>
		</Card.Card>
	{:else}
		<div class="space-y-3">
			{#each query.data as task (task._id)}
				<Card.Card>
					<Card.CardContent class="flex items-center gap-3 p-4">
						<Checkbox checked={task.isCompleted} />
						<div class="flex-1">
							<p class={task.isCompleted ? 'text-muted-foreground line-through' : ''}>
								{task.text}
							</p>
						</div>
						<Badge variant="secondary">
							{task.assigner}
						</Badge>
					</Card.CardContent>
				</Card.Card>
			{/each}
		</div>
	{/if}
</div>
