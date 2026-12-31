export function comparison(rows) {
  let complete = 0, invalid = false;
  const sums = [0,0,0,0];
  for (const row of rows) {
    if (row.every(s => s === "")) continue;
    if (row.length !== 4 || !row.every((value,i) =>
      /^[0-9]{1,6}$/.test(value) && (i >= 2 || Number(value) > 0))) {
      invalid = true;
      continue;
    }
    complete++;
    row.forEach((value,i) => { sums[i] += Number(value); });
  }
  if (invalid || !complete) return { invalid, complete };
  const [before,after,oldErrors,newErrors] = sums;
  return { invalid, complete, sums, seconds: before-after, errors: oldErrors-newErrors };
}
