import { useState } from 'react'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { Button } from '../../../src/components/Button/Button'
import { DevOralReply } from '../DevFirstDay/DevGuidedCall'
import { ResetForm, PortalPhone } from './SupportVisual'
import * as S from './SupportVisual.styles'

export function FixComparison() {
  return (
    <S.Comparison>
      <section>
        <strong>A · New label</strong>
        <S.Caption>“Email my reset link”</S.Caption>
        <ResetForm state="blocked" />
      </section>
      <section>
        <strong>B · Scrollable form</strong>
        <S.Caption>After swiping up</S.Caption>
        <ResetForm state="reachable" />
      </section>
    </S.Comparison>
  )
}
export function ConfirmationScene({
  customer = false,
}: {
  customer?: boolean
}) {
  const [passed, setPassed] = useState(false)
  return (
    <SlidePage
      eyebrow={customer ? 'Customer call' : 'QA retest'}
      density="compact"
      title={customer ? 'Help the customer try again' : 'Ask Niamh to retest'}
      instruction={
        customer
          ? 'Tell the first customer how to request a new link on her phone'
          : 'Give QA the test steps and ask for a result you can report'
      }
      questionsTitle={null}
      questions={
        customer ? (
          <DevOralReply
            key={String(passed)}
            opening={
              passed
                ? 'Yes, I can see “Check your email” now. Do I still need to check my inbox?'
                : 'Do I still have to close the keyboard to get a new link?'
            }
            cue={
              passed
                ? 'Explain what the confirmation means'
                : 'Talk me through it in everyday language'
            }
            hint={
              passed ? 'What did the portal confirm?' : 'Keep … Scroll … Tap …'
            }
            example={
              passed
                ? 'Yes. The portal confirms your request. Check your inbox for the email with the link'
                : 'You can leave the keyboard open. Type your email, scroll down and tap Send link. Can you see “Check your email”?'
            }
          />
        ) : (
          <DevOralReply
            key={String(passed)}
            opening={
              passed
                ? 'The confirmation appeared. I’m still waiting to hear from the second customer'
                : 'I’ve got the fix on the test site. Which phone and browser should I use, and what would count as a pass?'
            }
            cue={
              passed
                ? 'Tell me what we have verified so far'
                : 'Give me the original steps and a pass condition'
            }
            hint={
              passed
                ? 'Which report does this test cover?'
                : 'Same phone, same browser, keyboard open. Then what?'
            }
            example={
              passed
                ? 'We verified the fix for the first report on iPhone Safari. We still need the steps for the second report'
                : 'Use Safari on the iPhone. Leave the keyboard open, scroll down and tap Send link. Do you see “Check your email”?'
            }
          />
        )
      }
    >
      <S.PhoneEvidence>
        {customer && (
          <S.Caption>Ruby · The fix is live on the customer portal</S.Caption>
        )}
        <PortalPhone
          state={passed ? 'sent' : 'reachable'}
          title={customer ? 'Customer portal · Live' : 'QA · iPhone Safari'}
        />
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setPassed((v) => !v)}
        >
          {passed
            ? 'Back to the form'
            : customer
              ? 'Show customer confirmation'
              : 'Show test result'}
        </Button>
        {passed && !customer && (
          <S.Caption role="status">QA · iPhone Safari · Passed</S.Caption>
        )}
      </S.PhoneEvidence>
    </SlidePage>
  )
}
