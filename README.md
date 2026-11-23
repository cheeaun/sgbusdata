[![Update latest bus data](https://github.com/cheeaun/sgbusdata/actions/workflows/main.yml/badge.svg)](https://github.com/cheeaun/sgbusdata/actions/workflows/main.yml)

# SG Bus Data

> Singapore Bus data

This is a data-only repository to complement [BusRouter SG](https://github.com/cheeaun/busrouter-sg/).

## The data

It's in the `/data` folder.

Or, browse through them on the data server: https://data.busrouter.sg/

## Terminologies

- **Stop** - the bus stop itself
- **Service** - the bus service, with numbers like `133` or `1N`
- **Route** - the route of a bus service, the lines connecting all the stops
- **Pattern** - the patterns of a bus route, _one_ of the lines connecting the stops
  - If the route is one-way (A->B), there's only one pattern
  - If the route is two-way (A->B, B->A), there're two patterns in a route
  - Each pattern usually pass through different stops, as they're usually on opposite sides of the road.

## Scripts

### `npm run cleanup`

Delete files in `data/v1/raw/services/*`, `data/v1/patch/*.cm.json` and `data/v1/patch/*.om.json`, _before_ running the commands below.

### `npm run fetch`

- `fetch-bus-stops` - Fetch all bus stops from https://www.lta.gov.sg/map/busService/bus_stops.xml
- `fetch-bus-services` - Fetch bus services from https://www.lta.gov.sg/map/busService/bus_services.xml
- `fetch-bus-services-route` - Fetch all the XMLs and KMLs e.g.: https://www.lta.gov.sg/map/busService/bus_route_xml/10.xml, https://www.lta.gov.sg/map/busService/bus_route_kml/10-1.kml and https://www.lta.gov.sg/map/busService/bus_route_kml/10-2.kml.

### `npm run datamall`

> ⚠️ This requires `DatamallAccountKey` environment variable. Make a copy of `example.env` file, rename to `.env` and put in your [Datamall](https://datamall.lta.gov.sg/) [API key](https://datamall.lta.gov.sg/content/datamall/en/request-for-api.html).

- `fetch-bus-stops-datamall` - Fetch all bus stops from http://datamall2.mytransport.sg/ltaodataservice/BusStops
- `fetch-bus-routes-datamall` - Fetch all bus routes from http://datamall2.mytransport.sg/ltaodataservice/BusRoutes

### `npm run patch`

- `patch-missing-routes` - Patch missing routes (failed requests from `fetch-bus-services-route`) by getting fresh route data from [OneMap](https://www.onemap.gov.sg/)/[Citymapper](https://citymapper.com/).
- `patch-multiline-routes` - Patch multi-line routes (routes that has more than one line, we only need one line here, per pattern) by getting fresh route data from OneMap (again).
- `check-cut-off-routes` - Detect route lines that may be cut off by comparing their distance with the sum of straight-line distances between consecutive stops. Patterns below 90% are reported to `data/v1/patch/bus-services-routes.cut-off.json` for review; this is a heuristic and does not change route geometry.
- `patch-cut-off-routes` - Fetch OneMap and Citymapper geometry for detected cut-off services. `generate-data` validates matching fallback lines against stop distances and uses a fallback only if it reaches 90%; otherwise, it keeps the LTA geometry and logs a warning.
- `patch-bus-stop-names` - Patch bus stop names (some of them are all-uppercase instead of titlecase) by double-checking them on https://svc.simplygo.com.sg/eservice/eguide/bscode_idx.php

### `npm run generate`

- `generate-data` - Generate all the _final_ clean data
- `generate-data-firstlast` - Generate the first/last timing data

### `npm run build`

Run all `npm` commands above.

## Attribution

The code in this repository is [MIT licensed](LICENSE). The data in `data/` is
**not** covered by that license — copyright remains with the providers below.

- **Bus stops, services, route geometry, first/last bus timings** — from
  [LTA](https://www.lta.gov.sg/) bus service map files and
  [LTA DataMall](https://datamall.lta.gov.sg/) (`BusStops`, `BusRoutes`).
  © Land Transport Authority of Singapore.
  [LTA DataMall Terms of Use](https://datamall.lta.gov.sg/content/datamall/en/term-of-use.html) apply.
- **Patched route geometry** (`data/v1/patch/*.om.json`) — from
  [OneMap](https://www.onemap.gov.sg/), Singapore Land Authority (SLA).
  © Singapore Land Authority.
  [OneMap Terms of Use](https://www.onemap.gov.sg/legal/termsofuse.html) apply.
- **Patched route geometry** (`data/v1/patch/*.cm.json`) — from
  [Citymapper](https://citymapper.com/). © Citymapper. Citymapper's own terms
  apply.
- **Bus stop name casing** — from [SimplyGo](https://www.simplygo.com.sg/),
  TransitLink. © SimplyGo / TransitLink. Used only to double-check names.

Please credit the sources when reusing the data, e.g.:

> Bus data © LTA, via LTA DataMall. Route geometry patches © SLA / OneMap.
