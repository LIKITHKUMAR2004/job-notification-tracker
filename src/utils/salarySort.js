/**
 * Extract a numeric value from salaryRange for sorting (e.g. "6–10 LPA" -> 6, "₹40k–₹60k" -> 40).
 */
export function extractSalaryNumber(salaryRange) {
  if (!salaryRange || typeof salaryRange !== 'string') return 0;
  const s = salaryRange.trim();
  const lpaMatch = s.match(/(\d+)\s*[–\-]\s*(\d+)\s*LPA/i) || s.match(/(\d+)\s*LPA/i);
  if (lpaMatch) return lpaMatch[1] ? Number(lpaMatch[1]) : Number(lpaMatch[2]) || 0;
  const kMatch = s.match(/₹?\s*(\d+)k/i);
  if (kMatch) return Number(kMatch[1]);
  const numMatch = s.match(/(\d+)/);
  return numMatch ? Number(numMatch[1]) : 0;
}
