/**
 * The company behind the service, for the signed-in panels and the payment
 * receipts. Only a browser that holds a session gets an answer, because the
 * public pages do not name the company (owner decision).
 */
import { OPERATOR } from '../../app/data/operator'
import { SESSION } from '../../app/data/site'

export default defineEventHandler((event) => {
  setHeader(event, 'X-Robots-Tag', 'noindex')
  setHeader(event, 'Cache-Control', 'private, no-store')
  if (!getCookie(event, SESSION.access) && !getCookie(event, SESSION.refresh)) {
    throw createError({ statusCode: 404, statusMessage: 'Not Found' })
  }
  return OPERATOR
})
