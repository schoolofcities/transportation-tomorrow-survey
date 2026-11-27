<script>
	import { base } from "$app/paths";
</script>

<nav class="top-bar">
	<a href="{base}/">&larr; View more maps and charts</a>
</nav>

<style>
	.top-bar {
		box-sizing: border-box;
		display: flex;
		align-items: center;
		width: 100%;
		height: 32px;
		padding: 0 15px;
		background-color: var(--brandWhite);
		border-bottom: solid 1px var(--brandBlack);
		font-family: Roboto, sans-serif;
		font-size: 13px;
	}

	.top-bar a {
		color: var(--brandBlack);
		text-decoration: none;
		white-space: nowrap;
	}

	.top-bar a:hover {
		text-decoration: underline;
	}
</style>
