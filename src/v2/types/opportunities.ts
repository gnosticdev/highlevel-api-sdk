export interface paths {
	'/opportunities/': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create Opportunity
		 * @deprecated
		 * @description Create an opportunity. `contactId` is optional. Unless the location allows duplicate opportunities (`allowDuplicateOpportunity`), a contact can have only one opportunity per pipeline. Opportunities without a contact are never treated as duplicates. Creating a second opportunity for the same contact in the same pipeline returns 400 with `code: OPPORTUNITY_NO_DUPLICATE` and the existing opportunity id in `meta.existingId`.
		 */
		post: operations['create-opportunity']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/opportunities/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Opportunity
		 * @description Get Opportunity
		 */
		get: operations['get-opportunity']
		/**
		 * Update Opportunity
		 * @deprecated
		 * @description Update an opportunity. Unless the location allows duplicate opportunities (`allowDuplicateOpportunity`), a contact can have only one opportunity per pipeline. Opportunities without a contact are never treated as duplicates. Moving an opportunity to a pipeline where its contact already has an opportunity returns 400 with `code: OPPORTUNITY_NO_DUPLICATE`.
		 */
		put: operations['update-opportunity']
		post?: never
		/**
		 * Delete Opportunity
		 * @description Delete Opportunity
		 */
		delete: operations['delete-opportunity']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/opportunities/{id}/followers': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Add Followers
		 * @description Adds users as followers of an opportunity (max 10 per request). Ids that are not active users of the location, or that cannot see the pipeline, are skipped: `followersAdded` lists only the users actually added. To read the followers, get the opportunity (`GET /opportunities/{id}`) and use its `followers` field.
		 */
		post: operations['add-followers-opportunity']
		/**
		 * Remove Followers
		 * @description Removes followers from an opportunity. Ids that are not followers are ignored; `followersRemoved` lists the ones removed. To remove every follower, set `isRemoveAllFollowers=true`; the request body is then not needed. To read the followers, get the opportunity (`GET /opportunities/{id}`) and use its `followers` field.
		 */
		delete: operations['remove-followers-opportunity']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/opportunities/{id}/status': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update Opportunity Status
		 * @description Update Opportunity Status
		 */
		put: operations['update-opportunity-status']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/opportunities/lost-reason': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get lost reason
		 * @description Get lost reason
		 */
		get: operations['get-lost-reason']
		put?: never
		/**
		 * Create lost reason
		 * @description Create lost reason
		 */
		post: operations['create-lost-reason']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/opportunities/lost-reason/{lostReasonId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get lost reason by ID
		 * @description Get lost reason by ID
		 */
		get: operations['get-lost-reason-by-ID']
		/**
		 * Update lost reason
		 * @description Update lost reason
		 */
		put: operations['update-lost-reason']
		post?: never
		/**
		 * Delete lost reason
		 * @description Delete lost reason
		 */
		delete: operations['delete-lost-reason']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/opportunities/pipelines': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Pipelines
		 * @description Returns the location's pipelines with their stages. Pass a stage `id` as `pipelineStageId` when you create or move an opportunity.
		 */
		get: operations['get-pipelines']
		put?: never
		/**
		 * Create Pipeline
		 * @description Creates a new pipeline with at least one stage for a given location. Pipeline names must be unique per location (case-insensitive), and stage names must be unique within the pipeline. To set win probabilities by hand, give every stage a `stageWinProbability` (0–100); if any stage is missing a value, all are dropped and forecasting uses automatic probabilities based on stage position. Stages are written only through the pipeline's `stages` array; there are no stage-level endpoints.
		 */
		post: operations['create-pipeline']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/opportunities/pipelines/{pipelineId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Pipeline
		 * @description Retrieves a single pipeline by its ID, including all its stages and configuration.
		 */
		get: operations['get-pipeline']
		/**
		 * Update Pipeline
		 * @description Updates an existing pipeline. Send only the fields to change; omit `stages` to leave the stages as they are.
		 *
		 *     **Stages.** When sent, `stages` replaces the whole list: send an existing stage with its `id` to keep it, leave `id` out to add a new stage, and leave a stage out of the array to remove it. An existing stage sent without its `id` counts as removed and is replaced by a new stage with a new id. At least one existing stage must remain; otherwise the request fails with `PIPELINE_CANNOT_DELETE_ALL_STAGES`. A stage `id` that matches no existing stage is treated as a new stage.
		 *
		 *     Stages are written only through the pipeline's `stages` array; there are no stage-level endpoints.
		 *
		 *     **Removed stages.** Opportunities in removed stages move to the stage with the lowest `position`, and workflow triggers on removed stages are removed.
		 *
		 *     **Names.** Pipeline names must be unique within the location and stage names unique within the pipeline (both case-insensitive; stage names are trimmed).
		 *
		 *     **Win probability.** A `stageWinProbability` (0–100) is saved only when every stage in the request has one; if any stage leaves it out, all values are dropped and forecasting uses automatic probabilities based on stage position. `useOpportunityProbability` lets an opportunity's own `forecastProbability` take precedence over its stage's.
		 *
		 *     **Colors.** Stage `color` is a `#RRGGBB` hex code; `colorRenderMode` (`dot`, `bg-tint` or `none`) sets how stage colors are shown.
		 */
		put: operations['update-pipeline']
		post?: never
		/**
		 * Delete Pipeline
		 * @description Permanently deletes a pipeline and all opportunities within it. This action is irreversible — all opportunities across every stage of this pipeline will be removed. Ensure you have migrated or exported any opportunities before calling this endpoint.
		 */
		delete: operations['delete-pipeline']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/opportunities/search': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Search Opportunity
		 * @deprecated
		 * @description Search Opportunity
		 */
		get: operations['search-opportunity']
		put?: never
		/**
		 * Search Opportunities
		 * @description Search Opportunities based on combinations of advanced filters, with sorting and pagination. Send `filters` (each with `field`, `operator` and `value`, or a `group` of `AND`/`OR` filters) and `sort` (`field` and `direction`); the request body fields below list every supported filter field, operator and sort field, with examples. `page` starts at 1 (0 is treated as 1) and works with `limit`; `page * limit` cannot exceed 10,000, so use `searchAfter` without `page` to read further.
		 *
		 *     ⚠️ Because of the advanced filtering, changes can take a few seconds to appear in the search results.
		 */
		post: operations['search-opportunities-advanced']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/opportunities/smart-filters': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get all smart filters for a pipeline
		 * @description Retrieves all smart filters configured for a pipeline within a location, optionally paginated.
		 */
		get: operations['get-smart-filters']
		put?: never
		/**
		 * Create a new smart filter
		 * @description Creates a new smart filter for a pipeline, defining reusable filter criteria that can be applied to opportunity views.
		 */
		post: operations['create-smart-filter']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/opportunities/smart-filters/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get a smart filter by ID
		 * @description Retrieves a single smart filter by its unique identifier.
		 */
		get: operations['get-smart-filter']
		/**
		 * Update a smart filter
		 * @description Updates an existing smart filter's name, criteria, or configuration.
		 */
		put: operations['update-smart-filter']
		post?: never
		/**
		 * Delete a smart filter
		 * @description Soft-deletes a smart filter by its unique identifier. The filter can later be restored.
		 */
		delete: operations['delete-smart-filter']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/opportunities/smart-filters/{id}/restore': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Restore a deleted smart filter
		 * @description Restores a previously soft-deleted smart filter, making it active again.
		 */
		post: operations['restore-smart-filter']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/opportunities/upsert': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Upsert Opportunity
		 * @description Create or update an opportunity. If `id` is sent, that opportunity is updated; an `id` that does not exist creates a new opportunity instead. Without `id`, `pipelineId` is required: when `contactId` is also sent, the most recent opportunity for that contact in that pipeline is updated; otherwise (no match, or no `contactId`) a new opportunity is created. A new opportunity without a contact needs `name`. Always returns 201: `new` is `true` when an opportunity was created and `false` when one was updated.
		 */
		post: operations['Upsert-opportunity']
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
		AdditionalDetailsDTO: {
			/**
			 * @description Include calendar events in the response
			 * @example false
			 */
			calendarEvents?: boolean
			/**
			 * @description Include notes in the response
			 * @example false
			 */
			notes?: boolean
			/**
			 * @description Include tasks in the response
			 * @example false
			 */
			tasks?: boolean
			/**
			 * @description Include unread conversations count in the response
			 * @example false
			 */
			unReadConversations?: boolean
		}
		BadRequestDTO: {
			/** @example Bad Request */
			message?: string
			/** @example 400 */
			statusCode?: number
		}
		CreateAddFollowersSuccessfulResponseDto: {
			/**
			 * @description Current list of all follower user IDs after the operation
			 * @example [
			 *       "sx6wyHhbFdRXh302Lunr",
			 *       "sx6wyHhbFdRXh302LLss"
			 *     ]
			 */
			followers?: string[]
			/**
			 * @description User IDs that were successfully added as followers
			 * @example [
			 *       "Mx6wyHhbFdRXh302Luer",
			 *       "Ka6wyHhbFdRXh302LLsAm"
			 *     ]
			 */
			followersAdded?: string[]
		}
		CreateDto: {
			/**
			 * @description Identifier of the user the opportunity is assigned to
			 * @example 082goXVW3lIExEQPOnd3
			 */
			assignedTo?: string
			/**
			 * @description Identifier of the contact linked to the opportunity. Optional: an opportunity can be created without a contact. Unless the location allows duplicate opportunities (`allowDuplicateOpportunity`), a contact can have only one opportunity per pipeline. Opportunities without a contact are never treated as duplicates.
			 * @example mTkSCb1UBjb5tk4OvB69
			 */
			contactId?: string
			/**
			 * @description Custom field values to set, each with `field_value`. Identify each field by `id` or by `key` (without the `opportunity.` prefix). Entries that match no opportunity custom field in the location are ignored, not rejected.
			 * @example [
			 *       {
			 *         "id": "6dvNaf7VhkQ9snc5vnjJ",
			 *         "field_value": "9039160788"
			 *       }
			 *     ]
			 */
			customFields?: (
				| components['schemas']['customFieldsInputStringSchema']
				| components['schemas']['customFieldsInputArraySchema']
				| components['schemas']['customFieldsInputObjectSchema']
			)[]
			/**
			 * @description Expected close date. Supported formats: YYYY/MM/DD, MM/DD/YYYY, YYYY-MM-DD, MM-DD-YYYY, YYYY.MM.DD, MM.DD.YYYY, or ISO 8601
			 * @example 2026-04-23
			 */
			forecastExpectedCloseDate?: string
			/**
			 * @description Forecast probability
			 * @example 20
			 */
			forecastProbability?: number
			/**
			 * @description Identifier of the location (sub-account)
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Lost reason id (24-character hex) from `GET /opportunities/lost-reason`. Used only when `status` is `lost`, and ignored otherwise. A malformed id returns 400 `LOST_REASON_NOT_FOUND`; an id that is unknown, deleted or from another location is saved as `null`.
			 * @example 65f1c2a4e8b9d3f7a2c4e6b8
			 */
			lostReasonId?: string
			/**
			 * @description Monetary value of the opportunity
			 * @example 220
			 */
			monetaryValue?: number
			/**
			 * @description Name of the opportunity, up to 255 characters. A longer name returns 422, unless it is the name already stored.
			 * @example First Opps
			 */
			name: string
			/**
			 * @description pipeline Id
			 * @example VDm7RPYC2GLUvdpKmBfC
			 */
			pipelineId: string
			/**
			 * @description Identifier of the pipeline stage
			 * @example 7915dedc-8f18-44d5-8bc3-77c04e994a10
			 */
			pipelineStageId?: string
			/**
			 * @description Current status of the opportunity
			 * @example open
			 * @enum {string}
			 */
			status: 'open' | 'won' | 'lost' | 'abandoned'
		}
		CreateLostReasonDto: {
			/**
			 * @description Identifier of the location (sub-account)
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Name of the lost reason to create
			 * @example lost reason
			 */
			name: string
		}
		CreateLostReasonResponseSchema: {
			/**
			 * @description The created lost reason
			 * @example {
			 *       "id": "ve9EPM428h8vShlRW1KT",
			 *       "_id": "ve9EPM428h8vShlRW1KT",
			 *       "name": "lost reason",
			 *       "locationId": "location_id",
			 *       "deleted": false,
			 *       "updatedAt": "2023-06-19T12:04:22.488Z",
			 *       "createdAt": "2023-06-19T12:04:22.488Z"
			 *     }
			 */
			lostReason: components['schemas']['LostReasonResponseSchema']
		}
		CreateOpportunityBadRequestDTO: {
			/**
			 * @description Machine-readable error code. `OPPORTUNITY_NO_DUPLICATE` means the contact already has an opportunity in this pipeline and the location does not allow duplicates; read `meta.existingId` and update that opportunity instead.
			 * @example OPPORTUNITY_NO_DUPLICATE
			 */
			code?: string
			/**
			 * @description HTTP error name
			 * @example Bad Request
			 */
			error?: string
			/**
			 * @description Error message describing why the request is invalid
			 * @example Can not create duplicate opportunity for the contact.
			 */
			message?: string
			/**
			 * @description Details for recovering from the error. Present for `OPPORTUNITY_NO_DUPLICATE`.
			 * @example {
			 *       "existingId": "yWQobCRIhRguQtD2llvk"
			 *     }
			 */
			meta?: components['schemas']['OpportunityDuplicateMetaDTO']
			/**
			 * @description HTTP status code
			 * @example 400
			 */
			statusCode?: number
		}
		CreatePipelineDto: {
			/**
			 * @description How stage colors are shown: `dot` shows a colored dot next to each stage, `bg-tint` tints the stage background and `none` shows no color, whatever the stage `color` values are.
			 * @example dot
			 * @enum {string}
			 */
			colorRenderMode?: 'dot' | 'bg-tint' | 'none'
			/**
			 * @description Identifier of the location (sub-account) this pipeline belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Name of the pipeline
			 * @example pipeline
			 */
			name: string
			/**
			 * @description Whether the pipeline is shown in the funnel view
			 * @example false
			 */
			showInFunnel?: boolean
			/**
			 * @description Whether the pipeline is shown in the pie chart view
			 * @example true
			 */
			showInPieChart?: boolean
			/**
			 * @description List of stages belonging to this pipeline. Each stage needs a `name` and a unique `position`.
			 * @example [
			 *       {
			 *         "name": "stage 1",
			 *         "position": 1,
			 *         "showInFunnel": true
			 *       }
			 *     ]
			 */
			stages: components['schemas']['IStage'][]
			/**
			 * @description When `true`, forecasting uses an opportunity's own `forecastProbability` when it has one, and its stage's win probability otherwise. When `false` or unset, the stage probability is always used.
			 * @example true
			 */
			useOpportunityProbability?: boolean
		}
		CreateSmartFilterDTO: {
			/**
			 * @description Hex color code used to display the filter
			 * @example #FF0000
			 */
			color: string
			/**
			 * @description Description of the smart filter
			 * @example Opportunities worth more than $10,000
			 */
			description?: string
			/**
			 * @description Filter configuration: an array of filters (`field`, `operator`, `value`) and filter groups (`group`: `AND` / `OR`, with nested `filters`), in the same format as the `filters` of `POST /opportunities/search`. Field names, and whether an operator suits the field, are not checked when the smart filter is saved.
			 * @example [
			 *       {
			 *         "field": "status",
			 *         "operator": "eq",
			 *         "value": "open"
			 *       },
			 *       {
			 *         "group": "OR",
			 *         "filters": [
			 *           {
			 *             "field": "assigned_to",
			 *             "operator": "eq",
			 *             "value": "082goXVW3lIExEQPOnd3"
			 *           },
			 *           {
			 *             "field": "monetary_value",
			 *             "operator": "range",
			 *             "value": {
			 *               "gte": 10000
			 *             }
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			filters: {
				/**
				 * @description Opportunity field to filter on (filter item; required there), named as in the `filters` of `POST /opportunities/search`, e.g. `status`, `assigned_to` or `custom_fields.{customFieldId}`.
				 * @example status
				 */
				field?: string
				/**
				 * @description Array of filters or nested filter groups to be grouped together (group item), in the same form as this item
				 * @example [
				 *       {
				 *         "field": "pipeline_id",
				 *         "operator": "eq",
				 *         "value": "bCkKGpDsyPP4peuKowkG"
				 *       },
				 *       {
				 *         "field": "pipeline_stage_id",
				 *         "operator": "eq",
				 *         "value": "7915dedc-8f18-44d5-8bc3-77c04e994a10"
				 *       }
				 *     ]
				 */
				filters?: Record<string, never>[]
				/**
				 * @description Logical group operator for the nested `filters` (group item). Must be either `AND` or `OR`.
				 * @example OR
				 * @enum {string}
				 */
				group?: 'AND' | 'OR'
				/**
				 * @description Operator to apply (filter item; required there), as in the `filters` of `POST /opportunities/search`: `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` or `range`.
				 * @example eq
				 */
				operator?: string
				/**
				 * @description Value to compare with (filter item). A string, number or boolean for most operators (an array matches any of its values); `{ gte, lte, gt, lt }` for `range`; omitted for `exists` / `not_exists`. `contains` and `not_contains` values need at least 3 characters.
				 * @example open
				 */
				value?:
					| string
					| number
					| boolean
					| string[]
					| Record<string, never>
			}[]
			/**
			 * @description Type of smart filter
			 * @example smartlist
			 * @enum {string}
			 */
			filterType: 'smartlist' | 'smarttag'
			/**
			 * @description Identifier of the location (sub-account) this filter belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Name of the smart filter
			 * @example High value deals
			 */
			name: string
			/**
			 * @description Identifier of the pipeline this filter applies to
			 * @example bCkKGpDsyPP4peuKowkG
			 */
			pipelineId: string
			/**
			 * @description Position of the smart filter in the ordered list
			 * @default 1
			 * @example 1
			 */
			position: number
		}
		CustomFieldResponseSchema: {
			/**
			 * @description The value of the custom field
			 * @example custom field value
			 */
			fieldValue:
				| string
				| Record<string, never>
				| string[]
				| Record<string, never>[]
			/**
			 * @description Unique identifier of the custom field
			 * @example MgobCB14YMVKuE4Ka8p1
			 */
			id: string
		}
		customFieldsInputArraySchema: {
			/**
			 * @deprecated
			 * @description Value of the custom field (use fieldValue in v3)
			 * @example [
			 *       "test",
			 *       "test2"
			 *     ]
			 */
			field_value?: string[]
			/**
			 * @description Custom field id. Pass either `id` or `key`. An id that matches no opportunity custom field in the location is ignored.
			 * @example 6dvNaf7VhkQ9snc5vnjJ
			 */
			id?: string
			/**
			 * @description Custom field key without the `opportunity.` prefix (for `opportunity.my_custom_field`, send `my_custom_field`). Pass either `id` or `key`. A key sent with the prefix, or one that matches no custom field, is ignored.
			 * @example my_custom_field
			 */
			key?: string
		}
		customFieldsInputObjectSchema: {
			/**
			 * @deprecated
			 * @description Value of the custom field (use fieldValue in v3)
			 * @example {
			 *       "url": "https://example.com/file.pdf",
			 *       "size": 1024
			 *     }
			 */
			field_value?: Record<string, never>
			/**
			 * @description Custom field id. Pass either `id` or `key`. An id that matches no opportunity custom field in the location is ignored.
			 * @example 6dvNaf7VhkQ9snc5vnjJ
			 */
			id?: string
			/**
			 * @description Custom field key without the `opportunity.` prefix (for `opportunity.my_custom_field`, send `my_custom_field`). Pass either `id` or `key`. A key sent with the prefix, or one that matches no custom field, is ignored.
			 * @example my_custom_field
			 */
			key?: string
		}
		customFieldsInputStringSchema: {
			/**
			 * @deprecated
			 * @description Value of the custom field (use fieldValue in v3)
			 * @example 9039160788
			 */
			field_value?: string
			/**
			 * @description Custom field id. Pass either `id` or `key`. An id that matches no opportunity custom field in the location is ignored.
			 * @example 6dvNaf7VhkQ9snc5vnjJ
			 */
			id?: string
			/**
			 * @description Custom field key without the `opportunity.` prefix (for `opportunity.my_custom_field`, send `my_custom_field`). Pass either `id` or `key`. A key sent with the prefix, or one that matches no custom field, is ignored.
			 * @example my_custom_field
			 */
			key?: string
		}
		DeleteFollowersSuccessfulResponseDto: {
			/**
			 * @description Current list of all follower user IDs after the operation
			 * @example [
			 *       "sx6wyHhbFdRXh302Lunr",
			 *       "sx6wyHhbFdRXh302LLss"
			 *     ]
			 */
			followers?: string[]
			/**
			 * @description User IDs that were successfully removed as followers
			 * @example [
			 *       "Mx6wyHhbFdRXh302Luer",
			 *       "Ka6wyHhbFdRXh302LLsAm"
			 *     ]
			 */
			followersRemoved?: string[]
		}
		DeleteLostReasonResponseSchema: {
			/**
			 * @description Machine-readable reason, present when deleted is false
			 * @example LOST_REASON_DELETED_OR_NOT_FOUND
			 */
			code?: string
			/**
			 * @description Whether the lost reason was deleted
			 * @example true
			 */
			deleted: boolean
			/**
			 * @description Why the lost reason was not deleted, present when deleted is false
			 * @example Lost reason ID already deleted or not found
			 */
			message?: string
		}
		DeleteResponseSchema: {
			/**
			 * @description Error message if the deletion failed
			 * @example something went wrong
			 */
			message?: string
			/**
			 * @description Whether the pipeline was successfully deleted
			 * @example true
			 */
			success?: boolean
		}
		DeleteSmartFilterResponseDTO: {
			/**
			 * @description Machine-readable result code
			 * @example SMART_FILTER_DELETE_SUCCESS
			 */
			code?: string
			/**
			 * @description Human-readable result message
			 * @example Smart filter deleted successfully
			 */
			message: string
			/**
			 * @description Whether the smart filter was deleted
			 * @example true
			 */
			success: boolean
		}
		DeleteUpdateOpportunitySuccessfulResponseDto: {
			/**
			 * @deprecated
			 * @description Indicates whether the operation was successful. Deprecated — use `success` instead.
			 * @example true
			 */
			succeded?: boolean
			/**
			 * @description Indicates whether the operation was successful
			 * @example true
			 */
			success?: boolean
		}
		FollowersDTO: {
			/**
			 * @description Array of user IDs to add or remove as followers (max 10)
			 * @example [
			 *       "sx6wyHhbFdRXh302Lunr",
			 *       "sx6wyHhbFdRXh302Lunr"
			 *     ]
			 */
			followers: string[]
		}
		GetOpportunityByIdResponseDto: {
			/**
			 * @description The retrieved opportunity object
			 * @example {
			 *       "id": "yWQobCRIhRguQtD2llvk",
			 *       "name": "New website build",
			 *       "monetaryValue": 500,
			 *       "pipelineId": "VDm7RPYC2GLUvdpKmBfC",
			 *       "pipelineStageId": "e93ba61a-53b3-45e7-985a-c7732dbcdb69",
			 *       "assignedTo": "zT46WSCPbudrq4zhWMk6",
			 *       "status": "open",
			 *       "source": "website",
			 *       "lastStatusChangeAt": "2026-05-01T10:30:00.000Z",
			 *       "lastStageChangeAt": "2026-05-01T10:30:00.000Z",
			 *       "createdAt": "2026-05-01T10:30:00.000Z",
			 *       "updatedAt": "2026-05-01T10:30:00.000Z",
			 *       "contactId": "byMEV0NQinDhq8ZfiOi2",
			 *       "locationId": "ve9EPM428h8vShlRW1KT",
			 *       "lostReasonId": null,
			 *       "followers": [
			 *         "sx6wyHhbFdRXh302Lunr"
			 *       ],
			 *       "customFields": [
			 *         {
			 *           "id": "MgobCB14YMVKuE4Ka8p1",
			 *           "fieldValue": "custom field value"
			 *         }
			 *       ]
			 *     }
			 */
			opportunity?: components['schemas']['GetOpportunityResponseSchema']
		}
		GetOpportunityContactResponseSchema: {
			/**
			 * @description Identifier of the user the contact is assigned to
			 * @example zT46WSCPbudrq4zhWMk6
			 */
			assignedTo?: string
			/**
			 * @description Company name associated with the contact
			 * @example Tesla Inc
			 */
			companyName?: string
			/**
			 * @description Email address of the contact
			 * @example john@deo.com
			 */
			email?: string
			/**
			 * @description User IDs following this contact
			 * @example [
			 *       "sx6wyHhbFdRXh302Lunr"
			 *     ]
			 */
			followers?: string[]
			/**
			 * @description Unique identifier of the contact
			 * @example byMEV0NQinDhq8ZfiOi2
			 */
			id?: string
			/**
			 * @description Full name of the contact
			 * @example John Deo
			 */
			name?: string
			/**
			 * @description Phone number of the contact
			 * @example +1202-555-0107
			 */
			phone?: string
			/**
			 * @description Tags associated with the contact
			 * @example [
			 *       "lead",
			 *       "vip"
			 *     ]
			 */
			tags?: string[]
		}
		GetOpportunityResponseSchema: {
			/**
			 * @description Identifier of the user the opportunity is assigned to
			 * @example zT46WSCPbudrq4zhWMk6
			 */
			assignedTo?: string
			/**
			 * @description Contact details associated with the opportunity
			 * @example {}
			 */
			contact?: components['schemas']['GetOpportunityContactResponseSchema']
			/**
			 * @description Identifier of the contact linked to the opportunity. Absent/null for contactless opportunities.
			 * @example zT46WSCPbudrq4zhWMk6
			 */
			contactId?: string | null
			/**
			 * @description ISO 8601 timestamp when the opportunity was created
			 * @example 2021-08-03T04:55:17.355Z
			 */
			createdAt?: string
			/**
			 * @description Custom fields associated with the opportunity
			 * @example []
			 */
			customFields?: components['schemas']['CustomFieldResponseSchema'][]
			/**
			 * @description Metadata captured when the opportunity was imported from an external system
			 * @example {}
			 */
			externalImportMetaData?: Record<string, never>
			/**
			 * @description External object identifier for integrations
			 * @example ext_obj_12345
			 */
			externalObjectId?: string
			/**
			 * @description User IDs following this opportunity
			 * @example [
			 *       "sx6wyHhbFdRXh302Lunr"
			 *     ]
			 */
			followers?: string[]
			/**
			 * @description Total days the close date has slipped
			 * @example 19
			 */
			forecastDaysSlipped?: number
			/**
			 * @description Expected close date for the forecast (YYYY-MM-DD)
			 * @example 2026-05-20
			 */
			forecastExpectedCloseDate?: string
			/**
			 * @description ISO 8601 timestamp of the last close-date slip
			 * @example 2026-05-22T10:30:00.000Z
			 */
			forecastLastSlippedAt?: string
			/**
			 * @description Original forecast close date before any slippage (YYYY-MM-DD)
			 * @example 2026-05-01
			 */
			forecastOriginalCloseDate?: string
			/**
			 * @description Forecast win probability percentage (0–100)
			 * @example 20
			 */
			forecastProbability?: number
			/**
			 * @description Number of times the close date has slipped
			 * @example 2
			 */
			forecastSlippageCount?: number
			/**
			 * @description Unique identifier of the opportunity
			 * @example yWQobCRIhRguQtD2llvk
			 */
			id?: string
			/**
			 * @description Index version of the opportunity record
			 * @example 1
			 */
			indexVersion?: number
			/**
			 * @description Internal source metadata for the opportunity
			 * @example {}
			 */
			internalSource?: Record<string, never>
			/**
			 * @description Whether the opportunity was created via attribution
			 * @example false
			 */
			isAttribute?: boolean
			/**
			 * @description ISO 8601 timestamp of the last action on the opportunity
			 * @example 2021-08-03T04:55:17.355Z
			 */
			lastActionDate?: string
			/**
			 * @description ISO 8601 timestamp of the last stage change
			 * @example 2021-08-03T04:55:17.355Z
			 */
			lastStageChangeAt?: string
			/**
			 * @description ISO 8601 timestamp of the last status change
			 * @example 2021-08-03T04:55:17.355Z
			 */
			lastStatusChangeAt?: string
			/**
			 * @description Identifier of the location (sub-account) the opportunity belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId?: string
			/**
			 * @description Identifier of the lost reason if the opportunity was marked lost
			 * @example zT46WSCPbudrq4zhWMk6
			 */
			lostReasonId?: string
			/**
			 * @description Monetary value of the opportunity
			 * @example 500
			 */
			monetaryValue?: number
			/**
			 * @description Name of the opportunity
			 * @example testing
			 */
			name?: string
			/**
			 * @description Identifier of the pipeline the opportunity belongs to
			 * @example VDm7RPYC2GLUvdpKmBfC
			 */
			pipelineId?: string
			/**
			 * @description Identifier of the pipeline stage the opportunity is in
			 * @example e93ba61a-53b3-45e7-985a-c7732dbcdb69
			 */
			pipelineStageId?: string
			/**
			 * @description Source of the opportunity
			 * @example
			 */
			source?: string
			/**
			 * @description Current status of the opportunity
			 * @example open
			 */
			status?: string
			/**
			 * @description ISO 8601 timestamp when the opportunity was last updated
			 * @example 2021-08-03T04:55:17.355Z
			 */
			updatedAt?: string
		}
		GetPipelinesSuccessfulResponseDto: {
			/**
			 * @description List of pipelines for the location
			 * @example []
			 */
			pipelines?: components['schemas']['PipelinesResponseSchema'][]
		}
		GetPostOpportunitySuccessfulResponseDto: {
			/**
			 * @description The created or retrieved opportunity object
			 * @example {
			 *       "id": "yWQobCRIhRguQtD2llvk",
			 *       "name": "New website build",
			 *       "monetaryValue": 500,
			 *       "pipelineId": "VDm7RPYC2GLUvdpKmBfC",
			 *       "pipelineStageId": "e93ba61a-53b3-45e7-985a-c7732dbcdb69",
			 *       "assignedTo": "zT46WSCPbudrq4zhWMk6",
			 *       "status": "open",
			 *       "source": "website",
			 *       "lastStatusChangeAt": "2026-05-01T10:30:00.000Z",
			 *       "lastStageChangeAt": "2026-05-01T10:30:00.000Z",
			 *       "createdAt": "2026-05-01T10:30:00.000Z",
			 *       "updatedAt": "2026-05-01T10:30:00.000Z",
			 *       "contactId": "byMEV0NQinDhq8ZfiOi2",
			 *       "locationId": "ve9EPM428h8vShlRW1KT",
			 *       "lostReasonId": null,
			 *       "followers": [
			 *         "sx6wyHhbFdRXh302Lunr"
			 *       ],
			 *       "customFields": [
			 *         {
			 *           "id": "MgobCB14YMVKuE4Ka8p1",
			 *           "fieldValue": "custom field value"
			 *         }
			 *       ]
			 *     }
			 */
			opportunity?: components['schemas']['SearchOpportunitiesResponseSchema']
		}
		InternalServerErrorDTO: {
			/**
			 * @description Error message describing the internal server error
			 * @example Internal Server Error
			 */
			message?: string
			/**
			 * @description HTTP status code
			 * @example 500
			 */
			statusCode?: number
		}
		IStage: {
			/**
			 * @description Stage color as a 6-digit hex code (`#RRGGBB`), shown according to the pipeline's `colorRenderMode`. Any other format fails validation.
			 * @example #FF0000
			 */
			color?: string
			/**
			 * @description Name of the stage
			 * @example stage
			 */
			name: string
			/**
			 * @description Order of the stage in the pipeline. Required, and must be unique within the pipeline.
			 * @example 1
			 */
			position: number
			/**
			 * @description Whether the stage is shown in the funnel view
			 * @example false
			 */
			showInFunnel?: boolean
			/**
			 * @description Whether the stage is shown in the pie chart view
			 * @example true
			 */
			showInPieChart?: boolean
			/**
			 * @description Win probability (0–100) for opportunities in this stage, rounded to 2 decimals. Saved only when every stage in the request has a value; if any stage leaves it out, all values are dropped and forecasting uses an automatic probability spread evenly by position: 100 / (number of stages + 1) × the stage's rank.
			 * @example 50
			 */
			stageWinProbability?: number
		}
		IStageUpdate: {
			/**
			 * @description Stage color as a 6-digit hex code (`#RRGGBB`), shown according to the pipeline's `colorRenderMode`. Any other format fails validation.
			 * @example #FF0000
			 */
			color?: string
			/**
			 * @description Id of an existing stage, to keep it. Leave it out to add a new stage; an existing stage sent without its id is removed and replaced by a new one.
			 * @example adkjjkdfsdftkmvd
			 */
			id?: string
			/**
			 * @description Name of the stage
			 * @example stage
			 */
			name: string
			/**
			 * @description Order of the stage in the pipeline. Required, and must be unique within the pipeline.
			 * @example 1
			 */
			position: number
			/**
			 * @description Whether the stage is shown in the funnel view
			 * @example false
			 */
			showInFunnel?: boolean
			/**
			 * @description Whether the stage is shown in the pie chart view
			 * @example true
			 */
			showInPieChart?: boolean
			/**
			 * @description Win probability (0–100) for opportunities in this stage, rounded to 2 decimals. Saved only when every stage in the request has a value; if any stage leaves it out, all values are dropped and forecasting uses an automatic probability spread evenly by position: 100 / (number of stages + 1) × the stage's rank.
			 * @example 50
			 */
			stageWinProbability?: number
		}
		LostReasonResponseSchema: {
			/**
			 * @deprecated
			 * @description Same value as id. Kept for existing clients; use id.
			 * @example ve9EPM428h8vShlRW1KT
			 */
			_id?: string
			/**
			 * Format: date-time
			 * @description created at
			 * @example 2023-06-19T12:04:22.488Z
			 */
			createdAt?: string
			/**
			 * @description Whether the lost reason is deleted. Returned by create, get by id and update; not by the list.
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description lost reason id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			id?: string
			/**
			 * @description location id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId?: string
			/**
			 * @description lost reason name
			 * @example lost reason
			 */
			name?: string
			/**
			 * Format: date-time
			 * @description updated at
			 * @example 2023-06-19T12:04:22.488Z
			 */
			updatedAt?: string
		}
		LostReasonsResponseSchema: {
			/**
			 * @description List of lost reasons for the location
			 * @example []
			 */
			lostReasons?: components['schemas']['LostReasonResponseSchema'][]
			/**
			 * @description Total number of lost reasons matching the query
			 * @example 100
			 */
			total?: number
		}
		OpportunityDuplicateMetaDTO: {
			/**
			 * @description Id of the opportunity that already exists for this contact in this pipeline
			 * @example yWQobCRIhRguQtD2llvk
			 */
			existingId?: string
		}
		OpportunitySearchBodyDTO: {
			/**
			 * @description Related data to include with each opportunity: notes, tasks and calendar events
			 * @example {
			 *       "notes": false,
			 *       "tasks": false,
			 *       "calendarEvents": false
			 *     }
			 */
			additionalDetails?: components['schemas']['AdditionalDetailsDTO']
			/**
			 * @description Filters, or groups of filters, to narrow the results. Each filter has three parts:
			 *     1. **Field**: the opportunity attribute the filter applies to, e.g. `status`.
			 *     2. **Operator**: the comparison to run on the field, e.g. `eq` or `range`.
			 *     3. **Value**: the value the field is compared with; a string, number or other type that fits the field.
			 *
			 *     - Each item is either a **filter** (`field`, `operator`, `value`) or a **group** (`group`: `AND` / `OR`, with nested `filters`). Groups can be nested.
			 *     - ⚠️ By default every filter in the `filters` array is combined with **AND**.
			 *     - Results can take a few seconds to reflect recent changes.
			 *
			 *     Example: open opportunities worth 1,000 to 5,000, assigned to a user or with a source set
			 *
			 *     ```json
			 *     [
			 *       {
			 *         "group": "AND",
			 *         "filters": [
			 *           {
			 *             "field": "status",
			 *             "operator": "eq",
			 *             "value": "open"
			 *           },
			 *           {
			 *             "field": "monetary_value",
			 *             "operator": "range",
			 *             "value": {
			 *               "gte": 1000,
			 *               "lte": 5000
			 *             }
			 *           }
			 *         ]
			 *       },
			 *       {
			 *         "group": "OR",
			 *         "filters": [
			 *           {
			 *             "field": "assigned_to",
			 *             "operator": "eq",
			 *             "value": "082goXVW3lIExEQPOnd3"
			 *           },
			 *           {
			 *             "field": "source",
			 *             "operator": "exists"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 *     ```
			 *
			 *     **Opportunities changed since a time** (incremental sync): filter `date_updated` with `range` and `gte` set to your last sync time. Sort by `date_updated` ascending and paginate with `searchAfter`.
			 *     - **Time range:** `gte` and `lte` include the boundary; `gt` and `lt` exclude it. If you send both `gte` and `gt`, only `gte` is used (likewise `lte` over `lt`). Use ISO 8601 timestamps with a time zone (e.g. `2026-11-05T20:21:00.000Z`) or epoch milliseconds. `date_updated` has millisecond precision.
			 *     - **Indexing delay:** changes usually appear in search within 10 seconds. Start each sync at least 10 seconds before your previous sync time so the windows overlap, and de-duplicate by opportunity `id`. For changes as they happen, use the [OpportunityCreate](/docs/webhook/OpportunityCreate), [OpportunityUpdate](/docs/webhook/OpportunityUpdate) and [OpportunityStatusUpdate](/docs/webhook/OpportunityStatusUpdate) webhooks alongside search.
			 *     - **Pagination:** pass the `sort` values of the last returned opportunity as `searchAfter`, unchanged. The cursor is only those values; nothing is kept on the server, so it does not expire. Results are not a snapshot: an opportunity updated while you page moves later in `date_updated` order and can appear again. To resume a later sync, filter by `date_updated` again rather than reusing an old `searchAfter`.
			 *     - **Deletions:** deleted opportunities are not returned. Use the [OpportunityDelete](/docs/webhook/OpportunityDelete) webhook to track deletions.
			 *     - **Contacts:** creating or updating an opportunity, or changing its contact, does not change the contact's `dateUpdated`. Sync contacts and opportunities separately.
			 * @example [
			 *       {
			 *         "field": "status",
			 *         "operator": "eq",
			 *         "value": "open"
			 *       },
			 *       {
			 *         "field": "date_updated",
			 *         "operator": "range",
			 *         "value": {
			 *           "gte": "2026-11-01T00:00:00Z"
			 *         }
			 *       },
			 *       {
			 *         "group": "OR",
			 *         "filters": [
			 *           {
			 *             "field": "pipeline_id",
			 *             "operator": "eq",
			 *             "value": "bCkKGpDsyPP4peuKowkG"
			 *           },
			 *           {
			 *             "field": "pipeline_stage_id",
			 *             "operator": "eq",
			 *             "value": "7915dedc-8f18-44d5-8bc3-77c04e994a10"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			filters?: {
				/**
				 * @description Field to filter on (filter item). Use the field names below exactly as written (snake_case). The supported fields, grouped as in the Opportunities Search API reference, with the operators each one supports:
				 *
				 *     ### Opportunity Information
				 *
				 *     | Display name | Field name | Supported operators | Example |
				 *     | --- | --- | --- | --- |
				 *     | Opportunity ID | `id` | `eq`, `not_eq` | `{ "field": "id", "operator": "eq", "value": "{opportunityId}" }` |
				 *     | Opportunity Name | `name` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "name", "operator": "contains", "value": "renewal" }` |
				 *     | Monetary Value | `monetary_value` | `eq`, `not_eq`, `range`, `exists`, `not_exists` | `{ "field": "monetary_value", "operator": "range", "value": { "gte": 1000, "lte": 5000 } }` |
				 *     | Pipeline ID | `pipeline_id` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "pipeline_id", "operator": "eq", "value": "{pipelineId}" }` |
				 *     | Pipeline Stage ID | `pipeline_stage_id` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "pipeline_stage_id", "operator": "eq", "value": "{pipelineStageId}" }` |
				 *     | Status<br>`open`, `won`, `lost` or `abandoned` | `status` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "status", "operator": "eq", "value": "open" }` |
				 *     | Lost Reason ID | `lost_reason_id` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "lost_reason_id", "operator": "eq", "value": "{lostReasonId}" }` |
				 *     | Source | `source` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "source", "operator": "eq", "value": "Website" }` |
				 *     | Assigned To | `assigned_to` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "assigned_to", "operator": "eq", "value": "{userId}" }` |
				 *     | Followers | `followers` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "followers", "operator": "eq", "value": "{userId}" }` |
				 *
				 *     ### Contact Information
				 *
				 *     | Display name | Field name | Supported operators | Example |
				 *     | --- | --- | --- | --- |
				 *     | Contact ID | `contact_id` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "contact_id", "operator": "eq", "value": "{contactId}" }` |
				 *     | Contact Name | `contact_name` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "contact_name", "operator": "contains", "value": "john" }` |
				 *     | Company Name | `company_name` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "company_name", "operator": "eq", "value": "Tesla Inc" }` |
				 *     | Email | `email` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "email", "operator": "eq", "value": "john@example.com" }` |
				 *     | Phone<br>Pass the country code, e.g. `+12025550107` | `phone` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "phone", "operator": "eq", "value": "+12025550107" }` |
				 *
				 *     ### Date Fields
				 *
				 *     | Display name | Field name | Supported operators | Example |
				 *     | --- | --- | --- | --- |
				 *     | Date Added | `date_added` | `range`, `exists`, `not_exists` | `{ "field": "date_added", "operator": "range", "value": { "gte": "2026-01-01T00:00:00Z", "lte": "2026-06-30T23:59:59Z" } }` |
				 *     | Date Updated | `date_updated` | `range`, `exists`, `not_exists` | `{ "field": "date_updated", "operator": "range", "value": { "gte": "2026-11-01T00:00:00Z" } }` |
				 *     | Last Status Change Date | `last_status_change_date` | `range`, `exists`, `not_exists` | `{ "field": "last_status_change_date", "operator": "range", "value": { "gte": "2026-01-01T00:00:00Z", "lte": "2026-06-30T23:59:59Z" } }` |
				 *     | Last Stage Change Date | `last_stage_change_date` | `range`, `exists`, `not_exists` | `{ "field": "last_stage_change_date", "operator": "exists" }` |
				 *
				 *     ### Custom Fields
				 *
				 *     | Display name | Field name | Supported operators | Example |
				 *     | --- | --- | --- | --- |
				 *     | TEXT, LARGE_TEXT, SINGLE_OPTIONS, RADIO, PHONE | `custom_fields.{customFieldId}` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "custom_fields.{customFieldId}", "operator": "contains", "value": "gold" }` |
				 *     | CHECKBOX, MULTIPLE_OPTIONS | `custom_fields.{customFieldId}` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "custom_fields.{customFieldId}", "operator": "eq", "value": [ "Option A", "Option B" ] }` |
				 *     | NUMERICAL, MONETORY | `custom_fields.{customFieldId}` | `eq`, `not_eq`, `range`, `exists`, `not_exists` | `{ "field": "custom_fields.{customFieldId}", "operator": "range", "value": { "gte": 100, "lte": 500 } }` |
				 *     | DATE | `custom_fields.{customFieldId}` | `range`, `exists`, `not_exists` | `{ "field": "custom_fields.{customFieldId}", "operator": "range", "value": { "gte": "2026-01-01", "lte": "2026-12-31" } }` |
				 *     | TEXTBOX_LIST | `custom_fields.{customFieldId}.{optionId}` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "custom_fields.{customFieldId}.{optionId}", "operator": "eq", "value": "Line one" }` |
				 *
				 *     - Custom field: `custom_fields.{customFieldId}`, e.g. `custom_fields.OBj007JIEmLP0IEHdV1l`.
				 *     - TEXTBOX_LIST: add the option id, `custom_fields.{customFieldId}.{optionId}`, e.g. `custom_fields.OBj007JIEmLP0IEHdV1l.c1b70ec9-664f-400f-a3fc-6f7912c5e310`.
				 *     - CHECKBOX / MULTIPLE_OPTIONS: `value` is an option, or an array of options to match any of them.
				 * @example status
				 */
				field?: string
				/**
				 * @description Array of filters or nested filter groups to be grouped together (group item), in the same form as this item
				 * @example [
				 *       {
				 *         "field": "pipeline_id",
				 *         "operator": "eq",
				 *         "value": "bCkKGpDsyPP4peuKowkG"
				 *       },
				 *       {
				 *         "field": "pipeline_stage_id",
				 *         "operator": "eq",
				 *         "value": "7915dedc-8f18-44d5-8bc3-77c04e994a10"
				 *       }
				 *     ]
				 */
				filters?: Record<string, never>[]
				/**
				 * @description Logical group operator for the nested `filters` (group item). Must be either `AND` or `OR`.
				 * @example OR
				 * @enum {string}
				 */
				group?: 'AND' | 'OR'
				/**
				 * @description Operator to apply (filter item). Each field supports only some operators; see the supported operators of each field.
				 *
				 *     #### `eq`: Equals
				 *
				 *     - **Value type:** Number, String, Boolean
				 *     - **Character limit:** None
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "status",
				 *       "operator": "eq",
				 *       "value": "open"
				 *     }
				 *     ```
				 *
				 *     #### `not_eq`: Not Equals
				 *
				 *     - **Value type:** Number, String, Boolean
				 *     - **Character limit:** None
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "status",
				 *       "operator": "not_eq",
				 *       "value": "lost"
				 *     }
				 *     ```
				 *
				 *     #### `contains`: Contains
				 *
				 *     - **Value type:** String
				 *     - **Character limit:** At least 3 characters
				 *     - ⚠️ The `contains` operator does not support special characters.
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "name",
				 *       "operator": "contains",
				 *       "value": "renewal"
				 *     }
				 *     ```
				 *
				 *     #### `not_contains`: Not Contains
				 *
				 *     - **Value type:** String
				 *     - **Character limit:** At least 3 characters
				 *     - ⚠️ The `not_contains` operator does not support special characters.
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "company_name",
				 *       "operator": "not_contains",
				 *       "value": "test"
				 *     }
				 *     ```
				 *
				 *     #### `exists`: Exists (has a value)
				 *
				 *     - **Value type:** Undefined
				 *     - **Character limit:** None
				 *     - ⚠️ **Do not pass any `value`**; `field` and `operator` are enough.
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "source",
				 *       "operator": "exists"
				 *     }
				 *     ```
				 *
				 *     #### `not_exists`: Does not exist (no value)
				 *
				 *     - **Value type:** Undefined
				 *     - **Character limit:** None
				 *     - ⚠️ **Do not pass any `value`**; `field` and `operator` are enough.
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "assigned_to",
				 *       "operator": "not_exists"
				 *     }
				 *     ```
				 *
				 *     #### `range`: Range
				 *
				 *     - **Value type:** An object with `gte` / `lte` (or `gt` / `lt`) bounds: numbers for number fields, ISO 8601 dates or epoch milliseconds for date fields
				 *     - **Character limit:** None
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "monetary_value",
				 *       "operator": "range",
				 *       "value": {
				 *         "gte": 1000,
				 *         "lte": 5000
				 *       }
				 *     }
				 *     ```
				 * @example eq
				 */
				operator?: string
				/**
				 * @description Value to compare with (filter item). A string, number or boolean for most operators (an array matches any of its values); `{ gte, lte, gt, lt }` for `range`; omitted for `exists` / `not_exists`. `contains` and `not_contains` values need at least 3 characters.
				 * @example open
				 */
				value?:
					| string
					| number
					| boolean
					| string[]
					| Record<string, never>
			}[]
			/**
			 * @description Number of opportunities per page. Minimum 1, maximum 500.
			 * @example 20
			 */
			limit: number
			/**
			 * @description Location ID in which the search needs to be performed
			 * @example i2SpAtBVHSVea1sL6oah
			 */
			locationId: string
			/**
			 * @description Page number for standard pagination, starting at 1 (0 is treated as 1).
			 *     - Standard pagination returns up to **10,000** records in total: `page × limit` must not exceed 10,000. For example, `page: 20` with `limit: 500` returns the last set.
			 *     - To go past 10,000 records, use `searchAfter`.
			 *     - ⚠️ When you use `searchAfter`, do not send `page`: it is ignored for the results but still counts toward the 10,000 limit.
			 * @example 1
			 */
			page?: number
			/**
			 * @description Text to search for within your opportunities. It is matched against the opportunity fields marked searchable in the location's settings. Maximum 75 characters.
			 * @example john@example.com
			 */
			query?: string
			/**
			 * @description Use this to get the next page of results (cursor-based pagination).
			 *
			 *     • Copy the `sort` value from the last opportunity in the previous response and send it here unchanged. Its values can be numbers or strings.
			 *
			 *     • You need it to go past the first **10,000** opportunities.
			 *
			 *     • Do not send `page` with it.
			 *
			 *     • To start from the first page, leave it out or send an empty list (`[]`).
			 *
			 *     • If the response has no opportunities, you have reached the end.
			 * @example [
			 *       1625203104328,
			 *       "yWQobCRIhRguQtD2llvk"
			 *     ]
			 */
			searchAfter?: (string | number)[]
			/**
			 * @description Sort order, applied in the order given. Without `sort`, the newest opportunities come first (`date_added` `desc`). Opportunities that tie are ordered by id, so `searchAfter` paging is stable.
			 * @example [
			 *       {
			 *         "field": "date_added",
			 *         "direction": "desc"
			 *       }
			 *     ]
			 */
			sort?: {
				/**
				 * @description Sorting direction: `asc` for ascending, `desc` for descending
				 * @example desc
				 * @enum {string}
				 */
				direction?: 'asc' | 'desc'
				/**
				 * @description Field to sort on (sort item). The standard sort fields of the Opportunities Search API reference, each with an example, and how to sort on a custom field:
				 *
				 *     #### Date Created: `date_added`
				 *
				 *     Example: newest opportunities first
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "date_added",
				 *         "direction": "desc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Date Updated: `date_updated`
				 *
				 *     Example: most recently updated opportunities first
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "date_updated",
				 *         "direction": "desc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Opportunity Name: `name`
				 *
				 *     Example: names A to Z
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "name",
				 *         "direction": "asc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Monetary Value: `monetary_value`
				 *
				 *     Example: highest value first
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "monetary_value",
				 *         "direction": "desc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Last Status Change Date: `last_status_change_date`
				 *
				 *     Example: most recent status change first
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "last_status_change_date",
				 *         "direction": "desc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Last Stage Change Date: `last_stage_change_date`
				 *
				 *     Example: most recent stage change first
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "last_stage_change_date",
				 *         "direction": "desc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Custom fields: `{customFieldId}`
				 *
				 *     Set `field` to the custom field id itself, without the `custom_fields.` prefix that filters use.
				 *
				 *     Example: highest value of a number custom field first
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "{customFieldId}",
				 *         "direction": "desc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Combining sorts
				 *
				 *     You can combine sorts; they apply in the order given.
				 *
				 *     Example: newest opportunities first, then by monetary value
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "date_added",
				 *         "direction": "desc"
				 *       },
				 *       {
				 *         "field": "monetary_value",
				 *         "direction": "asc"
				 *       }
				 *     ]
				 *     ```
				 * @example date_added
				 */
				field?: string
			}[]
		}
		PipelineBadRequestDTO: {
			/**
			 * @description Machine-readable error code. Unexpected errors on create and update have no `code`; on delete they use `COMMON_SOMETHING_WENT_WRONG`.
			 * @example PIPELINE_DUPLICATE_NAME
			 * @enum {string}
			 */
			code?:
				| 'PIPELINE_DUPLICATE_NAME'
				| 'PIPELINE_DUPLICATE_STAGE_NAMES'
				| 'PIPELINE_DUPLICATE_EXTERNAL_OBJECT_ID'
				| 'PIPELINE_CANNOT_DELETE_ALL_STAGES'
				| 'COMMON_SOMETHING_WENT_WRONG'
			/**
			 * @description Error message describing why the request is invalid
			 * @example Pipeline with the same name already exists.
			 */
			message?: string
			/**
			 * @description Details for recovering from the error; which keys appear depends on `code`
			 * @example {
			 *       "id": "aWdODOBVOlH1RUFKWQke"
			 *     }
			 */
			meta?: components['schemas']['PipelineErrorMetaDTO']
			/**
			 * @description Always `false`
			 * @example false
			 */
			success?: boolean
		}
		PipelineErrorMetaDTO: {
			/**
			 * @description With `PIPELINE_DUPLICATE_EXTERNAL_OBJECT_ID`: id of the pipeline that already has the `externalObjectId`
			 * @example aWdODOBVOlH1RUFKWQke
			 */
			existingId?: string
			/**
			 * @description With `PIPELINE_DUPLICATE_NAME` on create: id of the pipeline that already has the name
			 * @example aWdODOBVOlH1RUFKWQke
			 */
			id?: string
			/**
			 * @description With `PIPELINE_DUPLICATE_EXTERNAL_OBJECT_ID`: the field that matched
			 * @example externalObjectId
			 */
			matchingField?: string
			/**
			 * @description With `PIPELINE_DUPLICATE_EXTERNAL_OBJECT_ID`: name of that pipeline
			 * @example Sales Pipeline
			 */
			pipelineName?: string
		}
		PipelinesResponseSchema: {
			/**
			 * @description How stage colors are shown: `dot` shows a colored dot next to each stage, `bg-tint` tints the stage background and `none` shows no color, whatever the stage `color` values are.
			 * @example dot
			 * @enum {string}
			 */
			colorRenderMode?: 'dot' | 'bg-tint' | 'none'
			/**
			 * @description ISO 8601 timestamp when the pipeline was created
			 * @example 2026-05-01T10:30:00.000Z
			 */
			dateAdded?: string
			/**
			 * @description ISO 8601 timestamp when the pipeline was last updated
			 * @example 2026-05-02T08:15:00.000Z
			 */
			dateUpdated?: string
			/**
			 * @description Unique identifier of the pipeline
			 * @example aWdODOBVOlH1RUFKWQke
			 */
			id?: string
			/**
			 * @description Identifier of the location (sub-account) this pipeline belongs to
			 * @example VeMHYX28Satp2p7XVKbb
			 */
			locationId?: string
			/**
			 * @description Name of the pipeline
			 * @example new pipeline
			 */
			name?: string
			/**
			 * @description Fractional-index key used to sort pipelines. Updated when the user reorders pipelines (via drag-and-drop or the reorder modal).
			 * @example a0V
			 */
			position?: string
			/**
			 * @description Whether the pipeline is shown in the funnel view
			 * @example false
			 */
			showInFunnel?: boolean
			/**
			 * @description Whether the pipeline is shown in the pie chart view
			 * @example true
			 */
			showInPieChart?: boolean
			/**
			 * @description Stages belonging to this pipeline
			 * @example []
			 */
			stages?: components['schemas']['StagesSchema'][]
			/**
			 * @description When `true`, forecasting uses an opportunity's own `forecastProbability` when it has one, and its stage's win probability otherwise. When `false` or unset, the stage probability is always used.
			 * @example true
			 */
			useOpportunityProbability?: boolean
		}
		PipelineSuccessfulResponseDto: {
			/**
			 * @deprecated
			 * @description Deprecated: not returned at the top level. Use `pipeline.colorRenderMode`.
			 * @enum {string}
			 */
			colorRenderMode?: 'dot' | 'bg-tint' | 'none'
			/**
			 * @deprecated
			 * @description Deprecated: not returned at the top level. Use `pipeline.id`.
			 */
			id?: string
			/**
			 * @deprecated
			 * @description Deprecated: not returned at the top level. Use `pipeline.locationId`.
			 */
			locationId?: string
			/**
			 * @deprecated
			 * @description Deprecated: not returned at the top level. Use `pipeline.name`.
			 */
			name?: string
			/**
			 * @description The pipeline
			 * @example {
			 *       "id": "aWdODOBVOlH1RUFKWQke",
			 *       "name": "Sales Pipeline",
			 *       "locationId": "ve9EPM428h8vShlRW1KT",
			 *       "showInFunnel": true,
			 *       "showInPieChart": true,
			 *       "useOpportunityProbability": false,
			 *       "stages": [
			 *         {
			 *           "id": "e93ba61a-53b3-45e7-985a-c7732dbcdb69",
			 *           "name": "New Lead",
			 *           "position": 1,
			 *           "stageWinProbability": 50
			 *         }
			 *       ],
			 *       "dateAdded": "2026-05-01T10:30:00.000Z",
			 *       "dateUpdated": "2026-05-02T08:15:00.000Z"
			 *     }
			 */
			pipeline: components['schemas']['PipelinesResponseSchema']
			/**
			 * @deprecated
			 * @description Deprecated: not returned at the top level. Use `pipeline.position`.
			 */
			position?: string
			/**
			 * @deprecated
			 * @description Deprecated: not returned at the top level. Use `pipeline.showInFunnel`.
			 */
			showInFunnel?: boolean
			/**
			 * @deprecated
			 * @description Deprecated: not returned at the top level. Use `pipeline.showInPieChart`.
			 */
			showInPieChart?: boolean
			/**
			 * @deprecated
			 * @description Deprecated: not returned at the top level. Use `pipeline.stages`.
			 */
			stages?: components['schemas']['StagesSchema'][]
			/**
			 * @deprecated
			 * @description Deprecated: not returned at the top level. Use `pipeline.useOpportunityProbability`.
			 */
			useOpportunityProbability?: boolean
		}
		PostSearchSuccessfulResponseDto: {
			/**
			 * @description Aggregation results keyed by aggregation name
			 * @example {}
			 */
			aggregations?: Record<string, never>
			/**
			 * @description List of opportunities matching the search criteria
			 * @example []
			 */
			opportunities?: components['schemas']['SearchOpportunitiesResponseSchema'][]
			/**
			 * @description Per-stage totals when pipeline filter is present
			 * @example []
			 */
			stageAggregations?: components['schemas']['StageAggregationResponseDto'][]
			/**
			 * @description Total number of opportunities matching the query
			 * @example 100
			 */
			total: number
		}
		RemoveFollowersDTO: {
			/**
			 * @description User ids to remove as followers (max 10). Ids that are not followers are ignored. Not needed when `isRemoveAllFollowers` is `true`.
			 * @example [
			 *       "sx6wyHhbFdRXh302Lunr"
			 *     ]
			 */
			followers?: string[]
		}
		ResourceNotFoundDTO: {
			/**
			 * @description Machine-readable error code naming the missing resource, such as `OPPORTUNITY_NOT_FOUND`, `PIPELINE_NOT_FOUND` or `OPPORTUNITY_CONTACT_NOT_FOUND`
			 * @example OPPORTUNITY_NOT_FOUND
			 */
			code?: string
			/**
			 * @description HTTP error name
			 * @example Not Found
			 */
			error?: string
			/**
			 * @description Error message describing which resource was not found
			 * @example Opportunity not found
			 */
			message?: string
			/**
			 * @description HTTP status code
			 * @example 404
			 */
			statusCode?: number
		}
		RestoreSmartFilterResponseDTO: {
			/**
			 * @description The restored smart filter
			 * @example {
			 *       "id": "aWdODOBVOlH1RUFKWQke",
			 *       "name": "High value deals",
			 *       "description": "Opportunities worth more than $10,000",
			 *       "filterType": "smartlist",
			 *       "locationId": "ve9EPM428h8vShlRW1KT",
			 *       "pipelineId": "bCkKGpDsyPP4peuKowkG",
			 *       "color": "#FF0000",
			 *       "filters": [
			 *         {
			 *           "field": "status",
			 *           "operator": "eq",
			 *           "value": "open"
			 *         }
			 *       ],
			 *       "position": 1,
			 *       "dateAdded": "2023-06-19T12:04:22.488Z",
			 *       "dateUpdated": "2023-06-19T12:04:22.488Z"
			 *     }
			 */
			data: components['schemas']['SmartFilterResponseDTO']
			/**
			 * @description Whether the smart filter was restored
			 * @example true
			 */
			success: boolean
		}
		SearchMetaResponseSchema: {
			/**
			 * @description Current page number
			 * @example 2
			 */
			currentPage?: number
			/**
			 * @description Next page number, or an empty string on the last page
			 * @example 3
			 */
			nextPage?: number
			/**
			 * @description URL to retrieve the next page of results
			 * @example https://services.leadconnectorhq.com/opportunities/search?location_id=ve9EPM428h8vShlRW1KT&limit=1&startAfter=1625203104328&startAfterId=yWQobCRIhRguQtD2llvk
			 */
			nextPageUrl?: string
			/**
			 * @description Previous page number
			 * @example 1
			 */
			prevPage?: number
			/**
			 * @description Cursor timestamp to use for pagination (startAfter param)
			 * @example 1625203104328
			 */
			startAfter?: number
			/**
			 * @description Cursor id to use for pagination (startAfterId param)
			 * @example yWQobCRIhRguQtD2llvk
			 */
			startAfterId?: string
			/**
			 * @description Total number of opportunities matching the query
			 * @example 1
			 */
			total?: number
		}
		SearchOpportunitiesContactResponseSchema: {
			/**
			 * @description Company name associated with the contact
			 * @example Tesla Inc
			 */
			companyName?: string
			/**
			 * @description Email address of the contact
			 * @example john@deo.com
			 */
			email?: string
			/**
			 * @description Unique identifier of the contact
			 * @example byMEV0NQinDhq8ZfiOi2
			 */
			id?: string
			/**
			 * @description Full name of the contact
			 * @example John Deo
			 */
			name?: string
			/**
			 * @description Phone number of the contact
			 * @example +1202-555-0107
			 */
			phone?: string
			/**
			 * @description Tags associated with the contact
			 * @example [
			 *       "lead",
			 *       "vip"
			 *     ]
			 */
			tags?: string[]
		}
		SearchOpportunitiesResponseSchema: {
			/**
			 * @description Identifier of the user the opportunity is assigned to
			 * @example zT46WSCPbudrq4zhWMk6
			 */
			assignedTo?: string
			/**
			 * @description Attribution sessions recorded for the opportunity (first and last touch). Search results only; an empty list when there are none.
			 * @example [
			 *       {
			 *         "isFirst": true,
			 *         "isLast": true,
			 *         "utmSessionSource": "facebook"
			 *       }
			 *     ]
			 */
			attributions?: Record<string, never>[]
			/**
			 * @description Calendar events attached to the opportunity
			 * @example []
			 */
			calendarEvents?: unknown[][]
			/**
			 * @description Contact details associated with the opportunity
			 * @example {}
			 */
			contact?: components['schemas']['SearchOpportunitiesContactResponseSchema']
			/**
			 * @description Identifier of the contact linked to the opportunity. Absent/null for contactless opportunities.
			 * @example zT46WSCPbudrq4zhWMk6
			 */
			contactId?: string | null
			/**
			 * @description ISO 8601 timestamp when the opportunity was created
			 * @example 2021-08-03T04:55:17.355Z
			 */
			createdAt?: string
			/**
			 * @description Custom fields associated with the opportunity
			 * @example []
			 */
			customFields?: components['schemas']['CustomFieldResponseSchema'][]
			/**
			 * @description Effective win probability after stage and forecast adjustments (0–100)
			 * @example 40
			 */
			effectiveProbability?: number
			/**
			 * @description External object identifier for integrations
			 * @example ext_obj_12345
			 */
			externalObjectId?: string
			/**
			 * @description User IDs following this opportunity
			 * @example [
			 *       "sx6wyHhbFdRXh302Lunr"
			 *     ]
			 */
			followers?: unknown[][]
			/**
			 * @description Total days the close date has slipped
			 * @example 19
			 */
			forecastDaysSlipped?: number
			/**
			 * @description Expected close date for the forecast (YYYY-MM-DD)
			 * @example 2026-05-20
			 */
			forecastExpectedCloseDate?: string
			/**
			 * @description ISO 8601 timestamp of the last close-date slip
			 * @example 2026-05-22T10:30:00.000Z
			 */
			forecastLastSlippedAt?: string
			/**
			 * @description Original forecast close date before any slippage (YYYY-MM-DD)
			 * @example 2026-05-01
			 */
			forecastOriginalCloseDate?: string
			/**
			 * @description Forecast win probability percentage (0–100)
			 * @example 20
			 */
			forecastProbability?: number
			/**
			 * @description Number of times the close date has slipped
			 * @example 2
			 */
			forecastSlippageCount?: number
			/**
			 * @description Unique identifier of the opportunity
			 * @example yWQobCRIhRguQtD2llvk
			 */
			id?: string
			/**
			 * @description ISO 8601 timestamp of the last action on the opportunity
			 * @example 2021-08-03T04:55:17.355Z
			 */
			lastActionDate?: string
			/**
			 * @description ISO 8601 timestamp of the last stage change
			 * @example 2021-08-03T04:55:17.355Z
			 */
			lastStageChangeAt?: string
			/**
			 * @description ISO 8601 timestamp of the last status change
			 * @example 2021-08-03T04:55:17.355Z
			 */
			lastStatusChangeAt?: string
			/**
			 * @description Identifier of the location (sub-account) the opportunity belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId?: string
			/**
			 * @description Identifier of the lost reason if the opportunity was marked lost
			 * @example zT46WSCPbudrq4zhWMk6
			 */
			lostReasonId?: string
			/**
			 * @description Monetary value of the opportunity
			 * @example 500
			 */
			monetaryValue?: number
			/**
			 * @description Name of the opportunity
			 * @example testing
			 */
			name?: string
			/**
			 * @description Notes attached to the opportunity
			 * @example []
			 */
			notes?: unknown[][]
			/**
			 * @description Identifier of the pipeline the opportunity belongs to
			 * @example VDm7RPYC2GLUvdpKmBfC
			 */
			pipelineId?: string
			/**
			 * @description Identifier of the pipeline stage the opportunity is in
			 * @example e93ba61a-53b3-45e7-985a-c7732dbcdb69
			 */
			pipelineStageId?: string
			/**
			 * @description Same value as `pipelineStageId`, kept for older clients. Search results only.
			 * @example e93ba61a-53b3-45e7-985a-c7732dbcdb69
			 */
			pipelineStageUId?: string
			/**
			 * @description Records linked to the opportunity through associations. Search results only. When the opportunity has a contact, this always includes the primary contact relation (`associationId` `OPPORTUNITIES_CONTACTS_ASSOCIATION`, `primary: true`, `objectKey` `contact`, `recordId` the contact id).
			 * @example [
			 *       {
			 *         "associationId": "OPPORTUNITIES_CONTACTS_ASSOCIATION",
			 *         "relationId": "yWQobCRIhRguQtD2llvk",
			 *         "primary": true,
			 *         "objectKey": "contact",
			 *         "recordId": "byMEV0NQinDhq8ZfiOi2"
			 *       }
			 *     ]
			 */
			relations?: Record<string, never>[]
			/**
			 * @description Sort values of this opportunity in the result set. To get the next page of POST `/opportunities/search`, send the `sort` of the last opportunity as `searchAfter`, unchanged. Search results only.
			 * @example [
			 *       1625203104328,
			 *       "yWQobCRIhRguQtD2llvk"
			 *     ]
			 */
			sort?: (number | string)[]
			/**
			 * @description Source of the opportunity
			 * @example
			 */
			source?: string
			/**
			 * @description Current status of the opportunity
			 * @example open
			 */
			status?: string
			/**
			 * @description Tasks attached to the opportunity
			 * @example []
			 */
			tasks?: unknown[][]
			/**
			 * @description ISO 8601 timestamp when the opportunity was last updated
			 * @example 2021-08-03T04:55:17.355Z
			 */
			updatedAt?: string
		}
		SearchSuccessfulResponseDto: {
			/**
			 * @description Aggregation results keyed by aggregation name
			 * @example {}
			 */
			aggregations?: Record<string, never>
			/**
			 * @description Pagination metadata for the result set
			 * @example {}
			 */
			meta?: components['schemas']['SearchMetaResponseSchema']
			/**
			 * @description List of opportunities matching the search criteria
			 * @example []
			 */
			opportunities?: components['schemas']['SearchOpportunitiesResponseSchema'][]
		}
		SmartFilterResponseDTO: {
			/**
			 * @description Hex color code used to display the filter
			 * @example #FF0000
			 */
			color?: string
			/**
			 * Format: date-time
			 * @description Timestamp when the smart filter was created
			 * @example 2023-06-19T12:04:22.488Z
			 */
			dateAdded: string
			/**
			 * Format: date-time
			 * @description Timestamp when the smart filter was last updated
			 * @example 2023-06-19T12:04:22.488Z
			 */
			dateUpdated: string
			/**
			 * @description Description of the smart filter
			 * @example Opportunities worth more than $10,000
			 */
			description?: string
			/**
			 * @description Filter configuration: an array of filters (`field`, `operator`, `value`) and filter groups (`group`: `AND` / `OR`, with nested `filters`), in the same format as the `filters` of `POST /opportunities/search`. Field names, and whether an operator suits the field, are not checked when the smart filter is saved.
			 * @example [
			 *       {
			 *         "field": "status",
			 *         "operator": "eq",
			 *         "value": "open"
			 *       },
			 *       {
			 *         "group": "OR",
			 *         "filters": [
			 *           {
			 *             "field": "assigned_to",
			 *             "operator": "eq",
			 *             "value": "082goXVW3lIExEQPOnd3"
			 *           },
			 *           {
			 *             "field": "monetary_value",
			 *             "operator": "range",
			 *             "value": {
			 *               "gte": 10000
			 *             }
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			filters: {
				/**
				 * @description Opportunity field to filter on (filter item; required there), named as in the `filters` of `POST /opportunities/search`, e.g. `status`, `assigned_to` or `custom_fields.{customFieldId}`.
				 * @example status
				 */
				field?: string
				/**
				 * @description Array of filters or nested filter groups to be grouped together (group item), in the same form as this item
				 * @example [
				 *       {
				 *         "field": "pipeline_id",
				 *         "operator": "eq",
				 *         "value": "bCkKGpDsyPP4peuKowkG"
				 *       },
				 *       {
				 *         "field": "pipeline_stage_id",
				 *         "operator": "eq",
				 *         "value": "7915dedc-8f18-44d5-8bc3-77c04e994a10"
				 *       }
				 *     ]
				 */
				filters?: Record<string, never>[]
				/**
				 * @description Logical group operator for the nested `filters` (group item). Must be either `AND` or `OR`.
				 * @example OR
				 * @enum {string}
				 */
				group?: 'AND' | 'OR'
				/**
				 * @description Operator to apply (filter item; required there), as in the `filters` of `POST /opportunities/search`: `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` or `range`.
				 * @example eq
				 */
				operator?: string
				/**
				 * @description Value to compare with (filter item). A string, number or boolean for most operators (an array matches any of its values); `{ gte, lte, gt, lt }` for `range`; omitted for `exists` / `not_exists`. `contains` and `not_contains` values need at least 3 characters.
				 * @example open
				 */
				value?:
					| string
					| number
					| boolean
					| string[]
					| Record<string, never>
			}[]
			/**
			 * @description Type of smart filter
			 * @example smartlist
			 * @enum {string}
			 */
			filterType: 'smartlist' | 'smarttag'
			/**
			 * @description Unique identifier of the smart filter
			 * @example aWdODOBVOlH1RUFKWQke
			 */
			id: string
			/**
			 * @description Identifier of the location (sub-account) this filter belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Name of the smart filter
			 * @example High value deals
			 */
			name: string
			/**
			 * @description Identifier of the pipeline this filter applies to
			 * @example bCkKGpDsyPP4peuKowkG
			 */
			pipelineId?: string
			/**
			 * @description Position of the smart filter in the ordered list
			 * @example 1
			 */
			position: number
		}
		SmartFiltersListResponseDTO: {
			/**
			 * @description Number of items returned per page
			 * @example 20
			 */
			limit: number
			/**
			 * @description Current page number
			 * @example 1
			 */
			page: number
			/**
			 * @description List of smart filters matching the query
			 * @example []
			 */
			smartFilters: components['schemas']['SmartFilterResponseDTO'][]
			/**
			 * @description Total number of smart filters matching the query
			 * @example 100
			 */
			total: number
		}
		StageAggregationResponseDto: {
			/**
			 * @description Total value of open opportunities in this stage
			 * @example 18000
			 */
			openValue: number
			/**
			 * @description Probability-weighted value of open opportunities in this stage
			 * @example 10800
			 */
			openWeightedValue: number
			/**
			 * @description Identifier of the pipeline stage being aggregated
			 * @example e93ba61a-53b3-45e7-985a-c7732dbcdb69
			 */
			pipelineStageId: string
			/**
			 * @description Total number of opportunities in this stage
			 * @example 12
			 */
			totalCount: number
			/**
			 * @description Total monetary value of all opportunities in this stage
			 * @example 24500
			 */
			totalValue: number
			/**
			 * @description Probability-weighted total value of opportunities in this stage
			 * @example 14700
			 */
			weightedValue: number
			/**
			 * @description Total value of won opportunities in this stage
			 * @example 6500
			 */
			wonValue: number
		}
		StagesSchema: {
			/**
			 * @description Stage color as a 6-digit hex code (`#RRGGBB`), shown according to the pipeline's `colorRenderMode`. Any other format fails validation.
			 * @example #FF0000
			 */
			color?: string
			/**
			 * @description Unique identifier of the stage
			 * @example 38704eb0-6b4f-4c3e-8919-4835d51de0c8
			 */
			id?: string
			/**
			 * @description Name of the stage
			 * @example test
			 */
			name?: string
			/**
			 * @description Identifier of the stage this stage was copied from, if any
			 * @example aWdODOBVOlH1RUFKWQke
			 */
			originId?: string
			/**
			 * @description Order of the stage in the pipeline (unique within the pipeline)
			 * @example 2
			 */
			position?: number
			/**
			 * @description Whether the stage is shown in the funnel view
			 * @example false
			 */
			showInFunnel?: boolean
			/**
			 * @description Whether the stage is shown in the pie chart view
			 * @example true
			 */
			showInPieChart?: boolean
			/**
			 * @description Win probability (0–100) for opportunities in this stage. Always present in responses: when the stages have no saved probabilities, it is the automatic value spread evenly by position (100 / (number of stages + 1) × the stage's rank), whatever `useOpportunityProbability` is set to.
			 * @example 50
			 */
			stageWinProbability?: number
		}
		TooManyRequestsDTO: {
			/**
			 * @description HTTP error name
			 * @example Too Many Requests
			 */
			error?: string
			/**
			 * @description Error message
			 * @example Rate limit exceeded.
			 */
			message?: string
			/**
			 * @description HTTP status code
			 * @example 429
			 */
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
		UpdateLostReasonDto: {
			/**
			 * @description Identifier of the location (sub-account)
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Updated name of the lost reason
			 * @example updated lost reason
			 */
			name: string
		}
		UpdateLostReasonResponseSchema: {
			/**
			 * @description Machine-readable reason, present when updated is false
			 * @example LOST_REASON_DELETED_OR_DUPLICATE
			 */
			code?: string
			/**
			 * @description The updated lost reason, present when updated is true
			 * @example {
			 *       "id": "ve9EPM428h8vShlRW1KT",
			 *       "_id": "ve9EPM428h8vShlRW1KT",
			 *       "name": "lost reason",
			 *       "locationId": "location_id",
			 *       "deleted": false,
			 *       "updatedAt": "2023-06-19T12:04:22.488Z",
			 *       "createdAt": "2023-06-19T12:04:22.488Z"
			 *     }
			 */
			lostReason?: components['schemas']['LostReasonResponseSchema']
			/**
			 * @description Why the lost reason was not updated, present when updated is false
			 * @example Lost reason ID already deleted or duplicate entry exists
			 */
			message?: string
			/**
			 * @description Whether the lost reason was renamed. false when another lost reason in the location already has this name; the response then carries message and code instead of lostReason.
			 * @example true
			 */
			updated: boolean
		}
		UpdateOpportunityDto: {
			/**
			 * @description Identifier of the user the opportunity is assigned to
			 * @example 082goXVW3lIExEQPOnd3
			 */
			assignedTo?: string
			/**
			 * @description Custom field values to update, each with `field_value`. Identify each field by `id` or by `key` (without the `opportunity.` prefix). Entries that match no opportunity custom field in the location are ignored, not rejected.
			 * @example [
			 *       {
			 *         "id": "6dvNaf7VhkQ9snc5vnjJ",
			 *         "field_value": "9039160788"
			 *       }
			 *     ]
			 */
			customFields?: (
				| components['schemas']['customFieldsInputStringSchema']
				| components['schemas']['customFieldsInputArraySchema']
				| components['schemas']['customFieldsInputObjectSchema']
			)[]
			/**
			 * @description Expected close date. Supported formats: YYYY/MM/DD, MM/DD/YYYY, YYYY-MM-DD, MM-DD-YYYY, YYYY.MM.DD, MM.DD.YYYY, or ISO 8601
			 * @example 2026-04-23
			 */
			forecastExpectedCloseDate?: string
			/**
			 * @description Forecast probability
			 * @example 20
			 */
			forecastProbability?: number
			/**
			 * @description Lost reason id (24-character hex) from `GET /opportunities/lost-reason`. Used only when the opportunity's status is, or is set to, `lost`; any other status clears the stored lost reason, and `null` clears it too. A malformed id returns 400 `LOST_REASON_NOT_FOUND`; an id that is unknown, deleted or from another location is saved as `null`.
			 * @example 65f1c2a4e8b9d3f7a2c4e6b8
			 */
			lostReasonId?: string
			/**
			 * @description Monetary value of the opportunity. `null` leaves the stored value unchanged, and the response shows the stored value. An empty string is ignored the same way. Send `0` to clear the value.
			 * @example 220
			 */
			monetaryValue?: number
			/**
			 * @description Name of the opportunity, up to 255 characters. A longer name returns 422, unless it is the name already stored.
			 * @example First Opps
			 */
			name?: string
			/**
			 * @description pipeline Id
			 * @example bCkKGpDsyPP4peuKowkG
			 */
			pipelineId?: string
			/**
			 * @description Identifier of the pipeline stage
			 * @example 7915dedc-8f18-44d5-8bc3-77c04e994a10
			 */
			pipelineStageId?: string
			/**
			 * @description Current status of the opportunity
			 * @example open
			 * @enum {string}
			 */
			status?: 'open' | 'won' | 'lost' | 'abandoned'
		}
		UpdatePipelineDto: {
			/**
			 * @description How stage colors are shown: `dot` shows a colored dot next to each stage, `bg-tint` tints the stage background and `none` shows no color, whatever the stage `color` values are.
			 * @example dot
			 * @enum {string}
			 */
			colorRenderMode?: 'dot' | 'bg-tint' | 'none'
			/**
			 * @description Name of the pipeline
			 * @example pipeline
			 */
			name?: string
			/**
			 * @description Whether the pipeline is shown in the funnel view
			 * @example false
			 */
			showInFunnel?: boolean
			/**
			 * @description Whether the pipeline is shown in the pie chart view
			 * @example true
			 */
			showInPieChart?: boolean
			/**
			 * @description The full list of stages after the update; it replaces the current list. Keep a stage by sending its `id`, add one by leaving `id` out, and remove one by leaving it out of the array. Each stage needs a `name` and a unique `position`. Omit `stages` to leave the stages unchanged.
			 * @example [
			 *       {
			 *         "id": "38704eb0-6b4f-4c3e-8919-4835d51de0c8",
			 *         "name": "Contacted",
			 *         "position": 1
			 *       },
			 *       {
			 *         "id": "a9f0c112-3b4d-4e2f-91ab-cd34ef567890",
			 *         "name": "Qualified",
			 *         "position": 2
			 *       },
			 *       {
			 *         "name": "Proposal Sent",
			 *         "position": 3
			 *       }
			 *     ]
			 */
			stages?: components['schemas']['IStageUpdate'][]
			/**
			 * @description When `true`, forecasting uses an opportunity's own `forecastProbability` when it has one, and its stage's win probability otherwise. When `false` or unset, the stage probability is always used.
			 * @example true
			 */
			useOpportunityProbability?: boolean
		}
		UpdateSmartFilterDTO: {
			/**
			 * @description Hex color code used to display the filter
			 * @example #FF0000
			 */
			color?: string
			/**
			 * @description Description of the smart filter
			 * @example Opportunities worth more than $10,000
			 */
			description?: string
			/**
			 * @description Filter configuration: an array of filters (`field`, `operator`, `value`) and filter groups (`group`: `AND` / `OR`, with nested `filters`), in the same format as the `filters` of `POST /opportunities/search`. Field names, and whether an operator suits the field, are not checked when the smart filter is saved.
			 * @example [
			 *       {
			 *         "field": "status",
			 *         "operator": "eq",
			 *         "value": "open"
			 *       },
			 *       {
			 *         "group": "OR",
			 *         "filters": [
			 *           {
			 *             "field": "assigned_to",
			 *             "operator": "eq",
			 *             "value": "082goXVW3lIExEQPOnd3"
			 *           },
			 *           {
			 *             "field": "monetary_value",
			 *             "operator": "range",
			 *             "value": {
			 *               "gte": 10000
			 *             }
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			filters?: {
				/**
				 * @description Opportunity field to filter on (filter item; required there), named as in the `filters` of `POST /opportunities/search`, e.g. `status`, `assigned_to` or `custom_fields.{customFieldId}`.
				 * @example status
				 */
				field?: string
				/**
				 * @description Array of filters or nested filter groups to be grouped together (group item), in the same form as this item
				 * @example [
				 *       {
				 *         "field": "pipeline_id",
				 *         "operator": "eq",
				 *         "value": "bCkKGpDsyPP4peuKowkG"
				 *       },
				 *       {
				 *         "field": "pipeline_stage_id",
				 *         "operator": "eq",
				 *         "value": "7915dedc-8f18-44d5-8bc3-77c04e994a10"
				 *       }
				 *     ]
				 */
				filters?: Record<string, never>[]
				/**
				 * @description Logical group operator for the nested `filters` (group item). Must be either `AND` or `OR`.
				 * @example OR
				 * @enum {string}
				 */
				group?: 'AND' | 'OR'
				/**
				 * @description Operator to apply (filter item; required there), as in the `filters` of `POST /opportunities/search`: `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` or `range`.
				 * @example eq
				 */
				operator?: string
				/**
				 * @description Value to compare with (filter item). A string, number or boolean for most operators (an array matches any of its values); `{ gte, lte, gt, lt }` for `range`; omitted for `exists` / `not_exists`. `contains` and `not_contains` values need at least 3 characters.
				 * @example open
				 */
				value?:
					| string
					| number
					| boolean
					| string[]
					| Record<string, never>
			}[]
			/**
			 * @description Type of smart filter
			 * @example smartlist
			 * @enum {string}
			 */
			filterType?: 'smartlist' | 'smarttag'
			/**
			 * @description Name of the smart filter
			 * @example High value deals
			 */
			name?: string
			/**
			 * @description Identifier of the pipeline this filter applies to
			 * @example bCkKGpDsyPP4peuKowkG
			 */
			pipelineId?: string
			/**
			 * @description Position of the smart filter in the ordered list
			 * @example 1
			 */
			position?: number
		}
		UpdateStatusDto: {
			/**
			 * @description Lost reason id (24-character hex) from `GET /opportunities/lost-reason`. Used only when the opportunity's status is, or is set to, `lost`; any other status clears the stored lost reason, and `null` clears it too. A malformed id returns 400 `LOST_REASON_NOT_FOUND`; an id that is unknown, deleted or from another location is saved as `null`.
			 * @example 65f1c2a4e8b9d3f7a2c4e6b8
			 */
			lostReasonId?: string
			/**
			 * @description New status for the opportunity
			 * @example open
			 * @enum {string}
			 */
			status: 'open' | 'won' | 'lost' | 'abandoned'
		}
		UpsertOpportunityDto: {
			/**
			 * @description Identifier of the user the opportunity is assigned to
			 * @example 082goXVW3lIExEQPOnd3
			 */
			assignedTo?: string
			/**
			 * @description Contact Id, the match key when `id` is not sent: the newest opportunity for this contact in `pipelineId` is updated, and a new one is created when there is none. Without `id` or `contactId` a new opportunity is always created, and `name` is required.
			 * @example mTkSCb1UBjb5tk4OvB69
			 */
			contactId?: string
			/**
			 * @description User ids to add to or remove from the followers, depending on `followersActionType`
			 * @example [
			 *       "LiKJ2vnRg5ETM8Z19K7"
			 *     ]
			 */
			followers?: string[]
			/**
			 * @description Whether `followers` are added or removed
			 * @default add
			 * @example add
			 * @enum {string}
			 */
			followersActionType: 'add' | 'remove'
			/**
			 * @description Expected close date. Supported formats: YYYY/MM/DD, MM/DD/YYYY, YYYY-MM-DD, MM-DD-YYYY, YYYY.MM.DD, MM.DD.YYYY, or ISO 8601
			 * @example 2026-04-23
			 */
			forecastExpectedCloseDate?: string
			/**
			 * @description Forecast probability
			 * @example 20
			 */
			forecastProbability?: number
			/**
			 * @description Opportunity id. When sent, that opportunity is updated. An id that does not exist creates a new opportunity instead; an id that belongs to another location returns 404.
			 * @example yWQobCRIhRguQtD2llvk
			 */
			id?: string
			/**
			 * @description Set to true to remove all followers
			 * @example true
			 */
			isRemoveAllFollowers?: boolean
			/**
			 * @description locationId
			 * @example CLu7BaljjqrEjBGKTNNe
			 */
			locationId: string
			/**
			 * @description Lost reason id (24-character hex) from `GET /opportunities/lost-reason`. Used only when the opportunity's status is, or is set to, `lost`; any other status clears the stored lost reason, and `null` clears it too. A malformed id returns 400 `LOST_REASON_NOT_FOUND`; an id that is unknown, deleted or from another location is saved as `null`.
			 * @example 65f1c2a4e8b9d3f7a2c4e6b8
			 */
			lostReasonId?: string
			/**
			 * @description Monetary value of the opportunity. A number, or a numeric string such as `"1200.50"` or `"$1,200.50"` (characters other than digits and the decimal point are dropped). Must not be negative. `null`, an empty string, a value with no number in it, or a malformed amount (exponent notation such as `"1e3"`, more than one decimal point, or a comma after the decimal point) is ignored, and an existing opportunity keeps its stored value.
			 * @example 220
			 */
			monetaryValue?: number
			/**
			 * @description Name of the opportunity, up to 255 characters. A longer name returns 422, unless it is the name already stored.
			 * @example opportunity name
			 */
			name?: string
			/**
			 * @description Pipeline Id. Required when `id` is not sent: the upsert then matches within this pipeline (see `contactId`).
			 * @example bCkKGpDsyPP4peuKowkG
			 */
			pipelineId?: string
			/**
			 * @description Identifier of the pipeline stage
			 * @example 7915dedc-8f18-44d5-8bc3-77c04e994a10
			 */
			pipelineStageId?: string
			/**
			 * @description Current status of the opportunity
			 * @example open
			 * @enum {string}
			 */
			status?: 'open' | 'won' | 'lost' | 'abandoned'
		}
		UpsertOpportunitySuccessfulResponseDto: {
			/**
			 * @description Indicates whether the opportunity was newly created (true) or updated (false)
			 * @example true
			 */
			new: boolean
			/**
			 * @description The updated or newly created opportunity
			 * @example {
			 *       "id": "yWQobCRIhRguQtD2llvk",
			 *       "name": "New website build",
			 *       "monetaryValue": 500,
			 *       "pipelineId": "VDm7RPYC2GLUvdpKmBfC",
			 *       "pipelineStageId": "e93ba61a-53b3-45e7-985a-c7732dbcdb69",
			 *       "assignedTo": "zT46WSCPbudrq4zhWMk6",
			 *       "status": "open",
			 *       "source": "website",
			 *       "lastStatusChangeAt": "2026-05-01T10:30:00.000Z",
			 *       "lastStageChangeAt": "2026-05-01T10:30:00.000Z",
			 *       "createdAt": "2026-05-01T10:30:00.000Z",
			 *       "updatedAt": "2026-05-01T10:30:00.000Z",
			 *       "contactId": "byMEV0NQinDhq8ZfiOi2",
			 *       "locationId": "ve9EPM428h8vShlRW1KT",
			 *       "lostReasonId": null,
			 *       "followers": [
			 *         "sx6wyHhbFdRXh302Lunr"
			 *       ],
			 *       "customFields": [
			 *         {
			 *           "id": "MgobCB14YMVKuE4Ka8p1",
			 *           "fieldValue": "custom field value"
			 *         }
			 *       ]
			 *     }
			 */
			opportunity: components['schemas']['SearchOpportunitiesResponseSchema']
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
	'create-opportunity': {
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
				'application/json': components['schemas']['CreateDto']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetPostOpportunitySuccessfulResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateOpportunityBadRequestDTO']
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
			/** @description Pipeline or contact not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ResourceNotFoundDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'get-opportunity': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Opportunity Id */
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
					'application/json': components['schemas']['GetOpportunityByIdResponseDto']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Opportunity not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ResourceNotFoundDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'update-opportunity': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Opportunity Id */
				id: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateOpportunityDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetPostOpportunitySuccessfulResponseDto']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Opportunity not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ResourceNotFoundDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'delete-opportunity': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Opportunity Id */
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
					'application/json': components['schemas']['DeleteUpdateOpportunitySuccessfulResponseDto']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Opportunity not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ResourceNotFoundDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'add-followers-opportunity': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Opportunity Id */
				id: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['FollowersDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateAddFollowersSuccessfulResponseDto']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Opportunity not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ResourceNotFoundDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'remove-followers-opportunity': {
		parameters: {
			query?: {
				/** @description Set to true to remove all followers from the opportunity */
				isRemoveAllFollowers?: boolean
			}
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Opportunity Id */
				id: string
			}
			cookie?: never
		}
		requestBody?: {
			content: {
				'application/json': components['schemas']['RemoveFollowersDTO']
			}
		}
		responses: {
			/** @description Followers successfully removed. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DeleteFollowersSuccessfulResponseDto']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Opportunity not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ResourceNotFoundDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'update-opportunity-status': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Opportunity Id */
				id: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateStatusDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DeleteUpdateOpportunitySuccessfulResponseDto']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Opportunity not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ResourceNotFoundDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'get-lost-reason': {
		parameters: {
			query: {
				/** @description deleted */
				deleted?: boolean
				/** @description get count */
				getCount?: boolean
				/** @description limit */
				limit?: number
				/** @description Identifier of the location (sub-account) */
				locationId: string
				/** @description lost reason name */
				name?: string
				/** @description search query */
				query?: string
				/** @description skip */
				skip?: number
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
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LostReasonsResponseSchema']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'create-lost-reason': {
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
				'application/json': components['schemas']['CreateLostReasonDto']
			}
		}
		responses: {
			/** @description Lost reason created */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateLostReasonResponseSchema']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'get-lost-reason-by-ID': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique identifier of the lost reason */
				lostReasonId: string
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
					'application/json': components['schemas']['LostReasonResponseSchema']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'update-lost-reason': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique identifier of the lost reason */
				lostReasonId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateLostReasonDto']
			}
		}
		responses: {
			/** @description Successful response. A name already used by another lost reason in the location is also answered with 200, with updated false and code LOST_REASON_DELETED_OR_DUPLICATE. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UpdateLostReasonResponseSchema']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'delete-lost-reason': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique identifier of the lost reason */
				lostReasonId: string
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
					'application/json': components['schemas']['DeleteLostReasonResponseSchema']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'get-pipelines': {
		parameters: {
			query: {
				/** @description Identifier of the location (sub-account) to retrieve pipelines for */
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
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetPipelinesSuccessfulResponseDto']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'create-pipeline': {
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
				'application/json': components['schemas']['CreatePipelineDto']
			}
		}
		responses: {
			/** @description Not returned: the API answers 201. Kept so clients generated from earlier docs keep working. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['PipelineSuccessfulResponseDto']
				}
			}
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['PipelineSuccessfulResponseDto']
				}
			}
			/** @description Bad Request. `code` is `PIPELINE_DUPLICATE_NAME` (with `meta.id`), `PIPELINE_DUPLICATE_STAGE_NAMES`, or `PIPELINE_DUPLICATE_EXTERNAL_OBJECT_ID` (with `meta.existingId`, `meta.pipelineName` and `meta.matchingField`). Unexpected errors return `{ success: false, message }`. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['PipelineBadRequestDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'get-pipeline': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description The unique identifier of the pipeline */
				pipelineId: string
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
					'application/json': components['schemas']['PipelineSuccessfulResponseDto']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Pipeline not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ResourceNotFoundDTO']
				}
			}
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'update-pipeline': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description The unique identifier of the pipeline */
				pipelineId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdatePipelineDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['PipelineSuccessfulResponseDto']
				}
			}
			/** @description Bad Request. `code` is `PIPELINE_DUPLICATE_NAME`, `PIPELINE_DUPLICATE_STAGE_NAMES`, or `PIPELINE_CANNOT_DELETE_ALL_STAGES`. Unexpected errors return `{ success: false, message }`. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['PipelineBadRequestDTO']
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
			/** @description Pipeline not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ResourceNotFoundDTO']
				}
			}
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'delete-pipeline': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description The unique identifier of the pipeline */
				pipelineId: string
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
					'application/json': components['schemas']['DeleteResponseSchema']
				}
			}
			/** @description Bad Request. Unexpected errors return `code: COMMON_SOMETHING_WENT_WRONG`. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['PipelineBadRequestDTO']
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
			/** @description Pipeline not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ResourceNotFoundDTO']
				}
			}
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'search-opportunity': {
		parameters: {
			query: {
				/** @description Filter by assigned user identifier */
				assigned_to?: string
				/** @description Campaign Id */
				campaignId?: string
				/** @description Contact Id */
				contact_id?: string
				/** @description Country code (ISO 3166-1 alpha-2) used to read a phone number in `q`. Not a filter. Defaults to US. */
				country?: string
				/** @description Start date: MM-DD-YYYY (optionally followed by HH:mm:ss) or epoch milliseconds */
				date?: string
				/** @description End date: MM-DD-YYYY (optionally followed by HH:mm:ss) or epoch milliseconds. A date without a time covers the whole day. */
				endDate?: string
				/** @description get Calender event in contact */
				getCalendarEvents?: boolean
				/** @description get Notes in contact */
				getNotes?: boolean
				/** @description get Tasks in contact */
				getTasks?: boolean
				/** @description Opportunity Id */
				id?: string
				/** @description Results per page, up to 100. 0 or absent means 20. */
				limit?: number
				/** @description Location Id */
				location_id: string
				/** @description Sort order by date added: `added_desc` (default) or `added_asc`. `desc` and `asc` are accepted as aliases. */
				order?: 'added_asc' | 'added_desc' | 'asc' | 'desc'
				/** @description Page number, starting at 1. Cannot be combined with `startAfter`. `page * limit` cannot exceed 10,000; use `startAfter` and `startAfterId` to read further. */
				page?: number
				/** @description Pipeline Id */
				pipeline_id?: string
				/** @description stage Id */
				pipeline_stage_id?: string
				/** @description Search query (max 75 characters) */
				q?: string
				/** @description Cursor timestamp (epoch ms) for pagination. */
				startAfter?: string
				/** @description Start After Id */
				startAfterId?: string
				/** @description Filter by opportunity status. `all` means no status filter, the same as leaving `status` out. (On POST `/opportunities/search`, `all` is not special: a `status` filter with `all` matches only opportunities stored with that value, so leave the status filter out to get every status.) */
				status?: 'open' | 'won' | 'lost' | 'abandoned' | 'all'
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
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['SearchSuccessfulResponseDto']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'search-opportunities-advanced': {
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
				'application/json': components['schemas']['OpportunitySearchBodyDTO']
			}
		}
		responses: {
			/** @description Not returned: the API answers 201. Kept so clients generated from earlier docs keep working. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['PostSearchSuccessfulResponseDto']
				}
			}
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['PostSearchSuccessfulResponseDto']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'get-smart-filters': {
		parameters: {
			query: {
				/** @description Filter by smart filter type */
				filterType: 'smartlist' | 'smarttag'
				/** @description Number of items to return per page */
				limit?: number
				/** @description Identifier of the location (sub-account) to fetch smart filters for */
				locationId: string
				/** @description Page number for pagination */
				page?: number
				/** @description Identifier of the pipeline to fetch smart filters for */
				pipelineId: string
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
		requestBody?: never
		responses: {
			/** @description Smart filters retrieved successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['SmartFiltersListResponseDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'create-smart-filter': {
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
				'application/json': components['schemas']['CreateSmartFilterDTO']
			}
		}
		responses: {
			/** @description Smart filter created successfully */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['SmartFilterResponseDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'get-smart-filter': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Smart filter ID */
				id: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Smart filter retrieved successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['SmartFilterResponseDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'update-smart-filter': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Smart filter ID */
				id: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateSmartFilterDTO']
			}
		}
		responses: {
			/** @description Smart filter updated successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['SmartFilterResponseDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'delete-smart-filter': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Smart filter ID */
				id: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Smart filter deleted successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DeleteSmartFilterResponseDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'restore-smart-filter': {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Smart filter ID */
				id: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Smart filter restored successfully */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['RestoreSmartFilterResponseDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'Upsert-opportunity': {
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
				'application/json': components['schemas']['UpsertOpportunityDto']
			}
		}
		responses: {
			/** @description Not returned: the API answers 201. Kept so clients generated from earlier docs keep working. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UpsertOpportunitySuccessfulResponseDto']
				}
			}
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UpsertOpportunitySuccessfulResponseDto']
				}
			}
			/** @description Bad Request. Unexpected errors inside the handler can also be returned as 400 with a `traceId`. */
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
			/** @description The sent `id` belongs to another location or is not accessible. An `id` that matches no opportunity creates a new one instead. */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ResourceNotFoundDTO']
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
			/** @description Too Many Requests: the rate limit for this app and location was exceeded. Retry after the burst window (`X-RateLimit-Interval-Milliseconds`) when `X-RateLimit-Remaining` is 0 or less, or after 00:00 UTC when `X-RateLimit-Daily-Remaining` is 0 or less. */
			429: {
				headers: {
					/** @description Requests left today (UTC); when 0 or less, retry after 00:00 UTC */
					'X-RateLimit-Daily-Remaining'?: number
					/** @description Milliseconds until the current daily window ends and X-RateLimit-Daily-Remaining returns to the full X-RateLimit-Limit-Daily. A duration, not a timestamp: add it to the time the response was received to get the reset time. One-second precision, so always a multiple of 1000. When no daily window is running yet, reports the full window, 86400000 (24 hours), and the window starts with that request */
					'X-RateLimit-Daily-Reset'?: number
					/** @description Length of the burst window in milliseconds; wait this long before retrying a burst-limited request */
					'X-RateLimit-Interval-Milliseconds'?: number
					/** @description Requests allowed per UTC calendar day; the count resets at 00:00 UTC */
					'X-RateLimit-Limit-Daily'?: number
					/** @description Requests allowed in the burst window */
					'X-RateLimit-Max'?: number
					/** @description Requests left in the current burst window; when 0 or less, retry after the window resets */
					'X-RateLimit-Remaining'?: number
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TooManyRequestsDTO']
				}
			}
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
			/** @description Unexpected error */
			default: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
}
