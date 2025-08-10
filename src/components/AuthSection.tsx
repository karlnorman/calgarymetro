'use client';

import { useSession, signIn, signOut } from 'next-auth/react';

export default function AuthSection() {
  const { data: session, status } = useSession();

  if (status === 'loading') return <p>Loading...</p>;

  return session ? (
    <div>
      <p>Welcome, {session.user?.email}</p>
      <button onClick={() => signOut()}>Sign Out</button>
    </div>
  ) : (
    <div>
      <p>You are not signed in.</p>
      <button onClick={() => signIn('google')}>Sign In with Google</button>
    </div>
  );
}
