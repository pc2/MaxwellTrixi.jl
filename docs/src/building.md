# Building and publishing

## Local documentation

From the repository root:

```sh
julia --project=docs -e 'using Pkg; Pkg.instantiate()'
julia --threads=1 --project=docs docs/make.jl
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs/build
```

Open <http://127.0.0.1:8000>. The build checks docstrings, cross-references and
short doctests. It does not run the numerical test suite or simulations.

To include the animations, generate them first:

```sh
julia --project=utils/visualize -e 'using Pkg; Pkg.instantiate()'
julia --threads=1 --project=utils/visualize utils/visualize/make_all.jl --video
julia --threads=1 --project=docs docs/make.jl
```

Each example uses its committed PNG from `docs/figures/` unless a matching MP4
is present in `docs/videos/`. The build includes whichever is available.
PNG figures are committed; videos, documentation output and manifests are ignored.

## Extending the docs

- Edit the relevant page in `docs/src/`. To add a page, create a Markdown file
  there and add it to the `pages` list in `docs/make.jl`.
- Keep API definitions and formulas in their source docstrings, and include them
  with an `@docs` block. Use the surrounding prose for examples and explanations.
- Add a figure on its own line as `![Description](assets/figures/name.png)` and commit
  `docs/figures/name.png`, with `name` made of lowercase letters, digits and
  underscores. An optional `docs/videos/name.mp4` replaces it at build time. See
  [Figures and videos](@ref) for the rendering scripts.

Run the documentation build above to check the result.

## GitHub Actions and Pages

`.github/workflows/docs.yml` builds the documentation with committed figures on
pull requests and pushes to `main`, without running simulations. Pull requests
upload the site as an artifact; pushes to `main` also publish it with GitHub Pages.

To include videos, choose **Actions → Documentation → Run workflow** and enable
**Render and include all example videos** (`render_videos`). This runs the ten
visualization jobs, reusing cached videos when their inputs match, then builds
the site with those videos. Rendering uses Xvfb and software OpenGL and
does not need a GPU. Manual runs from `main` also publish the site. Subsequent
ordinary builds use figures again.

Enable **Settings → Pages → Build and deployment → Source: GitHub Actions** in
the repository once, then push the workflow and documentation sources.

## Cluster runs

Long simulations run on the Otus cluster through the GitLab mirror
`git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl` and its Slurm runner. The
cases are testsets in `test/test_hpc.jl`: full-resolution elixirs with the
reference checks of the test suite, selected by `TRIXI_TEST=hpc_<case>`, and
`HPC_VARIANT` for a thread count such as `t8` or `short`, both running a
short time span without the checks. Each run writes
`results/<case>/<variant>/`: `junit.xml` with one entry per check,
`metrics.txt` with the errors against the references and Trixi's performance
indicators in OpenMetrics format, and `data.csv` with the spectrum next to its
reference. Locally, from the repository root:

```sh
TRIXI_TEST=hpc_mie julia --project -e 'using Pkg; Pkg.test()'
```

The JUnit file comes from TestReports.jl inside the test process; the test
project pins it to its fix for Julia 1.13 until the 1.4.1 release.

The cluster tests pin each Julia thread to one core with [ThreadPinning.jl](https://github.com/carstenbauer/ThreadPinning.jl), since threads that move between cores distort the timings.
They take the cores from the affinity mask of the process, which holds the cores of the Slurm job.

The testset in `test/test_reference.jl` compares MaxwellTrixi with the solver [OpenSEMBA/dgtd](https://github.com/OpenSEMBA/dgtd) on the resonant cavity.
`TRIXI_TEST=reference_cavity` selects it, `HPC_VARIANT=p<polydeg>l<level>` sets the polynomial degree and the refinement level.
Both solvers read the mesh `3D_PEC.msh` of OpenSEMBA/dgtd and use upwind fluxes, the classical Runge-Kutta method with the same fixed step, and one thread.
The reference solver runs with one OpenMP thread on each core of the Julia threads.
The vector operations of the time integrators of MaxwellTrixi stay serial, since RecursiveArrayTools.jl broadcasts the solution arrays of `DGMulti` without threads.
In the pipeline each of these jobs takes a whole node, so that no other job disturbs the timings.
On level 0 they compute on identical elements, on finer levels each refines the mesh itself into the same number of elements.
The pipeline runs the degrees 2 and 3 on the levels 0 and 1, and degree 3 on level 2 with 1.6 million degrees of freedom.
Each solver runs three times and the fastest run counts, level 2 runs once and over a quarter of the time span.
OpenSEMBA/dgtd runs with its element-local operator `hesthaven`, and on level 0 also with its default operator `global`, whose assembled matrix is too large on finer levels.
MaxwellTrixi also runs with the time integrators CarpenterKennedy2N54, NDBLSRK144 and the error-based RDPK3SpFSAL49, which shows their cost at the same spatial accuracy.
Each integrator with a fixed step uses two thirds of its largest stable step, which the test takes from the spectral radius of the right-hand side.
`metrics.txt` holds one group of values per solver and time integrator, told apart by the labels `solver` and `integrator`.
`pid_seconds` is the wall time of the time loop per degree of freedom and right-hand side call, `time_per_dof_per_rhs_seconds` counts the right-hand side of MaxwellTrixi alone, and `probe_absolute_error` is the largest error against the exact mode at 64 points.
`HPC_VARIANT=p<polydeg>l<level>t<threads>` compares the thread scaling, both solvers then run the classical Runge-Kutta method alone with that many threads, which must match the threads of Julia.
OpenSEMBA/dgtd uses OpenMP threads in its element loop, and with more than one thread it runs on the device `omp`, which also threads the vector operations of its time integrator.
Its jumps across faces stay serial.
`hpc/install_opensemba.sh` builds it without the timer information of its release preset, which adds serial sums over the jumps and the result to every operator application.
It also patches the map of boundary faces, without which a rank whose part of the mesh has no boundary faces aborts.
`HPC_VARIANT=p<polydeg>l<level>t<threads>mpi` runs OpenSEMBA/dgtd on one MPI rank per core of the Julia threads instead, each rank on its own part of the mesh.
The `mpirun` of the OpenMPI that it is linked against starts the ranks, and the statistics add up the elements, degrees of freedom and memory of all ranks.
`pid_seconds` and `time_per_dof_per_rhs_seconds` count core seconds, the wall time times the threads.
The family `reference_threads` runs degree 3 on level 2 with 1 to 96 threads, the cores of one socket, and the family `reference_mpi` runs it on as many MPI ranks.
`hpc/install_opensemba.sh <prefix>` builds the reference solver and `OPENSEMBA_DGTD` names its executable, without it only MaxwellTrixi runs.

```sh
OPENSEMBA_DGTD=<prefix>/bin/opensemba_dgtd TRIXI_TEST=reference_cavity HPC_VARIANT=p2l0 julia --project -e 'using Pkg; Pkg.test()'
```

`.gitlab-ci.yml` runs `prepare`, which fills the Julia depot, builds the
MPI wrapper and downloads the meshes, then one Slurm job per case.
For the families `reference`, `reference_threads` and `reference_mpi` it also builds the reference solver into `CI_DEPOT_ROOT`.
`FAMILIES` selects `validation`, `scaling`, `reference`, `reference_threads` and `reference_mpi`, joined by `+`. `SCHEDULER_BASE` carries the
account, partition and memory, each job adds its walltime and cores. Pipelines run only when started
from GitHub or from the GitLab UI, never on pushes to the mirror.
`CI_DEPOT_ROOT` in `.gitlab-ci.yml` names the directory on the parallel file system that holds the Julia depot, the MPI wrapper and the reference solver.

**Actions → HPC → Run workflow** starts the pipeline through the reusable workflow [pc2/hpc-cb-workflow](https://github.com/pc2/hpc-cb-workflow), which `.github/workflows/hpc.yml` pins to a reviewed commit.
It force pushes the commit to the same branch of the GitLab project, triggers the pipeline with the chosen families and waits for it.
`.gitlab-ci.yml` accepts a trigger only when `EXPECTED_COMMIT_SHA` names the commit GitLab runs, so a later push to the same branch cannot run in its place.
After 5.5 hours, the limit of a GitHub job, the workflow continues in a new run of itself, for at most seven days.
While waiting it keeps one check run per GitLab job on the commit up to date, plus one for the pipeline with the job table, so the Checks tab shows the Slurm jobs live.
When the pipeline has finished, the run uploads the job artifacts.

A successful case job converts its `metrics.txt` with `ci/benchmark.sh` into the JSON of [github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark), one entry per case, variant and quantity, and writes it to `hpc-benchmarks/<suite>/<case>_<variant>.json`.
The workflow joins these parts into the suites `HPC validation`, the reference errors and performance indicators of the full cases, `HPC scaling`, the indicators of the timing variants, `HPC reference`, the indicators and errors of both solvers on the cavity, `HPC reference threads`, the same on 1 to 96 threads, and `HPC reference mpi`, the same with OpenSEMBA/dgtd on MPI ranks.
A run on `main` appends them to `bench/data.js` on the branch `hpc-results` and then rebuilds the documentation, which copies that directory into the site.
The page [Validation and performance](@ref) draws its charts from `bench/data.js`, `docs/src/assets/hpc.js` reads it in the browser, and the action's own dashboard stays available under `bench/`.
Every quantity is compared with its latest value on `main`, `.github/hpc-benchmark.yml` sets the thresholds.
An increase beyond 115% is reported as a warning, beyond 150% it fails the run.
A failed case job contributes no part, so its quantities fail the comparison.

A pull request, also one from a fork, is tested by a comment `/hpc <commit>` with the full hash of a reviewed commit of the pull request.
Several commits may follow, and `families=scaling` or `families=validation+scaling` selects other families.
The workflow pushes each commit to the GitLab branch `hpc-pr-<number>-<commit>` and runs the pipeline there, these branches stay on GitLab until pruned.
Later pushes need a new comment, since only the named commits run.
Only users whose role on the repository is listed in the GitHub variable `HPC_COMMAND_ROLES`, `admin maintain` by default, can start it, since the cluster runs the pull request's code under the account of the runner.
Results appear as check runs on the commit, a comment on the pull request and one `HPC benchmark / <suite>` check per suite, nothing is appended to the history.

A weekly run is prepared but disabled, the `schedule` block in `.github/workflows/hpc.yml` is commented out.
Enabling it runs the `validation` family on `main` every Monday at 03:00 UTC.
GitHub suspends scheduled workflows after 60 days without activity in the repository and shows a notice to re-enable them.

### Setup

On the GitLab project, once:

1. **Settings → Repository → Mirroring repositories**: remove the pull mirror, the workflow pushes the commits itself.
2. **Settings → Access tokens**: add a token with role Developer and the scopes `read_api` and `write_repository`.
   It pushes the commits, polls the pipeline and downloads the artifacts.
3. **Settings → Repository → Protected branches**: allow the token to push and force push `main`.
4. **Settings → CI/CD → Pipeline trigger tokens**: add a token.
   It can only start pipelines.
5. Note the project ID from the project overview page (three circles in the top right).

On GitHub, from the repository, each `gh secret set` prompts for its value:

```sh
gh secret set GITLAB_TOKEN
gh secret set GITLAB_TRIGGER_TOKEN
gh variable set GITLAB_PROJECT_ID --body <id>
```

`GITLAB_HOSTNAME` defaults to `git.uni-paderborn.de` and can be overridden as a variable.
Nothing GitHub-related is stored on GitLab.

MPI on the cluster goes through MPItrampoline: `prepare` builds MPIwrapper
against the OpenMPI of the Julia module into `CI_DEPOT_ROOT`, and
`hpc/preferences/Project.toml`, placed on `JULIA_LOAD_PATH` ahead of the
module, points MPIPreferences at MPItrampoline. MPI.jl, HDF5.jl, P4est.jl
and T8code.jl then all forward to the system OpenMPI with its network
stack, and no bundled OpenMPI is loaded. Without this, the module's own
system-MPI setting makes HDF5_jll load a second, bundled OpenMPI with the
same library names, which fails on Otus. `hpc/probe_mpi.sh` and
`hpc/probe_mpitrampoline.sh` are the diagnostics that established this.

To run the cluster side alone, start a pipeline under **Build → Pipelines → New pipeline** with the variable `FAMILIES`.
The full loop from GitHub:

```sh
gh workflow run hpc.yml -f families=validation
gh run watch
```
