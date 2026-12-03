import { useLayoutEffect, useRef, useState } from 'react'
import * as Styled from './MessagePhoneFrame.styles'
import type { MessagePhoneFrameProps } from './MessagePhoneFrame.types'

/** Shared messaging chrome; consumers supply static content, native playback or explicit actions. */
export function MessagePhoneFrame({
  contact,
  children,
  size = 'default',
  contentSizing = 'natural',
  time = '9:41',
  composerPlaceholder = 'Message',
  conversationProps,
  composerAction,
  ...props
}: MessagePhoneFrameProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const messagesRef = useRef<HTMLDivElement>(null)
  const [contentScale, setContentScale] = useState(1)
  useLayoutEffect(() => {
    const host = viewportRef.current
    const body = messagesRef.current
    if (contentSizing !== 'fit' || !host || !body) return
    const measure = () => {
      const height = host.clientHeight
      const contentHeight = body.scrollHeight
      if (height > 0 && contentHeight > 0)
        setContentScale(Math.min(1, height / contentHeight))
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(host)
    observer.observe(body)
    return () => {
      observer.disconnect()
    }
  }, [contentSizing, children])
  return (
    <Styled.Root
      as="section"
      $size={size}
      $fit={contentSizing === 'fit'}
      aria-label="Message preview"
      {...props}
      data-device-frame="message-phone"
      data-content-sizing={contentSizing}
    >
      <Styled.StatusBar data-phone-part="status" aria-hidden="true">
        <span>{time}</span>
        <Styled.Island />
        <Styled.StatusIcons>
          <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
            <rect x="0" y="8" width="3" height="4" rx="1" />
            <rect x="5" y="5" width="3" height="7" rx="1" />
            <rect x="10" y="2" width="3" height="10" rx="1" />
          </svg>
          <svg
            width="22"
            height="12"
            viewBox="0 0 22 12"
            fill="none"
            stroke="currentColor"
          >
            <rect x="1" y="1" width="17" height="10" rx="2" />
            <path d="M20 4v4" />
            <rect
              x="3"
              y="3"
              width="13"
              height="6"
              rx="1"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </Styled.StatusIcons>
      </Styled.StatusBar>
      <Styled.Contact data-phone-part="contact">
        <Styled.Back aria-hidden="true">‹</Styled.Back>
        {contact}
      </Styled.Contact>
      <Styled.Conversation
        data-phone-part="conversation"
        tabIndex={contentSizing === 'natural' ? 0 : undefined}
        {...conversationProps}
        data-slide-native-scroll={contentSizing === 'natural' || undefined}
      >
        {contentSizing === 'fit' ? (
          <Styled.FitViewport ref={viewportRef} data-message-fit="true">
            <Styled.FitMessages
              ref={messagesRef}
              $scale={contentScale}
              data-message-fit-content="true"
            >
              {children}
            </Styled.FitMessages>
          </Styled.FitViewport>
        ) : (
          children
        )}
      </Styled.Conversation>
      <Styled.Composer
        data-phone-part="composer"
        aria-hidden={composerAction ? undefined : true}
      >
        <Styled.MessagePlaceholder data-phone-part="placeholder">
          {composerPlaceholder}
        </Styled.MessagePlaceholder>
        {composerAction ?? (
          <Styled.Microphone>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V22h2v-3.1A7 7 0 0 0 19 12z" />
            </svg>
          </Styled.Microphone>
        )}
      </Styled.Composer>
      <Styled.HomeIndicator aria-hidden="true" />
    </Styled.Root>
  )
}
