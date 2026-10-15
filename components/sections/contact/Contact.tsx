import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { SheetHeading } from "@/components/blueprint/SheetHeading";
import { PlotReveal } from "@/components/motion/PlotReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { site } from "@/data/site";
import { getContactChannels, getEmail, type ContactChannel } from "@/lib/content";
import { ComposeForm } from "./ComposeForm";
import { CopyButton } from "./CopyButton";

const ICONS = { email: Mail, phone: Phone, whatsapp: MessageCircle } as const;

type ConfiguredChannel = ContactChannel & { value: string; href: string };

export function Contact() {
  const email = getEmail();
  // Email has its own prominent block, so the rows cover phone + WhatsApp.
  const channels = getContactChannels().filter(
    (channel): channel is ConfiguredChannel =>
      channel.id !== "email" && channel.href !== null && channel.value !== null,
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      tabIndex={-1}
      className="relative border-t border-wire py-24 md:py-32"
    >
      <div className="shell">
        <SheetHeading
          id="contact"
          title="Let’s *connect.*"
          aside="RFI"
          intro="Questions, ideas, collaborations or feedback on my work — I’d love to hear from you."
          className="max-[359px]:[&>div>span:nth-child(2)]:max-w-[6.5rem] max-[359px]:[&>div>span:nth-child(2)]:min-w-0 max-[359px]:[&>div>span:nth-child(2)]:shrink"
        />

        <div className="mt-16 grid grid-cols-1 gap-16 md:mt-24 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            {(email || channels.length > 0) && (
              <p className="eyebrow mb-3 flex items-center justify-between gap-4 text-muted">
                <span>Points of contact</span>
                <span className="text-cyan">Tab. 07-A</span>
              </p>
            )}

            {/* Primary action */}
            {email && (
              <PlotReveal>
                <div className="border border-wire bg-ink/35 p-5 sm:p-7">
                  <p className="eyebrow flex items-center gap-2.5 text-muted">
                    <Mail aria-hidden="true" strokeWidth={1.6} className="size-3.5 text-cyan" />
                    Primary — email
                  </p>
                  <div className="mt-5 flex flex-col items-start gap-5">
                    <a
                      href={`mailto:${email}`}
                      className="group inline-flex max-w-full items-start gap-3 font-display text-[clamp(0.875rem,4.5vw,1.5rem)] leading-[1.08] tracking-[-0.05em] text-fg lg:text-[clamp(1.5rem,2.8vw,2.65rem)]"
                    >
                      <span className="link-underline break-all">{email}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mt-[0.15em] size-[0.8em] shrink-0 text-cyan transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </a>
                    <CopyButton value={email} label="email address" />
                  </div>
                </div>
              </PlotReveal>
            )}

            {/* Secondary channels */}
            {channels.length > 0 && (
              <Reveal as="dl" delay={0.08} className="mt-3 grid grid-cols-1 gap-px bg-wire p-px">
                {channels.map((channel) => (
                  <ChannelRow key={channel.id} channel={channel} />
                ))}
              </Reveal>
            )}

            {/* Socials */}
            <Reveal delay={0.12} className="mt-14">
              <h3 className="eyebrow flex items-center justify-between gap-4 text-muted">
                <span>Connections</span>
                <span className="text-cyan">Tab. 07-B</span>
              </h3>
              <SocialLinks variant="list" className="mt-3" />
            </Reveal>
          </div>

          {email && (
            <Reveal delay={0.1} className="min-w-0 lg:col-span-5">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
                <ComposeForm email={email} ownerName={site.name} />
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

function ChannelRow({ channel }: { channel: ConfiguredChannel }) {
  const Icon = ICONS[channel.id];

  return (
    <div className="grid grid-cols-1 gap-3 bg-navy px-4 py-4 sm:grid-cols-[8.5rem_minmax(0,1fr)_auto] sm:items-center sm:gap-5 sm:px-5">
      <dt className="eyebrow flex items-center gap-2.5 text-muted">
        <Icon aria-hidden="true" strokeWidth={1.6} className="size-3.5 text-cyan" />
        {channel.label}
      </dt>
      <dd className="min-w-0 text-fg">
        <span className="break-all font-mono text-sm [font-stretch:87.5%]">{channel.value}</span>
      </dd>
      <dd className="flex flex-wrap gap-2">
        <ButtonLink
          href={channel.href}
          external={channel.external}
          variant="secondary"
          size="sm"
          aria-label={`${channel.action}: ${channel.value}`}
        >
          {channel.action}
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </ButtonLink>
        {channel.id !== "whatsapp" && <CopyButton value={channel.value} label="phone number" />}
      </dd>
    </div>
  );
}
