#!/usr/bin/env bash
# Builds OpenSEMBA/dgtd, the reference solver of test/test_reference.jl, into <prefix>/bin.
# The solver cannot be built without MPI, so it is linked against the loaded OpenMPI module, whose mpirun starts its ranks.
# HYPRE and nlohmann/json are built along, since Otus has no modules for them.
# Skipped when <prefix> already holds a build of these versions.
#
#   hpc/install_opensemba.sh <prefix>
set -euo pipefail

prefix=${1:?usage: install_opensemba.sh <prefix>}
# OpenSEMBA/dgtd has no releases, this is its main branch of 2026-11-27.
commit=${OPENSEMBA_COMMIT:-2e8d8d137169245991e66f4cd497a45ebdc39057}
hypre=v2.31.0
hypre_sha256=9a7916e2ac6615399de5010eb39c604417bb3ea3109ac90e199c5c63b0cb4334
json=v3.11.3
json_sha256=d6c65aca6b1ed68e7a182f4757257b107ae403032760ed6ef121c9d55e81757d
# login and compute nodes are AMD EPYC 9655, the Julia jobs use the same target
flags=${OPENSEMBA_FLAGS:--march=znver5}
openmpi=${EBROOTOPENMPI:?load an OpenMPI module first}
toolchain=${EBVERSIONGCCCORE:?load a GCC toolchain first}
marker="$prefix/VERSION"
# test/test_reference.jl reads the commit from the first word and the OpenMPI installation from the last
wanted="$commit hypre-$hypre json-$json $flags timers-off bdr-map $openmpi"

if [ -f "$marker" ] && [ "$(cat "$marker")" = "$wanted" ] && [ -x "$prefix/bin/opensemba_dgtd" ]; then
    echo "OpenSEMBA/dgtd $commit for $openmpi is in $prefix"
    exit 0
fi

modules=()
for name in CMake Eigen GSL METIS; do
    module=$({ module avail -t "$name"; find_module "$name"; } 2>&1 | grep -oE "[A-Za-z0-9_]+/$name/[^ :]*GCC(core)?-$toolchain[^ :]*" | head -n 1 || true)
    [ -n "$module" ] || { echo "no $name module for GCC $toolchain"; exit 1; }
    modules+=("$module")
done

build="$prefix/build"
rm -rf "$build" "$prefix/bin" "$marker"
mkdir -p "$build/tmp"
# CMake's module adds libraries that break Julia's package manager, so the modules are loaded in a subshell only.
(
    module load "${modules[@]}"
    # compiler temporaries stay below the prefix
    export TMPDIR="$build/tmp"
    jobs=${SLURM_CPUS_PER_TASK:-16}
    dependencies="$build/dependencies"
    cd "$build"

    curl -fsSL -o json.tar.xz "https://github.com/nlohmann/json/releases/download/$json/json.tar.xz"
    echo "$json_sha256  json.tar.xz" | sha256sum --check --quiet
    tar -xf json.tar.xz
    cmake -S json -B json-build -DJSON_BuildTests=OFF -DCMAKE_INSTALL_PREFIX="$dependencies"
    cmake --install json-build

    curl -fsSL -o hypre.tar.gz "https://github.com/hypre-space/hypre/archive/refs/tags/$hypre.tar.gz"
    echo "$hypre_sha256  hypre.tar.gz" | sha256sum --check --quiet
    mkdir hypre
    tar -xf hypre.tar.gz -C hypre --strip-components 1
    cmake -S hypre/src -B hypre-build -DCMAKE_BUILD_TYPE=Release -DCMAKE_C_FLAGS="$flags" \
        -DCMAKE_INSTALL_PREFIX="$dependencies"
    cmake --build hypre-build --parallel "$jobs"
    cmake --install hypre-build

    git init --quiet dgtd
    git -C dgtd fetch --quiet --depth 1 https://github.com/OpenSEMBA/dgtd.git "$commit"
    git -C dgtd checkout --quiet FETCH_HEAD
    # the MFEM submodule is registered with an SSH address
    git -C dgtd -c url."https://github.com/".insteadOf="git@github.com:" \
        submodule update --quiet --init --depth 1 external/mfem-geg
    # the unit tests need GoogleTest and cannot be switched off
    sed -i '/^add_subdirectory(test\/)$/d' dgtd/CMakeLists.txt
    # A rank whose part of the mesh has no boundary faces gets no entry for them in this map, and the solver aborts with map::at.
    connectivity=dgtd/src/evolution/HesthavenEvolutionMethods.cpp
    sed -i 's/^\(\s*\)std::map<bool, std::vector<BdrElementId>> res;$/&\n\1res[false];/' "$connectivity"
    grep -q '^\s*res\[false\];$' "$connectivity"
    # GSL, METIS and the compiler runtime are shared libraries of modules that the jobs do not load
    rpath="-Wl,-rpath,$EBROOTGSL/lib -Wl,-rpath,$EBROOTMETIS/lib -Wl,-rpath,$EBROOTGCCCORE/lib64"
    # The timer information, which the release preset of OpenSEMBA/dgtd enables, adds serial sums over the face jumps and the result to every operator application.
    cmake -S dgtd -B dgtd-build -DCMAKE_BUILD_TYPE=Release \
        -DSEMBA_DGTD_ENABLE_MPI=ON -DSEMBA_DGTD_ENABLE_OPENMP=ON -DSEMBA_DGTD_ENABLE_TIMER_INFORMATION=OFF \
        -DMFEM_USE_MPI=ON -DMFEM_USE_OPENMP=ON -DMFEM_USE_METIS=ON -DMFEM_USE_METIS_5=ON \
        -DMETIS_DIR="$EBROOTMETIS" -DHYPRE_DIR="$dependencies" -DCMAKE_PREFIX_PATH="$dependencies" \
        -DMFEM_ENABLE_TESTING=OFF -DMFEM_ENABLE_EXAMPLES=OFF -DMFEM_ENABLE_MINIAPPS=OFF \
        -DCMAKE_C_FLAGS="$flags" -DCMAKE_CXX_FLAGS="$flags" -DCMAKE_EXE_LINKER_FLAGS="$rpath"
    cmake --build dgtd-build --target opensemba_dgtd --parallel "$jobs"
)
mkdir -p "$prefix/bin"
cp "$build/dgtd-build/bin/opensemba_dgtd" "$prefix/bin/"
rm -rf "$build"
echo "$wanted" > "$marker"
echo "OpenSEMBA/dgtd $commit built against $openmpi into $prefix"
