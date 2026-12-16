'use client';

import Image from 'next/image';
import {motion} from 'framer-motion';
import education from '@/app/content/education';
import {profile} from '@/app/content/profile';
import {MaskHeading} from '@/app/components/site/mask-heading';

export function About() {
  return (
    <section id='about' className='sheet bg-paper text-ink'>
      <div className='shell py-24 md:py-36'>
        <MaskHeading
          lines={['The person', 'behind it']}
          className='text-[clamp(3rem,9vw,8.5rem)]'
        />

        <div className='mt-14 grid gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-20'>
          {/* The photo is uncovered by a wipe the first time it is seen. */}
          <motion.div
            initial='hidden'
            whileInView='shown'
            viewport={{once: true, amount: 0.3}}
          >
            <motion.div
              className='overflow-hidden rounded-3xl bg-fog'
              variants={{
                hidden: {clipPath: 'inset(100% 0% 0% 0% round 24px)'},
                shown: {
                  clipPath: 'inset(0% 0% 0% 0% round 24px)',
                  transition: {duration: 1.1, ease: [0.16, 1, 0.3, 1]},
                },
              }}
            >
              <Image
                src='/images/me.jpg'
                alt='Juan Camilo Marín Navia'
                width={960}
                height={1200}
                className='aspect-[4/5] h-auto w-full object-cover'
              />
            </motion.div>
          </motion.div>

          <div>
            <div className='max-w-[40rem] space-y-5 text-lg leading-relaxed md:text-xl'>
              <p>
                I’ve been into computers since I was a kid, and yes, I broke a
                few finding out how they worked. I started building software at
                17 and never stopped.
              </p>
              <p className='text-ink/75'>
                I learn by doing. All through university I took what I studied
                straight into real projects, and that habit is why I moved into
                AI engineering early. I care about clean code, a good developer
                experience and results you can measure.
              </p>
              <p className='text-ink/75'>
                Away from the keyboard I read a lot (Harry Potter still counts),
                play tennis, take photos when I get the chance, and paint.
              </p>
            </div>

            <div className='mt-14 grid gap-10 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'>
              <div>
                <h3 className='display text-3xl'>Education</h3>
                <ul className='mt-4 divide-y divide-ink/15 border-y border-ink/15'>
                  {education.map((e) => (
                    <li key={e.title} className='py-4'>
                      <p className='font-semibold'>{e.title}</p>
                      <p className='text-ink/70'>
                        {e.school}, {e.place}
                      </p>
                      <p className='text-sm text-ink/60'>
                        {e.dates}
                        {e.detail ? `. ${e.detail}` : ''}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className='display text-3xl'>Languages</h3>
                <ul className='mt-4 divide-y divide-ink/15 border-y border-ink/15'>
                  {profile.languages.map((l) => (
                    <li key={l.name} className='py-4'>
                      <p className='font-semibold'>{l.name}</p>
                      <p className='text-ink/70'>{l.level}</p>
                    </li>
                  ))}
                </ul>
                <p className='mt-6 text-ink/70'>{profile.location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
