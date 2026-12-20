import { redirect } from "next/navigation";
import { auth } from "../../lib/auth/server";
import SignOutButton from "./sign-out-button";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const { data, error } = await auth.getSession();
  const user = data?.user;

  if (error || !user) redirect("/login");

  return <main>
    <nav className="nav">
      <a className="logo" href="/">SHÆ<span>FANPAGE</span></a>
      <div><a href="/subscribe">Membership</a><a href="/">Home</a></div>
    </nav>
    <section className="auth-wrap">
      <div className="auth-card">
        <div className="eyebrow">MEMBER ACCOUNT</div>
        <h1>Welcome, {user.name || "Member"}.</h1>
        <p>Your account is signed in and your session is active.</p>
        <div className="form-note">
          <strong>Account email</strong><br />
          {user.email}
        </div>
        <p className="auth-foot">Membership access is managed separately and is not activated by creating an account.</p>
        <a className="outline" href="/subscribe" style={{display:"block",marginTop:18}}>View membership plans</a>
        <div style={{marginTop:18}}><SignOutButton /></div>
      </div>
    </section>
  </main>;
}
