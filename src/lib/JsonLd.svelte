<script>
	// Renders schema.org structured data (JSON-LD) into the page head for search engines.
	export let data;

	// Escape "<" so the JSON can never close the script tag early.
	$: json = JSON.stringify(data).replace(/</g, "\\u003c");
	$: tag = `<script type="application/ld+json">${json}</` + `script>`;
</script>

<svelte:head>
	{@html tag}
</svelte:head>
