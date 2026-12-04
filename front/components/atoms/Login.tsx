"use client";
import Image from "next/image";
import { handleGoogleLogin } from "@/actions/handleGoogleLogin";
import { secondaryButtonClassName } from "@/app/lib/buttonStyles";

export default function Login() {
	return (
		<form action={handleGoogleLogin} className="flex">
			<button
				type="submit"
				className={`w-full cursor-pointer gap-3 ${secondaryButtonClassName}`}
			>
				<Image src="/google.svg" alt="Googleアイコン" width={20} height={20} />
				<span>Googleで続行</span>
			</button>
		</form>
	);
}
