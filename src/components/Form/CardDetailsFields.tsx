import { useId } from 'react'
import { Button } from '../Button/Button'
import * as Styled from './CardDetailsFields.styles'
import { cardDetailsFields } from './CardDetailsFields.definitions'
import { digits, maskedEdit } from './CardDetailsFields.format'
import type {
  CardDetailsFieldDefinition,
  CardDetailsFieldProps,
  CardDetailsFieldsLabels,
  CardDetailsFieldsProps,
  MaskedEditOptions,
  PostalCodeStatusProps,
} from './CardDetailsFields.types'

const defaultLabels: CardDetailsFieldsLabels = {
  fields: {},
  postalCodeLookupFailed:
    'Não foi possível consultar o CEP. Confira o endereço da fatura ou tente novamente.',
  postalCodeNotFound: 'CEP não encontrado. Confira os números.',
  retryPostalCode: 'Consultar CEP novamente',
}

const announcedStatuses = new Set(['loading', 'found', 'error'])

/** Only digits reach a numeric field, whatever its mask shows. */
function readEdit(
  input: HTMLInputElement,
  { format, limit, numeric }: CardDetailsFieldDefinition,
  { inputType, previous }: Pick<MaskedEditOptions, 'inputType' | 'previous'>,
) {
  if (format) return maskedEdit(input, { format, inputType, limit, previous })
  return numeric ? digits(input.value, limit) : input.value
}

function CardField({
  busy,
  describedBy,
  disabled,
  error,
  field,
  label,
  onChange,
  value,
}: CardDetailsFieldProps) {
  return (
    <Styled.Field
      label={label}
      $span={field.span}
      $wide={field.wide}
      error={error}
    >
      <Styled.Input
        aria-label={field.accessibleLabel}
        type={field.type ?? 'text'}
        autoComplete={field.autoComplete}
        inputMode={field.numeric ? 'numeric' : undefined}
        maxLength={field.maxLength ?? field.limit}
        pattern={field.pattern}
        placeholder={field.placeholder}
        required
        disabled={disabled}
        name={field.name}
        value={field.format ? field.format(value) : value}
        aria-describedby={describedBy}
        aria-busy={busy || undefined}
        onChange={(event) => {
          const { inputType } = event.nativeEvent as InputEvent
          onChange(
            readEdit(event.currentTarget, field, {
              inputType,
              previous: value,
            }),
          )
        }}
      />
    </Styled.Field>
  )
}

/** What the postal code lookup is doing, announced below the fields. */
function PostalCodeStatus({
  disabled,
  id,
  lookup,
  onRetryPostalCode,
  text,
}: PostalCodeStatusProps) {
  if (!announcedStatuses.has(lookup.status)) return null
  return (
    <Styled.Address id={id} role="status">
      {lookup.status === 'loading' ? 'Consultando CEP…' : null}
      {lookup.status === 'found' ? lookup.address : null}
      {lookup.status === 'error' ? (
        <>
          {text.postalCodeLookupFailed}{' '}
          {onRetryPostalCode ? (
            <Button
              type="button"
              variant="text"
              size="sm"
              disabled={disabled}
              onClick={onRetryPostalCode}
            >
              {text.retryPostalCode}
            </Button>
          ) : null}
        </>
      ) : null}
    </Styled.Address>
  )
}

/** Presentation only: no network, persistence, analytics, card registration or submission. */
export function CardDetailsFields({
  value,
  onChange,
  disabled,
  postalCodeLookup,
  onRetryPostalCode,
  phoneField,
  labels,
}: CardDetailsFieldsProps) {
  const addressId = useId()
  const text = { ...defaultLabels, ...labels }
  const lookupStatus = postalCodeLookup?.status ?? 'idle'
  const postalCodeState = {
    busy: lookupStatus === 'loading',
    describedBy: announcedStatuses.has(lookupStatus) ? addressId : undefined,
    error: lookupStatus === 'not_found' ? text.postalCodeNotFound : undefined,
  }
  return (
    <Styled.Grid
      className="ph-no-capture ph-no-autocapture"
      data-private="true"
    >
      {cardDetailsFields.map((field) =>
        field.name === 'phone' && phoneField !== undefined ? (
          <Styled.PhoneSlot key={field.name}>{phoneField}</Styled.PhoneSlot>
        ) : (
          <CardField
            key={field.name}
            disabled={disabled}
            field={field}
            label={text.fields[field.name] ?? field.label}
            value={value[field.name]}
            onChange={(next) => {
              onChange({ ...value, [field.name]: next })
            }}
            {...(field.name === 'postalCode' ? postalCodeState : undefined)}
          />
        ),
      )}
      {postalCodeLookup ? (
        <PostalCodeStatus
          disabled={disabled}
          id={addressId}
          lookup={postalCodeLookup}
          text={text}
          onRetryPostalCode={onRetryPostalCode}
        />
      ) : null}
    </Styled.Grid>
  )
}
