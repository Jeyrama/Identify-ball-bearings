/*
What you know about the bearings:
  'deluxe' ball-bearings weigh exactly 11 grams
  'normal' ball-bearings weigh exactly 10 grams
  Besides weight, both kinds of ball-bearings are identical
  There are (effectively) infinite bearings in each box
  Each box contains exclusively one type of bearing (either regular, or 'deluxe')

To help you identify the right box, you also have access to a Super Scale™ which will tell you the exact weight of anything you give it. 
Unfortunately, getting it ready for each measurement takes a long time, so you only have time to use it once!

Task:
  Write a function which accepts two arguments:
  bearings: A list of the bearing types contained in each 'box'. (length between 1 and 200 inclusive)
  weigh: a function which accepts any number of arguments, returning the total weight of all. Can only be used once!
  Your function should identify and return the single 'deluxe' bearing sample from bearings.

Example:
  function identifyBB(bearings, weigh) {
    const [a, b, c] = bearings;
    if ( weigh(a, b) == 20 )
      // bearings 'a' and 'b' must both be 10, so 'c' must be deluxe
      return c;
    else if ( weigh(a) == 10 ) // Error: weigh has already been used!
      return b;
    else
      return a;
  }
*/


// Solution

const identifyBB = (bearings, weigh) => {
  const boxes = bearings.length;
  const scales = bearings.reduce((scales, bearing, idx) =>
                   scales.concat(Array(idx).fill(bearings[idx])), []);
  const deluxeIdx = weigh(...scales) - boxes * (boxes - 1) * 5;
  return bearings[deluxeIdx];
}

// or

function identifyBB(bearings, weigh) {
  const samples = bearings.map((box, index) => {
      const count = index + 1;
      return Array(count).fill(box);
  }).flat();

  const totalWeight = weigh(...samples);
  const expectedWeight = samples.length * 10;
  const deluxeCount = totalWeight - expectedWeight;
  const deluxeIndex = deluxeCount - 1;

  return bearings[deluxeIndex];
}