// Updated each morning through January 7, 2027 by a scheduled sales check. Update test: Dec 25, 10:50 PM.
// Edit store details here. Each location is one line:
//   ["area", "street address", "city", "opens", "closes"],
// Write times like "9:00 AM" and "9:00 PM". For an all-day store, write "24 hours" for both.
// Areas: slc, central, south, west (their names are just below).
// Sales: each date in "steps" is the day that discount starts. It holds until the next date.
//   on: what the discount covers.  ends: last day of the sale, or "" if the store gave none.
//   basis: "posted" if the store announced it, "expected" if it is based on past years.
window.SITE = {
  checked: "2026-12-25", // the day the sales were last looked up
  firstDay: "2026-12-26", lastDay: "2027-01-07",
  areas: { all: "All of the county", slc: "Salt Lake City", central: "Murray, Midvale & Holladay", south: "Sandy, Draper, South Jordan & Riverton", west: "West Valley, Taylorsville & West Jordan" },
  stores: [
    { name: "Walmart", on: "holiday items", basis: "expected", ends: "", steps: { "2026-12-26": "50% off", "2026-12-29": "75% off", "2027-01-04": "90% off" }, branches: [
      ["slc","350 Hope Ave","Salt Lake City","6:00 AM","11:00 PM"],
      ["slc","2705 E Parleys Way","Salt Lake City","6:00 AM","11:00 PM"],
      ["central","4627 S 900 E","Millcreek area","6:00 AM","11:00 PM"],
      ["central","7250 Union Park Ave","Midvale","6:00 AM","11:00 PM"],
      ["south","9151 Quarry Bend Dr","Sandy","6:00 AM","11:00 PM"],
      ["south","1360 E Draper Pkwy","Draper, Neighborhood Market","6:00 AM","11:00 PM"],
      ["south","11328 S Jordan Gateway","South Jordan","6:00 AM","11:00 PM"],
      ["south","3590 W South Jordan Pkwy","South Jordan","6:00 AM","11:00 PM"],
      ["south","13502 S Hamilton View Rd","Riverton","6:00 AM","11:00 PM"],
      ["south","1202 W 12600 S","Riverton, Neighborhood Market","6:00 AM","11:00 PM"],
      ["south","5056 W 13400 S","Herriman, Neighborhood Market","6:00 AM","11:00 PM"],
      ["west","3180 S 5600 W","West Valley City","6:00 AM","11:00 PM"],
      ["west","5675 W 6200 S","West Valley City","6:00 AM","11:00 PM"],
      ["west","4570 S 4000 W","West Valley City, Neighborhood Market","6:00 AM","11:00 PM"],
      ["west","5469 S Redwood Rd","Taylorsville","6:00 AM","11:00 PM"],
      ["west","7671 S 3800 W","West Jordan","6:00 AM","11:00 PM"],
      ["west","3555 S 8400 W","Magna, Neighborhood Market","6:00 AM","11:00 PM"]]},
    { name: "The Home Depot", on: "holiday decor", basis: "expected", ends: "", steps: { "2026-12-26": "50–75% off" }, branches: [
      ["slc","328 W 2100 S","Salt Lake City","6:00 AM","10:00 PM"],
      ["slc","3398 Highland Dr","Salt Lake City","6:00 AM","10:00 PM"],
      ["central","1310 E Park Centre Dr","Cottonwood Heights area","6:00 AM","10:00 PM"],
      ["south","135 E 11400 S","Sandy","6:00 AM","10:00 PM"],
      ["south","9570 Highland Dr","Sandy","6:00 AM","9:00 PM"],
      ["south","3852 W 13400 S","Riverton","6:00 AM","10:00 PM"],
      ["west","4581 S 4000 W","West Valley City","6:00 AM","10:00 PM"],
      ["west","1538 W 9000 S","West Jordan","6:00 AM","10:00 PM"]]},
    { name: "Lowe’s", on: "holiday items, stock varies", basis: "expected", ends: "", steps: { "2026-12-26": "75–90% off" }, branches: [
      ["slc","1335 S 300 W","Salt Lake City","6:00 AM","9:00 PM"],
      ["central","469 W 4500 S","Murray","6:00 AM","9:00 PM"],
      ["south","9291 Quarry Bend Dr","Sandy","6:00 AM","9:00 PM"],
      ["south","12462 Creek Meadow Rd","Riverton","6:00 AM","9:00 PM"],
      ["west","4050 S 5600 W","West Valley City","6:00 AM","9:00 PM"],
      ["west","7456 S Plaza Center Dr","West Jordan","6:00 AM","9:00 PM"]]},
    { name: "Target", on: "holiday items, less on holiday food", basis: "expected", ends: "", steps: { "2026-12-26": "50% off", "2027-01-04": "70% off", "2027-01-07": "Up to 90% off" }, branches: [
      ["slc","1110 S 300 W","Salt Lake City","7:00 AM","10:00 PM"],
      ["slc","2236 S 1300 E","Sugar House","8:00 AM","10:00 PM"],
      ["central","7025 Park Centre Dr","Cottonwood Heights area","7:00 AM","10:00 PM"],
      ["south","10130 S State St","Sandy","7:00 AM","10:00 PM"],
      ["south","11525 S Parkway Plaza Dr","South Jordan","8:00 AM","10:00 PM"],
      ["west","5800 S Redwood Rd","Taylorsville","7:00 AM","10:00 PM"],
      ["west","5518 W High Market Dr","West Valley City","8:00 AM","10:00 PM"],
      ["west","7779 S Jordan Landing Blvd","West Jordan","8:00 AM","10:00 PM"]]},
    { name: "Walgreens", on: "holiday items", basis: "expected", ends: "", steps: { "2026-12-26": "50% off", "2027-01-06": "Up to 80% off" }, branches: [
      ["slc","3250 S 700 E","Salt Lake City","7:00 AM","10:00 PM"],
      ["slc","3291 S Highland Dr","Salt Lake City","7:00 AM","11:00 PM"],
      ["slc","531 E 400 S","Salt Lake City","8:00 AM","10:00 PM"],
      ["slc","909 E 2100 S","Sugar House","8:00 AM","10:00 PM"],
      ["slc","2332 E 2100 S","Salt Lake City","8:00 AM","9:00 PM"],
      ["slc","72 S Main St","Downtown Salt Lake City","9:00 AM","9:00 PM"],
      ["central","4714 S Holladay Blvd","Holladay","7:00 AM","10:00 PM"],
      ["central","5540 S 900 E","Murray area","7:00 AM","11:00 PM"],
      ["central","7227 S State St","Midvale","7:00 AM","11:00 PM"],
      ["central","2330 E Fort Union Blvd","Cottonwood Heights","7:00 AM","10:00 PM"],
      ["central","4515 S 900 E","Millcreek area","8:00 AM","10:00 PM"],
      ["south","2090 E 9400 S","Sandy","7:00 AM","10:00 PM"],
      ["south","9426 S 700 E","Sandy","8:00 AM","10:00 PM"],
      ["south","1311 E Draper Pkwy","Draper","7:00 AM","11:00 PM"],
      ["south","176 E 13800 S","Draper","7:00 AM","10:00 PM"],
      ["south","5627 W 13400 S","Herriman","7:00 AM","10:00 PM"],
      ["south","10429 S Redwood Rd","South Jordan","8:00 AM","9:00 PM"],
      ["south","12623 S Redwood Rd","Riverton","8:00 AM","10:00 PM"],
      ["west","7794 S Redwood Rd","West Jordan","24 hours","24 hours"],
      ["west","3863 W 9000 S","West Jordan","8:00 AM","10:00 PM"],
      ["west","4668 S Redwood Rd","Taylorsville","8:00 AM","10:00 PM"],
      ["west","4040 W 5415 S","Kearns area","8:00 AM","12:00 AM"],
      ["west","5586 W 6200 S","Kearns","8:00 AM","10:00 PM"],
      ["west","5630 W 4100 S","West Valley City","8:00 AM","10:00 PM"]]},
    { name: "CVS", on: "holiday items, may start as late as Dec 29", basis: "expected", ends: "", steps: { "2026-12-26": "50% off", "2027-01-07": "75% off" }, branches: [
      ["slc","1269 E 2100 S","Sugar House","7:00 AM","12:00 AM"],
      ["south","11385 S 700 E","Sandy","7:00 AM","10:00 PM"],
      ["south","667 E 9000 S","Sandy","8:00 AM","10:00 PM"],
      ["south","11506 S 4000 W","South Jordan","7:00 AM","11:00 PM"],
      ["south","4968 W 13400 S","Herriman","8:00 AM","10:00 PM"],
      ["west","3148 W 3500 S","West Valley City","24 hours","24 hours"],
      ["west","5557 W 4100 S","West Valley City","7:00 AM","10:00 PM"],
      ["west","7777 S Redwood Rd","West Jordan","7:00 AM","12:00 AM"],
      ["west","4082 S Redwood Rd","Taylorsville area","8:00 AM","10:00 PM"]]},
    { name: "Hobby Lobby", on: "holiday items", basis: "expected", ends: "", steps: { "2026-12-26": "60% off", "2026-12-30": "80% off", "2027-01-02": "90% off" }, note: "Closed Sunday", branches: [
      ["south","9347 Quarry Bend Dr","Sandy","9:00 AM","8:00 PM"],
      ["south","11681 S Parkway Plaza Dr","South Jordan","9:00 AM","8:00 PM"],
      ["west","3601 S 2700 W","West Valley City","9:00 AM","8:00 PM"]]},
    { name: "Kohl’s", on: "after-Christmas clearance", basis: "expected", ends: "", steps: { "2026-12-26": "30–70% off", "2027-01-01": "70% off" }, branches: [
      ["slc","1154 Brickyard Rd","Salt Lake City","9:00 AM","9:00 PM"],
      ["south","147 E 12300 S","Draper","9:00 AM","9:00 PM"],
      ["west","3031 S 5600 W","West Valley City","9:00 AM","9:00 PM"],
      ["west","7292 S Plaza Center Dr","West Jordan","9:00 AM","9:00 PM"]]},
    { name: "Michaels", on: "holiday items", basis: "expected", ends: "", steps: { "2026-12-26": "70% off" }, branches: [
      ["slc","2236 S 1300 E","Sugar House","9:00 AM","9:00 PM"],
      ["central","1128 E Fort Union Blvd","Midvale","9:00 AM","9:00 PM"],
      ["south","215 E 12300 S","Draper","9:00 AM","9:00 PM"],
      ["south","13282 S Kestrel Range Rd","Riverton","9:00 AM","9:00 PM"],
      ["west","3061 S 5600 W","West Valley City","9:00 AM","9:00 PM"],
      ["west","7668 S Campus View Dr","West Jordan","9:00 AM","9:00 PM"]]},
    { name: "Best Buy", on: "Year-End Sale on TVs, computers and more", basis: "posted", ends: "2026-12-31", steps: { "2026-12-26": "Prices vary" }, branches: [
      ["slc","261 W 2100 S","Salt Lake City","9:00 AM","10:00 PM"],
      ["south","35 E 11400 S","Sandy","9:00 AM","10:00 PM"],
      ["west","7643 S Jordan Landing Blvd","West Jordan","9:00 AM","10:00 PM"]]},
    { name: "Old Navy", on: "storewide sale", basis: "posted", ends: "", steps: { "2026-12-26": "Up to 75% off" }, branches: [
      ["slc","1168 E 2100 S","Sugar House","9:00 AM","9:00 PM"],
      ["central","7123 S 1300 E","Cottonwood Heights","9:00 AM","9:00 PM"],
      ["south","10210 S State St","Sandy","9:00 AM","9:00 PM"],
      ["south","4626 W Kestrel Range Rd","Riverton","9:00 AM","9:00 PM"],
      ["west","7113 S Plaza Center Dr","West Jordan","9:00 AM","9:00 PM"]]},
    { name: "Ulta Beauty", on: "select jumbo sizes", basis: "posted", ends: "", steps: { "2026-12-26": "Up to 40% off" }, branches: [
      ["slc","1202 Brickyard Rd","Salt Lake City","9:00 AM","9:00 PM"],
      ["central","900 E Fort Union Blvd","Midvale","9:00 AM","9:00 PM"],
      ["south","10409 S State St","Sandy","9:00 AM","9:00 PM"],
      ["south","4654 W Kestrel Range Rd","Riverton","9:00 AM","9:00 PM"],
      ["west","3579 S Constitution Blvd","West Valley City","9:00 AM","9:00 PM"],
      ["west","3736 W Center Park Dr","West Jordan","9:00 AM","9:00 PM"]]},
    { name: "Nordstrom", on: "designer clearance", basis: "posted", ends: "2027-01-03", steps: { "2026-12-26": "Up to 40% extra" }, branches: [
      ["slc","55 S West Temple","City Creek Center","9:00 AM","9:00 PM"],
      ["central","6191 S State St","Fashion Place, Murray","10:00 AM","9:00 PM"]]},
    { name: "Macy’s", on: "select styles", basis: "posted", ends: "2026-12-31", steps: { "2026-12-26": "20–60% off" }, branches: [
      ["slc","21 S Main St","City Creek Center","10:00 AM","9:00 PM"],
      ["central","6117 S State St","Fashion Place, Murray","10:00 AM","10:00 PM"]]},
    { name: "Bath & Body Works", on: "Semi-Annual Sale", basis: "expected", ends: "", steps: { "2026-12-26": "Up to 75% off" }, branches: [
      ["slc","1400 S Foothill Dr","Salt Lake City","10:00 AM","8:00 PM"],
      ["central","6191 S State St","Fashion Place, Murray","10:00 AM","9:00 PM"],
      ["central","1094 E Fort Union Blvd","Midvale","10:00 AM","8:00 PM"],
      ["south","10450 S State St","Sandy","10:00 AM","9:00 PM"],
      ["south","175 E 12300 S","Draper","10:00 AM","8:00 PM"],
      ["south","11559 S Parkway Plaza Dr","South Jordan","10:00 AM","9:00 PM"],
      ["south","13253 S Teal Ridge Way","Riverton","10:00 AM","9:00 PM"],
      ["west","7085 S Plaza Center Dr","West Jordan","10:00 AM","9:00 PM"],
      ["west","3601 S 2700 W","Valley Fair Mall, West Valley City","11:00 AM","9:00 PM"]]},
    { name: "Victoria’s Secret", on: "Semi-Annual Sale", basis: "posted", ends: "", steps: { "2026-12-26": "Up to 60% off" }, branches: [
      ["central","6191 S State St","Fashion Place, Murray","10:00 AM","9:00 PM"],
      ["south","10450 S State St","Sandy","10:00 AM","9:00 PM"],
      ["west","3768 W Center Park Dr","West Jordan","10:00 AM","9:00 PM"]]},
    { name: "Zara", on: "winter sale", basis: "posted", ends: "", steps: { "2026-12-26": "Prices vary" }, branches: [
      ["central","6191 S State St","Fashion Place, Murray","10:00 AM","9:00 PM"]]}
  ]
};
