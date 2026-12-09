#!/usr/bin/env bash
# Converts the metrics.txt of one case job into a measurement file of github-action-benchmark in the format customSmallerIsBetter.
# Each measurement is named "<case>/<variant> <quantity>", its extra text holds the threads, the test status and the pipeline, which docs/src/assets/hpc.js reads.
# Metrics with the labels solver and integrator, as the reference case writes them, form one group per combination, named "<case>/<variant> <solver> <integrator> <quantity>".
# Metrics are OpenMetrics lines "<prefix>_<name>{k="v",...} <value>".
# Needs jq.
#
#   ci/benchmark.sh <case dir>/metrics.txt > measurements.json
set -euo pipefail

metrics=${1:?usage: ci/benchmark.sh <case dir>/metrics.txt}
junit=$(dirname "$metrics")/junit.xml
CHECK_PATTERN='_(relative_error|absolute_error|fraction|plus_reflectance)$'

status=unknown
if [ -f "$junit" ]; then
    failures=$(grep -oE '(failures|errors)="[0-9]+"' "$junit" | grep -oE '[0-9]+' | awk '{ sum += $1 } END { print sum + 0 }')
    if [ "$failures" -eq 0 ]; then status=pass; else status=fail; fi
fi

sed -nE 's/^[A-Za-z0-9]+_([A-Za-z0-9_]+)\{([^}]*)\} (.*)$/\1\t\2\t\3/p' "$metrics" | jq -R -s \
    --arg check "$CHECK_PATTERN" --arg status "$status" --arg url "${CI_PIPELINE_URL:-}" '
    split("\n") | map(select(length > 0) | split("\t")
        | {name: .[0], value: (.[2] | tonumber),
           labels: (.[1] | [scan("([a-z_]+)=\"([^\"]*)\"")] | map({(.[0]): .[1]}) | add)})
    | group_by([.labels.solver // "", .labels.integrator // ""])
    | map({labels: .[0].labels, metrics: (map({(.name): .value}) | add)}
        | ([.labels.case + "/" + .labels.variant, .labels.solver, .labels.integrator] | map(select(. != null)) | join(" ")) as $prefix
        | ("threads=" + .labels.threads + ", status=" + $status + ", " + $url) as $extra
        | [ (if .metrics.pid_seconds then {name: ($prefix + " PID"), unit: "s", value: .metrics.pid_seconds, extra: $extra} else empty end),
            (if .metrics.time_per_dof_per_rhs_seconds then {name: ($prefix + " time per DOF per rhs"), unit: "s", value: .metrics.time_per_dof_per_rhs_seconds, extra: $extra} else empty end),
            (.metrics | to_entries[] | select(.key | test($check))
             | {name: ($prefix + " " + (.key | sub("_(relative|absolute)_error$"; "") | gsub("_"; " "))),
                unit: (if (.key | test("relative")) then "relative error" elif (.key | test("absolute")) then "absolute error" else "ratio" end),
                value: .value, extra: $extra}) ])
    | add'
