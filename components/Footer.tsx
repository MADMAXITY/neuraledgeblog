import NewsletterForm from "@/components/newsletter/NewsletterForm"
import LanguageIcon from "@mui/icons-material/Language"
import XIcon from "@mui/icons-material/X"
import GitHubIcon from "@mui/icons-material/GitHub"
import LinkedInIcon from "@mui/icons-material/LinkedIn"

export default function Footer() {
    return (
        <footer className="border-t border-white/5 bg-gradient-to-b from-transparent to-black/20">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 py-16 md:grid-cols-3">
                <div className="md:col-span-2">
                    <h3 className="font-heading text-lg">
                        <span className="bg-gradient-to-r from-[#7F1DFF] to-[#FF0080] bg-clip-text text-transparent">Get templates & insights</span>
                    </h3>
                    <p className="mt-1 text-sm text-textSecondary">Monthly AI automation templates, patterns, and production notes. Free.</p>
                    <div className="mt-4 max-w-md">
                        <NewsletterForm />
                    </div>
                </div>
                <div className="flex items-center gap-4 text-textSecondary md:justify-end">
                    <a aria-label="Main site" className="hover:text-textPrimary" href="https://neuraledge.live" target="_blank" rel="noopener noreferrer">
                        <LanguageIcon fontSize="small" />
                    </a>
                    <a aria-label="X" className="hover:text-textPrimary" href="https://x.com/neuraledgelab" target="_blank" rel="noopener noreferrer">
                        <XIcon fontSize="small" />
                    </a>
                    <a aria-label="GitHub" className="hover:text-textPrimary" href="#">
                        <GitHubIcon fontSize="small" />
                    </a>
                    <a aria-label="LinkedIn" className="hover:text-textPrimary" href="#">
                        <LinkedInIcon fontSize="small" />
                    </a>
                </div>
            </div>
            <div className="mx-auto max-w-7xl px-6 pb-10 text-xs text-textSecondary">© {new Date().getFullYear()} NeuralEdge Lab</div>
        </footer>
    )
}
