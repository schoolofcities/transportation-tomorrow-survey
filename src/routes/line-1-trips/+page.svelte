<script>

	import "../../assets/global.css";
	import HomeLink from "$lib/HomeLink.svelte";
	import diagramImage from "./assets/line1-flows.png";
	import networkDiagram from "./assets/network-2022.svg"
	import networkDiagramFlat from "./assets/network-2022-flat.svg"
	import networkDiagramFlatDos from "./assets/network-2022-flat-dos.svg"
	import sofcLogo from "../../assets/top-logo-full.svg";

</script>

<svelte:head>

	<title>Arc diagram of Yonge-University Subway Line (Line 1) trips | School of Cities</title>

	<meta name="description" content="Charting out subway trips in Toronto with R and data from the Transportation Tomorrow Survey.">

	<link rel="canonical" href="https://schoolofcities.github.io/transportation-tomorrow-survey/line-1-trips" />
	<meta name="author" content="Jeff Allen">

	<meta property="og:title" content="Arc diagram of Yonge-University Subway Line (Line 1) trips | School of Cities" />
	<meta property="og:description" content="Charting out subway trips in Toronto with R and data from the Transportation Tomorrow Survey." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://schoolofcities.github.io/transportation-tomorrow-survey/line-1-trips" />
	<meta property="og:image" content="https://schoolofcities.github.io/transportation-tomorrow-survey/web-card-line1.png" />
	<meta property="og:locale" content="en_CA">

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="https://schoolofcities.github.io/transportation-tomorrow-survey/line-1-trips" />
	<meta name="twitter:creator" content="@JeffAllenMaps" />
	<meta name="twitter:title" content="Arc diagram of Yonge-University Subway Line (Line 1) trips | School of Cities" />
	<meta name="twitter:description" content="Charting out subway trips in Toronto with R and data from the Transportation Tomorrow Survey." />
	<meta name="twitter:image" content="https://schoolofcities.github.io/transportation-tomorrow-survey/web-card-line1.png" /> 

</svelte:head>

<main>

	<HomeLink/>

	<div class="arc-diagram">
		<a href={diagramImage} target="_blank">
			<img src={diagramImage} alt="Arc diagram of trips on the Yonge-University Subway Line (Line 1) in Toronto, showing connections between stations with arcs. The thickness and opacity of the arcs represent the number of trips between two stations." />
		</a>
		<p id="caption">Click on the image for a higher resolution</p>
	</div>

	<br><br>

	<div class="text">

		<h1>On creating this arc diagram of Line 1 daily trips</h1>

		<h3>~ <a href="https://jamaps.github.io/" target="_blank">Jeff Allen</a>, February 27, 2026</h3>

		<p>
			Last March (2025), I created <a href="./line-2-trips" target="_blank">a diagram for Line 2</a> showing trip patterns during an average morning commute. Since making it, I have received several requests to make a similar <a href="https://en.wikipedia.org/wiki/Arc_diagram" target="_blank">arc diagram</a> for Line 1. I originally thought doing so would be a bit of a challenge, since the geometry for Line 1 is not a (mostly) straight line like  Line 2 – it is more like a warped 'U' or an elongated semi-circle looping from Vaughan down to Union and then up to North York. 
		</p>

		<img
			src={networkDiagram}
			alt="meow"
			style="display: block; margin: 0 auto; width: 520px; height: auto; opacity: 1; max-width: 100%;"
		/>

		<p>
			But I found that by unfurling the geometry of Line 1, then plotting flows of trips between stations using a similar arc diagram approach, I could still still show a few interesting trends.
		</p>

		<img
			src={networkDiagramFlat}
			alt="meow"
			style="display: block; margin: 0 auto; width: 580px; height: auto; opacity: 1; max-width: 100%;"
		/>

		<p>
			At a more granular level, the arc diagram above shows which pairs of stations see the most trips, and which pairs have very few between them. Dundas (now TMU) to/from Bloor–Yonge was the station pair with the greatest number of trips.
		</p>

		<p>
			At a more regional level, the diagram shows two distinct domes (or mountains) of arcs, one for the more well-travelled, eastern, Yonge section and one for the longer, western, University section. This dual pattern highlights how Line 1, based on trip data like this, is used more like two lines that share an overlapping section (stations south of Bloor).
		</p>

		<img
			src={networkDiagramFlatDos}
			alt="meow"
			style="display: block; margin: 0 auto; width: 580px; height: auto; opacity: 1; max-width: 100%;"
		/>

		<p>
			Specifically, data for this arc diagram are from the <a href="https://dmg.utoronto.ca/tts-introduction/" target="_blank">Transportation Tomorrow Survey</a> (TTS). Survey respondents note the trips they took on the day of the survey. For subway trips, respondents state the first boarding and final alighting station for each trip. The TTS is approximately a 5% sample of households, so while not comprehensive, it does provide a good overview of travel patterns. The survey was conducted in two parts, one in Fall 2022 and another in Spring 2023, which were both used in this diagram.
		</p>

		<p>
			However, one issue with the TTS is that it only notes the start or end station of a subway trip, but not any intermediate transfer stations. So, for trips that start or end on other lines (e.g. Lines 2 or 4), I inferred the Line 1 leg based on the most likely transfer point. For example, if your trip started at Kipling on Line 2 and ended at Davisville on Line 1, I assumed that your most likely transfer to Line 1 was at Bloor–Yonge (adding to the total of trips between Bloor–Yonge and Davisville shown on the diagram), rather than at St. George or Spadina.
		</p>

		<p>
			This can get a bit arbitrary in some situations. For example, say you are travelling from Dupont to College (both on Line 1); would you stay on Line 1 the entire way, or would you transfer at St. George, ride Line 2 to Yonge, then transfer back south on Line 1? My assumption here is that for any trip starting north of Bloor and ending south of Bloor, you would not transfer; but for any trip starting north of St. George and ending north of Bloor–Yonge you would transfer on Line 2 between St. George and Bloor–Yonge rather than travelling the full loop. Trip that start and end on opposite segments north of Bloor only account for ~1.4% of all trips, so even if my assumptions were strengthened with better data, the overall patterns on the arc diagram would not change a lot. 
		</p>

		<p>
			So, due to the sample size and some assumptions about transferring, this chart can be interpreted as the likely trend for this time period, but not as 100% accurate. 
		</p>

		<p>
			That's it for now! If you have any questions, comments, or suggestions, please feel free to reach out to me at <a>jeff.allen@utoronto.ca</a>
		</p>

	</div>

	<br>

	<a href="https://schoolofcities.utoronto.ca/" target="_blank">
		<img 
			src={sofcLogo} 
			alt="School of Cities logo" 
			style="display: block; margin: 0 auto; width: 300px; height: auto; opacity: 1"
			on:mouseover={() => (event.target.style.opacity = 0.8)}
			on:mouseout={() => (event.target.style.opacity = 1)}
		/>
	</a>

	<br><br><br>

</main>



<style>

	main {
		background-color: #fefefe;
	}

	.arc-diagram {
		margin: 0 auto;
		padding-top: 40px;
		max-width: 1400px;
		width: 100%;  
	}

	.arc-diagram img {
		width: 100%; 
		height: auto;
		display: block;
	}

	#caption{
		font-size: 12px;
		margin-top: 2px;
		padding-left: 1px;
		color: #8a8a8a;
	}

	a {
		color: var(--brandBlack);
		text-decoration: underline
	}

	a:hover {
		color: var(--brandDarkBlue);
	}

</style>