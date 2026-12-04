import ReactPaginate from "react-paginate";
import type { Pagination } from "@/types/result";

interface PaginateProps {
	currentPage: number;
	pagination: Pagination;
	onPageChange: (item: { selected: number }) => void;
}

// react-paginateは現在のページに aria-current="page"、押せない前後ボタンに aria-disabled="true" を付けるため、
// 状態ごとの見た目はaria属性のバリアントで切り替える（クラスの後付けだと上書きの優先順位が不定になる）
const itemClassName =
	"flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-lg px-2 text-sm font-medium text-slate-600 transition hover:bg-zinc-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600";

const pageLinkClassName = `${itemClassName} aria-[current=page]:cursor-default aria-[current=page]:bg-sky-600 aria-[current=page]:font-semibold aria-[current=page]:text-white`;

const edgeLinkClassName = `${itemClassName} gap-1 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:hover:bg-transparent aria-disabled:hover:text-slate-600`;

function Chevron({ direction }: { direction: "left" | "right" }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 20 20"
			fill="currentColor"
			className="h-4 w-4"
		>
			<path
				fillRule="evenodd"
				d={
					direction === "left"
						? "M12.79 5.23a.75.75 0 0 1-.02 1.06L8.832 10l3.938 3.71a.75.75 0 1 1-1.04 1.08l-4.5-4.25a.75.75 0 0 1 0-1.08l4.5-4.25a.75.75 0 0 1 1.06.02Z"
						: "M7.21 14.77a.75.75 0 0 1 .02-1.06L11.168 10 7.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 0 1-1.06-.02Z"
				}
				clipRule="evenodd"
			/>
		</svg>
	);
}

export default function Paginate({
	currentPage,
	pagination,
	onPageChange,
}: PaginateProps) {
	// 1ページに収まるときは、押せない前後ボタンだけが並ぶのを避けて何も表示しない
	if (pagination.pages <= 1) return null;

	return (
		<ReactPaginate
			forcePage={currentPage - 1}
			onPageChange={onPageChange}
			pageCount={pagination.pages}
			pageRangeDisplayed={3}
			marginPagesDisplayed={1}
			breakLabel="…"
			previousLabel={
				<>
					<Chevron direction="left" />
					<span className="hidden sm:inline">前へ</span>
				</>
			}
			nextLabel={
				<>
					<span className="hidden sm:inline">次へ</span>
					<Chevron direction="right" />
				</>
			}
			previousAriaLabel="前のページ"
			nextAriaLabel="次のページ"
			ariaLabelBuilder={(page, selected) =>
				selected ? `${page}ページ目（現在のページ）` : `${page}ページ目`
			}
			containerClassName="mt-8 flex items-center justify-center gap-1"
			pageLinkClassName={pageLinkClassName}
			previousLinkClassName={edgeLinkClassName}
			nextLinkClassName={edgeLinkClassName}
			breakLinkClassName="flex h-9 w-6 cursor-pointer items-center justify-center text-sm text-zinc-400 transition hover:text-slate-700"
		/>
	);
}
