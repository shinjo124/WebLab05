// Illustrative records for the evidence grid.
export const evidenceSeed = Array.from({ length: 12 }, (_, index) => {
  const tag = index < 6 ? 'Himass' : 'TanVuu';
  const number = index % 6 + 1;
  return { _id: `seed-${index + 1}`, tag, title: `${tag} clip ${number}` };
});
