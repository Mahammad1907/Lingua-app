// Where the pictures of Bölmə 5+ lessons (and Bölmə 3–4 decor, owner 19 Dec 2026) are downloaded from (AGENTS rule 16; owner, 18 Dec 2026:
// “Bölmə 5–6 şəkilləri bölmə açılanda yüklənsin və keşdə saxlansın”, docs/ekran-v2/SAHIB_QERARLARI_18DEK.md §7).
// Mirrors src/config/remoteAudio.ts: the ONE place to change the host. The path after the base is `<file>.webp`
// (images-remote/shared/ in the repository, src/data/remoteImageFiles.ts).
//
// The pictures are one SHARED library (the owner, 18 Dec 2026): not per course language — English, German, Russian and
// later courses use the same files (no text inside a picture, so nothing to translate).
//
// A commit (not a branch) never changes, so a file once downloaded stays right. When pictures are added: commit
// images-remote/shared/, set `ready: true` in the list, then put that commit here (check-remote-images fails while the
// commit lacks a file the app lists as ready). The commit must be in this branch's history (merged with a merge commit,
// never squash/rebase, so the commit stays reachable on GitHub; docs/ekran-v2/UZAQ_SEKILLER_BOLME_3_4.md).
export const REMOTE_IMAGES_BASE = 'https://raw.githubusercontent.com/mahammad1907/lingua-app/2b1800a506c17c4dc84983616e9f3f50eb01e86b/images-remote/shared';
