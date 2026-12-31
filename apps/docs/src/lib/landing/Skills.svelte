<script lang="ts">
	// The agent skills, for a Svelte 5 app with or without Sveltier: what they are, the command that
	// installs them, and one page in each of the design languages they carry, dealt like cards.
	import { asset, resolve } from '$app/paths';
	import { Button } from '@sveltier/ui';
	import { LANGUAGES, SKILLS_INSTALL } from '#lib/docs/skills.js';
	import CopyCommand from './CopyCommand.svelte';
</script>

<section class="skills" aria-labelledby="skills-title" data-reveal>
	<div class="skills__text landing-head">
		<p class="landing-kicker">For any Svelte 5 app</p>
		<h2 id="skills-title">Teach your agent to design</h2>
		<p>
			Five open-source skills to design, review and animate an interface. Your app does not need
			Sveltier: the five design languages come with them, as plain CSS.
		</p>
		<div class="skills__actions">
			<CopyCommand command={SKILLS_INSTALL} label="Copy the skills command" />
			<Button href={resolve('getting-started/agent-skills')} variant="outlined" color="neutral"
				>See the skills</Button
			>
		</div>
	</div>
	<div class="skills__fan" role="img" aria-label="One settings page in the five design languages">
		{#each LANGUAGES as language, index (language.id)}
			<span style:--card={index}>
				<img
					src={asset(language.image)}
					alt=""
					width="1120"
					height="700"
					loading="lazy"
					decoding="async"
				/>
			</span>
		{/each}
	</div>
</section>

<style>
	.skills {
		display: grid;
		gap: var(--sv-space-55);
		align-items: center;
	}

	@media (min-width: 64rem) {
		.skills {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.618fr);
		}
	}

	.skills__actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--sv-space-13);
		margin-block-start: var(--sv-space-8);
	}

	/* Each card is 61.8% of the width; four even steps take the last one to the far edge. */
	.skills__fan {
		--card-size: 61.8%;
		display: grid;
		padding-block-end: 21%;
	}

	.skills__fan span {
		grid-area: 1 / 1;
		inline-size: var(--card-size);
		margin-inline-start: calc((100% - var(--card-size)) / 4 * var(--card));
		transform: translateY(calc(13.6% * var(--card)));
	}

	.skills__fan img {
		display: block;
		inline-size: 100%;
		block-size: auto;
		border: var(--sv-hairline) solid color-mix(in oklch, var(--sv-color-text) 21%, transparent);
		border-radius: var(--sv-radius-lg);
		box-shadow: 0 13px 34px -8px oklch(0 0 0 / 0.34);
		transition: transform var(--sv-duration-normal) var(--sv-ease);
	}

	/* The card under the pointer comes up from the pile; its place stays, so it never slips away. */
	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		.skills__fan span:hover img {
			transform: translateY(calc(var(--sv-space-13) * -1));
		}
	}
</style>
