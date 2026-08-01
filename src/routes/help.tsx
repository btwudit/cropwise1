import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Camera, ExternalLink, Mail, MessageCircle, Phone, Search } from "lucide-react";
import { Screen, AppBar, Card, Pill, Button, inputClass, EmptyState } from "@/components/ui-kit";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/help")({
  component: HelpPage,
  head: () => ({
    meta: [
      { title: "मदद और सहायता | Help & Support — CropWise AI" },
      { name: "description", content: "सामान्य प्रश्न, फोटो सुझाव और संपर्क विकल्प। FAQs, photo tips and contact options." },
      { property: "og:title", content: "मदद और सहायता | Help & Support — CropWise AI" },
      { property: "og:description", content: "CropWise AI का उपयोग करने में मदद पाएं। Get help using CropWise AI." },
    ],
  }),
});

const faqs = [
  {
    q: { hi: "फसल स्कैन कैसे करें?", en: "How do I scan a crop?" },
    a: {
      hi: "स्कैन टैब खोलें, पत्ती या फल की स्पष्ट फोटो लें और परिणाम की प्रतीक्षा करें।",
      en: "Open the Scan tab, take a clear photo of the leaf or fruit and wait for results.",
    },
  },
  {
    q: { hi: "AI की सटीकता कितनी है?", en: "How accurate is the AI?" },
    a: { hi: "औसतन 90% से अधिक सटीकता, लेकिन गंभीर मामलों में विशेषज्ञ से सलाह लें।", en: "Over 90% average accuracy, but consult an expert for severe cases." },
  },
  {
    q: { hi: "क्या ऐप ऑफ़लाइन काम करता है?", en: "Does the app work offline?" },
    a: { hi: "बुनियादी सुविधाएं ऑफ़लाइन काम करती हैं; स्कैन के लिए इंटरनेट चाहिए।", en: "Basic features work offline; scanning needs internet." },
  },
  {
    q: { hi: "इस्तेमाल की लागत क्या है?", en: "What does it cost to use?" },
    a: { hi: "मूल सुविधाएं मुफ़्त हैं; प्रीमियम में असीमित स्कैन शामिल हैं।", en: "Basic features are free; premium unlocks unlimited scans." },
  },
  {
    q: { hi: "मेरा डेटा सुरक्षित है क्या?", en: "Is my data private?" },
    a: { hi: "आपका डेटा केवल आपके डिवाइस पर इस प्रोटोटाइप में संग्रहीत है।", en: "In this prototype your data is stored only on your device." },
  },
  {
    q: { hi: "क्या भाषा बदली जा सकती है?", en: "Can I change the language?" },
    a: { hi: "हां, ऊपर दिए गए भाषा टॉगल से हिंदी और अंग्रेज़ी में बदल सकते हैं।", en: "Yes, use the language toggle to switch between Hindi and English." },
  },
];

function HelpPage() {
  const { t } = useLang();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqs;
    return faqs.filter(
      (f) => f.q.hi.toLowerCase().includes(q) || f.q.en.toLowerCase().includes(q) || f.a.en.toLowerCase().includes(q),
    );
  }, [query]);

  const notAvailable = () => toast(t({ hi: "प्रोटोटाइप में उपलब्ध नहीं", en: "Not available in prototype" }));

  return (
    <Screen>
      <AppBar title={t({ hi: "मदद और सहायता", en: "Help & support" })} />
      <div className="fade-up mt-4 space-y-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            className={`${inputClass} pl-10`}
            placeholder={t({ hi: "प्रश्न खोजें...", en: "Search FAQs..." })}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div>
          <h2 className="mb-2 text-sm font-bold">{t({ hi: "अक्सर पूछे जाने वाले प्रश्न", en: "Frequently asked questions" })}</h2>
          <Card className="p-0">
            {filtered.length === 0 ? (
              <EmptyState
                icon={<Search className="size-7" />}
                title={t({ hi: "कोई परिणाम नहीं मिला", en: "No results found" })}
              />
            ) : (
              <Accordion type="single" collapsible className="px-4">
                {filtered.map((f, i) => (
                  <AccordionItem key={f.q.hi} value={`faq-${i}`}>
                    <AccordionTrigger>{t(f.q)}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{t(f.a)}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
          </Card>
        </div>

        <div>
          <h2 className="mb-2 text-sm font-bold">{t({ hi: "अच्छी फोटो कैसे लें", en: "How to take a good photo" })}</h2>
          <Card className="space-y-3">
            {[
              { hi: "पत्ती को अच्छी रोशनी में रखें।", en: "Keep the leaf in good light." },
              { hi: "कैमरे को 15-20 सेमी दूर रखें।", en: "Hold the camera 15-20cm away." },
              { hi: "प्रभावित हिस्से को फ्रेम के बीच में रखें।", en: "Center the affected area in frame." },
              { hi: "फोटो लेने से पहले फोकस स्थिर करें।", en: "Let the focus settle before capturing." },
            ].map((step, i) => (
              <div key={step.hi} className="flex items-start gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                  {i + 1}
                </span>
                <p className="text-sm">{t(step)}</p>
              </div>
            ))}
            <div className="flex gap-2 pt-1">
              <Pill tone="success">
                <Camera className="size-3" /> {t({ hi: "करें: स्पष्ट फोकस", en: "Do: clear focus" })}
              </Pill>
              <Pill tone="danger">{t({ hi: "न करें: धुंधली फोटो", en: "Don't: blurry photo" })}</Pill>
            </div>
          </Card>
        </div>

        <div>
          <h2 className="mb-2 text-sm font-bold">{t({ hi: "संपर्क करें", en: "Contact us" })}</h2>
          <div className="grid grid-cols-3 gap-2">
            <Button variant="outline" className="flex-col gap-1.5 py-4" onClick={notAvailable}>
              <Phone className="size-5" />
              <span className="text-[11px]">{t({ hi: "कॉल करें", en: "Call" })}</span>
            </Button>
            <Button variant="outline" className="flex-col gap-1.5 py-4" onClick={notAvailable}>
              <MessageCircle className="size-5" />
              <span className="text-[11px]">{t({ hi: "व्हाट्सएप", en: "WhatsApp" })}</span>
            </Button>
            <Button variant="outline" className="flex-col gap-1.5 py-4" onClick={notAvailable}>
              <Mail className="size-5" />
              <span className="text-[11px]">{t({ hi: "ईमेल", en: "Email" })}</span>
            </Button>
          </div>
        </div>

        <Link to="/experts" className="press">
          <Card className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold">{t({ hi: "विशेषज्ञों से बात करें", en: "Talk to experts" })}</p>
              <p className="text-xs text-muted-foreground">{t({ hi: "कृषि विशेषज्ञों से सीधे जुड़ें", en: "Connect directly with agri experts" })}</p>
            </div>
            <ExternalLink className="size-4 text-primary" />
          </Card>
        </Link>
      </div>
    </Screen>
  );
}
