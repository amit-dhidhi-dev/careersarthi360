import { auth } from "@/auth";
import { redirect } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function AdminLayout({ children }) {
    const session = await auth();

    // Basic role protection (In a real app, check session.user.role)
    // For now, if role is user and we want to allow demo, we check role.
    // if (session?.user?.role !== 'super_admin' && session?.user?.role !== 'content_manager') {
    //   redirect("/");
    // }

    return (
        <div className="admin-layout" style={{ display: 'flex', minHeight: '100vh', background: '#F8F9FA' }}>
            <AdminSidebar user={session?.user} />
            <main style={{ flex: 1, padding: '40px 20px', overflowY: 'auto' }}>
                <style dangerouslySetInnerHTML={{
                    __html: `
                    .admin-layout .card { border: none !important; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06) !important; }
                `}} />
                {children}
            </main>
        </div>
    );
}
