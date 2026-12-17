# Dinləmə tapşırıqlarında sürüşmə — 360×640 (17 Dek 2026)

**Necə ölçüldü:**
- `expo export --platform web`, Chromium 360×640.
- Hər tapşırıq tək açıldı (müvəqqəti `only` süzgəci).
- Ölçülən: səhifənin və ya içdəki sürüşən blokun artığı (`scrollHeight − clientHeight`, pt).
- Yoxlanan: Bölmə 1–6-nın 128 dinləmə tapşırığı (`choice`, `write`, `match`, `drag`, `two`, `profile` + `audio`).

**Nəticə:**
- 128 tapşırığın **75-i sürüşür**. Bu, L1 işindən əvvəl də belə idi; ölçmə L1 dəyişikliyi olmadan quruldu.
- Qayda 9 (dərs ekranı sürüşmür) bu ölçüdə pozulur.
- Nümunə: “Nömrəni yığ” (u2d1a_c07): rəqəm klaviaturası 93 pt sığmır. Həmin ekranda “Kömək” düyməsi də sağ kənardan çıxır.
- Telefonda baxılmalıdır: real telefonun 360×640 ekranında status zolağı və naviqasiya ayrıca yer tutur.

Ayrıca iş kimi planlaşdırılmalıdır (`YOXLAMA_VE_ISLER.md`).

| Dərs | Tapşırıq | Artıq (pt) |
|---|---|---|
| `a1_en_b1_v2_d3` | `d3_c08` | 20 |
| `a1_en_b1_v2_d5` | `d5_c02` | 20 |
| `a1_en_b1_v2_d7` | `d7_c02` | 20 |
| `a1_en_b1_v2_d7` | `d7_c05` | 20 |
| `a1_en_b1_v2_d8` | `d8_c03` | 43 |
| `a1_en_b2_d1a` | `u2d1a_c05` | 66 |
| `a1_en_b2_d1a` | `u2d1a_c07` | 93 |
| `a1_en_b2_d1b` | `u2d1b_c05` | 43 |
| `a1_en_b2_d1b` | `u2d1b_c07` | 93 |
| `a1_en_b2_d2` | `u2d2_c03` | 43 |
| `a1_en_b2_d2` | `u2d2_c08` | 93 |
| `a1_en_b2_d3a` | `u2d3a_c06` | 34 |
| `a1_en_b2_d3a` | `u2d3a_c08` | 43 |
| `a1_en_b2_d3a` | `u2d3a_c12` | 43 |
| `a1_en_b2_d3b` | `u2d3b_c05` | 34 |
| `a1_en_b2_d3b` | `u2d3b_c07` | 43 |
| `a1_en_b2_d3b` | `u2d3b_c17` | 43 |
| `a1_en_b2_d3b` | `u2d3b_c11` | 66 |
| `a1_en_b2_d3b` | `u2d3b_c15` | 34 |
| `a1_en_b2_d3c` | `u2d3c_c05` | 34 |
| `a1_en_b2_d3c` | `u2d3c_c09` | 43 |
| `a1_en_b2_d3c` | `u2d3c_c12` | 43 |
| `a1_en_b2_d4` | `u2d4_c05` | 34 |
| `a1_en_b2_d4` | `u2d4_c14` | 43 |
| `a1_en_b2_d6` | `u2d6_c03` | 43 |
| `a1_en_b2_d7a` | `u2d7a_c03` | 66 |
| `a1_en_b2_d7a` | `u2d7a_c05` | 93 |
| `a1_en_b2_d7a` | `u2d7a_c14` | 34 |
| `a1_en_b2_d7a` | `u2d7a_c15` | 93 |
| `a1_en_b2_d7b` | `u2d7b_c15` | 43 |
| `a1_en_b2_d8` | `u2d8_c03` | 43 |
| `a1_en_b2_d8` | `u2d8_c04` | 100 |
| `a1_en_b2_d8` | `u2d8_c06` | 93 |
| `a1_en_b3_d1` | `u3d1_c03` | 59 |
| `a1_en_b3_d2a` | `u3d2a_c03` | 98 |
| `a1_en_b3_d2a` | `u3d2a_c05` | 100 |
| `a1_en_b3_d2a` | `u3d2a_c09` | 43 |
| `a1_en_b3_d2b` | `u3d2b_c11` | 100 |
| `a1_en_b3_d3a` | `u3d3a_c03` | 66 |
| `a1_en_b3_d3b` | `u3d3b_c17` | 43 |
| `a1_en_b3_d5a` | `u3d5a_c03` | 27 |
| `a1_en_b3_d5b` | `u3d5b_c03` | 105 |
| `a1_en_b3_d6` | `u3d6_c03` | 20 |
| `a1_en_b3_d7` | `u3d7_c03` | 91 |
| `a1_en_b3_d8` | `u3d8_c03` | 91 |
| `a1_en_b3_d8` | `u3d8_c05` | 100 |
| `a1_en_b3_d8` | `u3d8_c10` | 93 |
| `a1_en_b4_d1` | `u4d1_c03` | 59 |
| `a1_en_b4_d2a` | `u4d2a_c03` | 43 |
| `a1_en_b4_d2b` | `u4d2b_drag` | 108 |
| `a1_en_b4_d3` | `u4d3_c03` | 43 |
| `a1_en_b4_d4` | `u4d4_c16` | 27 |
| `a1_en_b4_d5` | `u4d5_c05` | 27 |
| `a1_en_b4_d6` | `u4d6_c05` | 43 |
| `a1_en_b4_d6` | `u4d6_c16` | 93 |
| `a1_en_b4_d7` | `u4d7_c03` | 43 |
| `a1_en_b4_d8` | `u4d8_c03` | 75 |
| `a1_en_b4_d8` | `u4d8_c05` | 34 |
| `a1_en_b4_d8` | `u4d8_c10` | 93 |
| `a1_en_b5_d1` | `u5d1_c03` | 66 |
| `a1_en_b5_d2` | `u5d2_c03` | 43 |
| `a1_en_b5_d3` | `u5d3_c04` | 20 |
| `a1_en_b5_d4` | `u5d4_c03` | 43 |
| `a1_en_b5_d5` | `u5d5_c03` | 43 |
| `a1_en_b5_d6` | `u5d6_c08` | 98 |
| `a1_en_b5_d7` | `u5d7_c03` | 27 |
| `a1_en_b5_d8` | `u5d8_c03` | 75 |
| `a1_en_b6_d1` | `u6d1_c04` | 43 |
| `a1_en_b6_d2` | `u6d2_c03` | 43 |
| `a1_en_b6_d3` | `u6d3_c03` | 66 |
| `a1_en_b6_d4` | `u6d4_c05` | 43 |
| `a1_en_b6_d5` | `u6d5_c05` | 43 |
| `a1_en_b6_d6` | `u6d6_c07` | 43 |
| `a1_en_b6_d7` | `u6d7_c04` | 20 |
| `a1_en_b6_d8` | `u6d8_c03` | 75 |
