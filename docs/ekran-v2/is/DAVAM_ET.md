# V2 işi — harada dayandıq (14 Dek, limit üçün fasilə)

Hazır və yoxlanmış (rəyçi 3 dövrə, sonda təmiz):
- `docs/ekran-v2/YENI_EKRANLAR_KATALOQU_V2.md`
- `docs/ekran-v2/EKRAN_MEXANIKALARI_VE_REJIMLER.md`

Yarımçıq (limit qənaəti üçün dayandırıldı):
- Mərhələ 3, xəritə: 60 hissədən 5-i hazırdır (`is/map/out/`): u1_d1, u1_d8, u4_d6, u6_d3, u6_d8. Hamısı `check.cjs`-dən 0 səhvlə keçir.
- Mərhələ 4, sənədlər: 7 sənəd başlamışdı, heç biri bitməyib.
- Mərhələ 5, maketlər: S1, S2, S3, L1 HTML hazırdır (`is/maketler/`), R1 və W1 yoxdur. Hələ yoxlanmayıb.

Davam etmək üçün:
1. Konteyner yenidirsə: repo kökündə `bash docs/ekran-v2/is/restore.sh` (iş qovluğunu bərpa edir; yoxlanıb: hissə faylları və audit eynidir).
2. Qalan hissələr (55): `map/chunks.json` minus `map/out`. Hər bölmə üçün `wf_map.js` ilə workflow, args `{unit, chunks}`.
3. Sənədlər: `wf_docs.js`, args `{docs: [...]}` (7 sənəd). Maketlər: `wf_mock.js`, args `{screens: ["W1", "R1"]}`.
4. Sonra `check.cjs all`, bölmə yoxlayıcıları (Opus), `assemble.cjs`, sənəd rəyi, yekun hesabat, check-all, commit, push.
