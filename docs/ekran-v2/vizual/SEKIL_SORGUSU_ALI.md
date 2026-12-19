# Şəkil sorğusu — Alinin masa pozası (19 Dek 2026)

**Niyə lazımdır:** S2.sec `d3_c10` təkrarında Ali (qıvrım saçlı gənc, `curly`, səsi `strangerM2`) masa pozasında (`sehne/p2_curly_table.png`) danışır. Danışan ağız qatı var (`p1_curly_talk.png`-dən kəsilib: başı masa pozasının başı ilə piksel-piksel eynidir, ölçülüb). Göz qırpma və dinləmə üçün material yoxdur: mövcud `sehne/p1_curly_listen.png`-də baş bütöv yenidən çəkilib (`SEKIL_SORGUSU_FAZA0.md` Əlavə 3) — qat kimi yararsızdır. Göz kodla çəkilmir (AGENTS 24). Hələlik Ali qırpmır və dinləyəndə üzü dəyişmir — “Müvəqqəti həllər”də (`docs/YOXLAMA_VE_ISLER.md`).

**Necə:** ChatGPT-də istinad şəklini əlavə et və aşağıdakı promptu yapışdır (hər şəkil üçün ayrıca).

## 1. Göz qırpma

```
Now the SAME image again, identical in every pixel except the eyes: both eyes gently closed in a natural, relaxed blink — the upper eyelid lowered to a soft curved line with the same lashes, no squint, no smile change, eyebrows unchanged. Same canvas size, same position, same transparent background, no other change.
```

## 2. Dinləmə ifadəsi

```
Now the SAME image again, identical in every pixel except the face expression: a calm, attentive listening expression — eyes looking slightly toward the speaker, eyebrows a little raised, mouth closed in a soft neutral line. Head, hair, ears, outline, body and clothes must stay exactly the same, same canvas size and position, transparent background, no other change.
```

| # | Fayl adı (yükləmə: `docs/ekran-v2/vizual/chatgpt/yeni/`) | İstinad (mənbə şəkil) | Ölçü | Harada |
|---|---|---|---|---|
| 1 | `p2_curly_table_blink.png` | `docs/ekran-v2/vizual/chatgpt/sehne/p2_curly_table.png` | 1024×1536, şəffaf | S2.sec `d3_c10` təkrarı (Ali) |
| 2 | `p2_curly_table_listen.png` | `docs/ekran-v2/vizual/chatgpt/sehne/p2_curly_table.png` | 1024×1536, şəffaf | S2.sec `d3_c10` təkrarı (Ali) |

**Qəbul:** Claude hər şəklin `p2_curly_table.png` ilə fərqini ölçür — göz qırpmada fərq yalnız göz sahəsində, dinləmədə yalnız üzdə (qaş, göz, ağız; `build-table-art.py` `LISTEN_BOX`) olmalıdır. Fərq başqa yerdədirsə, şəkil təkrar istənir. Həcm: göz qatı ≈ 1–3 KB, dinləmə qatları ≈ 2–4 KB (ölçüləcək).
