// Updated each morning through January 7, 2027 by a scheduled sales check.
// Edit store details here. Each location is one line:
//   ["area", "street address", "city"],
// Opening hours for each address are in hours.js.
// Areas: slc, central, south, west (their names are just below).
// Sales: each date in "steps" is the day that discount starts. It holds until the next date.
//   on: what the discount covers.  ends: last day of the sale, or "" if the store gave none.
//   basis: "posted" if the store announced it, "expected" if it is based on past years.
window.SITE = {
  checked: "2027-01-02", // the day the sales were last looked up
  firstDay: "2026-12-26", lastDay: "2027-01-07",
  areas: { all: "All of the county", slc: "Salt Lake City", central: "Murray, Midvale & Holladay", south: "Sandy, Draper, South Jordan & Riverton", west: "West Valley, Taylorsville & West Jordan" },
  stores: [
    { name: "Walmart", on: "holiday items", basis: "expected", ends: "", steps: { "2026-12-26": "50% off", "2026-12-29": "75% off", "2027-01-04": "90% off" }, branches: [
      ["slc","350 Hope Ave","Salt Lake City"],
      ["slc","2705 E Parleys Way","Salt Lake City"],
      ["central","4627 S 900 E","Millcreek area"],
      ["central","7250 Union Park Ave","Midvale"],
      ["south","9151 Quarry Bend Dr","Sandy"],
      ["south","1360 E Draper Pkwy","Draper, Neighborhood Market"],
      ["south","11328 S Jordan Gateway","South Jordan"],
      ["south","3590 W South Jordan Pkwy","South Jordan"],
      ["south","13502 S Hamilton View Rd","Riverton"],
      ["south","1202 W 12600 S","Riverton, Neighborhood Market"],
      ["south","5056 W 13400 S","Herriman, Neighborhood Market"],
      ["west","3180 S 5600 W","West Valley City"],
      ["west","5675 W 6200 S","West Valley City"],
      ["west","4570 S 4000 W","West Valley City, Neighborhood Market"],
      ["west","5469 S Redwood Rd","Taylorsville"],
      ["west","7671 S 3800 W","West Jordan"],
      ["west","3555 S 8400 W","Magna, Neighborhood Market"]]},
    { name: "The Home Depot", on: "select holiday decor", basis: "posted", ends: "", steps: { "2026-12-26": "Up to 75% off" }, branches: [
      ["slc","328 W 2100 S","Salt Lake City"],
      ["slc","3398 Highland Dr","Salt Lake City"],
      ["central","1310 E Park Centre Dr","Cottonwood Heights area"],
      ["south","135 E 11400 S","Sandy"],
      ["south","9570 Highland Dr","Sandy"],
      ["south","3852 W 13400 S","Riverton"],
      ["west","4581 S 4000 W","West Valley City"],
      ["west","1538 W 9000 S","West Jordan"]]},
    { name: "Lowe’s", on: "select holiday decorations, stock varies", basis: "posted", ends: "", steps: { "2026-12-26": "75% off" }, branches: [
      ["slc","1335 S 300 W","Salt Lake City"],
      ["central","469 W 4500 S","Murray"],
      ["south","9291 Quarry Bend Dr","Sandy"],
      ["south","12462 Creek Meadow Rd","Riverton"],
      ["west","4050 S 5600 W","West Valley City"],
      ["west","7456 S Plaza Center Dr","West Jordan"]]},
    { name: "Target", on: "holiday items, less on holiday food", basis: "expected", ends: "", steps: { "2026-12-26": "50% off", "2027-01-04": "70% off", "2027-01-07": "Up to 90% off" }, branches: [
      ["slc","1110 S 300 W","Salt Lake City"],
      ["slc","2236 S 1300 E","Sugar House"],
      ["central","7025 Park Centre Dr","Cottonwood Heights area"],
      ["south","10130 S State St","Sandy"],
      ["south","11525 S Parkway Plaza Dr","South Jordan"],
      ["west","5800 S Redwood Rd","Taylorsville"],
      ["west","5518 W High Market Dr","West Valley City"],
      ["west","7779 S Jordan Landing Blvd","West Jordan"]]},
    { name: "Walgreens", on: "holiday items", basis: "expected", ends: "", steps: { "2026-12-26": "50% off", "2027-01-06": "Up to 80% off" }, branches: [
      ["slc","3250 S 700 E","Salt Lake City"],
      ["slc","3291 S Highland Dr","Salt Lake City"],
      ["slc","531 E 400 S","Salt Lake City"],
      ["slc","909 E 2100 S","Sugar House"],
      ["slc","2332 E 2100 S","Salt Lake City"],
      ["slc","72 S Main St","Downtown Salt Lake City"],
      ["central","4714 S Holladay Blvd","Holladay"],
      ["central","5540 S 900 E","Murray area"],
      ["central","7227 S State St","Midvale"],
      ["central","2330 E Fort Union Blvd","Cottonwood Heights"],
      ["central","4515 S 900 E","Millcreek area"],
      ["south","2090 E 9400 S","Sandy"],
      ["south","9426 S 700 E","Sandy"],
      ["south","1311 E Draper Pkwy","Draper"],
      ["south","176 E 13800 S","Draper"],
      ["south","5627 W 13400 S","Herriman"],
      ["south","10429 S Redwood Rd","South Jordan"],
      ["south","12623 S Redwood Rd","Riverton"],
      ["west","7794 S Redwood Rd","West Jordan"],
      ["west","3863 W 9000 S","West Jordan"],
      ["west","4668 S Redwood Rd","Taylorsville"],
      ["west","4040 W 5415 S","Kearns area"],
      ["west","5586 W 6200 S","Kearns"],
      ["west","5630 W 4100 S","West Valley City"]]},
    { name: "CVS", on: "holiday items, may start as late as Dec 29", basis: "expected", ends: "", steps: { "2026-12-26": "50% off", "2027-01-07": "75% off" }, branches: [
      ["slc","1269 E 2100 S","Sugar House"],
      ["south","11385 S 700 E","Sandy"],
      ["south","667 E 9000 S","Sandy"],
      ["south","11506 S 4000 W","South Jordan"],
      ["south","4968 W 13400 S","Herriman"],
      ["west","3148 W 3500 S","West Valley City"],
      ["west","5557 W 4100 S","West Valley City"],
      ["west","7777 S Redwood Rd","West Jordan"],
      ["west","4082 S Redwood Rd","Taylorsville area"]]},
    { name: "Hobby Lobby", on: "Christmas items, not candy or food", basis: "posted", ends: "2027-01-02", steps: { "2026-12-26": "60% off", "2026-12-30": "60–80% off", "2027-01-01": "80% off" }, note: "Closed Sunday", branches: [
      ["south","9347 Quarry Bend Dr","Sandy"],
      ["south","11681 S Parkway Plaza Dr","South Jordan"],
      ["west","3601 S 2700 W","West Valley City"]]},
    { name: "Kohl’s", on: "clothing, bedding and more in the New Year’s Clearance Sale", basis: "posted", ends: "2027-01-03", steps: { "2026-12-26": "30–70% off", "2027-01-01": "Up to 70% off" }, branches: [
      ["slc","1154 Brickyard Rd","Salt Lake City"],
      ["south","147 E 12300 S","Draper"],
      ["west","3031 S 5600 W","West Valley City"],
      ["west","7292 S Plaza Center Dr","West Jordan"]]},
    { name: "Michaels", on: "holiday items", basis: "expected", ends: "", steps: { "2026-12-26": "Up to 60% off", "2026-12-28": "70% off" }, branches: [
      ["slc","2236 S 1300 E","Sugar House"],
      ["central","1128 E Fort Union Blvd","Midvale"],
      ["south","215 E 12300 S","Draper"],
      ["south","13282 S Kestrel Range Rd","Riverton"],
      ["west","3061 S 5600 W","West Valley City"],
      ["west","7668 S Campus View Dr","West Jordan"]]},
    { name: "Best Buy", on: "select TVs in the New Year Sale, other deals vary", basis: "posted", ends: "", steps: { "2026-12-26": "Prices vary", "2027-01-01": "Up to 50% off" }, branches: [
      ["slc","261 W 2100 S","Salt Lake City"],
      ["south","35 E 11400 S","Sandy"],
      ["west","7643 S Jordan Landing Blvd","West Jordan"]]},
    { name: "Old Navy", on: "clearance", basis: "posted", ends: "", steps: { "2026-12-26": "Up to 75% off" }, branches: [
      ["slc","1168 E 2100 S","Sugar House"],
      ["central","7123 S 1300 E","Cottonwood Heights"],
      ["south","10210 S State St","Sandy"],
      ["south","4626 W Kestrel Range Rd","Riverton"],
      ["west","7113 S Plaza Center Dr","West Jordan"]]},
    { name: "Ulta Beauty", on: "select jumbo sizes", basis: "posted", ends: "2027-01-23", steps: { "2026-12-26": "Up to 40% off" }, branches: [
      ["slc","1202 Brickyard Rd","Salt Lake City"],
      ["central","900 E Fort Union Blvd","Midvale"],
      ["south","10409 S State St","Sandy"],
      ["south","4654 W Kestrel Range Rd","Riverton"],
      ["west","3579 S Constitution Blvd","West Valley City"],
      ["west","3736 W Center Park Dr","West Jordan"]]},
    { name: "Nordstrom", on: "designer clearance", basis: "posted", ends: "2027-01-03", steps: { "2026-12-26": "Up to 40% extra" }, branches: [
      ["slc","55 S West Temple","City Creek Center"],
      ["central","6191 S State St","Fashion Place, Murray"]]},
    { name: "Macy’s", on: "select styles in the New Year’s Sale", basis: "posted", ends: "2027-01-03", steps: { "2026-12-26": "20–60% off", "2027-01-01": "20–50% off" }, branches: [
      ["slc","21 S Main St","City Creek Center"],
      ["central","6117 S State St","Fashion Place, Murray"]]},
    { name: "Bath & Body Works", on: "Semi-Annual Sale", basis: "posted", ends: "2027-01-10", steps: { "2026-12-26": "Up to 75% off" }, branches: [
      ["slc","1400 S Foothill Dr","Salt Lake City"],
      ["central","6191 S State St","Fashion Place, Murray"],
      ["central","1094 E Fort Union Blvd","Midvale"],
      ["south","10450 S State St","Sandy"],
      ["south","175 E 12300 S","Draper"],
      ["south","11559 S Parkway Plaza Dr","South Jordan"],
      ["south","13253 S Teal Ridge Way","Riverton"],
      ["west","7085 S Plaza Center Dr","West Jordan"],
      ["west","3601 S 2700 W","Valley Fair Mall, West Valley City"]]},
    { name: "Victoria’s Secret", on: "Semi-Annual Sale", basis: "posted", ends: "", steps: { "2026-12-26": "Up to 60% off" }, branches: [
      ["central","6191 S State St","Fashion Place, Murray"],
      ["south","10450 S State St","Sandy"],
      ["west","3768 W Center Park Dr","West Jordan"]]},
    { name: "Zara", on: "winter sale", basis: "posted", ends: "", steps: { "2026-12-26": "Up to 50% off" }, branches: [
      ["central","6191 S State St","Fashion Place, Murray"]]}
  ]
};
