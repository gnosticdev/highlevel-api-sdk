export type paths = Record<string, never>
export type webhooks = Record<string, never>
export interface components {
	schemas: {
		BadRequestDTO: {
			/** @example Bad Request */
			message?: string
			/** @example 400 */
			statusCode?: number
		}
		ForbiddenDTO: {
			/** @example Forbidden */
			error?: string
			/** @example You do not have permission to access this resource */
			message?: string
			/** @example 403 */
			statusCode?: number
		}
		NotFoundDTO: {
			/** @example Conversation id, contact id, workflow id, or campaign id not given */
			message?: string
			/** @example 404 */
			statusCode?: number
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
	}
	responses: never
	parameters: never
	requestBodies: never
	headers: never
	pathItems: never
}
export type $defs = Record<string, never>
export type operations = Record<string, never>
