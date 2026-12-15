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