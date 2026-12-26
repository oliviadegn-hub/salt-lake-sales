// Second page: only Logan, Ogden and Salt Lake City.
// Loads after data.js and hours.js, and before app.js. Sales come from data.js, so one edit there updates both pages.
// Salt Lake City addresses also come from data.js (its "slc" area). Logan and Ogden addresses and hours are below.
// Hours use the same eight entries as hours.js: Dec 26, Dec 27, Dec 28-30, Dec 31, Jan 1, Jan 2, Jan 3, Jan 4-7
(() => {
  const every = h => Array(8).fill(h), D = window.SITE;
  const walmart = every("6:00 AM-11:00 PM");
  const depot = ["6:00 AM-10:00 PM", "7:00 AM-8:00 PM", "6:00 AM-10:00 PM", "6:00 AM-6:00 PM", "9:00 AM-8:00 PM", "6:00 AM-10:00 PM", "7:00 AM-8:00 PM", "6:00 AM-10:00 PM"];
  const lowes = ["6:00 AM-9:00 PM", "8:00 AM-8:00 PM", "6:00 AM-9:00 PM", "6:00 AM-6:00 PM", "9:00 AM-6:00 PM", "6:00 AM-9:00 PM", "8:00 AM-8:00 PM", "6:00 AM-9:00 PM"];
  const target = ["7:00 AM-10:00 PM", "7:00 AM-10:00 PM", "7:00 AM-10:00 PM", "7:00 AM-9:00 PM", "Open, hours vary", "7:00 AM-10:00 PM", "7:00 AM-10:00 PM", "7:00 AM-10:00 PM"];
  const walgreens = (usual, jan1) => every(usual).with(4, jan1);
  const hobby = ["9:00 AM-8:00 PM", "Closed", "9:00 AM-8:00 PM", "9:00 AM-5:30 PM", "9:00 AM-5:30 PM", "9:00 AM-8:00 PM", "Closed", "9:00 AM-8:00 PM"];
  const bestbuy = ["9:00 AM-10:00 PM", "9:00 AM-8:00 PM", "10:00 AM-9:00 PM", "10:00 AM-7:00 PM", "10:00 AM-8:00 PM", "10:00 AM-9:00 PM", "10:00 AM-8:00 PM", "10:00 AM-9:00 PM"];
  const oldnavy = ["9:00 AM-9:00 PM", "10:00 AM-7:00 PM", "10:00 AM-9:00 PM", "10:00 AM-6:00 PM", "10:00 AM-7:00 PM", "10:00 AM-9:00 PM", "10:00 AM-7:00 PM", "10:00 AM-9:00 PM"];
  const ulta = ["9:00 AM-9:00 PM", "10:00 AM-8:00 PM", "10:00 AM-9:00 PM", "9:00 AM-6:00 PM", "10:00 AM-6:00 PM", "9:00 AM-9:00 PM", "10:00 AM-7:00 PM", "10:00 AM-9:00 PM"];
  const newgate = ["10:00 AM-9:00 PM", "12:00 PM-6:00 PM", "11:00 AM-8:00 PM", "11:00 AM-6:00 PM", "12:00 PM-6:00 PM", "10:00 AM-9:00 PM", "12:00 PM-6:00 PM", "11:00 AM-8:00 PM"];

  // ["area", "street address", "city", hours]
  const more = {
    "Walmart": [["logan", "1150 S 100 W", "Logan", walmart], ["logan", "1550 N Main St", "North Logan", walmart], ["ogden", "1959 Wall Ave", "Ogden", walmart], ["ogden", "4848 S 900 W", "Riverdale", walmart], ["ogden", "534 N Harrisville Rd", "Harrisville", walmart], ["ogden", "1710 Skyline Dr", "South Ogden, Neighborhood Market", walmart]],
    "The Home Depot": [["logan", "130 E 1250 N", "Logan", depot], ["ogden", "984 Wall Ave", "Ogden", depot], ["ogden", "999 W Riverdale Rd", "Riverdale", depot]],
    "Lowe’s": [["logan", "313 E 1400 N", "Logan", lowes], ["ogden", "344 N Washington Blvd", "Ogden", lowes], ["ogden", "4155 Riverdale Rd", "Riverdale", lowes]],
    "Target": [["logan", "1350 N Main St", "Logan", target], ["ogden", "1135 W Riverdale Rd", "Riverdale", target]],
    "Walgreens": [["logan", "999 N Main St", "Logan", walgreens("7:00 AM-10:00 PM", "8:00 AM-6:00 PM")], ["ogden", "1208 Washington Blvd", "Ogden", every("7:00 AM-10:00 PM")], ["ogden", "255 36th St", "South Ogden", walgreens("9:00 AM-9:00 PM", "9:00 AM-6:00 PM")], ["ogden", "6016 S 1550 E", "South Ogden", walgreens("8:00 AM-10:00 PM", "8:00 AM-6:00 PM")], ["ogden", "2555 N 400 E", "North Ogden", walgreens("7:00 AM-10:00 PM", "8:00 AM-6:00 PM")]],
    "CVS": [["ogden", "4240 Harrison Blvd", "Ogden", every("24 hours")]],
    "Hobby Lobby": [["logan", "1575 N Main St", "Logan", hobby], ["ogden", "801 W Riverdale Rd", "Riverdale", hobby]],
    "Kohl’s": [["logan", "1660 N Main St", "Logan", ["9:00 AM-9:00 PM", "10:00 AM-8:00 PM", "9:00 AM-9:00 PM", "9:00 AM-7:00 PM", "10:00 AM-8:00 PM", "9:00 AM-9:00 PM", "10:00 AM-8:00 PM", "9:00 AM-9:00 PM"]]],
    "Michaels": [["ogden", "4125 Riverdale Rd", "Riverdale", ["9:00 AM-9:00 PM", "10:00 AM-7:00 PM", "9:00 AM-9:00 PM", "9:00 AM-6:00 PM", "9:00 AM-7:00 PM", "9:00 AM-9:00 PM", "10:00 AM-7:00 PM", "9:00 AM-9:00 PM"]]],
    "Best Buy": [["logan", "1475 N Main St", "Logan", bestbuy], ["ogden", "1093 W Riverdale Rd", "Riverdale", bestbuy]],
    "Old Navy": [["logan", "1050 N Main St", "Logan", oldnavy], ["ogden", "4125 Riverdale Rd", "Riverdale", oldnavy]],
    "Ulta Beauty": [["logan", "49 E 400 N", "Logan", ulta], ["ogden", "4249 Riverdale Rd", "Riverdale", ulta]],
    "Bath & Body Works": [["logan", "43 E 400 N", "Logan", ["10:00 AM-8:00 PM", "11:00 AM-6:00 PM", "10:00 AM-8:00 PM", "Open, hours vary", "Open, hours vary", "10:00 AM-8:00 PM", "11:00 AM-6:00 PM", "10:00 AM-8:00 PM"]], ["ogden", "3651 Wall Ave", "Newgate Mall, Ogden", newgate], ["ogden", "4205 Riverdale Rd", "Riverdale", ["10:00 AM-9:00 PM", "11:00 AM-6:00 PM", "10:00 AM-9:00 PM", "10:00 AM-6:00 PM", "Open, hours vary", "10:00 AM-9:00 PM", "11:00 AM-6:00 PM", "10:00 AM-8:00 PM"]]],
    "Victoria’s Secret": [["ogden", "3651 Wall Ave", "Newgate Mall, Ogden", ["10:00 AM-9:00 PM", "10:00 AM-6:00 PM", "10:00 AM-10:00 PM", "8:00 AM-4:00 PM", "Open, hours vary", "10:00 AM-9:00 PM", "12:00 PM-6:00 PM", "11:00 AM-8:00 PM"]]]
  };
  HOURS["Newgate Mall|3651 Wall Ave"] = newgate;
  D.region = "UT"; // map links search each address with its own city
  D.areas = { all: "All three cities", logan: "Logan", ogden: "Ogden", slc: "Salt Lake City" };
  D.stores.forEach(s => {
    const near = more[s.name] || [];
    near.forEach(b => { HOURS[s.name + "|" + b[1]] = b[3]; });
    s.branches = [...near, ...s.branches.filter(b => b[0] === "slc")];
  });
  D.stores = D.stores.filter(s => s.branches.length); // a chain with no store in these cities is left out
})();
