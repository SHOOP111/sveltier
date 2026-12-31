<script lang="ts">
	// Screenshots of pages, side by side with a caption each, one under the other on a phone.
	import { asset } from '$app/paths';

	export interface Shot {
		/** The picture, in `static`, 1120 by 700 px. */
		image: Parameters<typeof asset>[0];
		alt: string;
		caption: string;
		/** Where the caption leads, already resolved. */
		href?: string;
	}

	let { shots }: { shots: readonly Shot[] } = $props();
</script>

<div class="shots">
	{#each shots as shot (shot.image)}
		<figure>
			<img
				src={asset(shot.image)}
				alt={shot.alt}
				width="1120"
				height="700"
				loading="lazy"
				decoding="async"
			/>
			<figcaption>
				{#if shot.href}
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved by the page -->
					<a href={shot.href}>{shot.caption}</a>
				{:else}
					{shot.caption}
				{/if}
			</figcaption>
		</figure>
	{/each}
</div>

<style>
	.shots {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
		gap: var(--sv-space-21) var(--sv-space-13);
		margin-block: var(--sv-space-8);
	}
	figure {
		display: grid;
		gap: var(--sv-space-8);
		align-content: start;
		min-inline-size: 0;
		margin: 0;
	}
	img {
		display: block;
		inline-size: 100%;
		block-size: auto;
		border: var(--sv-hairline) solid var(--sv-color-border);
		border-radius: var(--sv-radius-lg);
	}
	figcaption {
		color: var(--sv-color-text-muted);
		font-size: var(--sv-text-sm);
	}
</style>
