export default function AccountPage() {
  return (
    <main className="space-y-6">
      <h1 className="text-2xl">Your Account</h1>
      <section className="space-y-2">
        <h2 className="text-xl">Consents</h2>
        <div className="space-y-2 text-sm">
          <label className="flex items-center gap-2"><input type="checkbox" /> Analytics</label>
          <label className="flex items-center gap-2"><input type="checkbox" /> Marketing</label>
          <label className="flex items-center gap-2"><input type="checkbox" /> CDP</label>
        </div>
      </section>
    </main>
  );
}
