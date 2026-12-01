'use client';
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

const UserInfo = () => {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;

    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, []);

    const handleSignOut = async () => {
        try {
            const { error } = await authClient.signOut();
            if (error) {
                toast.error('সাইন আউট ব্যর্থ হয়েছে। আবার চেষ্টা করুন।');
                return;
            }
            toast.success('সাইন আউট সফল হয়েছে।');
            setOpen(false);
            router.refresh();
        } catch (error) {
            console.error('Error signing out:', error);
            toast.error('সাইন আউট ব্যর্থ হয়েছে। আবার চেষ্টা করুন।');
        }
    };

    if (isPending) {
        return (
            <div className="navbar-end flex items-center gap-3">
                <div className="w-34 h-9 rounded-xl bg-gray-200 animate-pulse"></div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="navbar-end flex items-center gap-3">
                <Link
                    href="/sign-in"
                    className="text-sm font-semibold btn-ghost bg-gray-200 hover:bg-gray-300 px-5  text-gray-800 hover:text-gray-950 py-2.5 rounded-xl transition-colors"
                >
                    সাইন ইন
                </Link>
                <Link
                    href="/sign-up"
                    className="bg-[#05893E] hover:bg-[#047233] text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-xs transition-colors"
                >
                    সাইন আপ
                </Link>
            </div>
        );
    }

    return (
        <div className="navbar-end flex items-center justify-end">
            <div className="relative" ref={dropdownRef}>
                <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    aria-expanded={open}
                    aria-haspopup="menu"
                    className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-gray-100/80 transition-colors cursor-pointer"
                >
                    {user.image ? (
                        <img
                            src={user.image}
                            alt={user.name || 'User'}
                            className="w-9 h-9 rounded-xl object-cover shrink-0"
                        />
                    ) : (
                        <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-[#05893E] shrink-0">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-5 h-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={1.8}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                                />
                            </svg>
                        </div>
                    )}

                    <span className="text-sm font-semibold text-gray-800 max-w-[140px] truncate">
                        {user.name}
                    </span>

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className={`w-4 h-4 text-gray-500 transition-transform duration-150 ${
                            open ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                </button>

                {open && (
                    <div
                        role="menu"
                        className="absolute right-0 mt-2 w-64 bg-white rounded-2xl border border-gray-200/80 shadow-lg z-50 overflow-hidden"
                    >
                        <div className="px-4 py-3 border-b border-gray-100">
                            <p className="text-sm font-bold text-gray-900 truncate">
                                {user.name}
                            </p>
                            <p className="text-xs text-gray-500 truncate mt-0.5">
                                {user.email}
                            </p>
                        </div>

                        <div className="p-1.5 space-y-0.5">
                            <Link
                                href="/profile"
                                role="menuitem"
                                onClick={() => setOpen(false)}
                                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-4 h-4 text-gray-600 shrink-0"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={1.8}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                                    />
                                </svg>
                                <span>প্রোফাইল</span>
                            </Link>

                            <button
                                type="button"
                                role="menuitem"
                                onClick={handleSignOut}
                                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer text-left"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-4 h-4 shrink-0"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={1.8}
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
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserInfo;