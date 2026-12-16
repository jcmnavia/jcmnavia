import {profile} from '@/app/content/profile';
import {MaskHeading} from '@/app/components/site/mask-heading';
import {BrandMark} from '@/app/components/site/brand-mark';

// Set at build time in next.config.js: the date of the last commit.
const lastUpdated =
  process.env.NEXT_PUBLIC_LAST_UPDATED ?? new Date().toISOString().slice(0, 10);
const lastUpdatedLabel = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
}).format(new Date(`${lastUpdated}T00:00:00Z`));

export function Contact() {
  return (
    <footer id='contact' className='sheet bg-ink text-paper'>
      <div className='shell pb-10 pt-24 md:pt-36'>
        <MaskHeading
          lines={['Let’s build', 'something.']}
          className='text-[clamp(3.75rem,15vw,15rem)]'
        />

        <div className='mt-12 grid gap-12 md:mt-16 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]'>
          <div>
            <p className='max-w-[32rem] text-lg text-paper/75 md:text-xl'>
              Open to full-time remote roles with US and global teams, and to a
              good conversation about AI products.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className='link-underline mt-8 inline-block break-all pb-2 font-display text-[clamp(1.9rem,5vw,4rem)] font-extrabold leading-tight text-amber'
            >
              {profile.email}
            </a>
            <ul className='mt-6 flex flex-wrap gap-x-8 gap-y-2 text-paper/75'>
              {profile.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className='link-underline pb-0.5'>
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <ul className='grid grid-cols-2 content-start gap-x-8 gap-y-4 text-xl font-semibold'>
            {profile.socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target='_blank'
                  rel='noreferrer'
                  className='group inline-flex items-center gap-3'
                >
                  <BrandMark
                    name={s.icon}
                    tone='current'
                    className='h-6 w-6 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:text-amber'
                  />
                  <span className='link-underline pb-1'>{s.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className='mt-16 flex flex-col gap-1.5 border-t md:mt-24 md:flex-row md:flex-wrap md:justify-between md:gap-4 border-paper/15 pt-6 text-sm text-paper/55'>
          <span>{profile.name}</span>
          <span>
            Last updated{' '}
            <time dateTime={lastUpdated}>{lastUpdatedLabel}</time>
          </span>
          <span>Built with Next.js, Motion and Claude Code.</span>
        </p>
      </div>
    </footer>
  );
}
