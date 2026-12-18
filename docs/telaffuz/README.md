# Tələffüz işi (EN) — 18 Dek 2026

**2-ci mərhələ (qurulub):** ortaq baza `src/data/pronunciation/en.json`, görünüş `src/components/design/Reading.tsx`, yoxlama `scripts/check-pronunciation.cjs`, dərs izahlarındakı köhnə oxunuşlar standarta salındı. Yeni söz qaydası: `STANDART_EN.md` §7. Səs faylları dəyişmədi və dinlənmədi. İnteraktiv Səs bələdçisi sonrakı mərhələdədir.

**1-ci mərhələ:** audit, standart, plan və maket (aşağıdakı fayllar).

| Fayl | Nədir |
|---|---|
| `STANDART_EN.md` | Fonetik standartın təklifi (Amerika ingiliscəsi): hərf cədvəli, heca və vurğu, cümlə oxunuşu, görünüş, Səs bələdçisi |
| `AUDIT_HESABATI.md` | Bölmə 1–6 auditi: rəqəmlər, A səhvləri, izah mətnləri, səs, sahibin qərarları, lüğət müqayisəsi |
| `BAZA_VE_YOXLAMA_PLANI.md` | Ortaq tələffüz bazası (`en.json`) və `check-pronunciation.cjs` planı |
| `maket/oncesi_sonrasi.png` | 10 söz və 5 cümlə: indiki və təklif olunan görünüş |
| `maket/telefon_360.png`, `maket/olcu.txt` | 360 genişlikdə görünüş və 5 ölçüdə ölçmə |
| `audit/inventar.csv` | 282 unikal söz və ifadə: hamısının IPA-sı, oxunuşu, vurğusu, CMU forması və harada işləndiyi |
| `audit/sozler_*.md`, `audit/izah_metnleri.md` | Auditorların cədvəlləri. "Təklif" sütunu qaralamadır |
| `audit/lugetler.json` | Cambridge US və Oxford NAmE IPA-ları |
| `audit/*.cjs`, `audit/*.py` | İstifadə olunan skriptlər. Scratchpad yolları ilə yazılıb, arxiv üçün saxlanılıb |

| `baza/gen_db.cjs`, `baza/targets.cjs` | 2-ci mərhələdə bazanı yaradan skriptlər (arxiv; scratchpad yolları ilə) |
