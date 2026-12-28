export interface paths {
	'/workflows/': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Workflow
		 * @description Get Workflow
		 */
		get: operations['get-workflow']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
}
export type webhooks = Record<string, never>
export interface components {
	schemas: {
		BadRequestDTO: {
			/** @example Bad Request */
			message?: string
			/** @example 400 */
			statusCode?: number
		}
		GetWorkflowSuccessfulResponseDto: {
			/**
			 * @description List of workflows for the given Sub-Account (Location)
			 * @example [
			 *       {
			 *         "id": "78559bb3-b920-461e-b010-7b2a2816d2a9",
			 *         "name": "First Workflow",
			 *         "status": "draft",
			 *         "version": 2,
			 *         "createdAt": "2021-05-26T11:33:49.000Z",
			 *         "updatedAt": "2021-05-26T11:33:49.000Z",
			 *         "locationId": "eBG6WapS3v4ZqwA45MTxtYJ"
			 *       }
			 *     ]
			 */
			workflows?: components['schemas']['WorkflowSchema'][]
		}
		UnauthorizedDTO: {
			/** @example Unauthorized */
			error?: string
			/** @example Invalid token: access token is invalid */
			message?: string
			/** @example 401 */
			statusCode?: number
		}
		UnprocessableDTO: {
			/** @example Unprocessable Entity */
			error?: string
			/**
			 * @example [
			 *       "Unprocessable Entity"
			 *     ]
			 */
			message?: string[]
			/** @example 422 */
			statusCode?: number
		}
		WorkflowRateLimitedDto: {
			/**
			 * @description `Too Many Requests` when the integration's quota is spent, `Too Many Requests !` when the sub-account budget is spent. Branch on the status code, not this text.
			 * @example Too Many Requests !
			 */
			message?: string
			/**
			 * @description HTTP status code
			 * @example 429
			 */
			statusCode?: number
		}
		WorkflowSchema: {
			/**
			 * @description ISO timestamp when the workflow was created
			 * @example 2021-05-26T11:33:49.000Z
			 */
			createdAt?: string
			/**
			 * @description Unique identifier of the workflow
			 * @example 78559bb3-b920-461e-b010-7b2a2816d2a9
			 */
			id?: string
			/**
			 * @description Sub-Account (Location) ID the workflow belongs to
			 * @example eBG6WapS3v4ZqwA45MTxtYJ
			 */
			locationId?: string
			/**
			 * @description Name of the workflow
			 * @example First Workflow
			 */
			name?: string
			/**
			 * @description Publish state of the workflow: `draft` or `published`
			 * @example draft
			 * @enum {string}
			 */
			status?: 'draft' | 'published'
			/**
			 * @description ISO timestamp when the workflow was last updated
			 * @example 2021-05-26T11:33:49.000Z
			 */
			updatedAt?: string
			/**
			 * @description Version number of the workflow
			 * @example 2
			 */
			version?: number
		}
	}
	responses: never
	parameters: never
	requestBodies: never
	headers: never
	pathItems: never
}
export type $defs = Record<string, never>
export interface operations {
	'get-workflow': {
		parameters: {
			query: {
				/**
				 * @description Sub-Account (Location) ID to fetch workflows for
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
			}
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetWorkflowSuccessfulResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnprocessableDTO']
				}
			}
			/** @description Rate limit exceeded. The integration (OAuth app or private integration) went over its daily quota or its 10-second burst limit for this sub-account, reported in the `X-RateLimit-*` headers; for private integrations the daily quota is shared by every private integration token of the sub-account. The request was not run. `Retry-After` is not sent: if `X-RateLimit-Daily-Remaining` is 0, wait `X-RateLimit-Daily-Reset` milliseconds; otherwise wait 10 seconds, then retry. The body message is `Too Many Requests`. */
			429: {
				headers: {
					/** @description Requests left in the daily quota */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the daily quota resets */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description The integration's daily request quota for this sub-account */
					'X-RateLimit-Limit-Daily'?: number
					/** @description The integration's requests per burst window for this sub-account */
					'X-RateLimit-Max'?: number
					/** @description The integration's requests left in the current burst window */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WorkflowRateLimitedDto']
				}
			}
		}
	}
}
