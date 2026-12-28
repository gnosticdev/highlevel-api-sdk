export interface paths {
	'/links/': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Links
		 * @description Get Links
		 */
		get: operations['get-links']
		put?: never
		/**
		 * Create Link
		 * @description Create Link
		 */
		post: operations['create-link']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/links/{linkId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update Link
		 * @description Update Link
		 */
		put: operations['update-link']
		post?: never
		/**
		 * Delete Link
		 * @description Delete Link
		 */
		delete: operations['delete-link']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/links/bulk/delete': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Bulk Delete Trigger Links
		 * @description Deletes up to 100 trigger links in one request. Either all of the trigger links are deleted or none are.
		 */
		post: operations['bulk-delete-trigger-links']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/links/folders': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create Trigger Link Folder
		 * @description Creates a trigger link folder for a location. Folder names are not required to be unique.
		 */
		post: operations['create-trigger-link-folder']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/links/folders/{folderId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Rename Trigger Link Folder
		 * @description Renames a trigger link folder.
		 */
		put: operations['rename-trigger-link-folder']
		post?: never
		/**
		 * Delete Trigger Link Folder
		 * @description Deletes a trigger link folder. Trigger links inside it are kept and moved out of the folder.
		 */
		delete: operations['delete-trigger-link-folder']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/links/folders/bulk/delete': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Bulk Delete Trigger Link Folders
		 * @description Deletes up to 100 trigger link folders. Trigger links inside them are kept and moved out of the folders.
		 */
		post: operations['bulk-delete-trigger-link-folders']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/links/folders/list': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List Trigger Link Folders
		 * @description Returns every active trigger link folder for a location, with the number of trigger links in each folder.
		 */
		get: operations['list-trigger-link-folders']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/links/folders/move': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Move Trigger Links To Folder
		 * @description Moves up to 100 trigger links into a folder. Send `folderId: null` to move them out of their folder.
		 */
		post: operations['move-trigger-links-to-folder']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/links/id/{linkId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Link by ID
		 * @description Get a single link by its ID
		 */
		get: operations['get-link-by-id']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/links/search': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Search Trigger Links
		 * @description Get list of links by searching
		 */
		get: operations['search-trigger-links']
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
		BulkDeleteLinkFoldersDto: {
			/**
			 * @description Folder IDs to delete
			 * @example [
			 *       "G9w5Klh4BWvaEIhY8TEJ"
			 *     ]
			 */
			folderIds: string[]
			/**
			 * @description Location ID of the business profile
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
		}
		BulkDeleteLinkFoldersResponseDto: {
			/**
			 * @description Number of folders deleted
			 * @example 2
			 */
			deletedCount?: number
			/**
			 * @example [
			 *       "G9w5Klh4BWvaEIhY8TEJ",
			 *       "Hk2mP0qWz8RtY3uV6xLa"
			 *     ]
			 */
			folderIds?: string[]
			/** @example true */
			succeeded?: boolean
			/**
			 * @description Number of trigger links moved out of the deleted folders
			 * @example 12
			 */
			unfiledCount?: number
		}
		BulkDeleteLinksDto: {
			/**
			 * @description Trigger link IDs to delete
			 * @example [
			 *       "n4AriwEnFrGh3tu08W0U",
			 *       "m3BriwEnFrGh3tu08W0V"
			 *     ]
			 */
			linkIds: string[]
			/**
			 * @description Location ID of the business profile
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
		}
		BulkDeleteLinksResponseDto: {
			/**
			 * @description Number of trigger links deleted
			 * @example 2
			 */
			deletedCount?: number
			/**
			 * @example [
			 *       "n4AriwEnFrGh3tu08W0U",
			 *       "m3BriwEnFrGh3tu08W0V"
			 *     ]
			 */
			linkIds?: string[]
			/** @example true */
			succeeded?: boolean
		}
		CreateLinkFolderDto: {
			/**
			 * @description Location ID of the business profile
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Folder name
			 * @example Sales
			 */
			name: string
		}
		DeleteLinkFolderResponseDto: {
			/** @example true */
			succeeded?: boolean
			/**
			 * @description Number of trigger links moved out of the folder
			 * @example 12
			 */
			unfiledCount?: number
		}
		DeleteLinksSuccessfulResponseDto: {
			/**
			 * @deprecated
			 * @description Indicates whether the link was successfully deleted (legacy field, misspelled). Use `succeeded` with x-api-version: v3.
			 * @example true
			 */
			succeded?: boolean
			/**
			 * @description Indicates whether the link was successfully deleted.
			 * @example true
			 */
			succeeded?: boolean
		}
		GetLinksSuccessfulResponseDto: {
			/**
			 * @description List of trigger links
			 * @example [
			 *       {
			 *         "id": "n4AriwEnFrGh3tu08W0U",
			 *         "name": "first tag",
			 *         "redirectTo": "https://www.google.com/",
			 *         "fieldKey": "{{trigger_link.n4AriwEnFrGh3tu08W0U}}",
			 *         "locationId": "ve9EPM428h8vShlRW1KT"
			 *       }
			 *     ]
			 */
			links?: components['schemas']['LinkSchema'][]
		}
		GetLinkSuccessfulResponseDto: {
			/**
			 * @description The trigger link object
			 * @example {
			 *       "id": "n4AriwEnFrGh3tu08W0U",
			 *       "name": "first tag",
			 *       "redirectTo": "https://www.google.com/",
			 *       "fieldKey": "{{trigger_link.n4AriwEnFrGh3tu08W0U}}",
			 *       "locationId": "ve9EPM428h8vShlRW1KT"
			 *     }
			 */
			link?: components['schemas']['LinkSchema']
		}
		LinkFolderMutationResponseDto: {
			folder?: components['schemas']['LinkFolderSchema']
		}
		LinkFolderSchema: {
			/**
			 * Format: date-time
			 * @example 2026-11-25T10:15:30.000Z
			 */
			dateAdded?: string
			/**
			 * Format: date-time
			 * @example 2026-11-26T08:00:00.000Z
			 */
			dateUpdated?: string
			/** @example false */
			deleted?: boolean
			/**
			 * @description Unique identifier of the folder
			 * @example G9w5Klh4BWvaEIhY8TEJ
			 */
			id?: string
			/**
			 * @description Location ID this folder belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId?: string
			/**
			 * @description Folder name
			 * @example Sales
			 */
			name?: string
		}
		LinkFolderWithCountSchema: {
			/**
			 * Format: date-time
			 * @example 2026-11-25T10:15:30.000Z
			 */
			dateAdded?: string
			/**
			 * Format: date-time
			 * @example 2026-11-26T08:00:00.000Z
			 */
			dateUpdated?: string
			/** @example false */
			deleted?: boolean
			/**
			 * @description Unique identifier of the folder
			 * @example G9w5Klh4BWvaEIhY8TEJ
			 */
			id?: string
			/**
			 * @description Location ID this folder belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId?: string
			/**
			 * @description Folder name
			 * @example Sales
			 */
			name?: string
			/**
			 * @description Number of active trigger links in the folder
			 * @example 3
			 */
			totalLinks?: number
		}
		LinkNotFoundResponseDto: {
			/**
			 * @example Not Found
			 * @enum {string}
			 */
			error?: 'Not Found'
			/**
			 * @description Identifies the trigger link that could not be found.
			 * @example Link with id missing-link not found
			 */
			message?: string
			/**
			 * @example 404
			 * @enum {integer}
			 */
			statusCode?: 404
		}
		LinksBadRequestResponseDto: {
			/**
			 * @example Bad Request
			 * @enum {string}
			 */
			error?: 'Bad Request'
			/**
			 * @description Explanation of why the request is invalid.
			 * @example Invalid linkId format
			 */
			message?: string
			/**
			 * @example 400
			 * @enum {integer}
			 */
			statusCode?: 400
		}
		LinkSchema: {
			/**
			 * @description Template variable key used to reference this trigger link
			 * @example {{trigger_link.n4AriwEnFrGh3tu08W0U}}
			 */
			fieldKey?: string
			/**
			 * @description Folder containing this trigger link. Null means the trigger link is not in a folder.
			 * @example G9w5Klh4BWvaEIhY8TEJ
			 */
			folderId?: string | null
			/**
			 * @description Unique identifier of the trigger link
			 * @example n4AriwEnFrGh3tu08W0U
			 */
			id?: string
			/**
			 * @description Location ID this trigger link belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId?: string
			/**
			 * @description Display name of the trigger link
			 * @example first tag
			 */
			name?: string
			/**
			 * @description URL or variable to redirect to when the trigger link is clicked
			 * @example https://www.google.com/
			 */
			redirectTo?: string
		}
		LinksDto: {
			/**
			 * @description Folder to add the new trigger link to. Omit or send null to leave it outside folders.
			 * @example G9w5Klh4BWvaEIhY8TEJ
			 */
			folderId?: string | null
			/**
			 * @description Location ID of the business profile
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Display name of the trigger link
			 * @example first tag
			 */
			name: string
			/**
			 * @description URL or variable to redirect to when the trigger link is clicked
			 * @example https://www.google.com/
			 */
			redirectTo: string
		}
		LinksUnprocessableResponseDto: {
			/**
			 * @example Unprocessable Entity
			 * @enum {string}
			 */
			error?: 'Unprocessable Entity'
			/**
			 * @description Validation failures, joined with `; ` when there is more than one.
			 * @example At least one link ID is required
			 */
			message?: string
			/**
			 * @example 422
			 * @enum {integer}
			 */
			statusCode?: 422
		}
		LinkUpdateDto: {
			/**
			 * @description Display name of the trigger link
			 * @example first tag
			 */
			name: string
			/**
			 * @description URL or variable to redirect to when the trigger link is clicked
			 * @example https://www.google.com/
			 */
			redirectTo: string
		}
		ListLinkFoldersResponseDto: {
			folders?: components['schemas']['LinkFolderWithCountSchema'][]
		}
		MoveLinksToFolderDto: {
			/**
			 * @description Destination folder ID. Send null to move the trigger links out of their folder.
			 * @example G9w5Klh4BWvaEIhY8TEJ
			 */
			folderId: string | null
			/**
			 * @description Trigger link IDs to move
			 * @example [
			 *       "n4AriwEnFrGh3tu08W0U",
			 *       "m3BriwEnFrGh3tu08W0V"
			 *     ]
			 */
			linkIds: string[]
			/**
			 * @description Location ID of the business profile
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
		}
		MoveLinksToFolderResponseDto: {
			/**
			 * @description Destination folder ID, or null when the trigger links were moved out of their folder
			 * @example G9w5Klh4BWvaEIhY8TEJ
			 */
			folderId?: string | null
			/**
			 * @example [
			 *       "n4AriwEnFrGh3tu08W0U",
			 *       "m3BriwEnFrGh3tu08W0V"
			 *     ]
			 */
			linkIds?: string[]
			/**
			 * @description Number of trigger links moved
			 * @example 2
			 */
			movedCount?: number
			/** @example true */
			succeeded?: boolean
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
		UpdateLinkFolderDto: {
			/**
			 * @description Location ID of the business profile
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description New folder name
			 * @example Sales Q4
			 */
			name: string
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
	'get-links': {
		parameters: {
			query: {
				/** @description Location ID of the business profile */
				locationId: string
			}
			header: {
				/** @description API Version */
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
					'application/json': components['schemas']['GetLinksSuccessfulResponseDto']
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
		}
	}
	'create-link': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LinksDto']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetLinkSuccessfulResponseDto']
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
		}
	}
	'update-link': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Link Id */
				linkId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LinkUpdateDto']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetLinkSuccessfulResponseDto']
				}
			}
			/** @description Bad Request — linkId has an invalid format. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksBadRequestResponseDto']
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
			/** @description Not Found — no trigger link exists with the supplied linkId. */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "statusCode": 404,
					 *       "error": "Not Found",
					 *       "message": "Link with id missing-link not found"
					 *     }
					 */
					'application/json': components['schemas']['LinkNotFoundResponseDto']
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
		}
	}
	'delete-link': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Link Id */
				linkId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DeleteLinksSuccessfulResponseDto']
				}
			}
			/** @description Bad Request — linkId has an invalid format. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksBadRequestResponseDto']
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
			/** @description Not Found — no trigger link exists with the supplied linkId. */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "statusCode": 404,
					 *       "error": "Not Found",
					 *       "message": "Link with id missing-link not found"
					 *     }
					 */
					'application/json': components['schemas']['LinkNotFoundResponseDto']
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
		}
	}
	'bulk-delete-trigger-links': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['BulkDeleteLinksDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BulkDeleteLinksResponseDto']
				}
			}
			/** @description Bad Request — locationId is invalid, a trigger link ID is invalid, or a trigger link cannot be deleted. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksBadRequestResponseDto']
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
			/** @description Unprocessable Entity — linkIds is missing, empty or has more than 100 entries. */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksUnprocessableResponseDto']
				}
			}
		}
	}
	'create-trigger-link-folder': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateLinkFolderDto']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkFolderMutationResponseDto']
				}
			}
			/** @description Bad Request — locationId is missing or invalid. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksBadRequestResponseDto']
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
			/** @description Unprocessable Entity — the folder name is missing. */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksUnprocessableResponseDto']
				}
			}
		}
	}
	'rename-trigger-link-folder': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Trigger link folder ID */
				folderId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateLinkFolderDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkFolderMutationResponseDto']
				}
			}
			/** @description Bad Request — locationId is invalid, folderId has an invalid format, or the folder does not exist. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksBadRequestResponseDto']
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
			/** @description Unprocessable Entity — the folder name is missing. */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksUnprocessableResponseDto']
				}
			}
		}
	}
	'delete-trigger-link-folder': {
		parameters: {
			query: {
				/** @description Location ID of the business profile */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Trigger link folder ID */
				folderId: string
			}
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
					'application/json': components['schemas']['DeleteLinkFolderResponseDto']
				}
			}
			/** @description Bad Request — locationId is missing or invalid, folderId has an invalid format, or the folder does not exist. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksBadRequestResponseDto']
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
		}
	}
	'bulk-delete-trigger-link-folders': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['BulkDeleteLinkFoldersDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BulkDeleteLinkFoldersResponseDto']
				}
			}
			/** @description Bad Request — locationId is invalid or a folder ID is invalid. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksBadRequestResponseDto']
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
			/** @description Unprocessable Entity — folderIds is missing, empty or has more than 100 entries. */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksUnprocessableResponseDto']
				}
			}
		}
	}
	'list-trigger-link-folders': {
		parameters: {
			query: {
				/** @description Location ID of the business profile */
				locationId: string
			}
			header: {
				/** @description API Version */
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
					'application/json': components['schemas']['ListLinkFoldersResponseDto']
				}
			}
			/** @description Bad Request — locationId is missing or invalid. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksBadRequestResponseDto']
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
		}
	}
	'move-trigger-links-to-folder': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['MoveLinksToFolderDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['MoveLinksToFolderResponseDto']
				}
			}
			/** @description Bad Request — locationId is invalid, the folder does not exist, or a trigger link cannot be moved. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksBadRequestResponseDto']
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
			/** @description Unprocessable Entity — linkIds or folderId is missing or invalid. */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksUnprocessableResponseDto']
				}
			}
		}
	}
	'get-link-by-id': {
		parameters: {
			query: {
				/** @description Location Id */
				locationId: string
			}
			header: {
				/** @description Access Token */
				Authorization: string
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Link Id */
				linkId: string
			}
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
					'application/json': components['schemas']['GetLinkSuccessfulResponseDto']
				}
			}
			/** @description Bad Request — locationId is missing or invalid, or linkId has an invalid format. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinksBadRequestResponseDto']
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
			/** @description Not Found — no trigger link exists with the supplied linkId. */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "statusCode": 404,
					 *       "error": "Not Found",
					 *       "message": "Link with id missing-link not found"
					 *     }
					 */
					'application/json': components['schemas']['LinkNotFoundResponseDto']
				}
			}
		}
	}
	'search-trigger-links': {
		parameters: {
			query: {
				/** @description Only return trigger links in this folder */
				folderId?: string
				/** @description Limit on number of search results */
				limit?: number
				/** @description Location Id */
				locationId: string
				/** @description Search query as a string */
				query?: string
				/** @description Numbers of query results to skip */
				skip?: number
				/** @description Field to sort results by */
				sortBy?: 'dateUpdated'
				/** @description Sort direction */
				sortOrder?: 'asc' | 'desc'
			}
			header: {
				/** @description Access Token */
				Authorization: string
				/** @description API Version */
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
					'application/json': components['schemas']['GetLinksSuccessfulResponseDto']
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
		}
	}
}
