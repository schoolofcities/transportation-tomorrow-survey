// Map layers shown in the interactive map (Map.svelte) and described in its structured data.
// Each key is the layer name shown in the dropdown.

const colours_yellowred = ["#f1c500", "#eca50d", "#e7861a", "#e16626", "#DC4633"];
const colours_greens = ['#eafffc','#6cccbe','#00a189','#067c6c','#0d534d'];
const colours_bluepurple = ['#cdf1ff', '#9acef4', '#6fb1ea', '#6e6db4', '#6d247a'];

export const choropleths = {
	"Population density": {
		dataSource: "population_density",
		breaks: [500, 1000, 4000, 7000],   
		colours: colours_bluepurple,
		text: "Residents per square kilometre."
	},
	"% low income households": {
		dataSource: "low_income_hhlds_percent",
		breaks: [10, 20, 30, 40],   
		colours: colours_bluepurple,
		text: "Percentage of households that have a before-tax income of less than $60,000."
	},
	"% recent immigrants": {
		dataSource: "immig_recent",
		breaks: [1, 5, 10, 15],   
		colours: colours_bluepurple,
		text: "Percentage of population that immigrated in the last 5 years or is not a permanent resident, based on the date of filling out the survey."
	},
	"Vehicles per household": {
		dataSource: "veh_per_hhld",
		breaks: [0.5, 1, 1.5, 2],   
		colours: colours_bluepurple,
		text: "Average number of private vehicles per household."
	},
	"% of households without vehicles": {
		dataSource: "hhlds_no_veh",
		breaks: [5, 10, 25, 50],   
		colours: colours_bluepurple,
		text: "Percentage of households without a private vehicle."
	},
	"% of residents with a driver's license": {
		dataSource: "drivers_lic_perperson_20to75",
		breaks: [75, 80, 85, 90],   
		colours: colours_bluepurple,
		text: "Percent of residents aged 20 to 75 that have a driver's license."
	},
	// "Transit pass per person": {
	// 	dataSource: "transpass_perperson_6up",
	// 	breaks: [5, 10, 15, 20],   
	// 	colours: colours_bluepurple,
	// 	text: "Percent of residents aged 6 and up that have a transit pass"
	// },
	"% of trips by bicycle": {
		dataSource: "mode_bike",
		breaks: [2, 4, 8, 16],   
		colours: colours_bluepurple,
		text: "Percentage of trips made by residents of this zone that are taken by bicycle."
	},
	"% of trips by walking": {
		dataSource: "mode_walk",
		breaks: [5, 15, 30, 50],   
		colours: colours_bluepurple,
		text: "Percentage of trips made by residents of this zone that are solely pedestrian/walking trips."
	},
	"% of trips by public transit": {
		dataSource: "mode_transit",
		breaks: [5, 10, 20, 30],
		colours: colours_bluepurple,
		text: "Percentage of trips made by residents of this zone that are by public transit. These trips can include different access and egress modes, but the main mode is public transit."
	},
	"% of trips by car": {
		dataSource: "mode_drive",
		breaks: [50, 65, 80, 90],   
		colours: colours_bluepurple,
		text: "Percentage of trips made by residents of this zone that are by car. These include trips as a driver or as a passenger, including all taxi/ride-share trips"
	},
	"Average trip distance (km)": {
		dataSource: "trip_km_avg",
		breaks: [5, 10, 15, 20],   
		colours: colours_bluepurple,
		text: "Average straight line (i.e. Euclidean) distance of trips made by households in this zone (i.e. how far do people travel on average on a per trip basis)"
	},
	"Trips per person": {
		dataSource: "trips_5up_per_person",
		breaks: [1.75, 2, 2.25, 2.5],   
		colours: colours_bluepurple,
		text: "Average number of trips that people make per day"
	},
	"Activity participation": {
		dataSource: "activities_mean",
		breaks: [0.8, 1, 1.2, 1.4],   
		colours: colours_bluepurple,
		text: "Average number of activity destinations people visit per day. (This metric has been used by researchers as an indicator of transport-related social inclusion/exclusion)."
	},
	"% of trips that are local trips": {
		dataSource: "trips_less5km_percent",
		breaks: [20, 40, 60, 80],   
		colours: colours_bluepurple,
		text: "Percentage of trips made by residents of this zone that are less than 5km in length. In other words, what proportion of trips do people make that are local"
	},
	"% of local trips by car": {
		dataSource: "trips_less5km_percent_car",
		breaks: [20, 40, 60, 80],   
		colours: colours_bluepurple,
		text: "Of trips <5km in length made by residents that live in this zone, what percent are by car. In other words, how dependent are residents on cars for local trips"
	},
	"% of children driven to/from school": {
		dataSource: "children_driven_to_school",
		breaks: [5, 20, 35, 50],   
		colours: colours_bluepurple,
		text: "Percent of home-school trips by children (aged 6-17) that are by car"
	}
};
