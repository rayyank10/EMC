/* 
 * Tests for additionalDirections support in venue payload helpers
 */
import { describe, it, expect } from 'vitest'
import { VENUE_DATA_FILTER, getVenuePayload } from './dataFilters'

describe('VENUE_DATA_FILTER', () => {
  it('includes additionalDirections as a localizable, submittable string field', () => {
    const field = VENUE_DATA_FILTER['additionalDirections']
    expect(field).toBeDefined()
    expect(field.type).toBe('string')
    expect(field.submittable).toBe(true)
    expect(field.localizable).toBe(true)
  })
})

describe('getVenuePayload', () => {
  it('includes additionalDirections in the returned payload when provided', () => {
    const payload = getVenuePayload(
      {
        venueName: 'Moscone Center',
        placeId: 'place-1',
        formattedAddress: '747 Howard St, San Francisco, CA',
        additionalInformation: 'Doors open at 8 AM.',
        additionalDirections: 'Enter via the Howard St entrance.',
      },
      'en-US'
    )

    // Top-level or localizations block must carry the value
    const directionsValue =
      payload.additionalDirections ??
      payload.localizations?.['en-US']?.additionalDirections

    expect(directionsValue).toBe('Enter via the Howard St entrance.')
  })

  it('omits additionalDirections from the payload when not provided', () => {
    const payload = getVenuePayload(
      {
        venueName: 'Moscone Center',
        placeId: 'place-1',
        formattedAddress: '747 Howard St, San Francisco, CA',
      },
      'en-US'
    )

    const directionsValue =
      payload.additionalDirections ??
      payload.localizations?.['en-US']?.additionalDirections

    expect(directionsValue).toBeUndefined()
  })
})
