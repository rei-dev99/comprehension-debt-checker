/** ページ内で一番押してほしい操作。ヘッダーと同じブランドカラーで塗る */
export const primaryButtonClassName =
	"group inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600";

/** メインの操作と並べる補助的な操作。枠線だけにして主従をつける */
export const secondaryButtonClassName =
	"inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600";

/** 濃い色の背景（LPのヒーロー・CTA）の上で、メインの操作と並べる補助的な操作 */
export const secondaryOnDarkButtonClassName =
	"inline-flex items-center justify-center rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/70 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/** ブランドカラーの背景（LPのCTA）の上で一番押してほしい操作。背景と反転させて白で塗る */
export const primaryOnBrandButtonClassName =
	"group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-sky-700 shadow-sm transition hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
