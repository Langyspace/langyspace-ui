import type { PhoneCountryOption } from './PhoneField.types'

export interface PhoneCountryListProps {
  countries: readonly PhoneCountryOption[]
  country: PhoneCountryOption
  listLabel: string
  search: string
  searchLabel: string
  onSearchChange: (search: string) => void
  onSelect: (country: PhoneCountryOption) => void
}
