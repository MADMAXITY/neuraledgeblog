import ContactForm from "@/components/contact/ContactForm";
import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
    title: 'Contact',
    description: 'Contact NeuralEdge Lab — AI-automation & research studio.',
}

export default function ContactPage() {
    return (
        <>
            <div className="mx-auto max-w-xl px-6 py-12">
                <ContactForm />
            </div>
            <Footer />
        </>
    )
} 