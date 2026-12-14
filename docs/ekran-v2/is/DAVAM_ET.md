# V2 işi — harada dayandıq (14 Dek, limit üçün fasilə)

Hazır və yoxlanmış (rəyçi 3 dövrə, sonda təmiz):
- `docs/ekran-v2/YENI_EKRANLAR_KATALOQU_V2.md`
- `docs/ekran-v2/EKRAN_MEXANIKALARI_VE_REJIMLER.md`

Yarımçıq (limit qənaəti üçün dayandırıldı):
- Mərhələ 3, xəritə: 60 hissədən 5-i hazırdır (`is/map/out/`): u1_d1, u1_d8, u4_d6, u6_d3, u6_d8. Hamısı `check.cjs`-dən 0 səhvlə keçir.
- Mərhələ 4, sənədlər: 7 sənəd başlamışdı, heç biri bitməyib.
- Mərhələ 5, maketlər: S1, S2, S3, L1 HTML hazırdır (`is/maketler/`), R1 və W1 yoxdur. Hələ yoxlanmayıb.

Davam etmək üçün:
1. Qalan hissələr: `chunks.cjs` hissə siyahısını verir; `map/out`-da olmayanları `wf_map.js` ilə işlət.
2. Sonra `check.cjs all`, bölmə yoxlayıcıları, `assemble.cjs`.
3. Sənədlər (`wf_docs.js`), maketlər R1, W1 (`is/maketler/wf_mock.js`), yekun hesabat.

Qeyd: skriptlərdə yollar scratchpad-a yazılıb (`/tmp/claude-0/.../v2`); yeni sessiyada həmin qovluğu bu fayllardan bərpa et.
