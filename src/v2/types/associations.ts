export interface paths {
	'/associations/': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get all associations for a sub-account / location
		 * @description Get all Associations
		 */
		get: operations['find-associations']
		put?: never
		/**
		 * Create Association
		 * @description Allow you to create contact - contact , contact - custom objects and business - contact associations, will add more in the future.Documentation Link - https://doc.clickup.com/8631005/d/h/87cpx-293776/cd0f4122abc04d3
		 */
		post: operations['create-association']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/associations/{associationId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get association by ID
		 * @description Using this api you can get SYSTEM_DEFINED / USER_DEFINED association by id
		 */
		get: operations['get-association-by-ID']
		/**
		 * Update Association By Id
		 * @description Update Association , Allows you to update labels of an associations. Documentation Link - https://doc.clickup.com/8631005/d/h/87cpx-293776/cd0f4122abc04d3
		 */
		put: operations['update-association']
		post?: never
		/**
		 * Delete Association
		 * @description Delete USER_DEFINED Association By Id, deleting an association will also all the relations for that association
		 */
		delete: operations['delete-association']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/associations/key/{keyName}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get association key by key name
		 * @description Using this api you can get standard / user defined association by key
		 */
		get: operations['get-association-key-by-key-name']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/associations/objectKey/{objectKey}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get association by object keys
		 * @deprecated
		 * @description Get association by object keys like contacts, custom objects and opportunities. Documentation Link - https://doc.clickup.com/8631005/d/h/87cpx-293776/cd0f4122abc04d3
		 */
		get: operations['get-association-by-object-keys']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/associations/relations': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create Relation for you associated entities.
		 * @description Create Relation.Documentation Link - https://doc.clickup.com/8631005/d/h/87cpx-293776/cd0f4122abc04d3
		 *
		 *     **Linking a task to a company or a custom object record**
		 *
		 *     - `associationId`: `TASK_BUSINESS_ASSOCIATION` for a company. For a custom object, use `TASK_`, the full object key in capitals (including `CUSTOM_OBJECTS.`) and `_ASSOCIATION`: for the object key `custom_objects.pets` that is `TASK_CUSTOM_OBJECTS.PETS_ASSOCIATION`.
		 *     - `firstRecordId`: the task id. `secondRecordId`: the company id, or the id of a record of that custom object.
		 *     - The task and the record must both belong to `locationId`.
		 *     - The response `id` is the relation id, `<taskId>-<recordId>`. Use it to remove the link with Delete Relation.
		 *     - For a task in a recurring series, set `updateFutureTasks=true` to link the future tasks of the series too.
		 *     - With an OAuth or Private Integration token, a task can be linked only to a company or a custom object record. Its contact, opportunity and task links can't be changed here.
		 *     - Task links are not returned by Get Relations (`GET /associations/relations/{recordId}`).
		 */
		post: operations['create-relation']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/associations/relations/{recordId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get all relations By record Id
		 * @description Get all relations by record Id
		 */
		get: operations['get-relations-by-record-id']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/associations/relations/{relationId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		post?: never
		/**
		 * Delete Relation
		 * @description Delete Relation
		 *
		 *     **Removing a task link**
		 *
		 *     Use the relation id `<taskId>-<recordId>` returned when the link was created, and pass the same `associationId` as a query parameter, for example `TASK_BUSINESS_ASSOCIATION`; it is required for task links. If the task has no link to that record under that association, the request fails with 404. Set `updateFutureTasks=true` to remove the link from the future tasks of a recurring series too; the 404 check then does not apply.
		 */
		delete: operations['delete-relation']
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
		createAssociationReqDto: {
			/**
			 * @description First Objects Key
			 * @example custom_objects.children
			 */
			firstObjectKey: string
			/**
			 * @description First Objects Association Label (custom_objects.children)
			 * @example student
			 */
			firstObjectLabel: string
			/**
			 * @description Association's Unique key
			 * @example student_teacher
			 */
			key: string
			/**
			 * @description Your Sub Account's ID
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Second Objects Key
			 * @example contact
			 */
			secondObjectKey: string
			/**
			 * @description Second Object Association Label (contact)
			 * @example Teacher
			 */
			secondObjectLabel: string
		}
		createRelationReqDto: {
			/**
			 * @description Association's Id. For task links use `TASK_BUSINESS_ASSOCIATION` for a company, or `TASK_CUSTOM_OBJECTS.<OBJECT>_ASSOCIATION` for a custom object, for example `TASK_CUSTOM_OBJECTS.PETS_ASSOCIATION` for `custom_objects.pets`.
			 * @example ve9EPM428h8vShlRW1KT
			 */
			associationId: string
			/**
			 * @description First Record's Id. For instance, if you have an association between a contact and a custom object, and you specify the contact as the first object while creating the association, then your firstRecordId would be the contactId
			 * @example ve9EPM428h8vShlRW1KT
			 */
			firstRecordId: string
			/**
			 * @description Your Sub Account's ID
			 * @example clF1LD04GTUKN3b3XuOj
			 */
			locationId: string
			/**
			 * @description Second Record's Id.For instance, if you have an association between a contact and a custom object, and you specify the custom object as the second entity while creating the association, then your secondRecordId would be the customObject record Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			secondRecordId: string
		}
		DeleteAssociationsResponseDTO: {
			/**
			 * @description Deletion status
			 * @example true
			 */
			deleted: boolean
			/**
			 * @description Association Id
			 * @example 6d6f6e676f5f6576656e7473
			 */
			id: string
			/**
			 * @description Human-readable result message
			 * @example Association deleted successfully
			 */
			message: string
		}
		GetPostSuccessfulResponseDto: {
			/**
			 * @description Association Type can be USER_DEFINED or SYSTEM_DEFINED
			 * @example USER_DEFINED
			 * @enum {string}
			 */
			associationType: 'SYSTEM_DEFINED' | 'USER_DEFINED'
			/**
			 * @description First Objects Key
			 * @example custom_objects.children
			 */
			firstObjectKey: string
			/**
			 * @description First Objects Association Label (custom_objects.children)
			 * @example student
			 */
			firstObjectLabel: string
			/**
			 * @description Association Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			id: string
			/**
			 * @description First Objects Association Label (custom_objects.children)
			 * @example student
			 */
			key: string
			/**
			 * @description Your Sub Account's ID
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Second Objects Key
			 * @example contact
			 */
			secondObjectKey: string
			/**
			 * @description Second Object Association Label (contact)
			 * @example Teacher
			 */
			secondObjectLabel: string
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
		UpdateAssociationReqDto: {
			/**
			 * @description First Object's Association Label
			 * @example student
			 */
			firstObjectLabel: string
			/**
			 * @description Second Object's Association Label
			 * @example tutor
			 */
			secondObjectLabel: string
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
	'find-associations': {
		parameters: {
			query: {
				/** @description Maximum number of records to return */
				limit?: number
				/** @description Your Sub Account's ID */
				locationId: string
				/** @description Number of records to skip for pagination */
				skip?: number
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
					'application/json': components['schemas']['GetPostSuccessfulResponseDto']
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
	'create-association': {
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
				'application/json': components['schemas']['createAssociationReqDto']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetPostSuccessfulResponseDto']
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
	'get-association-by-ID': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Association Id */
				associationId: string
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
					'application/json': components['schemas']['GetPostSuccessfulResponseDto']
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
	'update-association': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Association Id */
				associationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateAssociationReqDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetPostSuccessfulResponseDto']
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
	'delete-association': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Association Id */
				associationId: string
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
					'application/json': components['schemas']['DeleteAssociationsResponseDTO']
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
	'get-association-key-by-key-name': {
		parameters: {
			query: {
				/** @description Your Sub Account's ID */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Association's unique key */
				keyName: string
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
					'application/json': components['schemas']['GetPostSuccessfulResponseDto']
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
	'get-association-by-object-keys': {
		parameters: {
			query?: {
				/** @description Your Sub Account's ID */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Object key to fetch associations for */
				objectKey: string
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
					'application/json': components['schemas']['GetPostSuccessfulResponseDto']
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
	'create-relation': {
		parameters: {
			query?: {
				/** @description Whether to update future tasks in recurring series (only applicable for task relations) */
				updateFutureTasks?: boolean
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['createRelationReqDto']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetPostSuccessfulResponseDto']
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
	'get-relations-by-record-id': {
		parameters: {
			query: {
				/** @description Maximum number of records to return */
				limit?: number
				/** @description Your Sub Account's ID */
				locationId: string
				/** @description Number of records to skip for pagination */
				skip?: number
				/** @description Start after record id */
				startAfter?: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Record Id to fetch relations for */
				recordId: string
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
					'application/json': components['schemas']['GetPostSuccessfulResponseDto']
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
	'delete-relation': {
		parameters: {
			query: {
				/** @description Association id of the relation. Required when removing a task link: the same `associationId` the link was created with, for example `TASK_BUSINESS_ASSOCIATION` or `TASK_CUSTOM_OBJECTS.PETS_ASSOCIATION`. */
				associationId?: string
				/** @description Your Sub Account's ID */
				locationId: string
				/** @description Whether to update future tasks in recurring series (only applicable for task relations) */
				updateFutureTasks?: boolean
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Relation Id to delete */
				relationId: string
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
					'application/json': components['schemas']['GetPostSuccessfulResponseDto']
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
}
