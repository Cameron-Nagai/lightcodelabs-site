import { useState } from 'react';
import ContactForm from './components/ContactForm';
import SectionHeading from './components/SectionHeading';
import SoundPackages from './components/SoundPackages';
import SoundWork from './components/SoundWork';
import { partnerNote, voidFleet, type Inquiry } from './sound';
import useStudioEffects from './useStudioEffects';

export default function VoidRentals() {
  useStudioEffects();
  const [inquiry, setInquiry] = useState<Inquiry>('Medium');

  return (
    <>
      <section id="packages" className="lc-section py-16 lg:py-24">
        <div className="void-wrap">
          <SectionHeading num="01" label="Packages" title="Choose your system" size="md">
            <p className="mb-9 text-lg text-white/70">
              Start with your guest count. We confirm the layout and coverage with you before you book.
            </p>
          </SectionHeading>
          <SoundPackages voidOnly onSelect={setInquiry} />
        </div>
      </section>

      <section id="fleet" className="border-t border-white/10 py-16 lg:py-24">
        <div className="void-wrap grid md:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div>
            <SectionHeading num="02" label="Equipment" title="Our in-house fleet" size="md" />
            <dl>
              {voidFleet.map(item => (
                <div key={item.name} className="py-5 border-t border-white/15">
                  <dt className="text-xl font-bold">
                    <span className="text-teal-300 mr-2">{item.quantity}&times;</span> {item.name}
                  </dt>
                  <dd className="mt-1 text-white/65">{item.description}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-white/15 pt-6">
              <h3 className="lc-label lc-label--aura">Partner rentals</h3>
              <p className="mt-3 text-white/70 leading-relaxed">{partnerNote}</p>
            </div>
          </div>
          <img
            src="/media/sound-setup-02.jpg"
            alt="Two red Void Air Motion loudspeakers mounted over bass cabinets in the workshop"
            width={1199}
            height={1600}
            loading="lazy"
            className="w-full aspect-square object-cover rounded-2xl"
          />
        </div>
      </section>

      <div className="lc-section py-16 lg:py-24">
        <div className="void-wrap">
          <SoundWork standalone />
        </div>
      </div>

      <section id="contact" className="lc-section py-12 lg:py-24">
        <div className="void-wrap">
          <ContactForm inquiry={inquiry} onSelect={setInquiry} voidOnly />
        </div>
      </section>
    </>
  );
}
