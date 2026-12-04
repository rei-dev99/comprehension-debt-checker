"use client";
import { handleLogout } from "@/actions/handleLogout";

export default function Logout() {
	return (
		<form
			action={handleLogout}
			onSubmit={(e) => {
				if (!confirm("ログアウトしますか？")) {
					e.preventDefault();
				}
			}}
		>
			<button
				type="submit"
				className="cursor-pointer text-sm font-medium text-zinc-500 underline-offset-4 transition hover:text-zinc-800 hover:underline"
			>
				ログアウト
			</button>
		</form>
	);
}
