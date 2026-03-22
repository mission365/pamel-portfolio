export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <div className="min-h-screen bg-[#081849] text-white">{children}</div>;
}