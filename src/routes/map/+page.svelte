<script>

	import Map from "$lib/Map.svelte";
	import JsonLd from "$lib/JsonLd.svelte";
	import { choropleths } from "$lib/layers.js";

	const SITE = "https://schoolofcities.github.io/transportation-tomorrow-survey";

	const schoolOfCities = {
		"@type": "Organization",
		"name": "School of Cities, University of Toronto",
		"url": "https://schoolofcities.utoronto.ca/"
	};

	const dataset = {
		"@context": "https://schema.org",
		"@type": "Dataset",
		"name": "Travel patterns in the Toronto region: zone-level map of 2022/23 Transportation Tomorrow Survey data",
		"description": "Interactive map and zone-level data on how people travel across Toronto and the Greater Golden Horseshoe, from the 2022/23 Transportation Tomorrow Survey (TTS). Includes mode share (walking, cycling, public transit, car), vehicle ownership, driver's licences, trip distance, trips per person, activity participation, local trips, school travel, population density, low-income households, and recent immigrants.",
		"url": `${SITE}/map`,
		"sameAs": "https://github.com/schoolofcities/transportation-tomorrow-survey",
		"keywords": [
			"Toronto", "Greater Golden Horseshoe", "GTHA", "Transportation Tomorrow Survey", "TTS",
			"mode share", "travel behaviour", "transit", "cycling", "walking", "car ownership", "commuting"
		],
		"creator": [
			{ "@type": "Person", "name": "Jeff Allen", "url": "https://jamaps.github.io" },
			{ "@type": "Person", "name": "Muhammad Khalis Bin Samion" },
			schoolOfCities
		],
		"publisher": schoolOfCities,
		"isBasedOn": "https://dmg.utoronto.ca/tts-introduction/",
		"isAccessibleForFree": true,
		"datePublished": "2025-04-10",
		"license": "https://creativecommons.org/licenses/by-nc-sa/4.0/",
		"temporalCoverage": "2022/2023",
		"spatialCoverage": {
			"@type": "Place",
			"name": "Greater Golden Horseshoe, Ontario, Canada"
		},
		"variableMeasured": Object.entries(choropleths).map(([name, layer]) => ({
			"@type": "PropertyValue",
			"name": name,
			"description": layer.text
		})),
		"distribution": [
			{
				"@type": "DataDownload",
				"encodingFormat": "application/vnd.pmtiles",
				"contentUrl": `${SITE}/tts2022zones_data.pmtiles`
			}
		]
	};

</script>

<svelte:head>

	<title>Toronto region travel map: mode share, car ownership, trips &amp; more (TTS 2022/23)</title>

	<meta name="description" content="Interactive map of travel patterns in Toronto and the Greater Golden Horseshoe from the 2022/23 Transportation Tomorrow Survey: walking, cycling, transit and car mode share, car ownership, driver's licences, trip distance, school travel, income, immigration, and more.">

	<link rel="canonical" href="https://schoolofcities.github.io/transportation-tomorrow-survey/map" />
	<meta name="author" content="Jeff Allen">

	<meta property="og:title" content="Mapping how the Toronto region travels" />
	<meta property="og:description" content="Interactive map of travel patterns in Toronto and the Greater Golden Horseshoe from the 2022/23 Transportation Tomorrow Survey: walking, cycling, transit and car mode share, car ownership, driver's licences, trip distance, school travel, income, immigration, and more." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://schoolofcities.github.io/transportation-tomorrow-survey/map" />
	<meta property="og:image" content="https://schoolofcities.github.io/transportation-tomorrow-survey/web-card.png" />
	<meta property="og:locale" content="en_CA">

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="https://schoolofcities.github.io/transportation-tomorrow-survey/map" />
	<meta name="twitter:creator" content="@JeffAllenMaps" />
	<meta name="twitter:title" content="Mapping how the Toronto region travels" />
	<meta name="twitter:description" content="Interactive map of travel patterns in Toronto and the Greater Golden Horseshoe from the 2022/23 Transportation Tomorrow Survey: walking, cycling, transit and car mode share, car ownership, driver's licences, trip distance, school travel, income, immigration, and more." />
	<meta name="twitter:image" content="https://schoolofcities.github.io/transportation-tomorrow-survey/web-card.png" /> 

</svelte:head>

<JsonLd data={dataset}/>

<Map/>
