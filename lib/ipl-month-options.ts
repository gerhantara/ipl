const REFERENCE_YEARS = [2026, 2027] as const;

export function getIplMonthOptions(loginYear: number = new Date().getFullYear()) {
  const years = loginYear === 2027 ? [2027, 2026] : REFERENCE_YEARS;

  return years.flatMap((year) =>
    Array.from({ length: 12 }, (_, monthIndex) => {
      const date = new Date(year, monthIndex, 1);
      const value = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
      const label = date.toLocaleDateString("id-ID", {
        month: "long",
        year: "numeric",
      });

      return { value, label };
    })
  );
}
