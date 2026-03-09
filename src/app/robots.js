export default function robots() {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://careersarthi360.com';
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: [
                '/admin/',
                '/api/',
                '/dashboard/',
                '/login',
                '/register',
                '/notifications',
            ],
        },
        sitemap: `${baseUrl}/sitemap.xml`,
    }
}
