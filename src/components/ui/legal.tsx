import { PageHero } from "@/components/ui/section";
import { site } from "@/content/site";

export function LegalPage({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <>
      <PageHero title={title} crumbs={[{ label: title }]} />
      <section className="section">
        <div className="container-x max-w-3xl">
          <p className="mb-10 rounded-2xl border border-sun-400 bg-sun-100 px-5 py-4 text-sm">
            <strong>Draft for the academy to review.</strong> This text is a starting point and has not been approved or legally checked.
          </p>
          <div className="space-y-8">
            {sections.map(([heading, text]) => (
              <section key={heading}>
                <h2 className="text-2xl font-semibold text-navy-900">{heading}</h2>
                <p className="mt-3 leading-8 text-muted">{text}</p>
              </section>
            ))}
            <section>
              <h2 className="text-2xl font-semibold text-navy-900">Contact</h2>
              <p className="mt-3 leading-8 text-muted">
                {site.name}, {site.address}. Phone {site.phoneDisplay}, email {site.email}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
