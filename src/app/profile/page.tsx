'use client';

import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const banglaMonths = [
    'জানুয়ারি',
    'ফেব্রুয়ারি',
    'মার্চ',
    'এপ্রিল',
    'মে',
    'জুন',
    'জুলাই',
    'আগস্ট',
    'সেপ্টেম্বর',
    'অক্টোবর',
    'নভেম্বর',
    'ডিসেম্বর',
];

const toBanglaNumber = (num: number | string) =>
    num.toString().replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

const formatBanglaDate = (dateInput?: string | Date | null) => {
    if (!dateInput) return '—';
    const date = new Date(dateInput);
    if (Number.isNaN(date.getTime())) return String(dateInput);
    const day = toBanglaNumber(date.getDate());
    const month = banglaMonths[date.getMonth()];
    const year = toBanglaNumber(date.getFullYear());
    return `${day} ${month}, ${year}`;
};

const Profilepage = () => {
    const router = useRouter();
    const { data: session, isPending, refetch } = authClient.useSession();
    const user = session?.user;

    const [isEditing, setIsEditing] = useState(false);
    const [nameInput, setNameInput] = useState('');
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        if (!isPending && !user) {
            router.replace('/sign-in');
        }
    }, [isPending, user, router]);

    const handleStartEdit = () => {
        setNameInput(user?.name || '');
        setIsEditing(true);
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmedName = nameInput.trim();
        if (!trimmedName) {
            toast.error('অনুগ্রহ করে নাম লিখুন।');
            return;
        }

        setIsUpdating(true);
        try {
            const { error } = await authClient.updateUser({
                name: trimmedName,
            });
            if (error) {
                toast.error(`আপডেট ব্যর্থ হয়েছে: ${error.message || 'আবার চেষ্টা করুন।'}`);
                return;
            }
            await refetch();
            toast.success('প্রোফাইলের তথ্য আপডেট হয়েছে।');
            setIsEditing(false);
            router.refresh();
        } catch {
            toast.error('তথ্য আপডেট করার সময় একটি সমস্যা হয়েছে।');
        } finally {
            setIsUpdating(false);
        }
    };

    const handleSignOut = async () => {
        try {
            const { error } = await authClient.signOut();
            if (error) {
                console.error('Sign-Out Error:', error);
                toast.error('সাইন আউট ব্যর্থ হয়েছে। আবার চেষ্টা করুন।');
                return;
            }
            toast.success('সাইন আউট সফল হয়েছে।');
            router.push('/');
            router.refresh();
        } catch {
            toast.error('সাইন আউট ব্যর্থ হয়েছে। আবার চেষ্টা করুন।');
        }
    };

    if (isPending) {
        return (
            <div
                className="max-w-4xl mx-auto px-4 py-8 sm:py-10 space-y-5 animate-pulse"
                role="status"
                aria-live="polite"
                aria-label="প্রোফাইল লোড হচ্ছে"
            >
                <div className="space-y-2">
                    <div className="h-8 w-44 bg-gray-200/80 rounded-lg" />
                    <div className="h-4 w-64 bg-gray-200/60 rounded" />
                </div>

                <div className="bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-7 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#eef5f0]" />
                        <div className="space-y-2">
                            <div className="h-6 w-36 bg-gray-200/80 rounded" />
                            <div className="h-4 w-48 bg-gray-200/60 rounded" />
                        </div>
                    </div>
                    <div className="h-10 w-28 bg-gray-200/70 rounded-xl" />
                </div>

                <div className="bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-7 shadow-2xs space-y-5">
                    <div className="h-5 w-16 bg-gray-200/80 rounded" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8">
                        {Array.from({ length: 3 }).map((_, idx) => (
                            <div key={idx} className="space-y-2">
                                <div className="h-3 w-20 bg-gray-200/60 rounded" />
                                <div className="h-5 w-40 bg-gray-200/80 rounded" />
                            </div>
                        ))}
                    </div>
                    <div className="h-11 w-full bg-emerald-200/60 rounded-xl mt-4" />
                </div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="max-w-md mx-auto px-4 py-14 text-center">
                <p className="text-sm text-gray-600 mb-4">
                    প্রোফাইল দেখতে অনুগ্রহ করে সাইন ইন করুন।
                </p>
                <Link
                    href="/sign-in"
                    className="inline-block bg-[#0c8a3e] hover:bg-[#097233] text-white text-sm font-semibold px-5 py-2.5 rounded-xl"
                >
                    সাইন ইন করুন
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 sm:py-10">
            {/* Page Heading */}
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    আমার প্রোফাইল
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন।
                </p>
            </div>

            {/* Profile Summary Card */}
            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-7 shadow-2xs mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                    {/* Avatar / Fallback User Icon */}
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#eef5f0] flex items-center justify-center overflow-hidden shrink-0">
                        {user.image ? (
                            <img
                                src={user.image}
                                alt={user.name || 'User'}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <svg
                                className="w-8 h-8 sm:w-9 sm:h-9 text-[#0c8a3e]"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={1.8}
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                                />
                            </svg>
                        )}
                    </div>

                    <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                            {user.name}
                        </h2>
                        <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                            {user.email}
                        </p>
                    </div>
                </div>

                {/* Sign Out Button */}
                <button
                    type="button"
                    onClick={handleSignOut}
                    className="btn btn-outline h-10 min-h-0 px-4 rounded-xl border-red-300 bg-white text-red-600 hover:bg-red-50 hover:border-red-400 font-medium text-xs sm:text-sm flex items-center gap-2 self-start sm:self-auto shadow-none"
                >
                    <svg
                        className="w-4 h-4 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"
                        />
                    </svg>
                    <span>সাইন আউট</span>
                </button>
            </div>

            {/* Account Details / Edit Card */}
            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-7 shadow-2xs mt-5">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-5">
                    তথ্য
                </h3>

                {!isEditing ? (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8">
                            <div>
                                <p className="text-xs text-gray-400">নাম</p>
                                <p className="text-sm sm:text-base font-bold text-gray-900 mt-1">
                                    {user.name}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-400">ইমেইল</p>
                                <p className="text-sm sm:text-base font-bold text-gray-900 mt-1">
                                    {user.email}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-400">যোগদানের তারিখ</p>
                                <p className="text-sm sm:text-base font-bold text-gray-900 mt-1">
                                    {formatBanglaDate(user.createdAt)}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleStartEdit}
                            className="btn w-full h-11 min-h-0 rounded-xl bg-[#0c8a3e] hover:bg-[#097233] border-none text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-none mt-7"
                        >
                            <svg
                                className="w-4 h-4 shrink-0"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={1.8}
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"
                                />
                            </svg>
                            <span>তথ্য আপডেট করুন</span>
                        </button>
                    </>
                ) : (
                    <form onSubmit={handleUpdate} className="space-y-4">
                        <div>
                            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                                নাম
                            </label>
                            <input
                                type="text"
                                value={nameInput}
                                onChange={(e) => setNameInput(e.target.value)}
                                required
                                className="input input-bordered w-full h-11 rounded-xl bg-white border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-[#0c8a3e]"
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => setIsEditing(false)}
                                disabled={isUpdating}
                                className="btn flex-1 h-11 min-h-0 rounded-xl bg-gray-100 hover:bg-gray-200 border-none text-gray-700 font-semibold text-sm shadow-none"
                            >
                                বাতিল
                            </button>
                            <button
                                type="submit"
                                disabled={isUpdating}
                                className="btn flex-1 h-11 min-h-0 rounded-xl bg-[#0c8a3e] hover:bg-[#097233] border-none text-white font-semibold text-sm shadow-none disabled:opacity-60"
                            >
                                {isUpdating ? 'আপডেট হচ্ছে...' : 'আপডেট'}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Profilepage;