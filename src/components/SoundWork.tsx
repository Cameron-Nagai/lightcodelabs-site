import { Plus } from 'lucide-react';
import EmailForm from './EmailForm';
import SectionHeading from './SectionHeading';

const caseStudies = [
  {
    title: 'Room to dance at the stage edge',
    setting: 'Indoor dance floor',
    photo: '/media/sound-rental-system.jpg',
    alt: 'Red Air Motion horns above the two bass cabinets flanking a flower-covered DJ booth',
    story: 'The DJ booth and speakers shared a low riser beneath a balcony. We kept both bass cabinets on the stage and raised the Air Motion horns above them. That left the floor open for dancing right up to the stage.'
  },
  {
    title: 'A tight fit around the decks',
    setting: 'DJ booth',
    photo: '/media/sound-setup-01.jpg',
    alt: 'Void horns framing a metal DJ booth beneath reflective panels and overhead ductwork',
    story: 'Overhead ductwork and mirrored panels framed this compact booth. The Void horns sat on either side of the DJ, below the ceiling installation. The center stayed clear for the decks, mixer and a direct view of the performer.'
  }
];

// Publish only customer-approved quotes here. Submissions go to the team, not directly to the page.
const reviews: { quote: string; credit: string }[] = [];

function CustomerReviews() {
  return (
    <section id="reviews" className="border-y border-white/15 py-7 mt-12 scroll-mt-24">
      <h3 className="lc-label lc-label--aura">Customer reviews</h3>
      {reviews.map(review => (
        <figure key={review.credit} className="my-8 max-w-3xl">
          <blockquote className="text-xl sm:text-2xl">&ldquo;{review.quote}&rdquo;</blockquote>
          <figcaption className="text-white/65 mt-3">{review.credit}</figcaption>
        </figure>
      ))}
      <details className="lc-disclosure mt-3">
        <summary className="flex flex-wrap gap-3 justify-between items-center cursor-pointer">
          <span className="text-xl sm:text-2xl font-semibold">Did we run sound for your event?</span>
          <span className="inline-flex items-center gap-2 text-teal-300">
            Write a review <Plus size={18} aria-hidden="true" />
          </span>
        </summary>
        <div className="mt-6 max-w-2xl">
          <EmailForm
            subject="Sound rental review"
            submitLabel="Send review"
            confirmation="Thank you for your review. We'll check the booking before publishing."
          >
            <label>First name *
              <input name="name" autoComplete="given-name" required />
            </label>
            <label>Email (private) *
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label className="sm:col-span-2">Event or venue (private) *
              <input name="event" required placeholder="So we can match your booking" />
            </label>
            <label className="sm:col-span-2">Your review *
              <textarea name="message" rows={4} required placeholder="How was your experience with our sound crew?" />
            </label>
            <label className="sm:col-span-2 flex gap-3 items-start">
              <input type="checkbox" name="publication_consent" value="Review and first name only" required className="mt-1 accent-teal-400" />
              LightCode Labs may publish my review and first name. My email and booking details stay private. *
            </label>
          </EmailForm>
        </div>
      </details>
    </section>
  );
}

export default function SoundWork({ standalone = false }: { standalone?: boolean }) {
  const StudyHeading = standalone ? 'h3' : 'h4';
  return (
    <section id="case-studies" className="scroll-mt-24">
      <SectionHeading
        num={standalone ? '03' : undefined}
        label={standalone ? 'In the room' : undefined}
        title="Sound rental case studies"
        as={standalone ? 'h2' : 'h3'}
        size="md"
      />
      <div className="grid md:grid-cols-2 gap-10">
        {caseStudies.map(study => (
          <article key={study.photo} className="lc-reveal">
            <img
              src={study.photo}
              alt={study.alt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover rounded-2xl"
            />
            <p className="lc-label mt-6 mb-2">{study.setting}</p>
            <StudyHeading className="text-2xl font-bold tracking-tight">{study.title}</StudyHeading>
            <p className="text-white/70 leading-relaxed mt-3">{study.story}</p>
          </article>
        ))}
      </div>
      <CustomerReviews />
    </section>
  );
}
