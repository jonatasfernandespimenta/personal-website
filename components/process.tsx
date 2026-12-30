import { getTranslations } from "next-intl/server";

const steps = ["listen", "cut", "measure", "decide"];

export async function Process() {
  const t = await getTranslations("process");

  return (
    <section className="max-w-7xl mx-auto px-8 mb-48">
      <h2 className="text-3xl font-bold mb-4">{t("heading")}</h2>
      <p className="text-on-surface-variant mb-12 max-w-xl">{t("description")}</p>
      <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <li key={step} className="p-8 bg-surface-container border border-outline-variant/10 rounded-lg">
            <div className="mono-label text-primary mb-4">{i + 1}</div>
            <h3 className="text-xl font-bold mb-3">{t(`${step}.title`)}</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">{t(`${step}.description`)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
