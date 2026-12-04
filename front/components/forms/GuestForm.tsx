import handleGuestLogin from "@/actions/handleGuestLogin";

/** 置く場所の背景色に合わせて、ボタンの見た目は呼び出し側から渡す */
export function GuestForm({ className }: { className: string }) {
	return (
		<form action={handleGuestLogin} className="flex">
			<button type="submit" className={`w-full cursor-pointer ${className}`}>
				ゲストで試す
			</button>
		</form>
	);
}

export default GuestForm;
