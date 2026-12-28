export interface paths {
	'/files/d/{slug}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get File
		 * @description Get the file by slug.
		 */
		get: operations['get-file-by-slug']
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
		FileErrorDto: {
			/**
			 * @description Human-readable error message.
			 * @example This link has expired
			 */
			error?: string
		}
		FileResponseDto: {
			/**
			 * @description Whether the file may be downloaded.
			 * @example true
			 */
			allow_download: boolean
			/**
			 * @description Identifier of the file.
			 * @example 019ee07c-564f-785b-bc68-305b4fe30768
			 */
			asset_id: string
			/**
			 * @description MIME type of the file.
			 * @example application/pdf
			 */
			content_type: string
			/**
			 * @description Original filename.
			 * @example 🗃️ A Sample File - 11.pdf
			 */
			filename: string
			/**
			 * Format: int64
			 * @description File size in bytes.
			 * @example 18810
			 */
			size: number
			/**
			 * @description Short-lived, signed URL to download the file.
			 * @example https://assets-registry.leadconnectorhq.com/5DP4iH6HLkQsiKESj6rh/4DkigiMRTkqxyAcHwGnO/document/YQPAlfnG8Hzptjg59Anv/019ee07c-564f-785b-bc68-305b4fe30768?Expires=1782375949&KeyName=assets-registry-key&Signature=tnFXYal8xDNonieCM6i4HngcUEM=
			 */
			url: string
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
	'get-file-by-slug': {
		parameters: {
			query?: never
			header?: never
			path: {
				/** @description Share-link slug identifying the file. */
				slug: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Returns a short-lived download URL and the file's metadata. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "allow_download": true,
					 *       "asset_id": "019ee07c-564f-785b-bc68-305b4fe30768",
					 *       "content_type": "application/pdf",
					 *       "filename": "🗃️ A Sample File - 11.pdf",
					 *       "size": 18810,
					 *       "url": "https://assets-registry.leadconnectorhq.com/5DP4iH6HLkQsiKESj6rh/4DkigiMRTkqxyAcHwGnO/document/YQPAlfnG8Hzptjg59Anv/019ee07c-564f-785b-bc68-305b4fe30768?Expires=1782375949&KeyName=assets-registry-key&Signature=tnFXYal8xDNonieCM6i4HngcUEM="
					 *     }
					 */
					'application/json': components['schemas']['FileResponseDto']
				}
			}
			/** @description Missing or invalid access token. */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "error": "Authentication required. Please provide a valid token."
					 *     }
					 */
					'application/json': components['schemas']['FileErrorDto']
				}
			}
			/** @description The token is not authorized to access this file. */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "error": "You do not have access to this resource."
					 *     }
					 */
					'application/json': components['schemas']['FileErrorDto']
				}
			}
			/** @description No file exists for this link. */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "error": "not found"
					 *     }
					 */
					'application/json': components['schemas']['FileErrorDto']
				}
			}
			/** @description This link has expired or is no longer available. */
			410: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "error": "This link has expired"
					 *     }
					 */
					'application/json': components['schemas']['FileErrorDto']
				}
			}
		}
	}
}
