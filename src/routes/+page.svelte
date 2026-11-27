<script>

	import "../assets/global.css";
	import { base } from "$app/paths";
	import JsonLd from "$lib/JsonLd.svelte";
	import sofcLogo from "../assets/top-logo-full.svg";

	const TITLE = "Travel patterns in the Toronto region";
	const SUBTITLE = "Mapping the Transportation Tomorrow Survey";
	const DESCRIPTION = "Maps and charts of how people travel across Toronto and the Greater Golden Horseshoe, using data from the 2022/23 Transportation Tomorrow Survey.";
	const URL = "https://schoolofcities.github.io/transportation-tomorrow-survey/";
	const IMAGE = "https://schoolofcities.github.io/transportation-tomorrow-survey/web-card.png";

	const feature = {
		href: "map",
		image: "web-card.png",
		title: "Interactive map",
		text: "Explore mode share, trip patterns, demographics, transit, and cycling infrastructure across the Greater Golden Horseshoe, zone by zone.",
		published: "2025-04-10",
		authors: ["Jeff Allen", "Muhammad Khalis Bin Samion"]
	};

	// "2026-04-30" -> "April 30, 2026"
	const formatDate = (iso) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-CA", {
		year: "numeric", month: "long", day: "numeric", timeZone: "UTC"
	});

	// newest first
	const posts = [
		{
			href: "mode-ternary",
			image: "web-card-ternary.png",
			title: "How does Toronto travel?",
			text: "Exploring patterns of daily travel mode share by place and demographic group via ternary charts.",
			published: "2026-04-30",
			authors: ["Jeff Allen", "Polina Gorn"]
		},
		{
			href: "line-1-trips",
			image: "web-card-line1.png",
			title: "Line 1 daily trips",
			text: "An arc diagram of trips between stations on the Yonge-University subway line.",
			published: "2026-02-27",
			authors: ["Jeff Allen"]
		},
		{
			href: "mode-weave",
			image: "web-card-modeweave.png",
			title: "Mode share via weaving space",
			text: "Mapping walking, cycling, transit, and car trips across the City of Toronto, woven together into one map.",
			published: "2025-06-10",
			authors: ["Jeff Allen"]
		},
		{
			href: "line-2-trips",
			image: "web-card-line2.png",
			title: "Line 2 morning peak trips",
			text: "An arc diagram of morning rush-hour trips between stations on the Bloor-Danforth subway line.",
			published: "2025-04-01",
			authors: ["Jeff Allen"]
		}
	];

	const collection = {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		"name": TITLE,
		"description": DESCRIPTION,
		"url": URL,
		"publisher": {
			"@type": "Organization",
			"name": "School of Cities, University of Toronto",
			"url": "https://schoolofcities.utoronto.ca/"
		},
		"hasPart": [feature, ...posts].map((item) => ({
			"@type": "CreativeWork",
			"name": item.title,
			"description": item.text,
			"url": URL + item.href,
			"datePublished": item.published,
			"author": item.authors.map((name) => ({ "@type": "Person", "name": name }))
		}))
	};

</script>

<JsonLd data={collection}/>

<svelte:head>

	<title>{TITLE} | School of Cities</title>

	<meta name="description" content={DESCRIPTION}>
	<link rel="canonical" href={URL} />
	<meta name="author" content="Jeff Allen">

	<meta property="og:title" content={TITLE} />
	<meta property="og:description" content={DESCRIPTION} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={URL} />
	<meta property="og:image" content={IMAGE} />
	<meta property="og:locale" content="en_CA">

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content={URL} />
	<meta name="twitter:creator" content="@JeffAllenMaps" />
	<meta name="twitter:title" content={TITLE} />
	<meta name="twitter:description" content={DESCRIPTION} />
	<meta name="twitter:image" content={IMAGE} />

</svelte:head>

<div class="top-rule"></div>

<main>

	<header>
		<div class="title-block">
			<h1>{TITLE}</h1>
			<p class="subtitle">{SUBTITLE}</p>
		</div>
		<p class="intro">
			The <a href="https://dmg.utoronto.ca/tts-introduction/" target="_blank">Transportation Tomorrow Survey</a> asks about 5% of households in the Greater Golden Horseshoe about every trip they made on a single weekday. These are maps and charts we've made from the 2022/23 survey, looking at how, where, and who travels across the region.
		</p>
	</header>

	<a class="card feature" href="{base}/{feature.href}">
		<img src="{base}/{feature.image}" alt="" />
		<div class="card-text">
			<span class="card-title">{feature.title}</span>
			<p>{feature.text}</p>
			<span class="card-date">{feature.authors.join(" & ")} ___ {formatDate(feature.published)}</span>
		</div>
	</a>

	<div class="grid">
		{#each posts as post}
			<a class="card" href="{base}/{post.href}">
				<img src="{base}/{post.image}" alt="" loading="lazy" />
				<div class="card-text">
					<span class="card-title">{post.title}</span>
					<p>{post.text}</p>
					<span class="card-date">{post.authors.join(" & ")} ___ {formatDate(post.published)}</span>
				</div>
			</a>
		{/each}
	</div>

	<a href="https://schoolofcities.utoronto.ca/" target="_blank">
		<img class="sofc-logo" src={sofcLogo} alt="School of Cities logo" />
	</a>

</main>

<div class="bottom-rule"></div>

<style>

	:global(body) {
		background-color: #fefefe;
	}

	.top-rule {
		margin-top: 10px;
		width: 100%;
		border-top: solid 1px var(--brandBlack);
	}

	.bottom-rule {
		margin-bottom: 10px;
		width: 100%;
		border-top: solid 1px var(--brandBlack);
	}

	main {
		max-width: 960px;
		margin: 0 auto;
		padding: 60px 20px 60px 20px;
	}

	header {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 28px;
		margin-bottom: 70px;
	}

	h1 {
		padding: 0 0 16px 0;
		margin: 0;
		font-size: 39px;
		line-height: 43px;
		color: var(--brandBlack);
		border-bottom: solid 1px var(--brandBlack);
	}

	.subtitle {
		margin: 18px 0 0 0;
		font-family: TradeGothicBold, sans-serif;
		font-size: 21px;
		color: var(--brandBlack);
	}

	.intro {
		align-self: end;
		margin: 0;
		font-size: 17px;
		line-height: 27px;
		color: var(--brandGray90);
	}

	a {
		color: var(--brandBlack);
		text-decoration: underline;
	}

	a:hover {
		color: var(--brandDarkBlue);
	}

	.card {
		display: block;
		text-decoration: none;
		color: var(--brandGray90);
		background-color: var(--brandWhite);
		border: solid 2px var(--brandGray90);
		transition: box-shadow 0.15s, transform 0.15s;
	}

	.card:hover {
		color: var(--brandGray90);
		box-shadow: 5px 5px 0 var(--brandGray90);
		transform: translate(-2px, -2px);
	}

	.card img {
		display: block;
		width: 100%;
		aspect-ratio: 1500 / 785;
		object-fit: cover;
		border-bottom: solid 2px var(--brandGray90);
	}

	.card-text {
		padding: 12px 16px 14px 16px;
	}

	.card-title {
		display: block;
		font-family: TradeGothicBold, sans-serif;
		font-size: 21px;
		line-height: 25px;
		color: var(--brandGray90);
	}

	.card:hover .card-title {
		text-decoration: underline;
	}

	.card-text p {
		margin: 6px 0 0 0;
		font-size: 15px;
		line-height: 21px;
		color: var(--brandGray90);
	}

	.card-date {
		display: block;
		margin-top: 10px;
		padding-top: 8px;
		border-top: solid 1px #ececec;
		font-size: 12px;
		color: var(--brandGray70);
	}

	.feature {
		margin-bottom: 28px;
	}

	.feature .card-title {
		font-size: 26px;
		line-height: 30px;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 28px;
	}

	@media (max-width: 640px) {
		.grid {
			grid-template-columns: 1fr;
		}

		header {
			grid-template-columns: 1fr;
			gap: 22px;
		}
	}

	.sofc-logo {
		display: block;
		margin: 60px auto 0 auto;
		width: 300px;
		max-width: 100%;
		filter: brightness(0);
	}

	.sofc-logo:hover {
		opacity: 0.8;
	}

</style>
