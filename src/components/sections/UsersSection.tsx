import { USERS_DATA } from '../../data/usersData';
import { ResearchSummaryBox } from '../layout/ResearchSummaryBox';

/**
 * Section 3: Target Users & Meet the Users
 * Displays 3 illustrative composite personas and 7 distinct target user group cards.
 */
export function UsersSection() {
  return (
    <section id="users" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F766E] mb-2">
            Section {USERS_DATA.sectionNumber} <span aria-hidden="true">·</span> Stakeholder
            Design
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance] mb-3">
            {USERS_DATA.title}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">{USERS_DATA.subtitle}</p>
        </div>

        {/* Meet the Users: 3 Composite Personas */}
        <div className="mb-12">
          <h3 className="text-lg font-bold text-[#0B1F3A] mb-4">{USERS_DATA.personasHeading}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {USERS_DATA.personas.map((persona) => (
              <article
                key={persona.id}
                className="bg-white border border-[#CBD5E1] rounded-lg p-6 flex flex-col justify-between print-avoid-break"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                    {persona.roleTitle}
                  </p>
                  <h4 className="text-xl font-bold text-[#0B1F3A] mt-1">{persona.name}</h4>
                  <p className="text-xs text-[#475569] mt-1 pb-3 border-b border-[#E2E8F0]">
                    {persona.ageOrContext}
                  </p>

                  <div className="mt-4 space-y-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                        Challenge
                      </p>
                      <p className="text-sm leading-relaxed text-[#334155] mt-0.5">
                        {persona.situation}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
                        CareBridge Value
                      </p>
                      <p className="text-sm leading-relaxed text-[#0B1F3A] font-medium mt-0.5">
                        {persona.howCareBridgeHelps}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 7 Target User Group Cards */}
        <div>
          <h3 className="text-lg font-bold text-[#0B1F3A] mb-4">
            {USERS_DATA.targetGroupsHeading}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {USERS_DATA.targetGroups.map((group, idx) => (
              <article
                key={group.id}
                className="bg-white border border-[#E2E8F0] rounded-md p-5 flex flex-col justify-between print-avoid-break"
              >
                <div>
                  <p className="text-[11px] font-mono text-[#0F766E] mb-1">0{idx + 1}</p>
                  <h4 className="text-base font-bold text-[#0B1F3A] mb-2">{group.group}</h4>
                  <p className="text-xs leading-relaxed text-[#475569] mb-3">
                    <strong className="text-[#0B1F3A]">Need:</strong> {group.primaryNeed}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-[#0F766E] pt-3 border-t border-[#E2E8F0]">
                  <strong className="text-[#0B1F3A]">CareBridge Response:</strong>{' '}
                  {group.careBridgeFeature}
                </p>
              </article>
            ))}
          </div>
        </div>

        <ResearchSummaryBox evidence={USERS_DATA.keyEvidence} />
      </div>
    </section>
  );
}
