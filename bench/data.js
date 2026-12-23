window.BENCHMARK_DATA = {
  "lastUpdate": 1797986114145,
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
          "id": "331b483b54991af7bb6520f2d527ee9856ca40de",
          "message": "add DGSEM comparison",
          "timestamp": "2026-12-15T15:16:13Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/331b483b54991af7bb6520f2d527ee9856ca40de"
        },
        "date": 1797363346788,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi RK4 PID",
            "value": 3.7934986231741643e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.856008649521267e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi_dgsem RK4 PID",
            "value": 1.6348184859095145e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.1483989545424207e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16mpi opensemba_hesthaven RK4 PID",
            "value": 2.1601569191596717e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi RK4 PID",
            "value": 1.8367386361498852e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.779286468903876e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410247476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi RK4 l2",
            "value": 7.369861621323096e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi_dgsem RK4 PID",
            "value": 5.674747648170526e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 5.181922959252227e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1mpi opensemba_hesthaven RK4 PID",
            "value": 1.427193379682982e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi RK4 PID",
            "value": 1.9162268893481688e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.8019476992712467e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi_dgsem RK4 PID",
            "value": 6.847628202369746e-8,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 5.88277665876942e-8,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2mpi opensemba_hesthaven RK4 PID",
            "value": 1.4616170823405438e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi RK4 PID",
            "value": 4.983930410844862e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 3.073060437234125e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi_dgsem RK4 PID",
            "value": 2.0271912905466642e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.2608473480005057e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32mpi opensemba_hesthaven RK4 PID",
            "value": 2.1923860822574866e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi RK4 PID",
            "value": 2.305873694907913e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.0752777519105218e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi_dgsem RK4 PID",
            "value": 9.051104505342259e-8,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 7.205180745387821e-8,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4mpi opensemba_hesthaven RK4 PID",
            "value": 1.6249427361541537e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi RK4 PID",
            "value": 7.895708526907027e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 3.755700240574603e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi_dgsem RK4 PID",
            "value": 2.75412434749466e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.424243207240848e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64mpi opensemba_hesthaven RK4 PID",
            "value": 2.1235315797943305e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi RK4 PID",
            "value": 2.936395134643781e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.485631971105589e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi_dgsem RK4 PID",
            "value": 1.521319655640234e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.1525925949608966e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8mpi opensemba_hesthaven RK4 PID",
            "value": 2.1516525080591158e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi RK4 PID",
            "value": 0.0000014235786797163308,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 7.79858431340404e-7,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi_dgsem RK4 PID",
            "value": 3.45000108128829e-7,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.5689185261897903e-7,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96mpi opensemba_hesthaven RK4 PID",
            "value": 2.1403497928768315e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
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
          "id": "68ba1e4d7da2bdb1b744feb44fe8f54db82cda42",
          "message": "Choose the tolerance of RDPK3SpFSAL49 per discretization from the error of RK4",
          "timestamp": "2026-12-18T14:44:17Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/68ba1e4d7da2bdb1b744feb44fe8f54db82cda42"
        },
        "date": 1797958042274,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi RK4 PID",
            "value": 3.713614183264141e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.7954671568479605e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi_dgsem RK4 PID",
            "value": 1.5519654622981304e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.0656984886334098e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16mpi opensemba_hesthaven RK4 PID",
            "value": 2.159439093330011e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi RK4 PID",
            "value": 1.854168901860083e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.7964275571100165e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410247476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi RK4 l2",
            "value": 7.369861621323096e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi_dgsem RK4 PID",
            "value": 5.409951194927847e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 4.917957973937622e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1mpi opensemba_hesthaven RK4 PID",
            "value": 1.4050908329504928e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi RK4 PID",
            "value": 1.9494307606862408e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.831454984047298e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi_dgsem RK4 PID",
            "value": 6.492665482939576e-8,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 5.557415301050786e-8,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2mpi opensemba_hesthaven RK4 PID",
            "value": 1.459183774443389e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi RK4 PID",
            "value": 4.95633472341542e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 3.037342079053631e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi_dgsem RK4 PID",
            "value": 1.940409448930114e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.1677252270449266e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32mpi opensemba_hesthaven RK4 PID",
            "value": 2.1798626576134634e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi RK4 PID",
            "value": 2.3268044881571007e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.0965395662197974e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi_dgsem RK4 PID",
            "value": 8.722407567415305e-8,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 6.85968312005059e-8,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4mpi opensemba_hesthaven RK4 PID",
            "value": 1.6307117036269914e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi RK4 PID",
            "value": 7.853882444215912e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 3.724679510554894e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi_dgsem RK4 PID",
            "value": 2.604186669219312e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.3443265604801316e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64mpi opensemba_hesthaven RK4 PID",
            "value": 2.1381152051246114e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi RK4 PID",
            "value": 2.9995707886026083e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.5460227043497693e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi_dgsem RK4 PID",
            "value": 1.444966117986958e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.0740667158350955e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8mpi opensemba_hesthaven RK4 PID",
            "value": 2.1559107968791364e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi RK4 PID",
            "value": 0.0000014099983116157836,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi RK4 time per DOF per rhs",
            "value": 7.561582611982483e-7,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi_dgsem RK4 PID",
            "value": 3.3972146683288135e-7,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.5027587660096534e-7,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96mpi maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96mpi opensemba_hesthaven RK4 PID",
            "value": 2.13711835998941e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96mpi opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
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
          "id": "331b483b54991af7bb6520f2d527ee9856ca40de",
          "message": "add DGSEM comparison",
          "timestamp": "2026-12-15T15:16:13Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/331b483b54991af7bb6520f2d527ee9856ca40de"
        },
        "date": 1797363364155,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 PID",
            "value": 1.8387489729750044e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.78047661530964e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410247476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 l2",
            "value": 7.369861621323096e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi_dgsem RK4 PID",
            "value": 5.695430727142225e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 5.177079796619552e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1 opensemba_hesthaven RK4 PID",
            "value": 1.420324354264972e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t1 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 PID",
            "value": 3.4648502125540507e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.5421646075290316e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi_dgsem RK4 PID",
            "value": 1.621941403542205e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.147483618939809e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16 opensemba_hesthaven RK4 PID",
            "value": 5.5017902657302e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t16 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 PID",
            "value": 1.9726402604429662e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.8583173605949145e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi_dgsem RK4 PID",
            "value": 6.842820021631621e-8,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 5.905362526461375e-8,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2 opensemba_hesthaven RK4 PID",
            "value": 1.6675408325287194e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t2 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 PID",
            "value": 4.7080031924457367e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.822491728585925e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi_dgsem RK4 PID",
            "value": 2.0331506376929706e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.2578982097525105e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32 opensemba_hesthaven RK4 PID",
            "value": 0.0000010409610073764917,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t32 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 PID",
            "value": 2.3350246858450967e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.1089050777744643e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi_dgsem RK4 PID",
            "value": 9.104953120938308e-8,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 7.24527752828255e-8,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4 opensemba_hesthaven RK4 PID",
            "value": 2.2246821613224735e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t4 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 PID",
            "value": 7.99463807500103e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 time per DOF per rhs",
            "value": 3.824959343119122e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi_dgsem RK4 PID",
            "value": 2.747099841367141e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.4404509129512796e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64 opensemba_hesthaven RK4 PID",
            "value": 0.0000022413036820166214,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t64 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 PID",
            "value": 2.946237555157355e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.488891335673893e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi_dgsem RK4 PID",
            "value": 1.5294374190588933e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.1554463162868144e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8 opensemba_hesthaven RK4 PID",
            "value": 3.3429392218086684e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t8 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 PID",
            "value": 0.0000014252595993012373,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 time per DOF per rhs",
            "value": 7.757247213025275e-7,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi_dgsem RK4 PID",
            "value": 3.430489476704769e-7,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.5591894849598835e-7,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96 opensemba_hesthaven RK4 PID",
            "value": 0.000003667749326460374,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2t96 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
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
          "id": "68ba1e4d7da2bdb1b744feb44fe8f54db82cda42",
          "message": "Choose the tolerance of RDPK3SpFSAL49 per discretization from the error of RK4",
          "timestamp": "2026-12-18T14:44:17Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/68ba1e4d7da2bdb1b744feb44fe8f54db82cda42"
        },
        "date": 1797958063461,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 PID",
            "value": 1.8307159809055056e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.7735015402055806e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410247476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi RK4 l2",
            "value": 7.369861621323096e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi_dgsem RK4 PID",
            "value": 5.425398075208961e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 4.912073026972709e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1 opensemba_hesthaven RK4 PID",
            "value": 1.4224534986749828e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t1 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 PID",
            "value": 3.4976387002744655e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.5756469982821197e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi_dgsem RK4 PID",
            "value": 1.5455546679599677e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.0706126305010679e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16 opensemba_hesthaven RK4 PID",
            "value": 5.458355719765987e-7,
            "unit": "s",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t16 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=16, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 PID",
            "value": 1.9271834302397703e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.813469183665883e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi_dgsem RK4 PID",
            "value": 6.545107442869558e-8,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 5.6006235724158706e-8,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2 opensemba_hesthaven RK4 PID",
            "value": 1.6762449776525003e-7,
            "unit": "s",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t2 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=2, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 PID",
            "value": 5.011460681149141e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 time per DOF per rhs",
            "value": 3.095847880426833e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi_dgsem RK4 PID",
            "value": 1.9391618445965882e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.1669610668886767e-7,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32 opensemba_hesthaven RK4 PID",
            "value": 0.0000010435646468264474,
            "unit": "s",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t32 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=32, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 PID",
            "value": 2.3353847305442018e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.0975299435701265e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi_dgsem RK4 PID",
            "value": 8.74765549849549e-8,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 6.885378838957643e-8,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4 opensemba_hesthaven RK4 PID",
            "value": 2.196780230768432e-7,
            "unit": "s",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t4 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=4, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 PID",
            "value": 7.955236972307977e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 time per DOF per rhs",
            "value": 3.781380224624941e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi_dgsem RK4 PID",
            "value": 2.6627499426240257e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.353201020970333e-7,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64 opensemba_hesthaven RK4 PID",
            "value": 0.0000022275149372660778,
            "unit": "s",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t64 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=64, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 PID",
            "value": 2.95095253645996e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.4974006019554064e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi_dgsem RK4 PID",
            "value": 1.440039274458119e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.0732221431411999e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8 opensemba_hesthaven RK4 PID",
            "value": 3.326656336463541e-7,
            "unit": "s",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t8 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=8, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 PID",
            "value": 0.0000014248930653024808,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 time per DOF per rhs",
            "value": 7.576804059720748e-7,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410802587,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi RK4 l2",
            "value": 7.369861621325e-7,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi_dgsem RK4 PID",
            "value": 3.4025278302748424e-7,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 1.4980479716568543e-7,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96 opensemba_hesthaven RK4 PID",
            "value": 0.0000036299113886596167,
            "unit": "s",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2t96 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=96, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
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
          "id": "331b483b54991af7bb6520f2d527ee9856ca40de",
          "message": "add DGSEM comparison",
          "timestamp": "2026-12-15T15:16:13Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/331b483b54991af7bb6520f2d527ee9856ca40de"
        },
        "date": 1797363329527,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.6228261139291316e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.5610873729902305e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.012011232507936884,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.002042397372925229,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 PID",
            "value": 1.618623518114176e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.5546425853202984e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 probe",
            "value": 0.012011221717794314,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 l2",
            "value": 0.0020423973147093476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.6312117894384887e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.5424024274340168e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.012008065651567344,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.0020563525921931908,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 PID",
            "value": 1.6039570689528526e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.5712500155653728e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 probe",
            "value": 0.012011233040950508,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 l2",
            "value": 0.0020423973528610985,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem CarpenterKennedy2N54 PID",
            "value": 4.074595834817189e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem CarpenterKennedy2N54 time per DOF per rhs",
            "value": 3.849229507953466e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem CarpenterKennedy2N54 probe",
            "value": 0.0005890633795209432,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem CarpenterKennedy2N54 l2",
            "value": 0.000529332708976433,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem NDBLSRK144 PID",
            "value": 4.0692340241928876e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem NDBLSRK144 time per DOF per rhs",
            "value": 3.847959813380859e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem NDBLSRK144 probe",
            "value": 0.0005155981990647984,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem NDBLSRK144 l2",
            "value": 0.0005411177165102311,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RDPK3SpFSAL49 PID",
            "value": 4.207777725031346e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RDPK3SpFSAL49 time per DOF per rhs",
            "value": 3.841535817840953e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RDPK3SpFSAL49 probe",
            "value": 0.0005817840803216401,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RDPK3SpFSAL49 l2",
            "value": 0.0005302867507554844,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RK4 PID",
            "value": 4.083568449018696e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 3.8377657468323585e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RK4 probe",
            "value": 0.0005926087927602408,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RK4 l2",
            "value": 0.000528897846262656,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 PID",
            "value": 4.293005038411234e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 probe",
            "value": 0.0119326,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 PID",
            "value": 8.866021391542527e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 probe",
            "value": 0.0119326,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.855866276801343e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.791828960054838e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0010828744553966606,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.00024326838759200522,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 PID",
            "value": 1.8742692527610452e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.8097618292661952e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 probe",
            "value": 0.0010828742904411559,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 l2",
            "value": 0.00024326837801932948,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.917784186556029e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.8126124562357752e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.0010828519488923537,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.00024353016384854532,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 PID",
            "value": 1.8828683918572044e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.827271448706712e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 probe",
            "value": 0.001082874462108452,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 l2",
            "value": 0.00024326838756877868,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem CarpenterKennedy2N54 PID",
            "value": 5.127962425661695e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem CarpenterKennedy2N54 time per DOF per rhs",
            "value": 4.8508037712966685e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem CarpenterKennedy2N54 probe",
            "value": 0.00003117660509932563,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem CarpenterKennedy2N54 l2",
            "value": 0.00006477005720066144,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem NDBLSRK144 PID",
            "value": 5.1204438536844136e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem NDBLSRK144 time per DOF per rhs",
            "value": 4.850182834201389e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem NDBLSRK144 probe",
            "value": 0.00003239905442431468,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem NDBLSRK144 l2",
            "value": 0.00006515298828366617,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RDPK3SpFSAL49 PID",
            "value": 5.4876499024720086e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RDPK3SpFSAL49 time per DOF per rhs",
            "value": 4.965825981538942e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RDPK3SpFSAL49 probe",
            "value": 0.00016157918645653968,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RDPK3SpFSAL49 l2",
            "value": 0.00013438333828838512,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RK4 PID",
            "value": 5.421445725364153e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 5.031415032904232e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RK4 probe",
            "value": 0.00003112930102766587,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RK4 l2",
            "value": 0.00006475584579223716,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 PID",
            "value": 1.3325470815231226e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 probe",
            "value": 0.00107228,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.518997055004733e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.457077296923667e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0009396421391671961,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.00020512725776992936,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 PID",
            "value": 1.5300227502005184e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.4664827563291403e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 probe",
            "value": 0.0009396443173904645,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 l2",
            "value": 0.00020512718991477343,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.5516757508479962e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.4620141730090721e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.001006081404414827,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.00021398716271677293,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 PID",
            "value": 1.497699777763813e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.46369649853783e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 probe",
            "value": 0.0009396420496167179,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 l2",
            "value": 0.00020512725805059575,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem CarpenterKennedy2N54 PID",
            "value": 3.466458963964529e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem CarpenterKennedy2N54 time per DOF per rhs",
            "value": 3.256302439208199e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem CarpenterKennedy2N54 probe",
            "value": 0.000006890333413445138,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem CarpenterKennedy2N54 l2",
            "value": 0.000011035398306148802,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem NDBLSRK144 PID",
            "value": 3.4601525336371526e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem NDBLSRK144 time per DOF per rhs",
            "value": 3.2560615912543404e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem NDBLSRK144 probe",
            "value": 0.000006229636397847571,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem NDBLSRK144 l2",
            "value": 0.000011494576510505711,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RDPK3SpFSAL49 PID",
            "value": 3.6078301918056005e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RDPK3SpFSAL49 time per DOF per rhs",
            "value": 3.258101955558017e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RDPK3SpFSAL49 probe",
            "value": 0.000051493149708203845,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RDPK3SpFSAL49 l2",
            "value": 0.000046508833206475605,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RK4 PID",
            "value": 3.52045509100532e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 3.299641597756951e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RK4 probe",
            "value": 0.000006915920394257036,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RK4 l2",
            "value": 0.000011032519176852516,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 PID",
            "value": 8.818333898761128e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 probe",
            "value": 0.0008750274296567273,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 PID",
            "value": 7.253122526253398e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 probe",
            "value": 0.0008750274296567273,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 2.0824456252909354e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 2.0138797866573666e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.00002793011301915893,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.000012393875864460001,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 PID",
            "value": 2.056777815149607e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.9870681162384814e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 probe",
            "value": 0.00002793034814141393,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 l2",
            "value": 0.000012393875432724642,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 2.1407991197218401e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 2.024491302238074e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.000027245897376931838,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.000012711272983596203,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 PID",
            "value": 2.0754328832674778e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.0136571488480032e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 probe",
            "value": 0.00002793010329690815,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 l2",
            "value": 0.000012393875859935673,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem CarpenterKennedy2N54 PID",
            "value": 5.3623312914813003e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem CarpenterKennedy2N54 time per DOF per rhs",
            "value": 4.960777927711966e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem CarpenterKennedy2N54 probe",
            "value": 7.011459706163237e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem CarpenterKennedy2N54 l2",
            "value": 6.861723521187616e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem NDBLSRK144 PID",
            "value": 5.331855054315852e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem NDBLSRK144 time per DOF per rhs",
            "value": 4.964081952407259e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem NDBLSRK144 probe",
            "value": 7.352970440993589e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem NDBLSRK144 l2",
            "value": 7.136516002307851e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RDPK3SpFSAL49 PID",
            "value": 5.6592728262236625e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RDPK3SpFSAL49 time per DOF per rhs",
            "value": 4.903918046662302e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RDPK3SpFSAL49 probe",
            "value": 0.00015340674528463438,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RDPK3SpFSAL49 l2",
            "value": 0.00013745335973301286,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RK4 PID",
            "value": 5.485909505920042e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 5.038172717491306e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RK4 probe",
            "value": 7.03872903740077e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RK4 l2",
            "value": 6.860550287443288e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 PID",
            "value": 1.1664229761185142e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 probe",
            "value": 0.00004597257034322233,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.860263880869861e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.7930128515773432e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0000032754695726833205,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 7.36986162746946e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 PID",
            "value": 1.8892447241489844e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.8211331622821603e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 probe",
            "value": 0.000003275472669303503,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 l2",
            "value": 7.36986148552023e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.8726363871840706e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.7681366473440767e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.0000033539512377805947,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 8.215741827331133e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 PID",
            "value": 1.860975150324162e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.8023950195333086e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410247476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 l2",
            "value": 7.369861621323096e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem CarpenterKennedy2N54 PID",
            "value": 5.663904179944103e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem CarpenterKennedy2N54 time per DOF per rhs",
            "value": 5.1399424040815836e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem CarpenterKennedy2N54 probe",
            "value": 1.2387398273805417e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem CarpenterKennedy2N54 l2",
            "value": 3.886880935374431e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem NDBLSRK144 PID",
            "value": 5.6602756589253745e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem NDBLSRK144 time per DOF per rhs",
            "value": 5.1310109939575194e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem NDBLSRK144 probe",
            "value": 1.68490951746314e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem NDBLSRK144 l2",
            "value": 3.898748967966625e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RDPK3SpFSAL49 PID",
            "value": 5.995031050972013e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RDPK3SpFSAL49 time per DOF per rhs",
            "value": 5.1366783847738975e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RDPK3SpFSAL49 probe",
            "value": 0.000057470547677351824,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RDPK3SpFSAL49 l2",
            "value": 0.000054152951795614924,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RK4 PID",
            "value": 5.667128154356703e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 5.173754617636152e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 opensemba_hesthaven RK4 PID",
            "value": 1.4049995839043497e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
          },
          {
            "name": "cavity/p3l2 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/169518"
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
          "id": "68ba1e4d7da2bdb1b744feb44fe8f54db82cda42",
          "message": "Choose the tolerance of RDPK3SpFSAL49 per discretization from the error of RK4",
          "timestamp": "2026-12-18T14:44:17Z",
          "url": "https://github.com/pc2/MaxwellTrixi.jl/commit/68ba1e4d7da2bdb1b744feb44fe8f54db82cda42"
        },
        "date": 1797986114132,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.64706556459755e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.5852325779415877e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.012011232507936884,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.002042397372925229,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 PID",
            "value": 1.6559843975172345e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.5925524642068847e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 probe",
            "value": 0.012011221717794314,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi NDBLSRK144 l2",
            "value": 0.0020423973147093476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.644779770547301e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.5548209550080454e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.012008065651567344,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.0020563525921931908,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 PID",
            "value": 1.6635692218362943e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.6308350923953533e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 probe",
            "value": 0.012011233040950508,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi RK4 l2",
            "value": 0.0020423973528610985,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem CarpenterKennedy2N54 PID",
            "value": 4.036061216464862e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem CarpenterKennedy2N54 time per DOF per rhs",
            "value": 3.8088436869361354e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem CarpenterKennedy2N54 probe",
            "value": 0.0005890633795209432,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem CarpenterKennedy2N54 l2",
            "value": 0.000529332708976433,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem NDBLSRK144 PID",
            "value": 4.009016574995903e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem NDBLSRK144 time per DOF per rhs",
            "value": 3.82176713321452e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem NDBLSRK144 probe",
            "value": 0.0005155981990647984,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem NDBLSRK144 l2",
            "value": 0.0005411177165102311,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RDPK3SpFSAL49 PID",
            "value": 4.150765840506848e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RDPK3SpFSAL49 time per DOF per rhs",
            "value": 3.8246968587239586e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RDPK3SpFSAL49 probe",
            "value": 0.0005817840803216401,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RDPK3SpFSAL49 l2",
            "value": 0.0005302867507554844,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RK4 PID",
            "value": 4.07808564676369e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 3.831984109183945e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RK4 probe",
            "value": 0.0005926087927602408,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 maxwelltrixi_dgsem RK4 l2",
            "value": 0.000528897846262656,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 PID",
            "value": 4.30805165561801e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 opensemba_global RK4 probe",
            "value": 0.0119326,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 PID",
            "value": 8.715485202642714e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l0 opensemba_hesthaven RK4 probe",
            "value": 0.0119326,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.8890374473387936e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.82615918141502e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0010828744553966606,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.00024326838759200522,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 PID",
            "value": 1.9042374560314504e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.8398336111326117e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 probe",
            "value": 0.0010828742904411559,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi NDBLSRK144 l2",
            "value": 0.00024326837801932948,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.9381139987285126e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.833786098628002e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.0010828519488923537,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.00024353016384854532,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 PID",
            "value": 1.9297673828486795e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.8727012644665785e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 probe",
            "value": 0.001082874462108452,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi RK4 l2",
            "value": 0.00024326838756877868,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem CarpenterKennedy2N54 PID",
            "value": 5.026771701505188e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem CarpenterKennedy2N54 time per DOF per rhs",
            "value": 4.744510362703942e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem CarpenterKennedy2N54 probe",
            "value": 0.00003117660509932563,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem CarpenterKennedy2N54 l2",
            "value": 0.00006477005720066144,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem NDBLSRK144 PID",
            "value": 5.0197923739711936e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem NDBLSRK144 time per DOF per rhs",
            "value": 4.7412961154513884e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem NDBLSRK144 probe",
            "value": 0.00003239905442431468,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem NDBLSRK144 l2",
            "value": 0.00006515298828366617,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RDPK3SpFSAL49 PID",
            "value": 5.363445806039861e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RDPK3SpFSAL49 time per DOF per rhs",
            "value": 4.868968915325593e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RDPK3SpFSAL49 probe",
            "value": 0.000031572677586355624,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RDPK3SpFSAL49 l2",
            "value": 0.00006488719240579838,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RK4 PID",
            "value": 5.307012744838851e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 4.9099576024943936e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RK4 probe",
            "value": 0.00003112930102766587,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 maxwelltrixi_dgsem RK4 l2",
            "value": 0.00006475584579223716,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 PID",
            "value": 1.3506725855478335e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p2l1 opensemba_hesthaven RK4 probe",
            "value": 0.00107228,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 1.5256163828513392e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.463724111501345e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0009396421391671961,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.00020512725776992936,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 PID",
            "value": 1.5396363706007065e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.4760410063861344e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 probe",
            "value": 0.0009396443173904645,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi NDBLSRK144 l2",
            "value": 0.00020512718991477343,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 1.5768125709502069e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.4874605046332135e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.001006081404414827,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.00021398716271677293,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 PID",
            "value": 1.4972626184313789e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.4639186531278938e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 probe",
            "value": 0.0009396420496167179,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi RK4 l2",
            "value": 0.00020512725805059575,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem CarpenterKennedy2N54 PID",
            "value": 3.4521716151590137e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem CarpenterKennedy2N54 time per DOF per rhs",
            "value": 3.2542977483326216e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem CarpenterKennedy2N54 probe",
            "value": 0.000006890333413445138,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem CarpenterKennedy2N54 l2",
            "value": 0.000011035398306148802,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem NDBLSRK144 PID",
            "value": 3.424368218315972e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem NDBLSRK144 time per DOF per rhs",
            "value": 3.238919921875e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem NDBLSRK144 probe",
            "value": 0.000006229636397847571,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem NDBLSRK144 l2",
            "value": 0.000011494576510505711,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RDPK3SpFSAL49 PID",
            "value": 3.5844180487887766e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RDPK3SpFSAL49 time per DOF per rhs",
            "value": 3.231931313315591e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RDPK3SpFSAL49 probe",
            "value": 0.000006665787429083192,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RDPK3SpFSAL49 l2",
            "value": 0.000011115471583036255,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RK4 PID",
            "value": 3.477122281666854e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 3.2533285529779304e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RK4 probe",
            "value": 0.000006915920394257036,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 maxwelltrixi_dgsem RK4 l2",
            "value": 0.000011032519176852516,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 PID",
            "value": 8.820381137328764e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 opensemba_global RK4 probe",
            "value": 0.0008750274296567273,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 PID",
            "value": 7.22380314533834e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l0 opensemba_hesthaven RK4 probe",
            "value": 0.0008750274296567273,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 2.1367532235618436e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 2.0704360333023504e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.00002793011301915893,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 0.000012393875864460001,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 PID",
            "value": 2.0541173037235998e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.9871681346544265e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 probe",
            "value": 0.00002793034814141393,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi NDBLSRK144 l2",
            "value": 0.000012393875432724642,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 2.105915390336067e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 2.0086132391724078e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.000027245897376931838,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 0.000012711272983596203,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 PID",
            "value": 2.1837451836056908e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 time per DOF per rhs",
            "value": 2.119609981874938e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 probe",
            "value": 0.00002793010329690815,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi RK4 l2",
            "value": 0.000012393875859935673,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem CarpenterKennedy2N54 PID",
            "value": 5.111126171486773e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem CarpenterKennedy2N54 time per DOF per rhs",
            "value": 4.7311654599200506e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem CarpenterKennedy2N54 probe",
            "value": 7.011459706163237e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem CarpenterKennedy2N54 l2",
            "value": 6.861723521187616e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem NDBLSRK144 PID",
            "value": 5.1856864402448146e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem NDBLSRK144 time per DOF per rhs",
            "value": 4.816244059947126e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem NDBLSRK144 probe",
            "value": 7.352970440993589e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem NDBLSRK144 l2",
            "value": 7.136516002307851e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RDPK3SpFSAL49 PID",
            "value": 5.58060349925583e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RDPK3SpFSAL49 time per DOF per rhs",
            "value": 4.826156232950273e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RDPK3SpFSAL49 probe",
            "value": 7.17913857736785e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RDPK3SpFSAL49 l2",
            "value": 7.046575652123304e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RK4 PID",
            "value": 5.280531795119779e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 4.839559015290154e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RK4 probe",
            "value": 7.03872903740077e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 maxwelltrixi_dgsem RK4 l2",
            "value": 6.860550287443288e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 PID",
            "value": 1.1641815493643935e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l1 opensemba_hesthaven RK4 probe",
            "value": 0.00004597257034322233,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 PID",
            "value": 2.056749330020192e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 time per DOF per rhs",
            "value": 1.9872790256116583e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 probe",
            "value": 0.0000032754695726833205,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi CarpenterKennedy2N54 l2",
            "value": 7.36986162746946e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 PID",
            "value": 2.060556537663405e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 time per DOF per rhs",
            "value": 1.9917950651635088e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 probe",
            "value": 0.000003275472669303503,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi NDBLSRK144 l2",
            "value": 7.36986148552023e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 PID",
            "value": 2.0843567502511324e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 time per DOF per rhs",
            "value": 1.9785663287089028e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 probe",
            "value": 0.0000033539512377805947,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RDPK3SpFSAL49 l2",
            "value": 8.215741827331133e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 PID",
            "value": 2.0365262300716387e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 time per DOF per rhs",
            "value": 1.9790300864548765e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 probe",
            "value": 0.0000032754694410247476,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi RK4 l2",
            "value": 7.369861621323096e-7,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem CarpenterKennedy2N54 PID",
            "value": 5.4470437313582735e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem CarpenterKennedy2N54 time per DOF per rhs",
            "value": 4.923349593613309e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem CarpenterKennedy2N54 probe",
            "value": 1.2387398273805417e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem CarpenterKennedy2N54 l2",
            "value": 3.886880935374431e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem NDBLSRK144 PID",
            "value": 5.452583674748739e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem NDBLSRK144 time per DOF per rhs",
            "value": 4.930219751358032e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem NDBLSRK144 probe",
            "value": 1.68490951746314e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem NDBLSRK144 l2",
            "value": 3.898748967966625e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RDPK3SpFSAL49 PID",
            "value": 5.778808757505919e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RDPK3SpFSAL49 time per DOF per rhs",
            "value": 4.916070615826991e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RDPK3SpFSAL49 probe",
            "value": 1.6224582899404538e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RDPK3SpFSAL49 l2",
            "value": 3.895832214971201e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RK4 PID",
            "value": 5.4218608111786324e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RK4 time per DOF per rhs",
            "value": 4.9282216275624515e-8,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RK4 probe",
            "value": 1.218154388471504e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 maxwelltrixi_dgsem RK4 l2",
            "value": 3.886827155368631e-8,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 opensemba_hesthaven RK4 PID",
            "value": 1.4221493351878383e-7,
            "unit": "s",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          },
          {
            "name": "cavity/p3l2 opensemba_hesthaven RK4 probe",
            "value": 0.000003813094058280342,
            "unit": "absolute error",
            "extra": "threads=1, status=pass, https://git.uni-paderborn.de/pc2-ci/julia/MaxwellTrixi.jl/-/pipelines/170867"
          }
        ]
      }
    ]
  }
}