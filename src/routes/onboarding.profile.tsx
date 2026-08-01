import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { UserRound } from "lucide-react";
import { AppBar, Button, Card, Field, Screen, inputClass } from "@/components/ui-kit";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/onboarding/profile")({
  head: () => ({
    meta: [
      { title: "अपनी जानकारी भरें — CropWise AI" },
      {
        name: "description",
        content: "नाम, गांव और जिला भरें ताकि CropWise AI आपके क्षेत्र के अनुसार सलाह दे सके।",
      },
      { property: "og:title", content: "अपनी जानकारी भरें — CropWise AI" },
      {
        property: "og:description",
        content: "Tell CropWise AI your name and location for local advice.",
      },
    ],
  }),
  component: ProfileStep,
});

const STATES = [
  "उत्तर प्रदेश",
  "मध्य प्रदेश",
  "महाराष्ट्र",
  "पंजाब",
  "हरियाणा",
  "राजस्थान",
  "बिहार",
  "गुजरात",
  "कर्नाटक",
];

function ProfileStep() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const { state, set } = useStore();
  const [name, setName] = useState("");
  const [village, setVillage] = useState("");
  const [district, setDistrict] = useState("");
  const [stateName, setStateName] = useState(STATES[0] as string);

  const valid = name.trim().length > 1 && village.trim().length > 1;

  return (
    <Screen padded={false}>
      <AppBar
        title={t({ hi: "आपकी जानकारी", en: "Your details" })}
        subtitle={t({ hi: "चरण 3 / 4", en: "Step 3 of 4" })}
        right={<LangToggle />}
      />
      <div className="fade-up space-y-4 px-4 pt-5">
        <Card>
          <div className="grid size-12 place-items-center rounded-xl bg-primary-soft text-primary">
            <UserRound className="size-6" />
          </div>
          <h2 className="mt-3 text-lg font-bold">
            {t({ hi: "अपना परिचय दें", en: "Introduce yourself" })}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t({
              hi: "इससे हम आपके गांव के अनुसार सलाह दे पाते हैं",
              en: "This lets us tailor advice to your village",
            })}
          </p>

          <div className="mt-4 space-y-3">
            <Field label={t({ hi: "पूरा नाम", en: "Full name" })}>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t({ hi: "जैसे: रमेश कुमार", en: "e.g. Ramesh Kumar" })}
                className={inputClass}
              />
            </Field>
            <Field label={t({ hi: "गांव", en: "Village" })}>
              <input
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                placeholder={t({ hi: "जैसे: भौंरपुरा", en: "e.g. Bhaunrpura" })}
                className={inputClass}
              />
            </Field>
            <Field label={t({ hi: "जिला", en: "District" })}>
              <input
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder={t({ hi: "जैसे: सीहोर", en: "e.g. Sehore" })}
                className={inputClass}
              />
            </Field>
            <Field label={t({ hi: "राज्य", en: "State" })}>
              <select
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className={inputClass}
              >
                {STATES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </Card>

        <Button
          size="lg"
          disabled={!valid}
          onClick={() => {
            set({
              user: {
                ...state.user,
                name: name.trim(),
                village: village.trim(),
                district: district.trim() || state.user.district,
                state: stateName,
                language: lang,
                avatarLabel: name.trim().charAt(0) || "क",
              },
            });
            navigate({ to: "/onboarding/farm" });
          }}
        >
          {t({ hi: "आगे बढ़ें", en: "Continue" })}
        </Button>
      </div>
    </Screen>
  );
}
