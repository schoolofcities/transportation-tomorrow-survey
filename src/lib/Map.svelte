<script>

	import { onMount } from "svelte";
	import maplibregl from "maplibre-gl";
	import "maplibre-gl/dist/maplibre-gl.css";
	import * as pmtiles from "pmtiles";
	import "../assets/global.css";
	import sofcLogo from "../assets/top-logo-full.svg";
	import { base } from "$app/paths";
	import HomeLink from "./HomeLink.svelte";
	import { choropleths } from "./layers.js";
	import current_lines from "../data/current-lines.geo.json";
	import future_lines from "../data/future-lines.geo.json";
	import currentstations from "../data/current-stations.geo.json";
	import futurestations from "../data/future-stations.geo.json";
	import Select from "svelte-select";
	import hatch from "../assets/hatch-pattern-low-sample.png";
	import mapLabels from "../assets/map-labels.json";
    import filter from "svelte-select/filter";

	let PMTILES_URL = 'https://api.protomaps.com/tiles/v4.json?key=7f48bb9c6a1f1e3b';
	let LAYERS_URL = `${base}/map-layers.pmtiles`;
	let TTS_URL = `${base}/tts2022zones_data.pmtiles`;
	// "tts2022zones_data.pmtiles";
	// https://schoolofcities.github.io/transportation-tomorrow-survey/tts2022zones_data.pmtiles
	// https://github.com/schoolofcities/transportation-tomorrow-survey/blob/main/static/tts2022zones_data.pmtiles

	let map = null;


	const defaultMap = "% of trips by walking";
	let mapSelected = defaultMap;

	let data = "TTS";

	let ttsZone = "";
	let lastHoveredZone = null; 


	const items = Object.keys(choropleths).map((key) => {
		return {
			label: key,
			value: key
		}
	});

	let mapLoaded = false;
	let isMapReady = false;

	let pendingLayerSelectCalls = [];

	function processPendingLayerSelectCalls() {
    	if (map && mapLoaded && isMapReady && map.isStyleLoaded()) {
        	while (pendingLayerSelectCalls.length > 0) {
            	const e = pendingLayerSelectCalls.shift(); // Get the next pending call
            	layerSelect(e); // Process the call
        	}
    	}
	}
	
	function layerSelect(e) {
		console.log("layerSelect called with:", e.detail);

    	if (!map || !mapLoaded || !isMapReady || !map.isStyleLoaded()) {
        	console.warn("Map is not ready. Adding to queue...");
			pendingLayerSelectCalls.push(e);
        	return;
    	};

    	console.log("Setting layer:", e.detail.value);
    	mapSelected = e.detail.value;
    	layerSet(mapSelected);
	}

	function layerSet(layer) {
		
		let choropleth = choropleths[layer];
		console.log(choropleth);

		map.setPaintProperty("ttszones", "fill-opacity", 0.8);
		map.setPaintProperty("ttszones", "fill-color", [
			"case",
			["==", ["get", choropleth.dataSource], null], "#BBBCB4",
			["step", ["get", choropleth.dataSource],
			choropleth.colours[0], choropleth.breaks[0],
			choropleth.colours[1], choropleth.breaks[1],
			choropleth.colours[2], choropleth.breaks[2],
			choropleth.colours[3], choropleth.breaks[3],
			choropleth.colours[4]]			
		]);
		// map.setPaintProperty('ttszones-pattern', 'fill-pattern', 'pattern');
	}

	let onTransit = true;

	$:  onTransit, filterTransit()

	function filterTransit() {
		if (map) {
			if (onTransit) {
				map.setPaintProperty('current_lines', 'line-opacity', 1);
				map.setPaintProperty('currentstations', 'circle-opacity', 1);
				map.setPaintProperty('currentstations', 'circle-stroke-opacity', 1);
			} else {
				map.setPaintProperty('current_lines', 'line-opacity', 0);
				map.setPaintProperty('currentstations', 'circle-opacity', 0);
				map.setPaintProperty('currentstations', 'circle-stroke-opacity', 0);
			}
		}
	}

	let onTransitFuture = false;

	$:  onTransitFuture, filterTransitFuture()

	function filterTransitFuture() {
		if (map) {
			if (onTransitFuture) {
				map.setPaintProperty('future_lines', 'line-opacity', 1);
				map.setPaintProperty('futurestations', 'circle-opacity', 1);
				map.setPaintProperty('futurestations', 'circle-stroke-opacity', 1);
			} else {
				map.setPaintProperty('future_lines', 'line-opacity', 0);
				map.setPaintProperty('futurestations', 'circle-opacity', 0);
				map.setPaintProperty('futurestations', 'circle-stroke-opacity', 0);
			}
		}
	}

	let onHighways = false;

	$: onHighways, filterHighways()

	function filterHighways() {
		if (map) {
			if (onHighways) {
				map.setPaintProperty('highways', 'line-opacity', 1);
			} else {
				map.setPaintProperty('highways', 'line-opacity', 0);
			}
		}
	}

	let onBicycle = false;

	$: onBicycle, filterBicycle()

	function filterBicycle() {
		if (map) {
			if (onBicycle) {
				map.setPaintProperty('bikes_case', 'line-opacity', 1);
				map.setPaintProperty('bikes', 'line-opacity', 1);
			} else {
				map.setPaintProperty('bikes_case', 'line-opacity', 0);
				map.setPaintProperty('bikes', 'line-opacity', 0);
			}
		}
	}



	onMount(async () => {

		let protocol = new pmtiles.Protocol();
		maplibregl.addProtocol("pmtiles", protocol.tile);

		map = new maplibregl.Map({
			container: "map",
			style: 
			{
				version: 8,
				name: "Empty",
				glyphs: "https://schoolofcities.github.io/fonts/fonts/{fontstack}/{range}.pbf", // our fonts, switch back in when we have our own style
				// glyphs:'https://protomaps.github.io/basemaps-assets/fonts/{fontstack}/{range}.pbf',
    			sprite: "https://protomaps.github.io/basemaps-assets/sprites/v4/dark",
				sources: {
					'protomaps': {
						type: 'vector',
						url: 'https://api.protomaps.com/tiles/v4.json?key=7f48bb9c6a1f1e3b'
					}
				},
				layers: [
					{
						"id": "background",
						"type": "background",
						"layout": {
							"visibility": "visible"
						},
							"paint": {
							"background-color": "#f6f5f4",
							"background-opacity": 1
						}
					}
				]
			},
			
			maxPitch: 0,
			maxZoom: 14,
			minZoom: 8,
			center: [-79.44, 43.72],
			zoom: 10,

			// projection: "globe",
			scrollZoom: false,
			dragPan: true,
			dragRotate: false,
			doubleClickZoom: true,
			touchZoomRotate: false,
			// keyboard: false,
			// interactive: false,
			attributionControl: false,

		});

		map.on('load', async () => {

			const nav = new maplibregl.NavigationControl({
				showCompass: false,  // Optional: Hides the compass
				showZoom: true       // Shows zoom buttons
			});
			map.addControl(nav, 'top-left');

			map.addSource('ttszones', {
				type: "vector",
                url: "pmtiles://" + TTS_URL,
			});

			map.addSource('maplayers', {
				type: "vector",
                url: "pmtiles://" + LAYERS_URL,
			});

			// map.addSource('lowertier', {
			// 	type: 'geojson',
			// 	data: lowertier
			// });

			// map.addSource('uppertier', {
			// 	type: 'geojson',
			// 	data: uppertier
			// });


			map.addSource('current_lines', {
				type: 'geojson',
				data: current_lines
			});

			map.addSource('future_lines', {
				type: 'geojson',
				data: future_lines
			});

			map.addSource('currentstations', {
				type: 'geojson',
				data: currentstations
			});

			map.addSource('futurestations', {
				type: 'geojson',
				data: futurestations
			});

			map.addLayer(
				{
					'id': 'ttszones',
					'type': 'fill',
					'source': 'ttszones',
					"source-layer": "tts2022zones_data",
				}
			);

			map.addLayer(
				{
					"id": "water",
					"type": "fill",
					"filter": [
						"==",
						[
						"geometry-type"
						],
						"Polygon"
					],
					"source": "protomaps",
					"source-layer": "water",
					"paint": {
						"fill-color": "#fff",
						"fill-opacity": 1
					}
				}
			)

			map.addLayer(
				{
					"id": "roads_minor",
					"type": "line",
					"source": "protomaps",
					"source-layer": "roads",
					"filter": [
					"all",
					[
						"==",
						"kind",
						"minor_road"
					],
					[
						"!=",
						"kind_detail",
						"service"
					]
					],
					"minzoom": 11,
					"paint": {
					"line-opacity": 0.35,
					"line-color": "#fff",
					"line-width": [
						"interpolate",
						[
						"exponential",
						1.6
						],
						[
						"zoom"
						],
						11, 0,
						12.5, 0.5,
						15,	4
					]
					}
				}
			)

			map.addLayer(
				{
					"id": "roads_major",
					"type": "line",
					"source": "protomaps",
					"source-layer": "roads",
					"filter": [
						"any",
						[
							"==",
							"kind",
							"major_road"
						],
						[
							"==",
							"kind",
							"highway"
						]
					],
					"minzoom": 10,
					"paint": {
						"line-opacity": 0.45,
						"line-color": "#fff",
						"line-width": [
						"interpolate",
						[
							"exponential",
							1.6
						],
						[
							"zoom"
						],
						7,	0,
						12,	2,
						15,	4,
						]
					}
				}
			)

			map.addLayer(
				{
					'id': 'lowertier',
					'type': 'line',
					'source': 'maplayers',
					'source-layer': 'Lower_Tier',
					'paint': {
						'line-color': '#fff',
						'line-width': ['interpolate', ['linear'], ['zoom'], 7, 0.5, 10, 3]
					}
				}
			);

			map.addLayer(
				{
					'id': 'uppertier',
					'type': 'line',
					'source': 'maplayers',
					'source-layer': 'Upper_Single_Tier',
					'paint': {
						'line-color': '#fff',
						'line-width': ['interpolate', ['linear'], ['zoom'], 7, 1, 10, 6],
						
					}
				}
			);

			map.addLayer(
				{
					"id": "highways",
					"type": "line",
					"source": "protomaps",
					"source-layer": "roads",
					"filter": [
						"any",
						[
							"==",
							"kind",
							"highway"
						],
						[
							"==",
							"kind_detail",
							"trunk"
						],
						[
							"==",
							"kind_detail",
							"trunk_link"
						]
					],
					"paint": {
						"line-opacity": 0,
						"line-color": "#656662",
						"line-width": [
						"interpolate",
						[
							"exponential",
							1.6
						],
						[
							"zoom"
						],
						7, 1,
						15,	5,
						]
					}
				}
			)

			map.addLayer(
				{
					'id':'bikes_case',
					'type':'line',
					'source':'maplayers',
					'source-layer':'CanBICS_wgs84',
					'paint': {
						'line-color': '#fff',
						'line-width': ['interpolate', ['linear'], ['zoom'], 9, 1.5, 14, 5],
						'line-opacity': 0 
					}
				}
			);
			map.addLayer(
				{
					'id':'bikes',
					'type':'line',
					'source':'maplayers',
					'source-layer':'CanBICS_wgs84',
					'paint': {
						'line-color': '#00A189',
						'line-width': ['interpolate', ['linear'], ['zoom'], 9, 1, 14, 3],
						'line-opacity': 0 
					}
				}
			);

			map.addLayer(
				{
					'id':'current_lines',
					'type':'line',
					'source':'current_lines',
					'paint': {
						'line-color': '#1E3765',
						'line-width': [
							'interpolate', ['linear'], ['zoom'],
							9, [
								'case',
								['==', ['get', 'TECHNOLOGY'], 'LRT / BRT'], 
								1,
								1.5 
							],
							14, [
								'case',
								['==', ['get', 'TECHNOLOGY'], 'LRT / BRT'],
								3,
								5
							]
						],
					}
				}
			);

			map.addLayer(
				{
					'id':'future_lines',
					'type':'line',
					'source':'future_lines',
					'paint': {
						'line-color': '#1E3765',
						'line-width': [
							'interpolate', ['linear'], ['zoom'],
							9, [
								'case',
								['==', ['get', 'TECHNOLOGY'], 'LRT / BRT'], 
								1,
								2 
							],
							14, [
								'case',
								['==', ['get', 'TECHNOLOGY'], 'LRT / BRT'],
								3,
								5
							]
						],
						'line-dasharray': [4, 2],
						'line-opacity': 0
					}
				}
			);

			map.addLayer(
				{
					'id': 'currentstations',
					'type': 'circle',
					'source': 'currentstations',
					'paint': {
						'circle-radius': ['interpolate', ['linear'], ['zoom'], 8, 1, 16, 6],
						'circle-color': '#1E3765',
						'circle-stroke-color': '#ffffff',
						'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 8, 0, 11, 1],
					}
				}
			);

			map.addLayer(
				{
					'id': 'futurestations',
					'type': 'circle',
					'source': 'futurestations',
					'paint': {
						'circle-radius': ['interpolate', ['linear'], ['zoom'], 8, 1, 16, 6],
						'circle-color': '#1E3765',
						'circle-stroke-color': '#ffffff',
						'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 8, 0, 11, 1],
						'circle-opacity': 0,
						'circle-stroke-opacity': 0
					}
				}
			);

			map.addLayer({
				"id": 'fill-hover',
				"type": 'fill',
				'source': 'ttszones',
				"source-layer": "tts2022zones_data",
				"paint": {
					'fill-color': '#F1C500',
				},
				"filter": ['==', 'TTS2022', ''],
			});

			map.addLayer({
				"id": 'outline-hover',
				"type": 'line',
				'source': 'ttszones',
				"source-layer": "tts2022zones_data",
				"paint": {
					'line-color': '#000000',
					'line-width': 2,
				},
				"filter": ['==', 'TTS2022', ''],
			});

			mapLabels.forEach(style => {
				map.addLayer(style);
			});

			fetch(hatch)
				.then(response => response.blob())
				.then(blob => createImageBitmap(blob))
				.then(image => {
					map.addImage('polygon-pattern', image, { pixelRatio: 1 });
					map.addLayer({
						'id': 'tts-low-sample',
						'type': 'fill',
						'source': 'ttszones',
						"source-layer": "tts2022zones_data",
						'paint': {
							'fill-pattern': 'polygon-pattern',
						},
						'filter': [
							'any',
							// ['!', ['has', 'hhld_sample']] ,
							['<', ['get', 'hhld_sample'], 10]
						]
					}, 'lowertier');
					map.addLayer(
						{
							'id': 'ttszones_lines',
							'type': 'line',
							'source': 'ttszones',
							'source-layer': 'tts2022zones_data',
							'minzoom': 9,
							'paint': {
								'line-width': [
									'interpolate',            
									['linear'],               
									['zoom'],                
									8, 0,
									9, 0.3,                   
									10, 0.6                   
								],
								'line-color': '#fff'
							},
					}, 'lowertier');

					

				})
				.catch(error => console.error("Error fetching image:", error));			


			console.log("Map loaded successfully.");
			mapLoaded = true;
			
			map.once('styledata', () => {
				console.log("Map style fully loaded.");
				isMapReady = true;
				layerSet(defaultMap);
				processPendingLayerSelectCalls();
			});
		});

		const popup = new maplibregl.Popup({
			closeButton: false,
			closeOnClick: false,
			offset: 12,
			className: 'zone-popup'
		});

		let lastUpdate = 0;
		map.on('mousemove', 'ttszones', (e) => {
			map.getCanvas().style.cursor = 'pointer';
			popup.setLngLat(e.lngLat);

			const now = performance.now();
			if (now - lastUpdate < 100) return;
			lastUpdate = now;

			if (!e.features.length) return;

			const properties = e.features[0].properties;
			const currentZone = properties.TTS2022;

			if (currentZone !== ttsZone) {
				map.setFilter('outline-hover', ['==', 'TTS2022', currentZone]);
				map.setFilter('fill-hover', ['==', 'TTS2022', currentZone]);
				ttsZone = currentZone;
			}

			const raw = properties[choropleths[mapSelected].dataSource];
			const value = (raw >= 0) ? Math.round(raw * 10) / 10 : "No data";

			const content = document.createElement('span');
			const valueEl = document.createElement('strong');
			valueEl.textContent = value;
			const n = properties.hhld_sample;
			content.append(`${mapSelected}: `, valueEl);
			if (n != null) content.append(` (n = ${n})`);
			popup.setDOMContent(content);
			if (!popup.isOpen()) popup.addTo(map);
		});

		map.on('mouseleave', 'ttszones', () => {
			map.getCanvas().style.cursor = '';
			ttsZone = "";
			map.setFilter('outline-hover', ['==', 'TTS2022', '']);
			map.setFilter('fill-hover', ['==', 'TTS2022', '']);
			popup.remove();
		});

		map.on('error', (error) => {
			console.error("Map load error:", error);
		});

		let scale = new maplibregl.ScaleControl({
			maxWidth: 100,
			unit: "metric",
		});

		map.addControl(scale, "bottom-right");
	
	});

	

</script>

<div id='container'>

	<div id='panel'>

		<HomeLink/>

		<div class="panel-header">
			<h1><a href="{base}/">Mapping how the Toronto region travels</a></h1>
			<p class="subtitle">Via 2022/23 Transportation Tomorrow Survey data</p>
		</div>

		<div id="line"></div>

		<div id='select-wrapper'>
			{#if map && mapLoaded && isMapReady}
				<Select
					id='select'
					items={items}
					value={mapSelected}
					clearable={false}
					showChevron={true}
					listAutoWidth={true}
					searchable={false}
					listOffset = 10
					on:change={layerSelect}
				/>
			{:else}
				<p>Loading map...</p>
			{/if}
		</div>

		<svg width='350' height='40'>
			<rect
			class = "box"
			width="59"
			height="20"
			x="20"
			y="0"
			style="fill:{choropleths[mapSelected].colours[0]};"
			/>
	
			<rect
			class = "box"
			width="59"
			height="20"
			x="80"
			y="0"
			style="fill:{choropleths[mapSelected].colours[1]};"
			/>
	
			<rect
			class = "box"
			width="59"
			height="20"
			x="140"
			y="0"
			style="fill:{choropleths[mapSelected].colours[2]};"
			/>
	
			<rect
			class = "box"
			width="59"
			height="20"
			x="200"
			y="0"
			style="fill:{choropleths[mapSelected].colours[3]};"
			/>
	
			<rect
			class = "box"
			width="59"
			height="20"
			x="260"
			y="0"
			style="fill:{choropleths[mapSelected].colours[4]};"
			/>
	
			<text class="legend-label" text-anchor="middle" x="80" y="35">&lt;{choropleths[mapSelected].breaks[0]}</text>
			<text class="legend-label" text-anchor="middle" x="140" y="35">{choropleths[mapSelected].breaks[1]}</text>
			<text class="legend-label" text-anchor="middle" x="200" y="35">{choropleths[mapSelected].breaks[2]}</text>
			<text class="legend-label" text-anchor="middle" x="260" y="35">&gt{choropleths[mapSelected].breaks[3]}</text>
	
		</svg>

		<p class="des">
			{choropleths[mapSelected].text}
		</p>

		

		<p class="des">

			<span style="
				display: inline-flex;
				align-items: center;
				gap: 8px;
			">
				<span style="
					width: 30px;
					height: 16px;
					background: url('{hatch}') repeat;
					background-size: 6px 6px;
					background-color: #6FC7EA;
					opacity: 0.8;
					"
				/>
				<span style="font-size: 14px">Low sample (n {"<"} 10) </span>
			</span>
		
			<span style="
				display: inline-flex;
				align-items: center;
				gap: 8px;
			">
				<span style="
					margin-left: 7px;
					width: 30px;
					height: 16px;
					background-size: 6px 6px;
					background-color: #BBBCB4;
					opacity: 0.8;
					"
				/>
				<span style="font-size: 14px">No data</span>
			</span>

		</p>

		<div id="line"></div>

		<div id="checkbox" class="check-box">
			<label class="label-format"><input type="checkbox" class="check-box-item" bind:checked={onTransit}/> 
				Major transit routes (GO, Subway, LRT, BRT)
				<svg width="30" height="12">
					<line x1="0" y1="6" x2="40" y2="6" stroke="#1E3765" stroke-width="2"/>
					<circle cx="15" cy="6" r="4" fill="#1E3765", stroke="#ffffff" stroke-width="2"/>
				</svg>
			</label>
			<br>
			<label class="label-format"><input type="checkbox" class="check-box-item" bind:checked={onTransitFuture}/> 
				Major transit routes under development
				<svg width="30" height="12">
					<line x1="0" y1="6" x2="40" y2="6" stroke="#1E3765" stroke-width="2" stroke-dasharray="4,1"/>
					<circle cx="15" cy="6" r="4" fill="#1E3765", stroke="#ffffff"  stroke-width="2"/>
				</svg>
			</label>
			<br>
			<label class="label-format"><input type="checkbox" class="check-box-item" bind:checked={onHighways}/> 
				Major highways 
				<svg width="30" height="12">
					<line x1="0" y1="8" x2="40" y2="8" stroke="#656662" stroke-width="3" opacity="0.5"/>
				</svg>
			</label>
			<br>
			<label class="label-format"><input type="checkbox" class="check-box-item" bind:checked={onBicycle}/> 
				Cycling infrastructure
				<svg width="30" height="12">
					<line x1="0" y1="8" x2="40" y2="8" stroke="#00A189" stroke-width="3" opacity="0.95"/>
				</svg>
			</label>
		</div>

		<div id="line"></div>

		<details class="about">
			<summary>About this interactive map and its layers...</summary>
			<p class="notes">
				This interactive map shows how people travel across Toronto and the wider region (the Greater Golden Horseshoe, including Peel, York, Durham, Halton, Hamilton, Niagara, Waterloo Region, Guelph, Barrie, and Peterborough), zone by zone. It covers mode share (walking, cycling, public transit, and car trips), car ownership and driver's licences, how far and how often people travel, local trips, school travel, and demographics like population density, income, and immigration.
			</p>
			<p class="notes">
				All the travel and demographic data are from the <a href="https://dmg.utoronto.ca/tts-introduction/" target="_blank">2022/23 Transportation Tomorrow Survey</a> (TTS), a large household travel survey of the region. The base-map data pertaining to roads and water are from <a href="https://www.openstreetmap.org/" target="_blank">OpenStreetMap</a> via <a href="https://protomaps.com/" target="_blank">Protomaps</a>. Cycling infrastructure data are from <a href="https://chatrlab.ca/projects/can-bics-english/" target="_blank">Can-BICS (CHATR Lab)</a> and include bike lanes, cycle tracks, and trails. Transit route data are from <a href="https://www.metrolinx.com/en/about-us/open-data" target="_blank">Metrolinx</a>. All data can be downloaded from our <a href="https://github.com/schoolofcities/transportation-tomorrow-survey" target="_blank">GitHub page</a>.
			</p>
			<p class="notes sources">All {Object.keys(choropleths).length} map layers (click one to show it on the map):</p>
			<dl class="layer-list">
				{#each Object.entries(choropleths) as [name, layer]}
					<dt><button type="button" on:click={() => layerSelect({ detail: { value: name } })}>{name}</button></dt>
					<dd>{layer.text}</dd>
				{/each}
			</dl>
		</details>

		<div id="line"></div>

		<p class="notes">
			These maps were created by <a href="https://jamaps.github.io" target="_blank">Jeff Allen</a> and <a href="https://mkbs-mkbs2000.github.io/Personal-Portfolio/">Muhammad Khalis Bin Samion</a> at the <a href="https://schoolofcities.utoronto.ca/" target="_blank">School of Cities, University of Toronto</a>. First published April 10, 2025.
		</p>

		<p class="notes">
			If there's anything on this map you have questions about, have feedback for ways to improve it, or want to see additional data on the map, please add an issue on GitHub or just email us directly. Thank you! :)
		</p>

		<a href="https://schoolofcities.utoronto.ca/" target="_blank">
			<img 
				src={sofcLogo} 
				alt="School of Cities logo" 
				class="sofc-logo"
			/>
		</a>
		
		<br>

	</div>

	<div id="map"></div>

</div>


<style>

	#container {
		display: flex;
		flex-direction: row; 
		height: 100vh;
	}

	#panel {
		max-width: 420px;
		width: 100%;
		min-width: 350px;
		height: 100%;
		box-sizing: border-box;
		overflow-y: auto;
		background-color: var(--brandWhite);
		padding-top: 0;
		border-right: solid 1px var(--brandBlack);
		flex-shrink: 0;
	}

	#map {
		flex: 1;
		height: 100%;
		overflow: hidden;
	}

	@media (max-width: 840px) {
		#container {
			flex-direction: column;
		}

		#panel {
			max-width: 840px;
			width: 100%;
			height: 50%;
			border-right: none; 
			order: 2;
		}

		#map {
			border-bottom: solid 1px var(--brandBlack);
			width: 100%;
			height: 50%;
			flex: none;
			order: 1;
		}
	}


	#select-wrapper {
		--margin: 20px;
		--width: calc(100% - 40px);
		--multi-max-width: 300px;
		--background: white;
		--selected-item-color: #000000;
		--height: 22px;
		--item-color: #000000;
		--border-radius: 0px;
		--border: 1px solid #000000;
		--border-focused: 1px solid #000000;
		--list-border-radius: 0px;
		--font-size: 13.7px;
		--font-family: Roboto;
		--max-height: 30px;
		--item-is-active-color: #FFFFFF;
		--item-is-active-bg: #000000;
		--chevron-color: #000000;
		--item-hover-bg: #e6e6e6;
	}

	.des {
		margin-top: 4px;
		margin-left: 20px;
		margin-right: 20px;
		font-size: 14px;
		line-height: 18px;
		color: var(--brandGray90);
	}

	.about summary {
		margin: 0 20px;
		font-size: 14px;
		color: var(--brandGray90);
		cursor: pointer;
	}

	.about summary:hover {
		text-decoration: underline;
	}

	.about[open] summary {
		margin-bottom: 8px;
	}

	.layer-list {
		margin: 8px 20px 0 20px;
		font-size: 13px;
		line-height: 17px;
		color: var(--brandGray90);
	}

	.layer-list dt {
		margin-top: 8px;
	}

	.layer-list dt button {
		padding: 0;
		border: none;
		background: none;
		font: inherit;
		font-weight: normal;
		color: var(--brandBlack);
		text-decoration: underline;
		cursor: pointer;
		text-align: left;
	}

	.layer-list dt button:hover {
		color: var(--brandGray70);
	}

	.sources {
		margin-top: 14px !important;
	}

	.layer-list dd {
		margin: 2px 0 0 0;
	}

	.notes {
		margin-top: 4px;
		margin-left: 20px;
		margin-right: 20px;
		font-size: 13px;
		line-height: 17px;
		color: var(--brandGray90);
	}

	#checkbox {
		padding-left: 15px;
	}

	svg .legend-label {
		font-size: 15px;
		fill: var(--brandGray90);
	}

	.label-format {
		font-size: 14px;
		line-height: 18px;
		color: var(--brandGray90);
	}

	#line {
		height: 1px;
		width: 100%;
		background-color: var(--brandBlack);
		margin-top: 16px;
		margin-bottom: 16px
	}

	.panel-header {
		padding: 20px 20px 0 20px;
	}

	.panel-header h1 a {
		color: var(--brandGray90) !important;
		text-decoration: none !important;
	}

	.panel-header h1 {
		margin: 0;
		padding: 0 0 8px 0;
		font-size: 26px;
		line-height: 35px;
		color: var(--brandGray90);
		border-bottom: solid 1px var(--brandGray);
	}

	.panel-header .subtitle {
		margin: 12px 0 0 0;
		font-family: Roboto, sans-serif;
		font-size: 14px;
		line-height: 18px;
	}

	#panel p {
		color: var(--brandGray90);
	}

	#panel a {
		color: var(--brandBlack);
		text-decoration: underline;
	}

	#panel a:hover {
		color: var(--brandGray70);
	}

	.check-box-item {
		accent-color: var(--brandBlack);
	}

	:global(.zone-popup .maplibregl-popup-content) {
		padding: 4px 8px;
		border: solid 1px var(--brandBlack);
		border-radius: 0;
		box-shadow: none;
		font-family: Roboto, sans-serif;
		font-size: 13px;
		color: var(--brandGray90);
	}

	:global(.zone-popup strong) {
		font-family: TradeGothicBold, sans-serif;
		font-weight: normal;
		font-size: 15px;
		color: var(--brandBlack);
	}

		:global(.zone-popup .maplibregl-popup-tip) {
		display: none;
	}

	:global(.zone-popup) {
		pointer-events: none;
	}

	.sofc-logo {
		display: block;
		margin: 20px auto 0 auto;
		width: 300px;
		height: auto;
		filter: brightness(0);
	}

	.sofc-logo:hover {
		opacity: 0.8;
	}

</style>
