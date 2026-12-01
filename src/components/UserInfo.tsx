'use client';
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';

const UserInfo = () => {

    const session = authClient.useSession();
    console.log( session); 

    const user = session?.data?.user;

    const handleSignOut = async () => {
        try {
            await authClient.signOut();
        } catch (error) {
            console.error('Error signing out:', error);
        }
    };

    return (<>
        {user ? (
            <div className="navbar-end flex items-center gap-2">
                <span className="text-sm font-medium">{user.name}</span>
                <button className="btn btn-error rounded-2xl" onClick={handleSignOut}>Sign-out</button>
            </div>
        ) : (<div className="navbar-end flex gap-1">
            <Link href="/sign-in">
                <button className="btn btn-warning rounded-2xl">Sign-in</button>
            </Link>
            <Link href="/sign-up">
                <button className="btn btn-success rounded-2xl">Sign-up</button>
            </Link>
        </div>)}
    </>);
};

export default UserInfo;