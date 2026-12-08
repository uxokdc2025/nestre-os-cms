import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '../access'

/** NESTRE subscription sign-ups (the form at the bottom of /podcast).
 *  Written only by /api/subscribe through the local API; the public REST/GraphQL
 *  create is closed, and only signed-in CMS users can read or export the list.
 *  Each row keeps the consent copy the person saw and when they agreed to it. */
export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  labels: { singular: 'Subscriber', plural: 'Subscribers' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['fullName', 'email', 'phone', 'source', 'createdAt'],
    group: 'Leads',
  },
  access: { read: isLoggedIn, create: () => false, update: isLoggedIn, delete: isLoggedIn },
  fields: [
    { name: 'fullName', type: 'text', required: true },
    { name: 'email', type: 'email', required: true, index: true },
    { name: 'phone', type: 'text' },
    { name: 'source', type: 'text', admin: { description: 'Page the form was submitted from, e.g. /podcast' } },
    { name: 'consentText', type: 'textarea', admin: { readOnly: true, description: 'Consent copy shown with the form at the time of sign-up' } },
    { name: 'consentAt', type: 'date', admin: { readOnly: true, date: { pickerAppearance: 'dayAndTime' } } },
  ],
}
