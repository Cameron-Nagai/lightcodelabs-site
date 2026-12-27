import { Plus } from 'lucide-react';
import { rentalQuestions, soundPackages, startingPrice, voidPackages, type Inquiry } from '../sound';
import EmailForm from './EmailForm';
import SectionHeading from './SectionHeading';

interface ContactFormProps {
  inquiry: Inquiry;
  onSelect: (inquiry: Inquiry) => void;
  voidOnly?: boolean;
}

export default function ContactForm({ inquiry, onSelect, voidOnly = false }: ContactFormProps) {
  const packages = voidOnly ? voidPackages : soundPackages;
  const selected = packages.find(pkg => pkg.tier === inquiry);
  const project = inquiry === 'Other project';
  const sound = !project && inquiry !== 'Lighting rental';
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Los_Angeles' });

  return (
    <div className="studio-contact">
      <SectionHeading num={voidOnly ? '04' : '06'} label="Book it" title={voidOnly ? 'Check your date' : 'Get a quote'} size="md">
        <p className="text-lg text-white/70 mb-8">
          {project
            ? 'Tell us about the project you have in mind. We will follow up by email.'
            : 'Send your event details. We will confirm availability and pricing by email. A request does not reserve your date.'}
        </p>
      </SectionHeading>

      <div className="studio-contact__form">
        <EmailForm
          subject={`${selected?.name ?? inquiry} inquiry`}
          submitLabel={project ? 'Send message' : 'Request availability & pricing'}
          confirmation={project
            ? 'Thanks for getting in touch. We will reply by email.'
            : 'Request received. We will check your date and email you a quote.'}
        >
          <label className="sm:col-span-2">Service or package
            <select id="package" name="package" value={inquiry} onChange={event => onSelect(event.target.value as Inquiry)}>
              <option value="Sound rental">Sound rental - help me choose</option>
              {packages.map(pkg => (
                <option key={pkg.tier} value={pkg.tier}>{pkg.name} - {startingPrice(pkg)}</option>
              ))}
              {!voidOnly && <option value="Lighting rental">Lighting rental</option>}
              {!voidOnly && <option value="Other project">LED design or other inquiry</option>}
            </select>
          </label>
          {selected && <input type="hidden" name="system" value={selected.name} />}
          {!project && (
            <>
              <label>Event date *
                <input id="event-date" type="date" name="event_date" min={today} required />
              </label>
              <label>Estimated attendance *
                <input id="attendance" type="number" name="attendance" inputMode="numeric" min={1} step={1} required placeholder="Guest count" />
              </label>
              <label>Venue or city *
                <input id="venue" name="venue" required placeholder="Venue or city if undecided" />
              </label>
            </>
          )}
          <label>Name *
            <input id="name" name="name" autoComplete="name" required placeholder="Your name" />
          </label>
          <label>Email *
            <input id="email" type="email" name="email" autoComplete="email" required placeholder="you@example.com" />
          </label>
          <label className={project ? 'sm:col-span-2' : undefined}>Phone (optional)
            <input id="phone" type="tel" name="phone" autoComplete="tel" placeholder="Best number to reach you" />
          </label>
          <label className="sm:col-span-2">{project ? 'Message *' : 'Event notes (optional)'}
            <textarea
              id="message"
              name="message"
              rows={3}
              required={project}
              placeholder={project ? 'What would you like to build?' : 'Timing, indoor or outdoor, artist requests, lighting...'}
            />
          </label>
        </EmailForm>
      </div>

      {sound && (
        <div className="mt-10 lg:mt-0 divide-y divide-white/15 border-y border-white/15">
          {rentalQuestions(voidOnly).map(({ question, answer }) => (
            <details key={question} className="lc-disclosure">
              <summary className="flex items-center justify-between gap-4 py-4 font-semibold cursor-pointer">
                {question} <Plus size={18} className="shrink-0 text-teal-300" aria-hidden="true" />
              </summary>
              <p className="pb-5 text-white/70 leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
