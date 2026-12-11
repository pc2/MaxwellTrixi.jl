window.BENCHMARK_DATA = {
  "lastUpdate": 1797029222865,
  "repoUrl": "https://github.com/pc2/MaxwellTrixi.jl",
  "entries": {
    "HPC validation": [
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "79c7ef92f37f050e867b9819b656ec2d233ea75d",
          "message": "use github-action-benchmark",
          "timestamp": "2026-10-21T07:05:42Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/79c7ef92f37f050e867b9819b656ec2d233ea75d"
        },
        "date": 1792574926018,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "dielectric_sphere/default PID",
            "value": 0.000020030941046367272,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "dielectric_sphere/default time per DOF per rhs",
            "value": 0.00001800548552412286,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie/default PID",
            "value": 0.000012018278027592357,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie/default time per DOF per rhs",
            "value": 0.000010027282705911094,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie/default scattering",
            "value": 0.01820039097823757,
            "unit": "relative error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie/default absorption fraction",
            "value": 0.02688432738256935,
            "unit": "ratio",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie_drude/default PID",
            "value": 0.00002217626509973628,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie_drude/default time per DOF per rhs",
            "value": 0.000018219780415180636,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie_drude/default extinction",
            "value": 0.02736804465207736,
            "unit": "relative error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie_drude/default absorption",
            "value": 0.10719147068715883,
            "unit": "relative error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "pec_sphere/default PID",
            "value": 0.00002625259239073538,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "pec_sphere/default time per DOF per rhs",
            "value": 0.00002477146780290585,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "slab/default PID",
            "value": 0.000021057958142442352,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "slab/default time per DOF per rhs",
            "value": 0.000018106150368637212,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "slab/default transmittance",
            "value": 0.003096097746362103,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "slab/default reflectance",
            "value": 0.0001936811346098799,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "slab_dispersive/default PID",
            "value": 0.00005896782447477059,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "slab_dispersive/default time per DOF per rhs",
            "value": 0.000049268317917838956,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "slab_dispersive/default transmittance",
            "value": 0.0003827266640420435,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "slab_dispersive/default reflectance",
            "value": 0.000615623587242653,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "slab_dispersive/default transmittance plus reflectance",
            "value": 0.6913849296088684,
            "unit": "ratio",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          }
        ]
      }
    ],
    "HPC scaling": [
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "79c7ef92f37f050e867b9819b656ec2d233ea75d",
          "message": "use github-action-benchmark",
          "timestamp": "2026-10-21T07:05:42Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/79c7ef92f37f050e867b9819b656ec2d233ea75d"
        },
        "date": 1792574927778,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "mie/t1 PID",
            "value": 3.2646511654629406e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie/t1 time per DOF per rhs",
            "value": 2.7621423268809246e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie/t16 PID",
            "value": 0.000007410802533423603,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie/t16 time per DOF per rhs",
            "value": 0.000006309642607294822,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie/t2 PID",
            "value": 7.193634733997237e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie/t2 time per DOF per rhs",
            "value": 6.030521161683484e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie/t4 PID",
            "value": 0.0000017117470030540204,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie/t4 time per DOF per rhs",
            "value": 0.0000014414592568055617,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie/t8 PID",
            "value": 0.0000039962669015240435,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          },
          {
            "name": "mie/t8 time per DOF per rhs",
            "value": 0.0000034638723538447,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/155912"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "631fbf53f8c9607abc5cc44fe98f5b3e22556a1d",
          "message": "use hpc-cb-workflow",
          "timestamp": "2026-12-08T13:33:48Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/631fbf53f8c9607abc5cc44fe98f5b3e22556a1d"
        },
        "date": 1796758708114,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "mie/t1 PID",
            "value": 4.096470976813881e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168442"
          },
          {
            "name": "mie/t1 time per DOF per rhs",
            "value": 3.674320610062457e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168442"
          },
          {
            "name": "mie/t16 PID",
            "value": 0.0000073376918600893965,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168442"
          },
          {
            "name": "mie/t16 time per DOF per rhs",
            "value": 0.000006336536880416584,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168442"
          },
          {
            "name": "mie/t2 PID",
            "value": 7.627467825443642e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168442"
          },
          {
            "name": "mie/t2 time per DOF per rhs",
            "value": 6.695639597868496e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168442"
          },
          {
            "name": "mie/t4 PID",
            "value": 0.000002015709573750167,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168442"
          },
          {
            "name": "mie/t4 time per DOF per rhs",
            "value": 0.000001798211950308797,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168442"
          },
          {
            "name": "mie/t8 PID",
            "value": 0.000003651365085264465,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168442"
          },
          {
            "name": "mie/t8 time per DOF per rhs",
            "value": 0.000003188687698006388,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168442"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "bdb29275667a72a4fb2be21de32dcfaa7c286229",
          "message": "use serial element products",
          "timestamp": "2026-12-09T16:46:53Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/bdb29275667a72a4fb2be21de32dcfaa7c286229"
        },
        "date": 1796842051759,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "mie/t1 PID",
            "value": 3.67868340941089e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "mie/t1 time per DOF per rhs",
            "value": 3.4847282470892446e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "mie/t16 PID",
            "value": 0.000001437533075950989,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "mie/t16 time per DOF per rhs",
            "value": 0.0000011063050816045918,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "mie/t2 PID",
            "value": 4.1457497511952385e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "mie/t2 time per DOF per rhs",
            "value": 3.7900623959003147e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "mie/t4 PID",
            "value": 4.743654680699576e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "mie/t4 time per DOF per rhs",
            "value": 4.072907247606878e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "mie/t8 PID",
            "value": 6.197561741394301e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "mie/t8 time per DOF per rhs",
            "value": 4.864611363396801e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "149c9458b53eba466c0715914f83a5859ccc788f",
          "message": "update depot handling",
          "timestamp": "2026-12-09T23:03:56Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/149c9458b53eba466c0715914f83a5859ccc788f"
        },
        "date": 1796861788520,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "mie/t1 PID",
            "value": 2.800719480047226e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "mie/t1 time per DOF per rhs",
            "value": 2.6029758114122997e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "mie/t16 PID",
            "value": 0.0000012828491019556812,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "mie/t16 time per DOF per rhs",
            "value": 9.626663879833903e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "mie/t2 PID",
            "value": 3.4652818985572495e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "mie/t2 time per DOF per rhs",
            "value": 3.108926665781087e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "mie/t4 PID",
            "value": 4.243990123358102e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "mie/t4 time per DOF per rhs",
            "value": 3.560145450726704e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "mie/t8 PID",
            "value": 6.112655587517402e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "mie/t8 time per DOF per rhs",
            "value": 4.791479306473626e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "518bf4a7350bd4a9fe2c7f6d9284d1634d7753dc",
          "message": "use AbstractMatrix",
          "timestamp": "2026-12-10T09:16:28Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/518bf4a7350bd4a9fe2c7f6d9284d1634d7753dc"
        },
        "date": 1796897457949,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "mie/t1 PID",
            "value": 2.742522814607048e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "mie/t1 time per DOF per rhs",
            "value": 2.552193738717187e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "mie/t16 PID",
            "value": 8.548824664567138e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "mie/t16 time per DOF per rhs",
            "value": 5.363531194854547e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "mie/t2 PID",
            "value": 3.0259025493328566e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "mie/t2 time per DOF per rhs",
            "value": 2.6704505876761023e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "mie/t4 PID",
            "value": 3.6380981607765825e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "mie/t4 time per DOF per rhs",
            "value": 2.9707239081802867e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "mie/t8 PID",
            "value": 4.7277220903910305e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "mie/t8 time per DOF per rhs",
            "value": 3.391359644765029e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "012c00a5b0e401aaec2803c03d217359e6fa192d",
          "message": "scale the refernece too",
          "timestamp": "2026-12-10T10:22:14Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/012c00a5b0e401aaec2803c03d217359e6fa192d"
        },
        "date": 1796902031677,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "mie/t1 PID",
            "value": 2.813522664998956e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "mie/t1 time per DOF per rhs",
            "value": 2.613876092916892e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "mie/t16 PID",
            "value": 8.139001761833166e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "mie/t16 time per DOF per rhs",
            "value": 4.984445583524458e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "mie/t2 PID",
            "value": 2.9960132789916614e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "mie/t2 time per DOF per rhs",
            "value": 2.647489764384888e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "mie/t4 PID",
            "value": 3.5629400176567324e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "mie/t4 time per DOF per rhs",
            "value": 2.883427291290246e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "mie/t8 PID",
            "value": 4.6495470141273454e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "mie/t8 time per DOF per rhs",
            "value": 3.311759244921926e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "3ac4473b011a4b3068da448f1afd8de1024f13ee",
          "message": "patch openSEMBA for 64 ranks",
          "timestamp": "2026-12-11T16:37:12Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/3ac4473b011a4b3068da448f1afd8de1024f13ee"
        },
        "date": 1797029222851,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "mie/t1 PID",
            "value": 2.8122850063538376e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "mie/t1 time per DOF per rhs",
            "value": 2.61973935648928e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "mie/t16 PID",
            "value": 7.879612700465243e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "mie/t16 time per DOF per rhs",
            "value": 4.6851089948632464e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "mie/t2 PID",
            "value": 3.0553940123064217e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "mie/t2 time per DOF per rhs",
            "value": 2.6992005467866197e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "mie/t4 PID",
            "value": 3.5994889765325326e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "mie/t4 time per DOF per rhs",
            "value": 2.9171850100372216e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "mie/t8 PID",
            "value": 4.5999576285432486e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "mie/t8 time per DOF per rhs",
            "value": 3.2600338037485095e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          }
        ]
      }
    ],
    "HPC reference": [
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "bdb29275667a72a4fb2be21de32dcfaa7c286229",
          "message": "use serial element products",
          "timestamp": "2026-12-09T16:46:53Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/bdb29275667a72a4fb2be21de32dcfaa7c286229"
        },
        "date": 1796842032090,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.8663568225271386e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.8047638354342404e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.012011232737310064,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.0020423973650509405,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 PID",
            "value": 1.870755650174201e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.8075245400964673e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 probe",
            "value": 0.012011224902242571,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 l2",
            "value": 0.0020423973787612733,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.8946782822393582e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.8054700194345183e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.012008065651567344,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.0020563525921931908,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 PID",
            "value": 1.838038417332568e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.8055439425334103e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 probe",
            "value": 0.012011233206772378,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 l2",
            "value": 0.002042397346172342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 PID",
            "value": 4.307537639943379e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 time per DOF per rhs",
            "value": 4.263527681026482e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 probe",
            "value": 0.0119326,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 PID",
            "value": 1.231040621112684e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.1983160377923074e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 probe",
            "value": 0.0119326,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 2.1001368890370832e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 2.037188043107325e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0010828744447405473,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.00024326838748582995,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 PID",
            "value": 2.104106553828613e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 2.0396081442493803e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 probe",
            "value": 0.0010828740900649925,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 l2",
            "value": 0.00024326835913635395,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 2.1475237930843285e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 2.033335113679903e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.0010828519488917361,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.00024353016384856533,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 PID",
            "value": 2.117488174776775e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.0606083044918165e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 probe",
            "value": 0.001082874462058097,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 l2",
            "value": 0.00024326838756895972,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 PID",
            "value": 1.721477558620112e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.6805074500835802e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 probe",
            "value": 0.00107228,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 2.3527774314366972e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 2.2914904656420633e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0009396421330364335,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.00020512725780972736,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 PID",
            "value": 2.3581187000224419e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 2.294958958095399e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 probe",
            "value": 0.0009396441763391827,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 l2",
            "value": 0.00020512719561063442,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 2.386361748332324e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 2.2974236445902409e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.001006081404414827,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.00021398716271677293,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 PID",
            "value": 2.3335764405807602e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.3000435191725275e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 probe",
            "value": 0.0009396420270937345,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 l2",
            "value": 0.00020512725808465436,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 PID",
            "value": 8.782003891363943e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 time per DOF per rhs",
            "value": 8.739781804109088e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 probe",
            "value": 0.0008750274296567273,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 PID",
            "value": 1.0424860919173666e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.006827435681735e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 probe",
            "value": 0.0008750274296567273,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 2.889360110425347e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 2.822011956265535e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.000027930137329129634,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.000012393875861566247,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 PID",
            "value": 2.8800054954673586e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 2.8106959511733146e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 probe",
            "value": 0.00002793076795432059,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 l2",
            "value": 0.00001239387399558804,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 2.9987885526391835e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 2.878900676573408e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.00002724589737748695,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.000012711272983149107,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 PID",
            "value": 2.862028483100168e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.7985336655650625e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 probe",
            "value": 0.000027930104738421724,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 l2",
            "value": 0.000012393875860512511,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 PID",
            "value": 1.4964642195829576e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.45167049253903e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 probe",
            "value": 0.00004597257034322233,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168608"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "149c9458b53eba466c0715914f83a5859ccc788f",
          "message": "update depot handling",
          "timestamp": "2026-12-09T23:03:56Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/149c9458b53eba466c0715914f83a5859ccc788f"
        },
        "date": 1796861770195,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.6027514992275783e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.5409988228876307e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.012011232507936884,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.002042397372925229,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 PID",
            "value": 1.6282328299379572e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.5649083598504212e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 probe",
            "value": 0.012011221717794314,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 l2",
            "value": 0.0020423973147093476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.6445910124757068e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.5552373711157087e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.012008065651567344,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.0020563525921931908,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 PID",
            "value": 1.5796284597976152e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.5468985424514938e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 probe",
            "value": 0.012011233040950508,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 l2",
            "value": 0.0020423973528610985,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 PID",
            "value": 4.303633593515881e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 time per DOF per rhs",
            "value": 4.2598322406618054e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 probe",
            "value": 0.0119326,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 PID",
            "value": 1.2419305601066496e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.206554586696093e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 probe",
            "value": 0.0119326,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.8579698221944005e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.7952872548893503e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0010828744553969998,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.00024326838759200517,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 PID",
            "value": 1.8774350582056835e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.8125448815625258e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 probe",
            "value": 0.0010828742904744947,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 l2",
            "value": 0.00024326837801929958,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.9296018200695536e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.8208472374777255e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.0010828519488917361,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.00024353016384856533,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 PID",
            "value": 1.8723023448440482e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.8162193381506034e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 probe",
            "value": 0.001082874462108339,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 l2",
            "value": 0.0002432683875687793,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 PID",
            "value": 1.7072800954892862e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.6660470671100943e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 probe",
            "value": 0.00107228,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.5326298078081953e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.4710433954384984e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0009396421391671961,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.00020512725776992936,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 PID",
            "value": 1.5397692657006704e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.476403763564421e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 probe",
            "value": 0.0009396443173904645,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 l2",
            "value": 0.00020512718991477343,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.5630389652362083e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.4735241518123655e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.001006081404414827,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.00021398716271677293,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 PID",
            "value": 1.509987453788075e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.4766180117022308e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 probe",
            "value": 0.0009396420496167179,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 l2",
            "value": 0.00020512725805059575,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 PID",
            "value": 8.816067313204103e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 time per DOF per rhs",
            "value": 8.774050054415586e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 probe",
            "value": 0.0008750274296567273,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 PID",
            "value": 1.0517907488213756e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.0152492372410556e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 probe",
            "value": 0.0008750274296567273,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 2.065650617621161e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.9981537933685292e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.000027930113018964642,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.00001239387586444014,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 PID",
            "value": 2.054618301027116e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.9862549063745317e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 probe",
            "value": 0.000027930348226706814,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 l2",
            "value": 0.000012393875432842948,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 2.1162666598209761e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.9939872163485902e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.00002724589737748695,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.000012711272983149107,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 PID",
            "value": 2.0799548716794834e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.0192971907680524e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 probe",
            "value": 0.00002793010329432688,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 l2",
            "value": 0.000012393875859916464,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 PID",
            "value": 1.4776735099258084e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.4333762703204615e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 probe",
            "value": 0.00004597257034322233,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.8203596053854235e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.7551462046153477e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.000003275469568214673,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 7.369861626701758e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 PID",
            "value": 1.8278404210682798e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.7592185441748764e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 probe",
            "value": 0.000003275472693242687,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 l2",
            "value": 7.369861484620488e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.841237620250398e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.7435829950596796e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.0000033539512308000674,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 8.215741793359552e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 PID",
            "value": 1.817062455701015e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.7600850411625845e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 probe",
            "value": 0.000003275469437194478,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 l2",
            "value": 7.36986162055595e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 opensemba_hesthaven RK4 PID",
            "value": 1.722640048224918e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.664910305576134e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          },
          {
            "name": "cavity/p3l2 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168642"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "518bf4a7350bd4a9fe2c7f6d9284d1634d7753dc",
          "message": "use AbstractMatrix",
          "timestamp": "2026-12-10T09:16:28Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/518bf4a7350bd4a9fe2c7f6d9284d1634d7753dc"
        },
        "date": 1796897439375,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.6314172039931995e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.569694610453469e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.012011232507936884,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.002042397372925229,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 PID",
            "value": 1.6177528448905568e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.554547918986499e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 probe",
            "value": 0.012011221717794314,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 l2",
            "value": 0.0020423973147093476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.7392703989300564e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.6499633728292897e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.012008065651567344,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.0020563525921931908,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 PID",
            "value": 1.5893670475810711e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.5568601131200355e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 probe",
            "value": 0.012011233040950508,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 l2",
            "value": 0.0020423973528610985,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 PID",
            "value": 4.297080018036336e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 time per DOF per rhs",
            "value": 4.254278728606357e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 probe",
            "value": 0.0119326,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 PID",
            "value": 1.2310429427234309e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.1984046274458895e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 probe",
            "value": 0.0119326,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.8820957377696122e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.8190175715408138e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0010828744553966606,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.00024326838759200522,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 PID",
            "value": 1.9047747381111016e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.840406676200247e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 probe",
            "value": 0.0010828742904411559,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 l2",
            "value": 0.00024326837801932948,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.9321721911391341e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.8247280344956268e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.0010828519488923537,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.00024353016384854532,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 PID",
            "value": 1.9419717517641092e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.8865119585750056e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 probe",
            "value": 0.001082874462108452,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 l2",
            "value": 0.00024326838756877868,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 PID",
            "value": 1.7044491344144328e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.663255788223747e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 probe",
            "value": 0.00107228,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.5543947899545073e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.492791214461194e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0009396421391671961,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.00020512725776992936,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 PID",
            "value": 1.5233052256652647e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.4600826500935445e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 probe",
            "value": 0.0009396443173904645,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 l2",
            "value": 0.00020512718991477343,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.586176743405729e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.4966402589251422e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.001006081404414827,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.00021398716271677293,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 PID",
            "value": 1.5337339885939541e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.499613173851345e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 probe",
            "value": 0.0009396420496167179,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 l2",
            "value": 0.00020512725805059575,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 PID",
            "value": 8.812362786272192e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 time per DOF per rhs",
            "value": 8.768440149293785e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 probe",
            "value": 0.0008750274296567273,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 PID",
            "value": 1.0670719224155075e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.0317571133894025e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 probe",
            "value": 0.0008750274296567273,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.9850142164815978e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.9165870545454729e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.00002793011301915893,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.000012393875864460001,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 PID",
            "value": 2.0149046595330427e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.9419206045641915e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 probe",
            "value": 0.00002793034814141393,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 l2",
            "value": 0.000012393875432724642,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 2.0681825179786608e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.9499618969010496e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.000027245897376931838,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.000012711272983596203,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 PID",
            "value": 2.00586380254417e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.9456735377569364e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 probe",
            "value": 0.00002793010329690815,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 l2",
            "value": 0.000012393875859935673,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 PID",
            "value": 1.46527987666796e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.421108316691241e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 probe",
            "value": 0.00004597257034322233,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.8505977784022397e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.7862175978562435e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0000032754695726833205,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 7.36986162746946e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 PID",
            "value": 1.8526585257199794e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.7863079454314765e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 probe",
            "value": 0.000003275472669303503,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 l2",
            "value": 7.36986148552023e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.8765960685725883e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.7804488277671558e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.0000033539512377805947,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 8.215741827331133e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 PID",
            "value": 1.8292701073230328e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.7721872650435947e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410247476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 l2",
            "value": 7.369861621323096e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 opensemba_hesthaven RK4 PID",
            "value": 1.7323023083332037e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.6743174236542897e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          },
          {
            "name": "cavity/p3l2 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168710"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "012c00a5b0e401aaec2803c03d217359e6fa192d",
          "message": "scale the refernece too",
          "timestamp": "2026-12-10T10:22:14Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/012c00a5b0e401aaec2803c03d217359e6fa192d"
        },
        "date": 1796902014418,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.612843396334109e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.5508828604766275e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.012011232507936884,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.002042397372925229,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 PID",
            "value": 1.6201414367968677e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.5564371323767366e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 probe",
            "value": 0.012011221717794314,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 l2",
            "value": 0.0020423973147093476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.7070888679915574e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.617231071824128e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.012008065651567344,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.0020563525921931908,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 PID",
            "value": 1.5816740960715797e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.5489013092402348e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 probe",
            "value": 0.012011233040950508,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 l2",
            "value": 0.0020423973528610985,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 PID",
            "value": 4.3263050437325137e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 time per DOF per rhs",
            "value": 4.2799547064211593e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 probe",
            "value": 0.0119326,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 PID",
            "value": 1.241118364854911e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.206554586696093e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 probe",
            "value": 0.0119326,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.8807247173507666e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.8173584706964123e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0010828744553966606,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.00024326838759200522,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 PID",
            "value": 1.886828485347021e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.8223138634171044e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 probe",
            "value": 0.0010828742904411559,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 l2",
            "value": 0.00024326837801932948,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.9344502784276037e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.824949932611748e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.0010828519488923537,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.00024353016384854532,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 PID",
            "value": 1.9100117451698325e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.8529996807776704e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 probe",
            "value": 0.001082874462108452,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 l2",
            "value": 0.00024326838756877868,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 PID",
            "value": 1.7244262942071116e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.6838771568910973e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 probe",
            "value": 0.00107228,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.5173990154249868e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.4557890215944604e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0009396421391671961,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.00020512725776992936,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 PID",
            "value": 1.5291141261960735e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.466004895974954e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 probe",
            "value": 0.0009396443173904645,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 l2",
            "value": 0.00020512718991477343,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.5440683110508167e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.454852974990611e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.001006081404414827,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.00021398716271677293,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 PID",
            "value": 1.4953976291071922e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.462068863258493e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 probe",
            "value": 0.0009396420496167179,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 l2",
            "value": 0.00020512725805059575,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 PID",
            "value": 8.824402498800902e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 time per DOF per rhs",
            "value": 8.7805809148354e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 probe",
            "value": 0.0008750274296567273,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 PID",
            "value": 1.0522221312338415e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.0155413682226848e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 probe",
            "value": 0.0008750274296567273,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.974930526775855e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.9069582427102307e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.00002793011301915893,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.000012393875864460001,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 PID",
            "value": 2.006254587074086e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.9359508071154892e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 probe",
            "value": 0.00002793034814141393,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 l2",
            "value": 0.000012393875432724642,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 2.0479775309004546e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.930610369044151e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.000027245897376931838,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.000012711272983596203,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 PID",
            "value": 2.0028940279679654e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.9409889940550585e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 probe",
            "value": 0.00002793010329690815,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 l2",
            "value": 0.000012393875859935673,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 PID",
            "value": 1.461532417891416e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.4177176847894386e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 probe",
            "value": 0.00004597257034322233,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.9025773379945113e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.8377930888272443e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0000032754695726833205,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 7.36986162746946e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 PID",
            "value": 1.8667386096703765e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.798265806471112e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 probe",
            "value": 0.000003275472669303503,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 l2",
            "value": 7.36986148552023e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.9381789176763298e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.8305564292872575e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.0000033539512377805947,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 8.215741827331133e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 PID",
            "value": 1.871807100114855e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.814571431029105e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410247476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 l2",
            "value": 7.369861621323096e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 opensemba_hesthaven RK4 PID",
            "value": 1.7214867616694956e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.6636315119791778e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          },
          {
            "name": "cavity/p3l2 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168727"
          }
        ]
      }
    ],
    "HPC reference scaling": [
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "012c00a5b0e401aaec2803c03d217359e6fa192d",
          "message": "scale the refernece too",
          "timestamp": "2026-12-10T10:22:14Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/012c00a5b0e401aaec2803c03d217359e6fa192d"
        },
        "date": 1796916185178,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 PID",
            "value": 1.8453650690310143e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.7882969203023253e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410247476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 l2",
            "value": 7.369861621323096e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t1 opensemba_hesthaven RK4 PID",
            "value": 1.7317548140563438e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t1 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 1.6729248471981262e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t1 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 PID",
            "value": 4.338295287204175e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 time per DOF per rhs",
            "value": 3.408085885019739e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t16 opensemba_hesthaven RK4 PID",
            "value": 0.0000010695280420890888,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t16 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 0.000001013583824263841,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t16 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 PID",
            "value": 2.037822974779314e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.919630450021745e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t2 opensemba_hesthaven RK4 PID",
            "value": 2.2940111588255753e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t2 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 2.185067413693667e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t2 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 PID",
            "value": 5.904301450144659e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 time per DOF per rhs",
            "value": 4.034296760431737e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t32 opensemba_hesthaven RK4 PID",
            "value": 0.0000020437920800045684,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t32 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 0.0000019501414605705286,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t32 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 PID",
            "value": 2.396368477245544e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.169509991605185e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t4 opensemba_hesthaven RK4 PID",
            "value": 3.4907423989950115e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t4 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 3.2712330403135017e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t4 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 PID",
            "value": 0.0000010420955963626468,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 time per DOF per rhs",
            "value": 6.347885499720929e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t64 opensemba_hesthaven RK4 PID",
            "value": 0.000004250940230171461,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t64 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 0.000004087624290823367,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t64 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 PID",
            "value": 3.165777341362e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.7124076369099106e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t8 opensemba_hesthaven RK4 PID",
            "value": 5.848820526996091e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t8 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 5.414044853178444e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t8 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 PID",
            "value": 0.0000017323571574511804,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 time per DOF per rhs",
            "value": 0.0000010717560988726591,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t96 opensemba_hesthaven RK4 PID",
            "value": 0.000006736418248641241,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t96 opensemba_hesthaven RK4 time per DOF per rhs",
            "value": 0.000006465460701496105,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          },
          {
            "name": "cavity/p3l2t96 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168740"
          }
        ]
      }
    ],
    "HPC reference mpi": [
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "3ac4473b011a4b3068da448f1afd8de1024f13ee",
          "message": "patch openSEMBA for 64 ranks",
          "timestamp": "2026-12-11T16:37:12Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/3ac4473b011a4b3068da448f1afd8de1024f13ee"
        },
        "date": 1797029190848,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi RK4 PID",
            "value": 3.8432405494282213e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.913102146628891e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t16mpi opensemba_hesthaven RK4 PID",
            "value": 2.1900298291104085e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t16mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi RK4 PID",
            "value": 1.845823811141822e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.7889285543616552e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410247476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi RK4 l2",
            "value": 7.369861621323096e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t1mpi opensemba_hesthaven RK4 PID",
            "value": 1.4033469622908652e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t1mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi RK4 PID",
            "value": 2.0611690417297452e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.9463394372389087e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t2mpi opensemba_hesthaven RK4 PID",
            "value": 1.4443152493134827e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t2mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi RK4 PID",
            "value": 5.126930756318164e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 3.1740106427830376e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t32mpi opensemba_hesthaven RK4 PID",
            "value": 2.2268903882391418e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t32mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi RK4 PID",
            "value": 2.286339376927021e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.054843066472031e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t4mpi opensemba_hesthaven RK4 PID",
            "value": 1.6309347568508972e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t4mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi RK4 PID",
            "value": 8.019555098978385e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 3.7774054033937947e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t64mpi opensemba_hesthaven RK4 PID",
            "value": 2.1371256599131017e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t64mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi RK4 PID",
            "value": 2.9980315844568305e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.542716413707401e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t8mpi opensemba_hesthaven RK4 PID",
            "value": 2.157553279709716e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t8mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi RK4 PID",
            "value": 0.0000014602179155433313,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 7.953184482257055e-7,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t96mpi opensemba_hesthaven RK4 PID",
            "value": 2.195454483515799e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t96mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          }
        ]
      }
    ],
    "HPC reference threads": [
      {
        "commit": {
          "author": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "committer": {
            "name": "Gerrit Pape",
            "username": "papeg",
            "email": "gerrit.pape@uni-paderborn.de"
          },
          "id": "3ac4473b011a4b3068da448f1afd8de1024f13ee",
          "message": "patch openSEMBA for 64 ranks",
          "timestamp": "2026-12-11T16:37:12Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/3ac4473b011a4b3068da448f1afd8de1024f13ee"
        },
        "date": 1797029208004,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 PID",
            "value": 1.8848068385446004e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.825916789175505e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410247476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 l2",
            "value": 7.369861621323096e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t1 opensemba_hesthaven RK4 PID",
            "value": 1.4169303966875867e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t1 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 PID",
            "value": 3.618192907313915e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.677351878666144e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t16 opensemba_hesthaven RK4 PID",
            "value": 5.469711156619377e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t16 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 PID",
            "value": 1.924930877154769e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.8107136326311007e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t2 opensemba_hesthaven RK4 PID",
            "value": 1.6806604176075458e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t2 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 PID",
            "value": 5.183388913266337e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 time per DOF per rhs",
            "value": 3.2331103647341894e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t32 opensemba_hesthaven RK4 PID",
            "value": 0.0000010219487616733891,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t32 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 PID",
            "value": 2.2912711711751705e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.061627822861868e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t4 opensemba_hesthaven RK4 PID",
            "value": 2.1921772233296478e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t4 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 PID",
            "value": 8.217113779171454e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 time per DOF per rhs",
            "value": 3.8464813843320353e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t64 opensemba_hesthaven RK4 PID",
            "value": 0.0000022320408899547857,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t64 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 PID",
            "value": 3.150049263329464e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.6952605936903166e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t8 opensemba_hesthaven RK4 PID",
            "value": 3.3249935760671513e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t8 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 PID",
            "value": 0.0000014168409715688688,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 time per DOF per rhs",
            "value": 7.602868738549762e-7,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t96 opensemba_hesthaven RK4 PID",
            "value": 0.000003664610359273045,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          },
          {
            "name": "cavity/p3l2t96 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/168950"
          }
        ]
      }
    ]
  }
}