import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { SectionHeading } from '@/components/SectionHeading';
import { lendTrialUrl } from '@/lib/data/projects';
import { CaseStudy } from '@/components/case-study/CaseStudy';
import { caseStudyMetadata } from '@/lib/metadata';

const summary =
	'A loan policy testing tool for a naira installment product. Replay a proposed cap on the same borrowers, then run a simulated pilot to see how first-payment misses could change.';

export const metadata = caseStudyMetadata('lendtrial', summary);

export default function LendTrial() {
	return (
		<CaseStudy slug="lendtrial" summary={summary}>
			<section id="try-it" aria-labelledby="try-it-heading">
				<SectionHeading id="try-it" title="Run the demo" />
				<div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
					<p>Try a loan cap change using synthetic borrowers and simulated payments.</p>
					<a
						href={lendTrialUrl}
						className="inline-flex items-center gap-1 text-sm text-accent underline underline-offset-4"
					>
						Open LendTrial full page <Icon name="arrow-up-right" size={13} />
					</a>
				</div>
				<iframe
					src={lendTrialUrl}
					title="Interactive LendTrial demo"
					loading="lazy"
					sandbox="allow-scripts allow-same-origin allow-downloads"
					className="block h-[80svh] max-h-[52rem] min-h-[30rem] w-full rounded-md border border-hairline bg-panel"
				/>
			</section>

			<section id="decision" aria-labelledby="decision-heading">
				<SectionHeading id="decision" title="The decision" />
				<p>
					Raising the repeat-loan cap from ₦50,000 to ₦75,000 can offer borrowers more money. The
					risk team needs to know who would receive a higher offer, how much extra principal it
					would put forward, and what early repayment signal would make it pause the rollout.
				</p>
				<p>
					The replay gives both policies the same applications and reference scores. It requires at
					least one completed loan and a reference score of 25% or less. Each offer is capped at the
					amount requested. The CSV traces the portfolio totals back to individual decisions.
				</p>
			</section>

			<section id="pilot" aria-labelledby="pilot-heading">
				<SectionHeading id="pilot" title="How the pilot is evaluated" />
				<p>
					The simulator assigns borrowers whose offers would change to the current or candidate
					policy. It then generates acceptance, funding and payment events. A first-payment miss
					counts when the installment is still short seven days after its due date. Loans whose
					grace window is open appear as pending.
				</p>
				<p>
					On day 54, the pause rule compares the miss rates if both arms have enough loans past the
					grace window. If the candidate exceeds the threshold, new arrivals receive the current
					offer and the console continues to track borrowers already in the pilot. It also shows the
					share of assigned borrowers who missed a payment after completing follow-up.
				</p>
				<p>
					With the default synthetic cohort and a five percentage point threshold, the pilot
					continues without added repayment stress and pauses in the stress scenario. The minimum of
					40 evaluable loans per group is a demo setting. A live experiment would need a sample size
					based on the baseline miss rate and the smallest change the lender wants to detect.
				</p>
			</section>

			<section id="scores" aria-labelledby="scores-heading">
				<SectionHeading id="scores" title="Where the scores come from" />
				<p>
					The default demo uses synthetic scores and repayment events. The{' '}
					<a
						href="https://github.com/Mocdew/LendTrial/tree/main/scripts/lendtrial"
						className="text-accent underline underline-offset-4"
					>
						Python exporter
					</a>{' '}
					can use a pinned version of{' '}
					<Link href="/projects/can-i-borrow" className="text-accent underline underline-offset-4">
						Can I borrow.ai
					</Link>{' '}
					for reference scores. Both policy arms use the same score for each application, and
					payments remain simulated with imported scores. The original model was trained on undated
					records, so the demo does not establish repayment outcomes for a Nigerian lender.
				</p>
			</section>
		</CaseStudy>
	);
}
