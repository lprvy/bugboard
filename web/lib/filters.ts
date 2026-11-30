import { SEVERITIES, STATUSES } from "./api.ts";

export interface Filters {
  status: string;
  severity: string;
  q: string;
}

type Param = string | string[] | undefined;

const first = (value: Param) => (Array.isArray(value) ? value[0] : value) ?? "";
const oneOf = (allowed: readonly string[], value: Param) => {
  const v = first(value);
  return allowed.includes(v) ? v : "";
};

/**
 * Turns the board's URL query into filters the API accepts. A hand-edited or stale link such as
 * ?status=banana would otherwise get a 400 from the API; an unknown value now just means "any".
 */
export function cleanFilters(params: { status?: Param; severity?: Param; q?: Param }): Filters {
  return {
    status: oneOf(STATUSES, params.status),
    severity: oneOf(SEVERITIES, params.severity),
    q: first(params.q).trim().slice(0, 100),
  };
}
