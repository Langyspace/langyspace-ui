import { useLayoutEffect, useRef, useState } from 'react'
import type { EventTitleProps, FittedTitleProps } from './EventTitle.types'
import * as Styled from './ScheduleCalendar.styles'

export function EventTitle({ event }: EventTitleProps) {
  if (!event.compactTitles?.length)
    return <Styled.EventName>{event.title}</Styled.EventName>
  return <FittedTitle title={event.title} alternatives={event.compactTitles} />
}

function FittedTitle({ title, alternatives }: FittedTitleProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [index, setIndex] = useState(0)
  const options = [title, ...alternatives]
  const optionKey = JSON.stringify(options)

  useLayoutEffect(() => {
    const target = ref.current
    if (!target || typeof ResizeObserver === 'undefined') return
    const widths = Array.from(target.querySelectorAll('[data-title-candidate]'))
    const fit = () => {
      const room = target.getBoundingClientRect().width
      if (!room) return
      const first = widths.findIndex(
        (el) => el.getBoundingClientRect().width <= room,
      )
      setIndex(first < 0 ? widths.length - 1 : first)
    }
    const observer = new ResizeObserver(fit)
    observer.observe(target)
    widths.forEach((el) => observer.observe(el))
    fit()
    return () => observer.disconnect()
  }, [optionKey])

  return (
    <Styled.EventName ref={ref}>
      {options[index] ?? title}
      <Styled.Candidates aria-hidden="true">
        {options.map((value, i) => (
          <span data-title-candidate="" key={i}>
            {value}
          </span>
        ))}
      </Styled.Candidates>
    </Styled.EventName>
  )
}
