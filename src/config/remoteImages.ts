// Where the pictures of Bölmə 5+ lessons kept outside the app are downloaded from (AGENTS rule 16; owner, 18 Dec 2026:
// “Bölmə 5–6 şəkilləri bölmə açılanda yüklənsin və keşdə saxlansın”, docs/ekran-v2/SAHIB_QERARLARI_18DEK.md §7).
// Mirrors src/config/remoteAudio.ts: the ONE place to change the host. The path after the base is `<file>.webp`
// (images-remote/shared/ in the repository, src/data/remoteImageFiles.ts).
//
// The pictures are one SHARED library (the owner, 18 Dec 2026): not per course language — English, German, Russian and
// later courses use the same files (no text inside a picture, so nothing to translate).
//
// A commit (not a branch) never changes, so a file once downloaded stays right. When pictures are added: commit
// images-remote/shared/, set `ready: true` in the list, then put that commit here (check-remote-images fails while the
// commit lacks a file the app lists as ready). Until the first picture is ready this is the audio commit (no image files).
export const REMOTE_IMAGES_BASE = 'https://raw.githubusercontent.com/mahammad1907/lingua-app/9a8407db9e5106dc4b53745ec7ab674aa1124431/images-remote/shared';
