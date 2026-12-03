/**
 * DUMMY SNAPSHOT — no API calls.
 *
 * Every name, mint and number below is fabricated for the interface. The real
 * pipeline writes the same shape. To swap it in, change the import in api.js:
 *
 *   import snapshot from './snapshot.json'
 *
 * The JSON must match this object exactly (see README).
 */
const snapshot = {
  "generated_at": "2026-12-01T00:00:00Z",
  "is_placeholder": true,
  "universe": {
    "tokens_per_sector": 40,
    "exclusions": [
      "stablecoins",
      "wrapped major assets"
    ],
    "notes": "Up to 40 tokens per sector. Circulating market cap. Solana pools only. Token lists show the largest sampled tokens."
  },
  "sectors": [
    {
      "id": "defi",
      "name": "DeFi",
      "paper_cap": 4300000000,
      "real_liquidity": 900000000,
      "backing_ratio": 0.20930232558139536,
      "wow_change_pp": -0.4,
      "top3_share": 0.52,
      "token_count": 40,
      "low_confidence": false,
      "exit_test_pass_rate": 0.7,
      "history": [
        {
          "week": "2026-11-10",
          "backing_ratio": 0.212
        },
        {
          "week": "2026-11-17",
          "backing_ratio": 0.21
        },
        {
          "week": "2026-11-24",
          "backing_ratio": 0.213
        },
        {
          "week": "2026-12-01",
          "backing_ratio": 0.209
        }
      ],
      "tokens": [
        {
          "symbol": "TKA",
          "name": "DeFi Token A",
          "mint": "MockMintDeFiA1111111111111111111111111111",
          "market_cap": 1028560000,
          "liquidity": 403538943,
          "backing_ratio": 0.3923338871820798,
          "top_pool": "TKA / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.00004955905536703718,
          "exit_value_10k": 10000
        },
        {
          "symbol": "TKB",
          "name": "DeFi Token B",
          "mint": "MockMintDeFiB1111111111111111111111111111",
          "market_cap": 693160000,
          "liquidity": 186480108,
          "backing_ratio": 0.26902895146863637,
          "top_pool": "TKB / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.00010723854379751887,
          "exit_value_10k": 9999
        },
        {
          "symbol": "TKC",
          "name": "DeFi Token C",
          "mint": "MockMintDeFiC1111111111111111111111111111",
          "market_cap": 514280000,
          "liquidity": 83013725,
          "backing_ratio": 0.1614173699152213,
          "top_pool": "TKC / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.00024086598547758757,
          "exit_value_10k": 9998
        },
        {
          "symbol": "TKD",
          "name": "DeFi Token D",
          "mint": "MockMintDeFiD1111111111111111111111111111",
          "market_cap": 632254373,
          "liquidity": 0,
          "backing_ratio": 0,
          "top_pool": "—",
          "no_pool_data": true,
          "slippage_10k": null,
          "exit_value_10k": 0
        },
        {
          "symbol": "TKE",
          "name": "DeFi Token E",
          "mint": "MockMintDeFiE1111111111111111111111111111",
          "market_cap": 383840012,
          "liquidity": 133382765,
          "backing_ratio": 0.34749572954890384,
          "top_pool": "TKE / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.00014992193002896155,
          "exit_value_10k": 9999
        },
        {
          "symbol": "TKF",
          "name": "DeFi Token F",
          "mint": "MockMintDeFiF1111111111111111111111111111",
          "market_cap": 286658311,
          "liquidity": 33418400,
          "backing_ratio": 0.11657921196640275,
          "top_pool": "TKF / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.000598114742332169,
          "exit_value_10k": 9994
        },
        {
          "symbol": "TKG",
          "name": "DeFi Token G",
          "mint": "MockMintDeFiG1111111111111111111111111111",
          "market_cap": 233028289,
          "liquidity": 165000,
          "backing_ratio": 0.0007080685384082274,
          "top_pool": "TKG / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.10810810810810811,
          "exit_value_10k": 8919
        },
        {
          "symbol": "TKH",
          "name": "DeFi Token H",
          "mint": "MockMintDeFiH1111111111111111111111111111",
          "market_cap": 198441928,
          "liquidity": 38260414,
          "backing_ratio": 0.19280408321773612,
          "top_pool": "TKH / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0005224603892737419,
          "exit_value_10k": 9995
        },
        {
          "symbol": "TKI",
          "name": "DeFi Token I",
          "mint": "MockMintDeFiI1111111111111111111111111111",
          "market_cap": 174029527,
          "liquidity": 92000,
          "backing_ratio": 0.0005286459234012628,
          "top_pool": "TKI / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.17857142857142858,
          "exit_value_10k": 8214
        },
        {
          "symbol": "TKJ",
          "name": "DeFi Token J",
          "mint": "MockMintDeFiJ1111111111111111111111111111",
          "market_cap": 155747560,
          "liquidity": 21648645,
          "backing_ratio": 0.13899829313537881,
          "top_pool": "TKJ / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0009229926467483315,
          "exit_value_10k": 9991
        }
      ]
    },
    {
      "id": "rwa",
      "name": "RWA",
      "paper_cap": 700000000,
      "real_liquidity": 120000000,
      "backing_ratio": 0.17142857142857143,
      "wow_change_pp": 2.1,
      "top3_share": 0.64,
      "token_count": 9,
      "low_confidence": true,
      "exit_test_pass_rate": 0.6666666666666666,
      "history": [
        {
          "week": "2026-11-10",
          "backing_ratio": 0.143
        },
        {
          "week": "2026-11-17",
          "backing_ratio": 0.148
        },
        {
          "week": "2026-11-24",
          "backing_ratio": 0.15
        },
        {
          "week": "2026-12-01",
          "backing_ratio": 0.171
        }
      ],
      "tokens": [
        {
          "symbol": "TKA",
          "name": "RWA Token A",
          "mint": "MockMintRWAA1111111111111111111111111111",
          "market_cap": 206080000,
          "liquidity": 56166542,
          "backing_ratio": 0.2725472729037267,
          "top_pool": "TKA / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.00035595712581849224,
          "exit_value_10k": 9996
        },
        {
          "symbol": "TKB",
          "name": "RWA Token B",
          "mint": "MockMintRWAB1111111111111111111111111111",
          "market_cap": 138880000,
          "liquidity": 25955221,
          "backing_ratio": 0.1868895521313364,
          "top_pool": "TKB / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0007699645750848472,
          "exit_value_10k": 9992
        },
        {
          "symbol": "TKC",
          "name": "RWA Token C",
          "mint": "MockMintRWAC1111111111111111111111111111",
          "market_cap": 103040000,
          "liquidity": 11554260,
          "backing_ratio": 0.11213373447204969,
          "top_pool": "TKC / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0017279722418539068,
          "exit_value_10k": 9983
        },
        {
          "symbol": "TKD",
          "name": "RWA Token D",
          "mint": "MockMintRWAD1111111111111111111111111111",
          "market_cap": 83494248,
          "liquidity": 0,
          "backing_ratio": 0,
          "top_pool": "—",
          "no_pool_data": true,
          "slippage_10k": null,
          "exit_value_10k": 0
        },
        {
          "symbol": "TKE",
          "name": "RWA Token E",
          "mint": "MockMintRWAE1111111111111111111111111111",
          "market_cap": 50689144,
          "liquidity": 12236309,
          "backing_ratio": 0.24139900646181756,
          "top_pool": "TKE / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0016318126444103197,
          "exit_value_10k": 9984
        },
        {
          "symbol": "TKF",
          "name": "RWA Token F",
          "mint": "MockMintRWAF1111111111111111111111111111",
          "market_cap": 37855523,
          "liquidity": 165000,
          "backing_ratio": 0.004358677068072735,
          "top_pool": "TKF / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.10810810810810811,
          "exit_value_10k": 8919
        },
        {
          "symbol": "TKG",
          "name": "RWA Token G",
          "mint": "MockMintRWAG1111111111111111111111111111",
          "market_cap": 30773250,
          "liquidity": 9106065,
          "backing_ratio": 0.29590845945748334,
          "top_pool": "TKG / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.00219152504392638,
          "exit_value_10k": 9978
        },
        {
          "symbol": "TKH",
          "name": "RWA Token H",
          "mint": "MockMintRWAH1111111111111111111111111111",
          "market_cap": 26205844,
          "liquidity": 92000,
          "backing_ratio": 0.003510667315275173,
          "top_pool": "TKH / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.17857142857142858,
          "exit_value_10k": 8214
        },
        {
          "symbol": "TKI",
          "name": "RWA Token I",
          "mint": "MockMintRWAI1111111111111111111111111111",
          "market_cap": 22981991,
          "liquidity": 4724603,
          "backing_ratio": 0.20557848969656284,
          "top_pool": "TKI / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.004215315801975423,
          "exit_value_10k": 9958
        }
      ]
    },
    {
      "id": "ai",
      "name": "AI",
      "paper_cap": 1900000000,
      "real_liquidity": 210000000,
      "backing_ratio": 0.11052631578947368,
      "wow_change_pp": 1.2,
      "top3_share": 0.58,
      "token_count": 31,
      "low_confidence": false,
      "exit_test_pass_rate": 0.7,
      "history": [
        {
          "week": "2026-11-10",
          "backing_ratio": 0.094
        },
        {
          "week": "2026-11-17",
          "backing_ratio": 0.102
        },
        {
          "week": "2026-11-24",
          "backing_ratio": 0.099
        },
        {
          "week": "2026-12-01",
          "backing_ratio": 0.111
        }
      ],
      "tokens": [
        {
          "symbol": "TKA",
          "name": "AI Token A",
          "mint": "MockMintAIA1111111111111111111111111111",
          "market_cap": 506920000,
          "liquidity": 98075477,
          "backing_ratio": 0.1934732837528604,
          "top_pool": "TKA / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.00020388299860145439,
          "exit_value_10k": 9998
        },
        {
          "symbol": "TKB",
          "name": "AI Token B",
          "mint": "MockMintAIB1111111111111111111111111111",
          "market_cap": 341620000,
          "liquidity": 45321835,
          "backing_ratio": 0.13266739359522275,
          "top_pool": "TKB / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0004410937492935608,
          "exit_value_10k": 9996
        },
        {
          "symbol": "TKC",
          "name": "AI Token C",
          "mint": "MockMintAIC1111111111111111111111111111",
          "market_cap": 253460000,
          "liquidity": 20175526,
          "backing_ratio": 0.07960043399352955,
          "top_pool": "TKC / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0009903183507079737,
          "exit_value_10k": 9990
        },
        {
          "symbol": "TKD",
          "name": "AI Token D",
          "mint": "MockMintAID1111111111111111111111111111",
          "market_cap": 244447185,
          "liquidity": 28376399,
          "backing_ratio": 0.11608396717679527,
          "top_pool": "TKD / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0007043146562351093,
          "exit_value_10k": 9993
        },
        {
          "symbol": "TKE",
          "name": "AI Token E",
          "mint": "MockMintAIE1111111111111111111111111111",
          "market_cap": 148403260,
          "liquidity": 0,
          "backing_ratio": 0,
          "top_pool": "—",
          "no_pool_data": true,
          "slippage_10k": null,
          "exit_value_10k": 0
        },
        {
          "symbol": "TKF",
          "name": "AI Token F",
          "mint": "MockMintAIF1111111111111111111111111111",
          "market_cap": 110830103,
          "liquidity": 6371534,
          "backing_ratio": 0.05748920038448399,
          "top_pool": "TKF / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0031291392645333657,
          "exit_value_10k": 9969
        },
        {
          "symbol": "TKG",
          "name": "AI Token G",
          "mint": "MockMintAIG1111111111111111111111111111",
          "market_cap": 90095240,
          "liquidity": 165000,
          "backing_ratio": 0.0018313953101184923,
          "top_pool": "TKG / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.10810810810810811,
          "exit_value_10k": 8919
        },
        {
          "symbol": "TKH",
          "name": "AI Token H",
          "mint": "MockMintAIH1111111111111111111111111111",
          "market_cap": 76723187,
          "liquidity": 7294710,
          "backing_ratio": 0.09507829751649916,
          "top_pool": "TKH / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0027342163940880775,
          "exit_value_10k": 9973
        },
        {
          "symbol": "TKI",
          "name": "AI Token I",
          "mint": "MockMintAII1111111111111111111111111111",
          "market_cap": 67284672,
          "liquidity": 92000,
          "backing_ratio": 0.0013673247898124553,
          "top_pool": "TKI / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.17857142857142858,
          "exit_value_10k": 8214
        },
        {
          "symbol": "TKJ",
          "name": "AI Token J",
          "mint": "MockMintAIJ1111111111111111111111111111",
          "market_cap": 60216353,
          "liquidity": 4127519,
          "backing_ratio": 0.06854481871394635,
          "top_pool": "TKJ / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.004822159946705489,
          "exit_value_10k": 9952
        }
      ]
    },
    {
      "id": "depin",
      "name": "DePIN",
      "paper_cap": 1200000000,
      "real_liquidity": 90000000,
      "backing_ratio": 0.075,
      "wow_change_pp": 0.3,
      "top3_share": 0.71,
      "token_count": 18,
      "low_confidence": false,
      "exit_test_pass_rate": 0.7,
      "history": [
        {
          "week": "2026-11-10",
          "backing_ratio": 0.068
        },
        {
          "week": "2026-11-17",
          "backing_ratio": 0.071
        },
        {
          "week": "2026-11-24",
          "backing_ratio": 0.072
        },
        {
          "week": "2026-12-01",
          "backing_ratio": 0.075
        }
      ],
      "tokens": [
        {
          "symbol": "TKA",
          "name": "DePIN Token A",
          "mint": "MockMintDePINA1111111111111111111111111111",
          "market_cap": 391920000,
          "liquidity": 46828505,
          "backing_ratio": 0.11948485660338845,
          "top_pool": "TKA / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0004269079664335073,
          "exit_value_10k": 9996
        },
        {
          "symbol": "TKB",
          "name": "DePIN Token B",
          "mint": "MockMintDePINB1111111111111111111111111111",
          "market_cap": 264120000,
          "liquidity": 21640005,
          "backing_ratio": 0.08193247387551113,
          "top_pool": "TKB / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0009233608210155077,
          "exit_value_10k": 9991
        },
        {
          "symbol": "TKC",
          "name": "DePIN Token C",
          "mint": "MockMintDePINC1111111111111111111111111111",
          "market_cap": 195960000,
          "liquidity": 9633292,
          "backing_ratio": 0.049159481526842214,
          "top_pool": "TKC / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0020718320755240805,
          "exit_value_10k": 9979
        },
        {
          "symbol": "TKD",
          "name": "DePIN Token D",
          "mint": "MockMintDePIND1111111111111111111111111111",
          "market_cap": 106601028,
          "liquidity": 0,
          "backing_ratio": 0,
          "top_pool": "—",
          "no_pool_data": true,
          "slippage_10k": null,
          "exit_value_10k": 0
        },
        {
          "symbol": "TKE",
          "name": "DePIN Token E",
          "mint": "MockMintDePINE1111111111111111111111111111",
          "market_cap": 64717211,
          "liquidity": 6848986,
          "backing_ratio": 0.10582943693293581,
          "top_pool": "TKE / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0029116379040516316,
          "exit_value_10k": 9971
        },
        {
          "symbol": "TKF",
          "name": "DePIN Token F",
          "mint": "MockMintDePINF1111111111111111111111111111",
          "market_cap": 48331925,
          "liquidity": 1715980,
          "backing_ratio": 0.03550406899787253,
          "top_pool": "TKF / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.011520870056106637,
          "exit_value_10k": 9885
        },
        {
          "symbol": "TKG",
          "name": "DePIN Token G",
          "mint": "MockMintDePING1111111111111111111111111111",
          "market_cap": 39289653,
          "liquidity": 165000,
          "backing_ratio": 0.004199578957849284,
          "top_pool": "TKG / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.10810810810810811,
          "exit_value_10k": 8919
        },
        {
          "symbol": "TKH",
          "name": "DePIN Token H",
          "mint": "MockMintDePINH1111111111111111111111111111",
          "market_cap": 33458232,
          "liquidity": 1964610,
          "backing_ratio": 0.058718284935079655,
          "top_pool": "TKH / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.01007754672202599,
          "exit_value_10k": 9899
        },
        {
          "symbol": "TKI",
          "name": "DePIN Token I",
          "mint": "MockMintDePINI1111111111111111111111111111",
          "market_cap": 29342188,
          "liquidity": 92000,
          "backing_ratio": 0.0031354171679358065,
          "top_pool": "TKI / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.17857142857142858,
          "exit_value_10k": 8214
        },
        {
          "symbol": "TKJ",
          "name": "DePIN Token J",
          "mint": "MockMintDePINJ1111111111111111111111111111",
          "market_cap": 26259763,
          "liquidity": 1111622,
          "backing_ratio": 0.04233176057224888,
          "top_pool": "TKJ / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.01767374618026161,
          "exit_value_10k": 9823
        }
      ]
    },
    {
      "id": "memes",
      "name": "Memes",
      "paper_cap": 8400000000,
      "real_liquidity": 620000000,
      "backing_ratio": 0.07380952380952381,
      "wow_change_pp": -0.8,
      "top3_share": 0.46,
      "token_count": 40,
      "low_confidence": false,
      "exit_test_pass_rate": 0.6,
      "history": [
        {
          "week": "2026-11-10",
          "backing_ratio": 0.079
        },
        {
          "week": "2026-11-17",
          "backing_ratio": 0.083
        },
        {
          "week": "2026-11-24",
          "backing_ratio": 0.082
        },
        {
          "week": "2026-12-01",
          "backing_ratio": 0.074
        }
      ],
      "tokens": [
        {
          "symbol": "TKA",
          "name": "Memes Token A",
          "mint": "MockMintMemesA1111111111111111111111111111",
          "market_cap": 1777440000,
          "liquidity": 274014122,
          "backing_ratio": 0.1541622344495454,
          "top_pool": "TKA / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0000729836118729769,
          "exit_value_10k": 9999
        },
        {
          "symbol": "TKB",
          "name": "Memes Token B",
          "mint": "MockMintMemesB1111111111111111111111111111",
          "market_cap": 1197840000,
          "liquidity": 126625160,
          "backing_ratio": 0.10571124691110666,
          "top_pool": "TKB / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.00015792155025900714,
          "exit_value_10k": 9998
        },
        {
          "symbol": "TKC",
          "name": "Memes Token C",
          "mint": "MockMintMemesC1111111111111111111111111111",
          "market_cap": 888720000,
          "liquidity": 56368619,
          "backing_ratio": 0.06342674745701683,
          "top_pool": "TKC / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.000354681500534709,
          "exit_value_10k": 9996
        },
        {
          "symbol": "TKD",
          "name": "Memes Token D",
          "mint": "MockMintMemesD1111111111111111111111111111",
          "market_cap": 1389489259,
          "liquidity": 0,
          "backing_ratio": 0,
          "top_pool": "—",
          "no_pool_data": true,
          "slippage_10k": null,
          "exit_value_10k": 0
        },
        {
          "symbol": "TKE",
          "name": "Memes Token E",
          "mint": "MockMintMemesE1111111111111111111111111111",
          "market_cap": 843555375,
          "liquidity": 115182167,
          "backing_ratio": 0.13654369400467634,
          "top_pool": "TKE / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.00017360784541492176,
          "exit_value_10k": 9998
        },
        {
          "symbol": "TKF",
          "name": "Memes Token F",
          "mint": "MockMintMemesF1111111111111111111111111111",
          "market_cap": 629981637,
          "liquidity": 28858329,
          "backing_ratio": 0.0458082066287275,
          "top_pool": "TKF / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0006925608472706298,
          "exit_value_10k": 9993
        },
        {
          "symbol": "TKG",
          "name": "Memes Token G",
          "mint": "MockMintMemesG1111111111111111111111111111",
          "market_cap": 512120311,
          "liquidity": 165000,
          "backing_ratio": 0.0003221899160332268,
          "top_pool": "TKG / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.10810810810810811,
          "exit_value_10k": 8919
        },
        {
          "symbol": "TKH",
          "name": "Memes Token H",
          "mint": "MockMintMemesH1111111111111111111111111111",
          "market_cap": 436110749,
          "liquidity": 0,
          "backing_ratio": 0,
          "top_pool": "—",
          "no_pool_data": true,
          "slippage_10k": null,
          "exit_value_10k": 0
        },
        {
          "symbol": "TKI",
          "name": "Memes Token I",
          "mint": "MockMintMemesI1111111111111111111111111111",
          "market_cap": 382460240,
          "liquidity": 92000,
          "backing_ratio": 0.00024054788021886928,
          "top_pool": "TKI / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.17857142857142858,
          "exit_value_10k": 8214
        },
        {
          "symbol": "TKJ",
          "name": "Memes Token J",
          "mint": "MockMintMemesJ1111111111111111111111111111",
          "market_cap": 342282429,
          "liquidity": 18694603,
          "backing_ratio": 0.05461747789571752,
          "top_pool": "TKJ / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.001068684171392789,
          "exit_value_10k": 9989
        }
      ]
    },
    {
      "id": "gaming",
      "name": "Gaming",
      "paper_cap": 500000000,
      "real_liquidity": 20000000,
      "backing_ratio": 0.04,
      "wow_change_pp": -1.5,
      "top3_share": 0.49,
      "token_count": 22,
      "low_confidence": false,
      "exit_test_pass_rate": 0.7,
      "history": [
        {
          "week": "2026-11-10",
          "backing_ratio": 0.061
        },
        {
          "week": "2026-11-17",
          "backing_ratio": 0.058
        },
        {
          "week": "2026-11-24",
          "backing_ratio": 0.055
        },
        {
          "week": "2026-12-01",
          "backing_ratio": 0.04
        }
      ],
      "tokens": [
        {
          "symbol": "TKA",
          "name": "Gaming Token A",
          "mint": "MockMintGamingA1111111111111111111111111111",
          "market_cap": 112700000,
          "liquidity": 8579102,
          "backing_ratio": 0.07612335403726708,
          "top_pool": "TKA / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.0023258242546721737,
          "exit_value_10k": 9977
        },
        {
          "symbol": "TKB",
          "name": "Gaming Token B",
          "mint": "MockMintGamingB1111111111111111111111111111",
          "market_cap": 75950000,
          "liquidity": 3964504,
          "backing_ratio": 0.0521988676761027,
          "top_pool": "TKB / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.005019445331213119,
          "exit_value_10k": 9950
        },
        {
          "symbol": "TKC",
          "name": "Gaming Token C",
          "mint": "MockMintGamingC1111111111111111111111111111",
          "market_cap": 56350000,
          "liquidity": 1764844,
          "backing_ratio": 0.0313193256433008,
          "top_pool": "TKC / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.011205461093518537,
          "exit_value_10k": 9888
        },
        {
          "symbol": "TKD",
          "name": "Gaming Token D",
          "mint": "MockMintGamingD1111111111111111111111111111",
          "market_cap": 78112822,
          "liquidity": 0,
          "backing_ratio": 0,
          "top_pool": "—",
          "no_pool_data": true,
          "slippage_10k": null,
          "exit_value_10k": 0
        },
        {
          "symbol": "TKE",
          "name": "Gaming Token E",
          "mint": "MockMintGamingE1111111111111111111111111111",
          "market_cap": 47422095,
          "liquidity": 3197365,
          "backing_ratio": 0.06742352905328201,
          "top_pool": "TKE / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.006216267038399436,
          "exit_value_10k": 9938
        },
        {
          "symbol": "TKF",
          "name": "Gaming Token F",
          "mint": "MockMintGamingF1111111111111111111111111111",
          "market_cap": 35415634,
          "liquidity": 801084,
          "backing_ratio": 0.022619501884393767,
          "top_pool": "TKF / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.024358043756789804,
          "exit_value_10k": 9756
        },
        {
          "symbol": "TKG",
          "name": "Gaming Token G",
          "mint": "MockMintGamingG1111111111111111111111111111",
          "market_cap": 28789832,
          "liquidity": 165000,
          "backing_ratio": 0.005731190095169711,
          "top_pool": "TKG / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.10810810810810811,
          "exit_value_10k": 8919
        },
        {
          "symbol": "TKH",
          "name": "Gaming Token H",
          "mint": "MockMintGamingH1111111111111111111111111111",
          "market_cap": 24516808,
          "liquidity": 917154,
          "backing_ratio": 0.037409192909615314,
          "top_pool": "TKH / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.021341209662446087,
          "exit_value_10k": 9787
        },
        {
          "symbol": "TKI",
          "name": "Gaming Token I",
          "mint": "MockMintGamingI1111111111111111111111111111",
          "market_cap": 21500741,
          "liquidity": 92000,
          "backing_ratio": 0.004278922293887453,
          "top_pool": "TKI / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.17857142857142858,
          "exit_value_10k": 8214
        },
        {
          "symbol": "TKJ",
          "name": "Gaming Token J",
          "mint": "MockMintGamingJ1111111111111111111111111111",
          "market_cap": 19242068,
          "liquidity": 518947,
          "backing_ratio": 0.02696939850747851,
          "top_pool": "TKJ / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.037109400367754154,
          "exit_value_10k": 9629
        }
      ]
    }
  ],
  "errors": []
}

export default snapshot
