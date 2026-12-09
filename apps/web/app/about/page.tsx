import { ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"

import { experience, honors, visitedCountries } from "@/lib/data/about"
import { instagramAccounts } from "@/lib/data/instagram"
import { Disclosure } from "@/components/about/disclosure"
import { HeroPhotos } from "@/components/about/hero-photos"
import { InstagramGrid } from "@/components/about/instagram-grid"
import { TravelMap } from "@/components/about/travel-map"
import { SectionHeading } from "@/components/layout/section-heading"
import { Reveal } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "About",
  description:
    "Fullstack engineer, 6+ years, most of it in identity and access management. Based in Colombo, Sri Lanka.",
}

export default function AboutPage() {
  const regions = new Set(visitedCountries.map((country) => country.region))

  return (
    <>
      <section className="relative mx-auto max-w-[1800px] px-[var(--gutter)] pt-[var(--space-block)]">
        {/* The photo is the backdrop: it runs off the right edge and the text
            sits on top of its dissolved left side. pointer-events-none so the
            paragraph stays selectable through it. */}
        <HeroPhotos className="pointer-events-none absolute inset-y-0 right-[max(-7rem,calc(50%-50vw))] w-[min(94vw,560px)] opacity-45 md:w-[min(62%,720px)] md:opacity-80 md:dark:opacity-100" />

        <p className="relative z-10 m-0 max-w-[600px] pt-[clamp(8rem,20vw,14rem)] pb-6 text-[clamp(1.35rem,3vw,2.1rem)] leading-[1.45] text-pretty md:max-w-[660px] md:pb-8 xl:max-w-[720px]">
          Perkenalkan Nama saya sudarmanto, atau orang memanggil saya sudar saya tinggal di pelosok desa di daerah lamongan yaitu Desa Kedungmentawar Kecamatan Ngimbang, Kabupaten Lamongan.
        </p>
      </section>

      <section className="mx-auto max-w-[1800px] px-[var(--gutter)] pt-[var(--space-block)]">
        <div className="max-w-[760px]">
          <Disclosure
            openLabel="Hide the timeline"
            closedLabel="See the timeline"
            lead={
              <>
                Tentu bagi kalian blogger itu apa, gunanya buat apa dan bisa mendapatkan uang dari blogger, bagi orang awam mungkin platfrom blogger ini tidak lah berguna amat di kalian, beda kalau kalian sudah terjun di dunia blogger ini tentu blogger adalah sebuah platfrom ngeblog yang di sediakan oleh google bagi blog pemula.

Awal saya mengenal blogger pada tahun 2013 yang mana itu ada tugas sekolah yang harus membuat blog pribadi, dari situ saya mulai belajar mengenai dunia perbloggingan.

tidak hanya belajar menulis akan tetapi kalian harus belajar mengenai HTML, CSS dan Javascript supaya blog kalian bisa dioprek menjadi lebih indah lagi tampilan blog nya.

dengan blog yang indah tentu akan membuat para pengunjung yang datang akan semakin betah dan penasaran, akan tetapi konten lah nomor satu nya.

Apabila kalian ingin menghubungi saya bisa melalui kontak di blog saya ini misal nya mau ajak ngopi, atau berbicara tentang dunia blogger dan menulis siap di celling.

selain menulis di blog saya juga aktif di editing video, dan youtube pada bulan kemaren alhamdulillah bisa menjadi bagian dari Creator Capcut dimana kalian bisa membuat template dan mendapatkan penghasilan dari sana.
              </>
            }
          >
            {experience.map((entry) => (
              <div
                key={entry.id}
                className="grid grid-cols-1 gap-x-14 gap-y-3 border-b border-border py-9 last:border-b-0 md:grid-cols-[220px_minmax(0,1fr)]"
              >
                <div>
                  <h3 className="card-title m-0">{entry.company}</h3>
                  <p className="meta mt-2 text-muted-foreground">
                    {entry.location}
                  </p>
                </div>
                <div className="flex flex-col gap-2.5">
                  {entry.roles.map((role) => (
                    <div
                      key={role.title}
                      className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
                    >
                      <span className="text-[17px]">{role.title}</span>
                      <span
                        className={`meta ${role.isCurrent ? "text-primary" : "text-muted-foreground"}`}
                      >
                        {role.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Disclosure>
        </div>
      </section>

      <section className="mt-10 px-[var(--gutter)] pt-[var(--space-section)] pb-0">
        <div className="mx-auto max-w-[1800px]">
          <SectionHeading index="01" title="Off the clock" />

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {instagramAccounts.map((account) => (
              <Reveal key={account.handle}>
                <div className="group flex h-full flex-col border border-border bg-card transition-colors duration-200 hover:border-border-strong">
                  <div className="p-6">
                    <p className="eyebrow-sm mb-2 text-primary">
                      {account.label}
                    </p>
                    <a
                      href={account.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-title m-0 inline-block break-words no-underline transition-colors hover:text-primary"
                    >
                      {account.handle}
                    </a>
                    <p className="mt-2 text-sm leading-[1.55] text-muted-foreground">
                      {account.note}
                    </p>
                  </div>

                  <div className="px-6">
                    <InstagramGrid
                      posts={account.posts}
                      handle={account.handle}
                    />
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 p-6">
                    <a
                      href={account.archiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="eyebrow-sm inline-flex items-center gap-1.5 text-faint no-underline transition-colors hover:text-primary"
                    >
                      {account.archiveLabel}
                      <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
                    </a>
                    <a
                      href={account.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="eyebrow-sm inline-flex items-center gap-1.5 text-faint no-underline transition-colors hover:text-primary"
                    >
                      Open on Instagram
                      <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal className="sm:col-span-2">
              <div className="bg-card p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <p className="eyebrow-sm mb-2 text-primary">Passport</p>
                    <h3 className="card-title m-0">
                      {visitedCountries.length} countries · {regions.size}{" "}
                      regions
                    </h3>
                  </div>
                  <p className="m-0 max-w-[320px] text-sm leading-[1.6] text-muted-foreground sm:text-right">
                    Still counting. The map below is the honest version.
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-x-7 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                  {visitedCountries.map((country) => (
                    <div
                      key={country.isoCode}
                      className="eyebrow-sm flex items-baseline justify-between gap-3.5 py-1"
                    >
                      <span className="normal-case">
                        <span className="mr-2 text-[15px]">{country.flag}</span>
                        {country.name}
                      </span>
                      <span className="text-faint">
                        {country.visits.join(" · ")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1800px] px-[var(--gutter)] pt-[var(--space-block)]">
          <SectionHeading index="02" title="Where I've been" className="mb-8" />
        </div>
        <TravelMap />
      </section>
    </>
  )
}
