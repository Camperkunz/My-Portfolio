/** "Diana Voloshina — Wedding Planner" -> name and kind, so they can be styled apart. */
export const splitProjectTitle = (title: string) => {
  const [name, ...rest] = title.split(" — ");
  return { name, kind: rest.join(" — ") };
};
