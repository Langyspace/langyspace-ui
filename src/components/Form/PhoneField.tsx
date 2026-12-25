import { useId, useRef, useState } from 'react'
import { PhoneCountryList } from './PhoneCountryList'
import * as Styled from './PhoneField.styles'
import type { PhoneFieldProps } from './PhoneField.types'

export function PhoneField({
  countries,
  countryListLabel = 'País',
  countrySearchLabel = 'buscar pais',
  country,
  errorMessage,
  id,
  label,
  onCountryChange,
  ref,
  ...inputProps
}: PhoneFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = errorMessage ? `${inputId}-error` : undefined
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)
  return (
    <Styled.Container
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.preventDefault()
          setOpen(false)
          buttonRef.current?.focus()
        }
      }}
    >
      <Styled.Label htmlFor={inputId}>{label}</Styled.Label>
      <Styled.Group>
        <Styled.CountryButton
          ref={buttonRef}
          $invalid={Boolean(errorMessage)}
          $open={open}
          aria-expanded={open}
          aria-haspopup="listbox"
          disabled={inputProps.disabled}
          type="button"
          onClick={() => {
            setOpen((value) => !value)
          }}
        >
          {country.flag} {country.dialCode}
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </Styled.CountryButton>
        <Styled.InputWrap $invalid={Boolean(errorMessage)}>
          <Styled.Input
            autoComplete="tel"
            inputMode="tel"
            placeholder={country.placeholder}
            {...inputProps}
            ref={ref}
            id={inputId}
            aria-describedby={
              [inputProps['aria-describedby'], errorId]
                .filter(Boolean)
                .join(' ') || undefined
            }
            aria-invalid={errorMessage ? true : inputProps['aria-invalid']}
            data-ui-field="true"
          />
        </Styled.InputWrap>
        {open && !inputProps.disabled && (
          <PhoneCountryList
            countries={countries}
            country={country}
            listLabel={countryListLabel}
            search={search}
            searchLabel={countrySearchLabel}
            onSearchChange={setSearch}
            onSelect={(option) => {
              onCountryChange(option)
              setSearch('')
              setOpen(false)
              buttonRef.current?.focus()
            }}
          />
        )}
      </Styled.Group>
      {errorMessage && (
        <Styled.ErrorText id={errorId}>{errorMessage}</Styled.ErrorText>
      )}
    </Styled.Container>
  )
}
