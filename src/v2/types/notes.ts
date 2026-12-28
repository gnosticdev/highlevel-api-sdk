export interface paths {
	'/notes/': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create Note
		 * @description Create Note
		 */
		post: operations['create-note']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/notes/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Note
		 * @description Get Note
		 */
		get: operations['get-note']
		/**
		 * Update Note
		 * @description Updates only the fields sent: an omitted field keeps its value, and null clears title or color. A request with no field to update is rejected with 400
		 */
		put: operations['update-note']
		post?: never
		/**
		 * Delete Note
		 * @description Delete Note
		 */
		delete: operations['delete-note']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/notes/{id}/relations': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update Note Relations
		 * @description Update Note Relations
		 */
		put: operations['update-note-relations']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/notes/search': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Search Notes
		 * @description Search Notes
		 */
		post: operations['search-notes']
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
		AttachmentSchema: {
			/**
			 * @description Private identifier of the stored file. Present only when url is not available.
			 * @example 01a1a125-c17d-7119-b751-901b20e3ce67
			 */
			assetId?: string
			/**
			 * @description Unique identifier for the attachment
			 * @example att_1
			 */
			id?: string
			/**
			 * @description The MIME type of the attachment
			 * @example application/pdf
			 */
			mimeType?: string
			/**
			 * @description The file name of the attachment
			 * @example Proposal.pdf
			 */
			name?: string
			/**
			 * @description The object type the attachment is associated with
			 * @example contact
			 */
			objectKey?: string
			/**
			 * @description The record ID the attachment is linked to
			 * @example sx6wyHhbFdRXh302LLNR
			 */
			recordId?: string
			/**
			 * @description The size of the attachment in bytes
			 * @example 17659
			 */
			size?: number
			/**
			 * @description Private short identifier (slug) of the stored file. Present only when url is not available.
			 * @example oQQiwLDMXVIfgRoi
			 */
			slug?: string
			/**
			 * @description The URL of the attachment. Present only on legacy attachments. All attachments are private and can only be accessed by authorized internal users of the sub-account.
			 * @example https://services.leadconnectorhq.com/documents/6578278e879ad2646715ba9c
			 */
			url?: string
		}
		BadRequestDTO: {
			/** @example Bad Request */
			message?: string
			/** @example 400 */
			statusCode?: number
		}
		DeleteNoteSuccessfulResponseDto: {
			/**
			 * @deprecated
			 * @description Legacy misspelling of `succeeded`. Deprecated; use `succeeded`.
			 * @example true
			 */
			succeded?: boolean
			/**
			 * @description Whether the note was deleted
			 * @example true
			 */
			succeeded?: boolean
		}
		GetCreateUpdateNoteSuccessfulResponseDto: {
			/**
			 * @description The note object
			 * @example {
			 *       "id": "HGPcayliwcdoUFzvbTok",
			 *       "body": "lorem ipsum",
			 *       "userId": "TUcmRxWrjqzJS8EjkxNK",
			 *       "dateAdded": "2021-07-08T12:02:11.285Z",
			 *       "contactId": "TUcmRxWrjqzJS8EjkxNK"
			 *     }
			 */
			note?: components['schemas']['GetNoteSchema']
		}
		GetNoteSchema: {
			/**
			 * @description List of attachments associated with the note
			 * @example [
			 *       {
			 *         "id": "att_1",
			 *         "objectKey": "contact",
			 *         "recordId": "sx6wyHhbFdRXh302LLNR",
			 *         "name": "Proposal.pdf",
			 *         "mimeType": "application/pdf",
			 *         "size": 17659,
			 *         "assetId": "01a1a125-c17d-7119-b751-901b20e3ce67",
			 *         "slug": "oQQiwLDMXVIfgRoi"
			 *       }
			 *     ]
			 */
			attachments?: components['schemas']['AttachmentSchema'][]
			/**
			 * @description The body of the note, plain text or HTML
			 * @example lorem ipsum
			 */
			body?: string
			/**
			 * @description The body of the note as plain text, with any HTML removed
			 * @example lorem ipsum
			 */
			bodyText?: string
			/**
			 * @description The ID of the business the note is linked to, set by the Contacts API's notes endpoints. Notes created through this API list a business in relations (objectKey business) instead. Absent when the note has none
			 * @example 63b7ec7ad16d4a3e2ab7c3b1
			 */
			businessId?: string
			/**
			 * @description The color of the note, as a hex color code; null after an update clears it
			 * @example #FFAA00
			 */
			color?: string | null
			/**
			 * @description The ID of the contact the note is linked to. Notes created through this API also list it in relations (objectKey contact). Null or absent when the note has no contact
			 * @example sx6wyHhbFdRXh302LLNR
			 */
			contactId?: string | null
			/** @description Who created the note */
			createdBy?: components['schemas']['NoteActorSchema']
			/**
			 * @description The date and time when the note was created; createdBy.timestamp records the same event
			 * @example 2021-07-08T12:02:11.285Z
			 */
			dateAdded?: string
			/**
			 * @description Unique identifier for the note
			 * @example HGPcayliwcdoUFzvbTok
			 */
			id?: string
			/** @description Who last updated the note */
			lastUpdatedBy?: components['schemas']['NoteActorSchema']
			/**
			 * @description The ID of the location the note belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId?: string
			/**
			 * @description Whether the note is pinned
			 * @example false
			 */
			pinned?: boolean
			/**
			 * @description The records the note is associated with
			 * @example [
			 *       {
			 *         "objectKey": "contact",
			 *         "recordId": "sx6wyHhbFdRXh302LLNR"
			 *       },
			 *       {
			 *         "objectKey": "opportunity",
			 *         "recordId": "yWQobCRIhRguQtD2llvk"
			 *       }
			 *     ]
			 */
			relations?: components['schemas']['NotesRelationSchema'][]
			/**
			 * @description The title of the note; null after an update clears it
			 * @example Follow-up summary
			 */
			title?: string | null
			/**
			 * @description The ID of the user who created the note, set by the Contacts API's notes endpoints. Notes created through this API leave it out and record the creator in createdBy.userId
			 * @example TUcmRxWrjqzJS8EjkxNK
			 */
			userId?: string
		}
		NoteActorSchema: {
			/**
			 * @description The channel the change came through, for example APP, OAUTH or INTERNAL_API
			 * @example APP
			 */
			channel?: string
			/**
			 * @description Where the change was made from, for example WEB_USER, MOBILE_USER, INTEGRATION or WORKFLOW; not a fixed list
			 * @example WEB_USER
			 */
			source?: string
			/** @description When the change was made */
			timestamp?: components['schemas']['NoteActorTimestampSchema']
			/**
			 * @description The ID of the user who made the change; null when the change came from an integration
			 * @example GHHkyCUnzlN59grHn5eN
			 */
			userId?: string | null
		}
		NoteActorTimestampSchema: {
			/**
			 * @description Nanoseconds within that second
			 * @example 278000000
			 */
			_nanoseconds?: number
			/**
			 * @description Seconds since the Unix epoch
			 * @example 1793704975
			 */
			_seconds?: number
		}
		NotesDTO: {
			/**
			 * @description The body of the note, plain text or HTML; responses also carry it as plain text in bodyText
			 * @example lorem ipsum
			 */
			body: string
			/**
			 * @description The color of the note, as a hex color code
			 * @example #FFAA00
			 */
			color?: string
			/**
			 * @description Whether the note is pinned. At most 2 notes can be pinned per record; pinning a third is rejected with 400
			 * @example false
			 */
			pinned?: boolean
			/**
			 * @description The records to associate the note with; at least one is required, and at most one record per object type
			 * @example [
			 *       {
			 *         "objectKey": "contact",
			 *         "recordId": "sx6wyHhbFdRXh302LLNR"
			 *       },
			 *       {
			 *         "objectKey": "opportunity",
			 *         "recordId": "yWQobCRIhRguQtD2llvk"
			 *       }
			 *     ]
			 */
			relations: components['schemas']['NotesRelationSchema'][]
			/**
			 * @description The title of the note
			 * @example Follow-up summary
			 */
			title?: string
			/**
			 * @description The ID of the user creating the note. Used only when the access token carries no user; otherwise the token user is recorded as the creator. Must be a user of the location, or the request is rejected with 400 (503 when the user cannot be looked up)
			 * @example TUcmRxWrjqzJS8EjkxNK
			 */
			userId?: string
		}
		NotesRelationSchema: {
			/**
			 * @description The object type of the related record: contact, business, opportunity, appointment, or a custom object key such as custom_objects.pets
			 * @example contact
			 */
			objectKey?: string
			/**
			 * @description The record ID for the relation
			 * @example sx6wyHhbFdRXh302LLNR
			 */
			recordId?: string
		}
		SearchNoteActorSchema: {
			/**
			 * @description The channel the change came through, for example APP, OAUTH or INTERNAL_API
			 * @example APP
			 */
			channel?: string
			/**
			 * @description Where the change was made from, for example WEB_USER, MOBILE_USER, INTEGRATION or WORKFLOW; not a fixed list
			 * @example WEB_USER
			 */
			source?: string
			/**
			 * @description When the change was made (ISO 8601)
			 * @example 2026-11-03T11:22:55.278Z
			 */
			timestamp?: string
			/**
			 * @description The ID of the user who made the change; null when the change came from an integration
			 * @example GHHkyCUnzlN59grHn5eN
			 */
			userId?: string | null
		}
		SearchNoteRelationSchema: {
			/**
			 * @description The object type of the related record: contact, business, opportunity, appointment, or a custom object key such as custom_objects.pets
			 * @example contact
			 */
			objectKey?: string
			/**
			 * @description The related record; present only when includeRelationRecords is true
			 * @example {
			 *       "id": "sx6wyHhbFdRXh302LLNR",
			 *       "locationId": "ve9EPM428h8vShlRW1KT"
			 *     }
			 */
			record?: {
				[key: string]: unknown
			}
			/**
			 * @description The record ID for the relation
			 * @example sx6wyHhbFdRXh302LLNR
			 */
			recordId?: string
		}
		SearchNotesBodyDTO: {
			/**
			 * @description Whether to include total count in the response
			 * @example true
			 */
			count?: boolean
			/**
			 * @description Filter notes by the user who created them
			 * @example VWTbKSJtS4ueEPV3inr1
			 */
			createdByUserId?: string
			/**
			 * @description Whether to include related records in the response
			 * @example true
			 */
			includeRelationRecords?: boolean
			/**
			 * @description Maximum number of notes to return (1 to 2000, default 10)
			 * @default 10
			 * @example 10
			 */
			limit: number
			/**
			 * @description Location Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Search query string to filter notes
			 * @example lorem ipsum
			 */
			query?: string
			/**
			 * @description The records to find notes for (1 to 200)
			 * @example [
			 *       {
			 *         "objectKey": "contact",
			 *         "recordId": "sx6wyHhbFdRXh302LLNR"
			 *       },
			 *       {
			 *         "objectKey": "business",
			 *         "recordId": "63b7ec7ad16d4a3e2ab7c3b1"
			 *       },
			 *       {
			 *         "objectKey": "opportunity",
			 *         "recordId": "yWQobCRIhRguQtD2llvk"
			 *       },
			 *       {
			 *         "objectKey": "appointment",
			 *         "recordId": "ocQHyuzHvysMo5N5VsXc"
			 *       },
			 *       {
			 *         "objectKey": "custom_objects.pets",
			 *         "recordId": "6578278e879ad2646715ba9c"
			 *       }
			 *     ]
			 */
			relations: components['schemas']['NotesRelationSchema'][]
			/**
			 * @description Number of notes to skip for pagination (default 0)
			 * @default 0
			 * @example 10
			 */
			skip: number
			/**
			 * @description Field to sort the results by. Pinned notes always come first; the rest are sorted by this field
			 * @default dateAdded
			 * @example dateAdded
			 * @enum {string}
			 */
			sortBy: 'dateAdded' | 'dateUpdated'
			/**
			 * @description Sort order direction
			 * @default desc
			 * @example desc
			 * @enum {string}
			 */
			sortOrder: 'asc' | 'desc'
			/**
			 * @description Return only notes created from these sources (createdBy.source), for example WEB_USER, INTEGRATION or WORKFLOW; not a fixed list
			 * @example [
			 *       "WEB_USER",
			 *       "WORKFLOW"
			 *     ]
			 */
			sources?: string[]
		}
		SearchNoteSchema: {
			/**
			 * @description List of attachments associated with the note
			 * @example [
			 *       {
			 *         "id": "att_1",
			 *         "objectKey": "contact",
			 *         "recordId": "sx6wyHhbFdRXh302LLNR",
			 *         "name": "Proposal.pdf",
			 *         "mimeType": "application/pdf",
			 *         "size": 17659,
			 *         "assetId": "01a1a125-c17d-7119-b751-901b20e3ce67",
			 *         "slug": "oQQiwLDMXVIfgRoi"
			 *       }
			 *     ]
			 */
			attachments?: components['schemas']['AttachmentSchema'][]
			/**
			 * @description The body of the note, plain text or HTML
			 * @example lorem ipsum
			 */
			body?: string
			/**
			 * @description The body of the note as plain text, with any HTML removed
			 * @example lorem ipsum
			 */
			bodyText?: string
			/**
			 * @description The color of the note, as a hex color code; null after an update clears it
			 * @example #FFAA00
			 */
			color?: string | null
			/**
			 * @description The ID of the company the note belongs to
			 * @example ktapXmiRvMM4pJHyN3b3
			 */
			companyId?: string
			/**
			 * @description Who created the note
			 * @example {
			 *       "userId": "GHHkyCUnzlN59grHn5eN",
			 *       "source": "WEB_USER",
			 *       "channel": "APP",
			 *       "timestamp": "2026-11-03T11:22:55.278Z"
			 *     }
			 */
			createdBy?: components['schemas']['SearchNoteActorSchema']
			/**
			 * @description The date and time when the note was created; createdBy.timestamp records the same event
			 * @example 2021-07-08T12:02:11.285Z
			 */
			dateAdded?: string
			/**
			 * @description The date and time when the note was last updated
			 * @example 2026-11-03T11:24:22.372Z
			 */
			dateUpdated?: string
			/**
			 * @description Unique identifier for the note
			 * @example HGPcayliwcdoUFzvbTok
			 */
			id?: string
			/**
			 * @description Who last updated the note
			 * @example {
			 *       "userId": "GHHkyCUnzlN59grHn5eN",
			 *       "source": "WEB_USER",
			 *       "channel": "APP",
			 *       "timestamp": "2026-11-03T11:22:55.278Z"
			 *     }
			 */
			lastUpdatedBy?: components['schemas']['SearchNoteActorSchema']
			/**
			 * @description The ID of the location the note belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId?: string
			/**
			 * @description Whether the note is pinned
			 * @example false
			 */
			pinned?: boolean
			/**
			 * @description The records the note is associated with, including its contact and business (objectKey contact or business)
			 * @example [
			 *       {
			 *         "objectKey": "contact",
			 *         "recordId": "sx6wyHhbFdRXh302LLNR"
			 *       },
			 *       {
			 *         "objectKey": "opportunity",
			 *         "recordId": "yWQobCRIhRguQtD2llvk"
			 *       }
			 *     ]
			 */
			relations?: components['schemas']['SearchNoteRelationSchema'][]
			/**
			 * @description The title of the note; null after an update clears it
			 * @example Follow-up summary
			 */
			title?: string | null
			/**
			 * @description The ID of the user who created the note, set by the Contacts API's notes endpoints. Notes created through this API leave it out and record the creator in createdBy.userId
			 * @example TUcmRxWrjqzJS8EjkxNK
			 */
			userId?: string
		}
		SearchNotesSuccessfulResponseDto: {
			/**
			 * @description The notes matching the search
			 * @example [
			 *       {
			 *         "id": "HGPcayliwcdoUFzvbTok",
			 *         "body": "lorem ipsum",
			 *         "bodyText": "lorem ipsum",
			 *         "locationId": "ve9EPM428h8vShlRW1KT",
			 *         "companyId": "ktapXmiRvMM4pJHyN3b3",
			 *         "dateAdded": "2026-11-03T11:22:55.278Z",
			 *         "dateUpdated": "2026-11-03T11:24:22.372Z",
			 *         "title": "Follow-up summary",
			 *         "color": "#FFAA00",
			 *         "pinned": false,
			 *         "relations": [
			 *           {
			 *             "objectKey": "contact",
			 *             "recordId": "sx6wyHhbFdRXh302LLNR"
			 *           },
			 *           {
			 *             "objectKey": "opportunity",
			 *             "recordId": "yWQobCRIhRguQtD2llvk"
			 *           }
			 *         ],
			 *         "createdBy": {
			 *           "userId": "GHHkyCUnzlN59grHn5eN",
			 *           "source": "WEB_USER",
			 *           "channel": "APP",
			 *           "timestamp": "2026-11-03T11:22:55.278Z"
			 *         },
			 *         "lastUpdatedBy": {
			 *           "userId": "GHHkyCUnzlN59grHn5eN",
			 *           "source": "WEB_USER",
			 *           "channel": "APP",
			 *           "timestamp": "2026-11-03T11:22:55.278Z"
			 *         }
			 *       }
			 *     ]
			 */
			notes?: components['schemas']['SearchNoteSchema'][]
			/**
			 * @description Always 1; paginate with skip and limit
			 * @example 1
			 */
			page?: number
			/**
			 * @description The maximum number of notes returned
			 * @example 10
			 */
			pageLimit?: number
			/**
			 * @description Total matching notes; present only when count is true
			 * @example 42
			 */
			total?: number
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
		UpdateNoteDTO: {
			/**
			 * @description The new body of the note, plain text or HTML. Omit it to keep the current body
			 * @example lorem ipsum
			 */
			body?: string
			/**
			 * @description The new color of the note, as a hex color code. Omit it to keep the current color; send null to clear it
			 * @example #FFAA00
			 */
			color?: string | null
			/**
			 * @description Whether the note is pinned. Omit it to keep the current value. At most 2 notes can be pinned per record; pinning a third is rejected with 400
			 * @example false
			 */
			pinned?: boolean
			/**
			 * @description The new title of the note. Omit it to keep the current title; send null to clear it
			 * @example Follow-up summary
			 */
			title?: string | null
		}
		UpdateNoteRelationsDTO: {
			/**
			 * @description List of relations to add or remove. A note is linked to at most one record per object type: adding a record of an object type already in the note's relations is rejected with 400. A note must keep at least one relation: a remove that would leave none, or that names a record the note is not linked to, is rejected with 400
			 * @example [
			 *       {
			 *         "objectKey": "opportunity",
			 *         "recordId": "yWQobCRIhRguQtD2llvk"
			 *       },
			 *       {
			 *         "objectKey": "appointment",
			 *         "recordId": "ocQHyuzHvysMo5N5VsXc"
			 *       }
			 *     ]
			 */
			relations: components['schemas']['NotesRelationSchema'][]
			/**
			 * @description Whether to add the relations to the note or remove them from it
			 * @example add
			 * @enum {string}
			 */
			type: 'add' | 'remove'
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
	'create-note': {
		parameters: {
			query: {
				/** @description Location Id */
				locationId: string
			}
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['NotesDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetCreateUpdateNoteSuccessfulResponseDto']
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
			/** @description Forbidden: the token does not have access to the location, or the request names two different locations */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Not Found: the location could not be found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content?: never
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
			/** @description Too Many Requests: the OAuth rate limit was reached */
			429: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Service Unavailable: the userId in the body could not be verified */
			503: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'get-note': {
		parameters: {
			query: {
				/** @description Location Id */
				locationId: string
			}
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Note Id */
				id: string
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
					'application/json': components['schemas']['GetCreateUpdateNoteSuccessfulResponseDto']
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
			/** @description Forbidden: the token does not have access to the location, or the request names two different locations */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Not Found: the note could not be found in this location */
			404: {
				headers: {
					[name: string]: unknown
				}
				content?: never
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
			/** @description Too Many Requests: the OAuth rate limit was reached */
			429: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'update-note': {
		parameters: {
			query: {
				/** @description Location Id */
				locationId: string
			}
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Note Id */
				id: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateNoteDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetCreateUpdateNoteSuccessfulResponseDto']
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
			/** @description Forbidden: the token does not have access to the location, or the request names two different locations */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Not Found: the note could not be found in this location */
			404: {
				headers: {
					[name: string]: unknown
				}
				content?: never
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
			/** @description Too Many Requests: the OAuth rate limit was reached */
			429: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'delete-note': {
		parameters: {
			query: {
				/** @description Location Id */
				locationId: string
			}
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Note Id */
				id: string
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
					'application/json': components['schemas']['DeleteNoteSuccessfulResponseDto']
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
			/** @description Forbidden: the token does not have access to the location, or the request names two different locations */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Not Found: the note could not be found in this location */
			404: {
				headers: {
					[name: string]: unknown
				}
				content?: never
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
			/** @description Too Many Requests: the OAuth rate limit was reached */
			429: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'update-note-relations': {
		parameters: {
			query: {
				/** @description Location Id */
				locationId: string
			}
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Note Id */
				id: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateNoteRelationsDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetCreateUpdateNoteSuccessfulResponseDto']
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
			/** @description Forbidden: the token does not have access to the location, or the request names two different locations */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Not Found: the note could not be found in this location */
			404: {
				headers: {
					[name: string]: unknown
				}
				content?: never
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
			/** @description Too Many Requests: the OAuth rate limit was reached */
			429: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'search-notes': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['SearchNotesBodyDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['SearchNotesSuccessfulResponseDto']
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
			/** @description Forbidden: the token does not have access to the location, or the request names two different locations */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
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
			/** @description Too Many Requests: the OAuth rate limit was reached */
			429: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
}
