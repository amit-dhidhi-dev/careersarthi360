export { auth as middleware } from "@/auth";

export const config = {
    matcher: ["/dashboard/:path*", "/profile/:path*", "/my-applications/:path*", "/saved-jobs/:path*"],
};
