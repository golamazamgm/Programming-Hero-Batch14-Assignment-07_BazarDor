'use client';
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import toast from 'react-hot-toast';


interface SignUpFormValues {
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
}

const SignUpPage = () => {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const userData: SignUpFormValues = Object.fromEntries(formData.entries());

        if (userData.password !== userData.confirmPassword) {
            toast.error("পাসওয়ার্ড এবং নিশ্চিত পাসওয়ার্ড মেলেনি।");
            return;
        }

        setIsSubmitting(true);
        try {
            const { data, error } = await authClient.signUp.email({
                email: userData.email as string,
                password: userData.password as string,
                name: userData.name as string,
            });

            if (error) {
                console.log("Sign-up error:", error);
                toast.error(`সাইন আপ ব্যর্থ হয়েছে: ${error.message || "আবার চেষ্টা করুন।"}`);
                return;
            }

            if (data) {
                toast.success("সাইন আপ সফল হয়েছে!");
                router.push("/");
                router.refresh();
            }
        } catch {
            toast.error("সাইন আপ করার সময় একটি সমস্যা হয়েছে। আবার চেষ্টা করুন।");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleGoogleSignUp = async () => {
        try {
            const { data, error } = await authClient.signIn.social({
                provider: "google",
            });
            if (error) {
                console.error("Google Sign-Up Error:", error);
                toast.error(`Google দিয়ে সাইন আপ ব্যর্থ হয়েছে: ${error.message || "আবার চেষ্টা করুন।"}`);
                return;
            }
            if (data) {
                toast.success("Google দিয়ে সাইন আপ সফল হয়েছে!");
                router.push("/");
                router.refresh();
            }
        } catch {
            toast.error("Google দিয়ে সাইন আপ করার সময় একটি সমস্যা হয়েছে। আবার চেষ্টা করুন।");
        }
    }

    const handleGitHubSignUp = async () => {
        try {
            const { data, error } = await authClient.signIn.social({
                provider: "github",
            });
            if (error) {
                console.error("GitHub Sign-Up Error:", error);
                toast.error(`GitHub দিয়ে সাইন আপ ব্যর্থ হয়েছে: ${error.message || "আবার চেষ্টা করুন।"}`);
                return;
            }
            if (data) {
                toast.success("GitHub দিয়ে সাইন আপ সফল হয়েছে!");
                router.push("/");
                router.refresh();
            }
        } catch {
            toast.error("GitHub দিয়ে সাইন আপ করার সময় একটি সমস্যা হয়েছে। আবার চেষ্টা করুন।");
        }
    }

    return (
        <div className="max-w-md mx-auto px-4 py-10 sm:py-14">
            {/* Page Heading */}
            <div className="text-center">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    অ্যাকাউন্ট তৈরি করুন
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-1.5">
                    বিনা খরচে সাইন আপ করে সব বিস্তারিত দাম দেখুন।
                </p>
            </div>

            {/* Sign-Up Card */}
            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-7 shadow-2xs mt-6">
                <form className="space-y-4" onSubmit={handleSubmit}>
                    {/* Name */}
                    <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                            নাম
                        </label>
                        <input
                            type="text"
                            name="name"
                            placeholder="যেমন: রহিম উদ্দিন"
                            required
                            className="input input-bordered w-full h-11 rounded-xl bg-white border-gray-200 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#0c8a3e]"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                            ইমেইল
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            required
                            className="input input-bordered w-full h-11 rounded-xl bg-white border-gray-200 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#0c8a3e]"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                            পাসওয়ার্ড
                        </label>
                        <input
                            type="password"
                            name="password"
                            placeholder="কমপক্ষে ৮ অক্ষর"
                            minLength={8}
                            required
                            className="input input-bordered w-full h-11 rounded-xl bg-white border-gray-200 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#0c8a3e]"
                        />
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                            পাসওয়ার্ড নিশ্চিত করুন
                        </label>
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="আবার লিখুন"
                            minLength={8}
                            required
                            className="input input-bordered w-full h-11 rounded-xl bg-white border-gray-200 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#0c8a3e]"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn w-full h-11 min-h-0 rounded-xl bg-[#0c8a3e] hover:bg-[#097233] border-none text-white font-semibold text-sm shadow-none mt-2 disabled:opacity-60"
                    >
                        {isSubmitting ? 'অ্যাকাউন্ট তৈরি হচ্ছে...' : 'অ্যাকাউন্ট তৈরি করুন'}
                    </button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-3 my-5">
                    <div className="h-px bg-gray-200 flex-1" />
                    <span className="text-xs text-gray-400">অথবা</span>
                    <div className="h-px bg-gray-200 flex-1" />
                </div>

                {/* Social Auth Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                        type="button"
                        onClick={handleGoogleSignUp}
                        className="btn btn-outline h-10 min-h-0 px-3 rounded-xl border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 text-gray-700 font-medium text-xs flex items-center justify-center gap-2 shadow-none"
                    >
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                            <path
                                fill="#4285F4"
                                d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                            />
                            <path
                                fill="#34A853"
                                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                            />
                            <path
                                fill="#FBBC05"
                                d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                            />
                            <path
                                fill="#EA4335"
                                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                            />
                        </svg>
                        <span>Google দিয়ে চালিয়ে যান</span>
                    </button>

                    <button
                        type="button"
                        onClick={handleGitHubSignUp}
                        className="btn btn-outline h-10 min-h-0 px-3 rounded-xl border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 text-gray-700 font-medium text-xs flex items-center justify-center gap-2 shadow-none"
                    >
                        <svg className="w-4 h-4 shrink-0 fill-gray-900" viewBox="0 0 24 24">
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                        <span>GitHub দিয়ে চালিয়ে যান</span>
                    </button>
                </div>

                {/* Sign-In Redirect */}
                <p className="text-center font-bold text-xs sm:text-sm text-gray-600 mt-5">
                    অ্যাকাউন্ট আছে?{' '}
                    <Link
                        href="/sign-in"
                        className="text-[#0c8a3e] font-semibold hover:underline"
                    >
                        সাইন ইন করুন
                    </Link>
                </p>
            </div>

            {/* Back to Home Link */}
            <div className="text-center mt-6">
                <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 hover:text-gray-800 transition-colors"
                >
                    <span>←</span>
                    <span>হোম পেজে ফিরে যান</span>
                </Link>
            </div>
        </div>
    );
};

export default SignUpPage;