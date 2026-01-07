export default function Footer() {
    return (
        <footer className="py-8 border-t border-white/10 text-center text-sm text-gray-500">
            <div className="container px-6 mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <p>&copy; {new Date().getFullYear()} Shalom Mendes. All rights reserved.</p>
                <p className="flex items-center gap-1">
                    Built with <span className="text-red-500">❤️</span> using Next.js & Tailwind
                </p>
            </div>
        </footer>
    );
}
