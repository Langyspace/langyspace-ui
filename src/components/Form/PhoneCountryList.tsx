import { useMemo } from 'react'
import type { KeyboardEvent } from 'react'
import * as Styled from './PhoneField.styles'
import type { PhoneCountryListProps } from './PhoneCountryList.types'

const moveBetweenCountries = (event: KeyboardEvent<HTMLElement>) => {
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
  event.preventDefault()
  const options = [
    ...event.currentTarget.querySelectorAll<HTMLButtonElement>('button'),
  ]
  const current = options.indexOf(event.target as HTMLButtonElement)
  const next =
    event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? options.length - 1
        : (current + (event.key === 'ArrowDown' ? 1 : -1) + options.length) %
          options.length
  options[next]?.focus()
}

/** The countries that match the search, one press away from the phone. */
export function PhoneCountryList({
  countries,
  country,
  listLabel,
  search,
  searchLabel,
  onSearchChange,
  onSelect,
}: PhoneCountryListProps) {
  const filteredCountries = useMemo(
    () =>
      countries.filter((option) =>
        `${option.name} ${option.dialCode} ${option.code}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [countries, search],
  )

  return (
    <Styled.CountryPopover>
      <Styled.CountrySearch
        aria-label={searchLabel}
        placeholder={searchLabel}
        value={search}
        onChange={(event) => {
          onSearchChange(event.target.value)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter') event.preventDefault()
        }}
        data-ui-field="true"
      />
      <Styled.CountryList
        role="listbox"
        aria-label={listLabel}
        onKeyDown={moveBetweenCountries}
      >
        {filteredCountries.map((option) => (
          <Styled.CountryRow
            key={option.code}
            $active={option.code === country.code}
            role="option"
            aria-label={`${option.name} ${option.dialCode}`}
            aria-selected={option.code === country.code}
            type="button"
            onClick={() => {
              onSelect(option)
            }}
          >
            <span>{option.flag}</span>
            <Styled.CountryName>{option.name}</Styled.CountryName>
            <Styled.CountryDial>{option.dialCode}</Styled.CountryDial>
          </Styled.CountryRow>
        ))}
      </Styled.CountryList>
    </Styled.CountryPopover>
  )
}
