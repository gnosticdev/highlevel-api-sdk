export interface paths {
	'/contacts/': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Contacts
		 * @deprecated
		 * @description Get Contacts
		 *
		 *      **Note:** This API endpoint is deprecated. Please use the Search Contacts(contacts/search) endpoint instead.
		 */
		get: operations['get-contacts']
		put?: never
		/**
		 * Create Contact
		 * @description Create a new contact
		 *
		 *     `Idempotency-Key` is not supported. Retrying a request that timed out can create a duplicate contact. Before you retry, check whether the contact exists (for example with Get Duplicate Contact), or use Upsert Contact.
		 */
		post: operations['create-contact']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/{contactId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Contact
		 * @description Get Contact
		 *
		 *     The response includes a weak `ETag` header, but conditional requests are not supported. Do not rely on `If-None-Match` to return `304`: a full `200` response can be returned even when the contact has not changed.
		 */
		get: operations['get-contact']
		/**
		 * Update Contact
		 * @description Update a contact using contactId
		 *
		 *     Conditional updates are not supported: `If-Match` is ignored, so the update is applied even if the contact changed after you read it. Do not use the response `ETag` for concurrency control. If a request times out, get the contact again before you retry.
		 *
		 *     Update is a partial update. Only the fields you send change. Fields you leave out keep their current values.
		 *
		 *     - To remove a value, send `null`. This works for `firstName`, `lastName`, `email`, `phone`, `address1`, `city`, `state`, `postalCode`, `country`, `website`, `timezone`, `dateOfBirth`, `assignedTo` and `source`. To remove the name, send `firstName` and `lastName` as `null`; `name: null` leaves the name unchanged. An empty string does not remove a value. Depending on the field, it is ignored or rejected with 422.
		 *     - `tags` replaces all of the contact's tags. Send `[]` or `null` to remove every tag.
		 *     - `additionalEmails` and `additionalPhones` replace the stored lists. Send `[]` or `null` to empty them.
		 *     - In `customFields`, only the custom fields you list change. To clear one, send it with `value` set to `null` or an empty string.
		 *     - `dndSettings` changes only the channels you send. `dndSettings: null` is rejected with 400.
		 *     - If the contact has no country and the request does not set one, the location's country is saved on the contact, or the agency's country if the location has none.
		 */
		put: operations['update-contact']
		post?: never
		/**
		 * Delete Contact
		 * @description Deletes the specified contact. No request body is required.
		 *
		 *     The contact is soft deleted: it is marked as deleted rather than removed right away. After that, Get Contact, Update Contact and Delete Contact treat it as not found. Deleting a contact also starts a background cleanup of its related records, such as its opportunities. The API cannot restore a deleted contact.
		 *
		 *     Deleting a contact that is already deleted, or that does not exist, returns 404 on Version v4 and later, and 400 on earlier versions.
		 */
		delete: operations['delete-contact']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/{contactId}/appointments': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Appointments for Contact
		 * @description Get Appointments for Contact
		 */
		get: operations['get-appointments-for-contact']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/{contactId}/campaigns/{campaignId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Add Contact to Campaign
		 * @description Add contact to Campaign. No request body is needed.
		 */
		post: operations['add-contact-to-campaign']
		/**
		 * Remove Contact From Campaign
		 * @description Remove Contact From Campaign
		 */
		delete: operations['remove-contact-from-campaign']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/{contactId}/campaigns/removeAll': {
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
		 * Remove Contact From Every Campaign
		 * @deprecated
		 * @description Remove Contact From Every Campaign. Use DELETE /contacts/{contactId}/campaigns/remove-all with the `Version` header set to at least `v3` instead.
		 */
		delete: operations['remove-contact-from-every-campaign']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/{contactId}/followers': {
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
		 * @description Add Followers
		 */
		post: operations['add-followers-contact']
		/**
		 * Remove Followers
		 * @description Remove Followers
		 */
		delete: operations['remove-followers-contact']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/{contactId}/notes': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get All Notes
		 * @deprecated
		 * @description Get All Notes
		 */
		get: operations['get-all-notes']
		put?: never
		/**
		 * Create Note
		 * @deprecated
		 * @description Create Note
		 *
		 *     `Idempotency-Key` is not supported. Retrying a request that timed out can create a second note.
		 */
		post: operations['create-note']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/{contactId}/notes/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Note
		 * @deprecated
		 * @description Get Note
		 */
		get: operations['get-note']
		/**
		 * Update Note
		 * @deprecated
		 * @description Update Note
		 */
		put: operations['update-note']
		post?: never
		/**
		 * Delete Note
		 * @deprecated
		 * @description Delete Note
		 */
		delete: operations['delete-note']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/{contactId}/tags': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Add Tags
		 * @description Adds tags to a contact. Tags are trimmed, lower-cased and de-duplicated before they are saved. A tag that does not exist on the location yet is also created on the location. Tags the contact already has are ignored.
		 */
		post: operations['add-tags']
		/**
		 * Remove Tags
		 * @description Removes tags from a contact. Tags are lower-cased before they are matched against the contact. Tags the contact does not have are ignored.
		 */
		delete: operations['remove-tags']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/{contactId}/tasks': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get all Tasks
		 * @description Get all Tasks
		 */
		get: operations['get-all-tasks']
		put?: never
		/**
		 * Create Task
		 * @description Create Task
		 */
		post: operations['create-task']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/{contactId}/tasks/{taskId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Task
		 * @description Get Task
		 */
		get: operations['get-task']
		/**
		 * Update Task
		 * @description Update Task
		 */
		put: operations['update-task']
		post?: never
		/**
		 * Delete Task
		 * @description Removes the task's association with this contact; the task itself is kept. Pass `deleteTask=true` to delete the task entirely.
		 */
		delete: operations['delete-task']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/{contactId}/tasks/{taskId}/completed': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update Task Completed
		 * @description Update Task Completed
		 */
		put: operations['update-task-completed']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/{contactId}/workflow/{workflowId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Add Contact to Workflow
		 * @description Add Contact to Workflow
		 */
		post: operations['add-contact-to-workflow']
		/**
		 * Delete Contact from Workflow
		 * @description Delete Contact from Workflow
		 */
		delete: operations['delete-contact-from-workflow']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/bulk/business': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Add/Remove Contacts From Business
		 * @description Add/Remove Contacts From Business . Passing a `null` businessId will remove the businessId from the contacts
		 */
		post: operations['add-remove-contact-from-business']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/bulk/tags/update/{type}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Update Contacts Tags
		 * @description Allows you to update tags to multiple contacts at once, you can add or remove tags from the contacts.
		 *
		 *     **Action required:** Use this for all bulk tag updates. Other endpoints will no longer support bulk operation in v4; migrate before the release to avoid integration failures
		 */
		post: operations['create-association']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/business/{businessId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Contacts By BusinessId
		 * @description Returns the contacts in a location that are linked to a business. Results are sorted by contact name (A to Z), then by contact identifier.
		 *
		 *     - Page through results with `limit` and `skip`, or with `startAfter` for large result sets.
		 *     - `query`: Matches the start of the contact's name, company name, email or tag, or of the phone number when the value is a number.
		 *     - Users who can see only their assigned contacts get only contacts assigned to them or that they follow.
		 *     - Each contact includes `id`, `_id` (the same value as `id`), `firstName`, `lastName`, `email`, `phone`, `assignedTo` and `startAfter`. Other contact fields are not returned.
		 */
		get: operations['get-contacts-by-businessId']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/search': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Search Contacts
		 * @description Search contacts based on combinations of advanced filters.
		 */
		post: operations['search-contacts-advanced']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/search/count': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Count Contacts
		 * @description Count the contacts that match a search, without returning them. Takes the same `query` and `filters` as Search Contacts. Large counts can take up to 35 seconds. If the count does not finish in time, the response is `{ "count": null }`; retry the request.
		 */
		post: operations['count-contacts']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/search/duplicate': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Duplicate Contact
		 * @description Get Duplicate Contact.
		 *
		 *     If `Allow Duplicate Contact` is disabled under Settings, the global unique identifier will be used for searching the contact. If the setting is enabled, first priority for search is `email` and the second priority will be `phone`.
		 *
		 *     `email` and `phone` are matched against both the primary and the additional emails and phone numbers of each contact.
		 */
		get: operations['get-duplicate-contact']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/contacts/upsert': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Upsert Contact
		 * @description The Upsert API will adhere to the configuration defined under the “Allow Duplicate Contact” setting at the Location level. If the setting is configured to check both Email and Phone, the API will attempt to identify an existing contact based on the priority sequence specified in the setting, and will create or update the contact accordingly.
		 *
		 *     If two separate contacts already exist—one with the same email and another with the same phone—and an upsert request includes both the email and phone, the API will update the contact that matches the first field in the configured sequence, and ignore the second field to prevent duplication.
		 *
		 *     `Idempotency-Key` is not supported. Upsert matches an existing contact by email or phone as described above, so for requests that include an email or phone it is safer to retry than Create Contact. This does not apply when `createNewIfDuplicateAllowed` is set at a location that allows duplicates.
		 */
		post: operations['upsert-contact']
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
		AttributionSource: {
			/**
			 * @description Campaign name
			 * @example Summer Sale 2024
			 */
			campaign?: string | null
			/**
			 * @description Campaign Id
			 * @example 641c094001436dbc2081e642
			 */
			campaignId?: string | null
			/**
			 * @description DoubleClick click Id
			 * @example EAIaIQobChMIw
			 */
			dclid?: string | null
			/**
			 * @description Facebook click cookie (`_fbc`), in the form `fb.1.<creation time in milliseconds>.<fbclid>`
			 * @example fb.1.1674748390986.IwAR2F4-dbP0l7Mn1IawQQGCINEz7PYXQvwjNwB_qa2ofrHyiLjcbCRxTDMgk
			 */
			fbc?: string | null
			/**
			 * @description Facebook click identifier (the `fbclid` URL parameter)
			 * @example IwAR2F4-dbP0l7Mn1IawQQGCINEz7PYXQvwjNwB_qa2ofrHyiLjcbCRxTDMgk
			 */
			fbclid?: string | null
			/**
			 * @description Identifier of the Facebook Pixel or Conversions API event, used to deduplicate the same event sent from the browser and the server
			 * @example lead_1674748390986_8f3a2c
			 */
			fbEventId?: string | null
			/**
			 * @description Facebook browser cookie (`_fbp`), in the form `fb.1.<creation time in milliseconds>.<random number>`
			 * @example fb.1.1674748390986.1171287961
			 */
			fbp?: string | null
			/**
			 * @description Google click Id
			 * @example Cj0KCQjwnNyUBhCZARIsAI9AYlFtNnIcWcYGI0QINz_ZoFI5SSLRRugSoPZoiEu27IZBY1-MAIWmEaAo2VEALw_wcB
			 */
			gclid?: string | null
			/**
			 * @description IP address of the visitor
			 * @example 58.111.106.198
			 */
			ip?: string | null
			/**
			 * @description Attribution medium (e.g. survey, funnel)
			 * @example survey
			 */
			medium?: string | null
			/**
			 * @description Id of the attribution medium
			 * @example FglfHAn30PRwsZVyQlKp
			 */
			mediumId?: string | null
			/**
			 * @description Microsoft click Id
			 * @example MS!AzEREREDJKSJD
			 */
			msclikid?: string | null
			/**
			 * @description Referrer URL
			 * @example https://www.google.com
			 */
			referrer?: string | null
			/**
			 * @description Attribution source type
			 * @example Trigger Link
			 */
			url: string
			/**
			 * @description Browser user agent string
			 * @example Mozilla/5.0
			 */
			userAgent?: string | null
			/**
			 * @description UTM content parameter
			 * @example ad_variation_1
			 */
			utmContent?: string | null
			/**
			 * @description UTM medium parameter
			 * @example cpc
			 */
			utmMedium?: string | null
			/**
			 * @description UTM source parameter
			 * @example google
			 */
			utmSource?: string | null
		}
		BadRequestDTO: {
			/** @example Bad Request */
			message?: string
			/** @example 400 */
			statusCode?: number
		}
		BusinessContactDto: {
			/**
			 * @description Unique identifier of the contact, the same value as `id`. Kept for compatibility; use `id`.
			 * @example xurJiljRhcxpwRYXbxUU
			 */
			_id?: string
			/**
			 * @description Identifier of the user the contact is assigned to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			assignedTo?: string
			/**
			 * @description Email address of the contact
			 * @example eleanor@example.com
			 */
			email?: string
			/**
			 * @description First name of the contact
			 * @example Eleanor
			 */
			firstName?: string
			/**
			 * @description Unique identifier of the contact
			 * @example xurJiljRhcxpwRYXbxUU
			 */
			id?: string
			/**
			 * @description Last name of the contact
			 * @example Sakai
			 */
			lastName?: string
			/**
			 * @description Phone number of the contact
			 * @example +14155550123
			 */
			phone?: string
			/**
			 * @description Sort values of this contact: its indexed name and its contact identifier. Send the last contact's value as `startAfter` to get the next page.
			 * @example [
			 *       "eleanor sakai",
			 *       "xurJiljRhcxpwRYXbxUU"
			 *     ]
			 */
			startAfter?: string[]
		}
		CheckboxField: {
			/**
			 * @deprecated
			 * @description Deprecated. Use `fieldValue` instead.
			 * @example [
			 *       "test",
			 *       "test2"
			 *     ]
			 */
			field_value?: string[]
			/**
			 * @description Array of selected checkbox values for the custom field (preferred format).
			 * @example [
			 *       "test",
			 *       "test2"
			 *     ]
			 */
			fieldValue?: string[]
			/**
			 * @description Identifier of the custom field. Send `id` or `key`; when both are sent, `id` is used. On API version v4 and later an entry with neither returns 422; earlier versions skip that entry.
			 * @example 6dvNaf7VhkQ9snc5vnjJ
			 */
			id?: string
			/**
			 * @description Key of the custom field (its `fieldKey`), used when `id` is not sent. Send `id` or `key`; when both are sent, `id` is used.
			 * @example my_custom_field
			 */
			key?: string
		}
		Contact: {
			/**
			 * @description Additional email addresses of the contact
			 * @example [
			 *       {
			 *         "email": "john@example.com"
			 *       },
			 *       {
			 *         "email": "jane@example.com"
			 *       }
			 *     ]
			 */
			additionalEmails?: components['schemas']['ContactAdditionalEmail'][]
			/**
			 * @description Additional phone numbers of the contact
			 * @example [
			 *       {
			 *         "phone": "123456789",
			 *         "phoneLabel": "Home"
			 *       },
			 *       {
			 *         "phone": "987654321",
			 *         "phoneLabel": "Work"
			 *       }
			 *     ]
			 */
			additionalPhones?: components['schemas']['ContactAdditionalPhone'][]
			/**
			 * @description Street address of the contact
			 * @example 123 Main Street
			 */
			address?: string
			/**
			 * @description User Id assigned to the contact
			 * @example 182goXVW3lIExEQPOnd3
			 */
			assignedTo?: string
			/**
			 * @description First-touch attribution source details for the contact
			 * @example {
			 *       "sessionSource": "Paid Search",
			 *       "medium": "form",
			 *       "campaign": "Summer Sale",
			 *       "referrer": "https://www.google.com"
			 *     }
			 */
			attributionSource?: {
				/**
				 * @description Ad group Id
				 * @example adg_321
				 */
				adGroupId?: string
				/**
				 * @description Ad Id
				 * @example ad_456
				 */
				adId?: string
				/**
				 * @description Ad name
				 * @example summer_sale_banner
				 */
				adName?: string
				/**
				 * @description Ad platform the contact came from
				 * @example google_ads
				 */
				adSource?: string
				/**
				 * @description Campaign name
				 * @example Summer Sale
				 */
				campaign?: string
				/**
				 * @description Campaign Id
				 * @example cmp_789
				 */
				campaignId?: string
				/**
				 * @description Facebook click cookie (`_fbc`)
				 * @example fb.1.123.456
				 */
				fbc?: string
				/**
				 * @description Facebook click identifier (the `fbclid` URL parameter)
				 * @example IwAR2F4-dbP0l7Mn1IawQQ
				 */
				fbclid?: string
				/**
				 * @description Facebook browser cookie (`_fbp`)
				 * @example fb.1.789.321
				 */
				fbp?: string
				/**
				 * @description Google Analytics client Id
				 * @example 12345.67890
				 */
				gaClientId?: string
				/**
				 * @description Google click identifier for web-to-app measurement on iOS (the `gbraid` URL parameter)
				 * @example gbraid_sample_123
				 */
				gbraid?: string
				/**
				 * @description Google click identifier (the `gclid` URL parameter)
				 * @example EAIaIQobChMI12
				 */
				gclid?: string
				/**
				 * @description IP address of the visitor
				 * @example 192.0.2.10
				 */
				ip?: string
				/**
				 * @description Medium through which the contact came in, for example `form`, `survey`, `calendar`, `chat_widget`, `csv_import`, `manual`, `api`, `facebook`, `instagram` or `automation`
				 * @example form
				 */
				medium?: string
				/**
				 * @description Id of the attribution medium, for example the id of the form, survey or workflow
				 * @example 5DP41231LkQsiKESj6rh
				 */
				mediumId?: string
				/**
				 * @description Referrer URL
				 * @example https://example.com
				 */
				referrer?: string
				/**
				 * @description Source type of the session that brought the contact, for example `Paid Search`, `Organic Search`, `Direct traffic` or `Referral`
				 * @example Paid Search
				 */
				sessionSource?: string
				/**
				 * @description Full page URL where the contact was attributed, with its query string when the visit had one
				 * @example https://example.com/pricing?utm_source=google
				 */
				url?: string
				/**
				 * @description User agent of the visitor's browser
				 * @example Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)
				 */
				userAgent?: string
				/**
				 * @description UTM content parameter
				 * @example banner_1
				 */
				utmContent?: string
				/**
				 * @description UTM keyword parameter
				 * @example crm platform
				 */
				utmKeyword?: string
				/**
				 * @description UTM match type parameter
				 * @example b
				 */
				utmMatchtype?: string
				/**
				 * @description UTM medium parameter
				 * @example cpc
				 */
				utmMedium?: string
				/**
				 * @description UTM source parameter
				 * @example google
				 */
				utmSource?: string
				/**
				 * @description UTM term parameter
				 * @example crm+tool
				 */
				utmTerm?: string
				/**
				 * @description Google click identifier for app-to-web measurement on iOS (the `wbraid` URL parameter)
				 * @example wbraid_sample_456
				 */
				wbraid?: string
			}
			/**
			 * @description Business Id the contact is associated with
			 * @example 282goXVW3lIExEQPOnd3
			 */
			businessId?: string
			/**
			 * @description Business name associated with the contact
			 * @example Acme Corporation
			 */
			businessName?: string
			/**
			 * @description City of the contact
			 * @example New York
			 */
			city?: string
			/**
			 * @description Company name of the contact
			 * @example XYZ Corp
			 */
			companyName?: string
			/**
			 * @description Full name of the contact
			 * @example john doe
			 */
			contactName?: string
			/**
			 * @description Country of the contact
			 * @example United States
			 */
			country?: string
			/**
			 * @description List of custom field values for the contact
			 * @example [
			 *       {
			 *         "id": "6dvNaf7VhkQ9snc5vnjJ"
			 *       }
			 *     ]
			 */
			customFields?: components['schemas']['CustomFieldSchema'][]
			/**
			 * @description Date and time the contact was added (ISO 8601)
			 * @example 2024-06-06T18:54:57.221Z
			 */
			dateAdded?: string
			/**
			 * @description Date of birth of the contact (ISO 8601)
			 * @example 1990-01-01
			 */
			dateOfBirth?: string
			/**
			 * @description Date and time the contact was last updated (ISO 8601)
			 * @example 2024-06-06T18:54:57.221Z
			 */
			dateUpdated?: string
			/**
			 * @description Global Do Not Disturb switch for all channels; always returned, `false` when never set, and when `true` every channel is blocked irrespective of current `dndSettings`
			 * @example false
			 */
			dnd?: boolean
			/**
			 * @description Per-channel DND settings, keyed by channel (`Call`, `Email`, `SMS`, `WhatsApp`, `GMB`, `FB`, `RCS`) on every Version, each with `status`, `message` and `code`; an empty object when never set, and a missing channel means `inactive`
			 * @example {
			 *       "Call": {
			 *         "status": "active",
			 *         "message": "Do not call"
			 *       },
			 *       "Email": {
			 *         "status": "inactive"
			 *       }
			 *     }
			 */
			dndSettings?: Record<string, never>
			/**
			 * @description Email address of the contact
			 * @example john@example.com
			 */
			email?: string
			/**
			 * @description First name of the contact
			 * @example john
			 */
			firstName?: string
			/**
			 * @description Lowercase version of the contact first name
			 * @example john
			 */
			firstNameLowerCase?: string
			/**
			 * @description List of user Ids following this contact
			 * @example [
			 *       "682goXVW3lIExEQPOnd3",
			 *       "582goXVW3lIExEQPOnd3"
			 *     ]
			 */
			followers?: string[]
			/**
			 * @description Unique identifier of the contact
			 * @example 102goXVW3lIExEQPOnd3
			 */
			id?: string
			/**
			 * @description Do Not Disturb for inbound communication from the contact, independent of `dnd` and `dndSettings`; an empty object when never set, and when `all` is `active` inbound calls and SMS from the contact are blocked
			 * @example {
			 *       "all": {
			 *         "status": "active",
			 *         "message": "Do not contact me"
			 *       }
			 *     }
			 */
			inboundDndSettings?: Record<string, never>
			/**
			 * @description Date and time of the last conversation activity on the contact (ISO 8601)
			 * @example 2024-06-06T18:54:57.221Z
			 */
			lastActivity?: string
			/**
			 * @description Last-touch attribution source details for the contact
			 * @example {
			 *       "sessionSource": "Organic Search",
			 *       "medium": "survey",
			 *       "referrer": "https://www.google.com"
			 *     }
			 */
			lastAttributionSource?: {
				/**
				 * @description Ad group Id
				 * @example adg_321
				 */
				adGroupId?: string
				/**
				 * @description Ad Id
				 * @example ad_456
				 */
				adId?: string
				/**
				 * @description Ad name
				 * @example summer_sale_banner
				 */
				adName?: string
				/**
				 * @description Ad platform the contact came from
				 * @example google_ads
				 */
				adSource?: string
				/**
				 * @description Campaign name
				 * @example Summer Sale
				 */
				campaign?: string
				/**
				 * @description Campaign Id
				 * @example cmp_789
				 */
				campaignId?: string
				/**
				 * @description Facebook click cookie (`_fbc`)
				 * @example fb.1.123.456
				 */
				fbc?: string
				/**
				 * @description Facebook click identifier (the `fbclid` URL parameter)
				 * @example IwAR2F4-dbP0l7Mn1IawQQ
				 */
				fbclid?: string
				/**
				 * @description Facebook browser cookie (`_fbp`)
				 * @example fb.1.789.321
				 */
				fbp?: string
				/**
				 * @description Google Analytics client Id
				 * @example 12345.67890
				 */
				gaClientId?: string
				/**
				 * @description Google click identifier for web-to-app measurement on iOS (the `gbraid` URL parameter)
				 * @example gbraid_sample_123
				 */
				gbraid?: string
				/**
				 * @description Google click identifier (the `gclid` URL parameter)
				 * @example EAIaIQobChMI12
				 */
				gclid?: string
				/**
				 * @description IP address of the visitor
				 * @example 192.0.2.10
				 */
				ip?: string
				/**
				 * @description Medium through which the contact came in, for example `form`, `survey`, `calendar`, `chat_widget`, `csv_import`, `manual`, `api`, `facebook`, `instagram` or `automation`
				 * @example form
				 */
				medium?: string
				/**
				 * @description Id of the attribution medium, for example the id of the form, survey or workflow
				 * @example 5DP41231LkQsiKESj6rh
				 */
				mediumId?: string
				/**
				 * @description Referrer URL
				 * @example https://example.com
				 */
				referrer?: string
				/**
				 * @description Source type of the session that brought the contact, for example `Paid Search`, `Organic Search`, `Direct traffic` or `Referral`
				 * @example Paid Search
				 */
				sessionSource?: string
				/**
				 * @description Full page URL where the contact was attributed, with its query string when the visit had one
				 * @example https://example.com/pricing?utm_source=google
				 */
				url?: string
				/**
				 * @description User agent of the visitor's browser
				 * @example Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)
				 */
				userAgent?: string
				/**
				 * @description UTM content parameter
				 * @example banner_1
				 */
				utmContent?: string
				/**
				 * @description UTM keyword parameter
				 * @example crm platform
				 */
				utmKeyword?: string
				/**
				 * @description UTM match type parameter
				 * @example b
				 */
				utmMatchtype?: string
				/**
				 * @description UTM medium parameter
				 * @example cpc
				 */
				utmMedium?: string
				/**
				 * @description UTM source parameter
				 * @example google
				 */
				utmSource?: string
				/**
				 * @description UTM term parameter
				 * @example crm+tool
				 */
				utmTerm?: string
				/**
				 * @description Google click identifier for app-to-web measurement on iOS (the `wbraid` URL parameter)
				 * @example wbraid_sample_456
				 */
				wbraid?: string
			}
			/**
			 * @description Last name of the contact
			 * @example doe
			 */
			lastName?: string
			/**
			 * @description Lowercase version of the contact last name
			 * @example doe
			 */
			lastNameLowerCase?: string
			/**
			 * @description Location Id the contact belongs to
			 * @example 502goXVW3lIExEQPOnd3
			 */
			locationId?: string
			/**
			 * @description List of opportunities associated with the contact, each with `id`, `pipeline_id`, `pipeline_stage_id`, `monetary_value` and `status`
			 * @example [
			 *       {
			 *         "id": "1a2b3c4d5e6f7g8h9i0j",
			 *         "pipeline_id": "pipeline123",
			 *         "pipeline_stage_id": "stage456",
			 *         "monetary_value": 10000,
			 *         "status": "open"
			 *       }
			 *     ]
			 */
			opportunities?: Record<string, never>[]
			/**
			 * @description Phone number of the contact
			 * @example +14155550123
			 */
			phone?: string
			/**
			 * @description Label for the phone number type
			 * @example Mobile
			 */
			phoneLabel?: string
			/**
			 * @description Postal code of the contact
			 * @example 12345
			 */
			postalCode?: string
			/**
			 * @description Cursor values for Elasticsearch search-after pagination
			 * @example [
			 *       1234,
			 *       "102goXVW3lIExEQPOnd3"
			 *     ]
			 */
			searchAfter?: (string | number)[]
			/**
			 * @description Source from which the contact was created
			 * @example Website
			 */
			source?: string
			/**
			 * @description State of the contact
			 * @example California
			 */
			state?: string
			/**
			 * @description List of tags associated with the contact
			 * @example [
			 *       "tag-1",
			 *       "tag-2"
			 *     ]
			 */
			tags?: string[]
			/**
			 * @description Timezone of the contact (IANA time zone name)
			 * @example Asia/Kolkata
			 */
			timezone?: string
			/**
			 * @description Contact type classification
			 * @example lead
			 */
			type?: string
			/**
			 * @description Whether the contact email is valid
			 * @example true
			 */
			validEmail?: boolean
			/**
			 * @description Website URL of the contact
			 * @example https://www.tesla.com
			 */
			website?: string
		}
		ContactAdditionalEmail: {
			/**
			 * @description Additional email address
			 * @example john.alt@example.com
			 */
			email?: string
		}
		ContactAdditionalPhone: {
			/**
			 * @description Additional phone number
			 * @example +15551234567
			 */
			phone?: string
			/**
			 * @description Label for the additional phone (e.g. Home, Work)
			 * @example Home
			 */
			phoneLabel?: string
		}
		ContactsAdditionalEmailsPayloadDto: {
			/**
			 * @description Additional Email
			 * @example rosan@deos.com
			 */
			email: string
		}
		ContactsAdditionalPhonesPayloadDto: {
			/**
			 * @description Additional phone number of the contact
			 * @example +14155550124
			 */
			phone: string
			/**
			 * @description Label
			 * @example Mobile
			 * @enum {string}
			 */
			phoneLabel?: 'Home' | 'Work' | 'Mobile' | 'Landline'
		}
		ContactsAddtionalEmailsResponseDto: {
			/**
			 * @description Additional Email
			 * @example rosan@deos.com
			 */
			email: string
		}
		ContactsBulkUpateResponse: {
			/**
			 * @description List of contact Ids that were updated
			 * @example [
			 *       "pOC0uJ97VYOKH2m3fkMD"
			 *     ]
			 */
			ids: string[]
			/**
			 * @description Whether the bulk update was successful
			 * @example true
			 */
			success: boolean
		}
		ContactsBusinessUpdate: {
			/**
			 * @description Business Id to assign to contacts. Pass null to remove business association.
			 * @example 63b7ec34ea409a9a8bd2a4ff
			 */
			businessId: string | null
			/**
			 * @description List of contact Ids to update (maximum 50)
			 * @example [
			 *       "IDqvFHGColiyK6jiatuz",
			 *       "pOC0uJ97VYOKH2m3fkMD"
			 *     ]
			 */
			ids: string[]
			/**
			 * @description Location Id
			 * @example PX8m5VwxEbcpFlzYEPVG
			 */
			locationId: string
		}
		ContactsByIdSuccessfulResponseDto: {
			/**
			 * @description Contact details
			 * @example {
			 *       "id": "seD4PfOuKoVMLkEZqohJ",
			 *       "name": "rubika deo",
			 *       "firstName": "rubika",
			 *       "lastName": "Deo",
			 *       "email": "rubika@deos.com",
			 *       "phone": "+18832327657",
			 *       "locationId": "ve9EPM428h8vShlRW1KT"
			 *     }
			 */
			contact: components['schemas']['GetContectByIdSchema']
		}
		ContactsSearchSuccessfulResponseDto: {
			/**
			 * @description Contacts linked to the business for this page, sorted by name.
			 * @example [
			 *       {
			 *         "id": "xurJiljRhcxpwRYXbxUU",
			 *         "_id": "xurJiljRhcxpwRYXbxUU",
			 *         "firstName": "Eleanor",
			 *         "lastName": "Sakai",
			 *         "email": "eleanor@example.com",
			 *         "phone": "+14155550123",
			 *         "assignedTo": "ve9EPM428h8vShlRW1KT",
			 *         "startAfter": [
			 *           "eleanor sakai",
			 *           "xurJiljRhcxpwRYXbxUU"
			 *         ]
			 *       }
			 *     ]
			 */
			contacts?: components['schemas']['BusinessContactDto'][]
			/**
			 * @description Total number of contacts that match the request across all pages, not the number of contacts in this page. Not returned by default.
			 * @example 10
			 */
			count?: number
		}
		ContactsWorkflowSuccessfulResponseDto: {
			/**
			 * @deprecated
			 * @description Legacy misspelling of `succeeded`. Deprecated; use `succeeded`.
			 * @example true
			 */
			succeded?: boolean
			/**
			 * @description Whether the workflow operation was successful
			 * @example true
			 */
			succeeded?: boolean
		}
		CreateAddFollowersSuccessfulResponseDto: {
			/**
			 * @description Current followers after the operation
			 * @example [
			 *       "sx6wyHhbFdRXh302Lunr",
			 *       "sx6wyHhbFdRXh302LLss"
			 *     ]
			 */
			followers?: string[]
			/**
			 * @description Followers that were added
			 * @example [
			 *       "Mx6wyHhbFdRXh302Luer",
			 *       "Ka6wyHhbFdRXh302LLsAm"
			 *     ]
			 */
			followersAdded?: string[]
		}
		CreateAddTagSuccessfulResponseDto: {
			/**
			 * @description All tags on the contact after the operation
			 * @example [
			 *       "vip",
			 *       "newsletter"
			 *     ]
			 */
			tags: string[]
			/**
			 * @description Tags from the request that were not on the contact and were added by this request. Tags the contact already had are left out, so this is empty when nothing changed.
			 * @example [
			 *       "newsletter"
			 *     ]
			 */
			tagsAdded: string[]
		}
		CreateContactDto: {
			/**
			 * @description ⚠️ Always send the primary together with the additionals (email with additionalEmails).
			 *
			 *     Array of { email }, maximum 10. `email` stays the contact's primary email. Additional values are extra addresses on the same contact.
			 *
			 *     If the location has uniqueness check enabled on email and any email you send (primary or additional) already belongs to another contact, the request fails with BadRequest (400) and nothing is saved.
			 * @example [
			 *       {
			 *         "email": "rosan@deos.com"
			 *       }
			 *     ]
			 */
			additionalEmails?: components['schemas']['ContactsAdditionalEmailsPayloadDto'][]
			/**
			 * @description ⚠️ Always send the primary together with the additionals (phone with additionalPhones).
			 *
			 *     Array of { phone, phoneLabel? }, maximum 10. `phoneLabel` is one of Home, Work, Mobile, Landline. `phone` stays the contact's primary phone. Additional values are extra numbers on the same contact.
			 *
			 *     If the location has uniqueness check enabled on phone and any phone number you send (primary or additional) already belongs to another contact, the request fails with BadRequest (400) and nothing is saved.
			 * @example [
			 *       {
			 *         "phone": "+18832327657",
			 *         "phoneLabel": "Mobile"
			 *       }
			 *     ]
			 */
			additionalPhones?: components['schemas']['ContactsAdditionalPhonesPayloadDto'][]
			/**
			 * @description Street address of the contact
			 * @example 3535 1st St N
			 */
			address1?: string | null
			/**
			 * @description User's Id
			 * @example y0BeYjuRIlDwsDcOHOJo
			 */
			assignedTo?: string
			/**
			 * @description City of the contact
			 * @example Dolomite
			 */
			city?: string | null
			/**
			 * @description Company name of the contact
			 * @example DGS VolMAX
			 */
			companyName?: string | null
			/**
			 * @description Country of the contact, as an ISO 3166-1 alpha-2 code, for example `US` or `GB`. The code is not case-sensitive, and the English country name (or `UK`) is also accepted. Either way, the upper-case code is saved. An empty string, or any other value, is rejected with 422. A phone number sent without a country code is read as a number in this country. When a contact is created without a country, the location's country is saved, or the agency's country if the location has none.
			 * @example US
			 */
			country?: string | null
			/**
			 * @description List of custom field values to assign to the contact
			 * @example [
			 *       {
			 *         "id": "6dvNaf7VhkQ9snc5vnjJ",
			 *         "key": "my_custom_field",
			 *         "fieldValue": "My Text"
			 *       }
			 *     ]
			 */
			customFields?: (
				| components['schemas']['TextField']
				| components['schemas']['LargeTextField']
				| components['schemas']['SingleSelectField']
				| components['schemas']['RadioField']
				| components['schemas']['NumericField']
				| components['schemas']['MonetoryField']
				| components['schemas']['CheckboxField']
				| components['schemas']['MultiSelectField']
				| components['schemas']['FileField']
			)[]
			/**
			 * @description The birth date of the contact. Supported formats: YYYY/MM/DD, MM/DD/YYYY, YYYY-MM-DD, MM-DD-YYYY, YYYY.MM.DD, MM.DD.YYYY, YYYY_MM_DD, MM_DD_YYYY
			 * @example 1990-09-25
			 */
			dateOfBirth?: string | null
			/**
			 * @description Global Do Not Disturb switch for all channels; `true` blocks every channel irrespective of current `dndSettings`, and it does not add or change any `dndSettings` entry
			 * @example true
			 */
			dnd?: boolean
			/**
			 * @description Per-channel DND settings, independent of the global `dnd` switch; channel keys are `Call`, `Email`, `SMS`, `WhatsApp`, `GMB` and `FB` on this Version, and lowercase keys are rejected with 422.
			 *
			 *     Channels you leave out keep their current status. The `permanent` status is normally set by the platform, for example after an SMS opt-out. Through this API:
			 *
			 *     - Create Contact, and Upsert when it creates a contact, reject `permanent` on any channel with 401.
			 *     - Update Contact, and Upsert when it updates a contact, can set `Email` to `permanent` and can change a `permanent` `Email` back to `active` or `inactive`.
			 *     - Changing `SMS` or `WhatsApp` to or from `permanent` returns 401. Changing `Call`, `GMB` or `FB` to or from `permanent` returns 400.
			 *     - Sending `permanent` for a channel that is already `permanent` is accepted. The status stays `permanent`, and the `message` and `code` of the channel are replaced with the values you send.
			 * @example {
			 *       "Call": {
			 *         "status": "active",
			 *         "message": "Do not call"
			 *       },
			 *       "Email": {
			 *         "status": "inactive"
			 *       }
			 *     }
			 */
			dndSettings?: components['schemas']['DndSettingsSchema']
			/**
			 * @description Email address of the contact
			 * @example rosan@deos.com
			 */
			email?: string | null
			/**
			 * @description First name of the contact
			 * @example Rosan
			 */
			firstName?: string | null
			/**
			 * @deprecated
			 * @description Gender of the contact. Before v4, Create, Update and Upsert accept it, and the contact returned by Get, lookup, duplicate search and the write responses includes it; Search results do not. Deprecated: from v4 on it is neither accepted nor returned, so store gender in a contact custom field instead.
			 * @example male
			 */
			gender?: string
			/**
			 * @description Do Not Disturb for inbound communication from the contact, independent of `dnd` and `dndSettings`; only the `all` key is accepted, with status `active` or `inactive`, and any other key is rejected with 422
			 * @example {
			 *       "all": {
			 *         "status": "active",
			 *         "message": "Do not contact me"
			 *       }
			 *     }
			 */
			inboundDndSettings?: components['schemas']['InboundDndSettingsSchema']
			/**
			 * @description Last name of the contact
			 * @example Deo
			 */
			lastName?: string | null
			/**
			 * @description Location Id the contact should be created under
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Full name of the contact
			 * @example Rosan Deo
			 */
			name?: string | null
			/**
			 * @description Phone number of the contact.
			 *
			 *     Phone numbers in `phone` and `additionalPhones` are saved in E.164 format, for example `+14155550123`. Send E.164 when you can. A number without a country code is read as a number in the `country` you send. If you do not send `country`, the contact's saved country is used on update, then the location's country, then US. Spaces, dashes and brackets are removed.
			 * @example +14155550123
			 */
			phone?: string | null
			/**
			 * @description Postal code of the contact. A number is saved as a string. On update, send `null` to remove it. An empty string leaves it unchanged.
			 * @example 35061
			 */
			postalCode?: string | null
			/**
			 * @description Source from which the contact was created
			 * @example public api
			 */
			source?: string
			/**
			 * @description State of the contact
			 * @example AL
			 */
			state?: string | null
			/**
			 * @description List of tags to assign to the contact
			 * @example [
			 *       "nisi sint commodo amet",
			 *       "consequat"
			 *     ]
			 */
			tags?: string[]
			/**
			 * @description Timezone of the contact
			 * @example America/Chihuahua
			 */
			timezone?: string | null
			/**
			 * @description Contact type. One of the options of the location's Contact Type field (`lead` and `customer` by default), matched by option value or option name, ignoring case. When it is not sent, or matches no option, the contact gets the first option.
			 * @example lead
			 */
			type?: string
			/**
			 * @description Website URL of the contact
			 * @example https://www.tesla.com
			 */
			website?: string | null
		}
		CreateContactSchema: {
			/**
			 * @description Additional emails associated with the contact
			 * @example [
			 *       {
			 *         "email": "rosan@deos.com"
			 *       }
			 *     ]
			 */
			additionalEmails?: components['schemas']['ContactsAddtionalEmailsResponseDto'][]
			/**
			 * @description Additional phone numbers associated with the contact
			 * @example [
			 *       {
			 *         "phone": "+18832327657",
			 *         "phoneLabel": "Mobile"
			 *       }
			 *     ]
			 */
			additionalPhones?: components['schemas']['ContactsAdditionalPhonesPayloadDto'][]
			/**
			 * @description Street address of the contact
			 * @example 3535 1st St N
			 */
			address1?: string
			/**
			 * @description User's Id
			 * @example y0BeYjuRIlDwsDcOHOJo
			 */
			assignedTo?: string
			/**
			 * @description Birth day of the contact (1-31)
			 * @example 25
			 */
			birthDay?: number
			/**
			 * @description Birth month of the contact (1-12)
			 * @example 8
			 */
			birthMonth?: number
			/**
			 * @description Whether the contact email has bounced
			 * @example false
			 */
			bounceEmail?: boolean
			/**
			 * @description Business Id the contact is associated with
			 * @example 641c094001436dbc2081e642
			 */
			businessId?: string
			/**
			 * @description City of the contact
			 * @example Birmingham
			 */
			city?: string
			/**
			 * @description Company name of the contact
			 * @example DGS VolMAX
			 */
			companyName?: string
			/**
			 * @description Country of the contact, as an ISO 3166-1 alpha-2 code, for example `US`.
			 * @example US
			 */
			country?: string
			/** @description Custom field values of the contact. Always returned; an empty array when the contact has no custom field values. */
			customFields: components['schemas']['CustomFieldSchema'][]
			/**
			 * @description Date and time the contact was added (ISO 8601)
			 * @example 2021-08-31T09:59:41.937Z
			 */
			dateAdded: string
			/**
			 * @description Date of birth of the contact (ISO 8601 format)
			 * @example 1990-09-25T00:00:00.000Z
			 */
			dateOfBirth?: string
			/**
			 * @description Date and time the contact was last updated (ISO 8601)
			 * @example 2021-08-31T09:59:41.937Z
			 */
			dateUpdated: string
			/**
			 * @description Whether the contact has been deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Global Do Not Disturb switch for all channels; omitted when never set (treat as `false`), and when `true` every channel is blocked irrespective of current `dndSettings`
			 * @example true
			 */
			dnd?: boolean
			/**
			 * @description Per-channel DND settings; the object or a channel is omitted when never set (treat as `inactive`), and a channel is blocked when its status is `active` or `permanent`, or when `dnd` is `true`
			 * @example {
			 *       "Call": {
			 *         "status": "active",
			 *         "message": "Do not call"
			 *       },
			 *       "Email": {
			 *         "status": "inactive"
			 *       }
			 *     }
			 */
			dndSettings?: components['schemas']['DndSettingsSchema']
			/**
			 * @description Email address of the contact
			 * @example rubika@deos.com
			 */
			email?: string
			/**
			 * @description Lowercase version of the contact email
			 * @example rubika@deos.com
			 */
			emailLowerCase?: string
			/**
			 * @description First name of the contact
			 * @example rubika
			 */
			firstName?: string
			/**
			 * @description Lowercase version of the contact first name
			 * @example rubika
			 */
			firstNameLowerCase?: string
			/**
			 * @description Lowercase version of the contact full name
			 * @example rubika deo
			 */
			fullNameLowerCase?: string
			/**
			 * @deprecated
			 * @description Gender of the contact. Before v4, Create, Update and Upsert accept it, and the contact returned by Get, lookup, duplicate search and the write responses includes it; Search results do not. Deprecated: from v4 on it is neither accepted nor returned, so store gender in a contact custom field instead.
			 * @example male
			 */
			gender?: string
			/**
			 * @description Unique identifier of the contact
			 * @example seD4PfOuKoVMLkEZqohJ
			 */
			id: string
			/**
			 * @description Last name of the contact
			 * @example Deo
			 */
			lastName?: string
			/**
			 * @description Lowercase version of the contact last name
			 * @example deo
			 */
			lastNameLowerCase?: string
			/**
			 * @description Timestamp of the last session activity (ISO 8601)
			 * @example 2021-07-16T11:39:30.564Z
			 */
			lastSessionActivityAt?: string
			/**
			 * @description Identifier of the location the contact belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description List of offer Ids associated with the contact
			 * @example []
			 */
			offers?: string[]
			/**
			 * @description Phone number of the contact
			 * @example +18832327657
			 */
			phone?: string
			/**
			 * @description Postal code of the contact
			 * @example 35061
			 */
			postalCode?: string
			/**
			 * @description List of product Ids associated with the contact
			 * @example []
			 */
			products?: string[]
			/**
			 * @description Source from which the contact was created
			 * @example public api
			 */
			source?: string
			/**
			 * @description State of the contact
			 * @example AL
			 */
			state?: string
			/**
			 * @description List of tags associated with the contact
			 * @example [
			 *       "nisi sint commodo amet",
			 *       "consequat"
			 *     ]
			 */
			tags?: string[]
			/**
			 * @description Contact type classification if absent then default will be the first value available under contact type options
			 * @example lead
			 */
			type?: string
			/**
			 * @description Whether the contact has unsubscribed from email
			 * @example false
			 */
			unsubscribeEmail?: boolean
			/**
			 * @description Website URL of the contact
			 * @example https://www.tesla.com
			 */
			website?: string
		}
		CreateContactsSuccessfulResponseDto: {
			/**
			 * @description The newly created contact
			 * @example {
			 *       "id": "seD4PfOuKoVMLkEZqohJ",
			 *       "firstName": "Rosan",
			 *       "lastName": "Deo",
			 *       "email": "rosan@deos.com",
			 *       "locationId": "ve9EPM428h8vShlRW1KT",
			 *       "dateAdded": "2021-08-31T09:59:41.937Z"
			 *     }
			 */
			contact: components['schemas']['CreateContactSchema']
		}
		CreateDeleteCantactsCampaignsSuccessfulResponseDto: {
			/**
			 * @deprecated
			 * @description Legacy misspelling of `succeeded`. Deprecated; use `succeeded`.
			 * @example true
			 */
			succeded?: boolean
			/**
			 * @description Whether the campaign operation was successful
			 * @example true
			 */
			succeeded?: boolean
		}
		CreateDeleteTagSuccessfulResponseDto: {
			/**
			 * @description Tags left on the contact after the operation
			 * @example [
			 *       "vip"
			 *     ]
			 */
			tags: string[]
			/**
			 * @description Tags from the request that were on the contact and were removed by this request. Tags that were not on the contact are left out, so this is empty when nothing changed. The tags stay on the location.
			 * @example [
			 *       "newsletter"
			 *     ]
			 */
			tagsRemoved: string[]
		}
		CreateTaskParams: {
			/**
			 * @description User Id to whom the task is assigned
			 * @example hxHGVRb1YJUscrCB8eXK
			 */
			assignedTo?: string
			/**
			 * @description Body or description of the task
			 * @example loram ipsum
			 */
			body?: string
			/**
			 * @description Whether the task is completed
			 * @example true
			 */
			completed: boolean
			/**
			 * @description Due date of the task (ISO 8601 format)
			 * @example 2020-10-25T11:00:00Z
			 */
			dueDate: string
			/**
			 * @description Title of the task
			 * @example First Task
			 */
			title: string
		}
		CreateWorkflowDto: {
			/**
			 * @description Start time of the workflow event (ISO 8601 format)
			 * @example 2021-06-23T03:30:00+01:00
			 */
			eventStartTime?: string
		}
		CustomFieldSchema: {
			/**
			 * @description Unique identifier of the custom field
			 * @example 6dvNaf7VhkQ9snc5vnjJ
			 */
			id?: string
			/**
			 * @description Value of the custom field. The data type depends on the field type, consistent with the request format:
			 *
			 *     - **String:** Text, large text, single select, radio, phone, email, URL, date (`YYYY-MM-DD`), date and time, time, rich text, and a User field that allows one user (the user identifier).
			 *     - **Number:** Numeric and monetary.
			 *     - **Array of strings:** Checkbox, multi-select, and a User field that allows several users (user identifiers).
			 *     - **Object:** File upload (see the file upload format in the request), and textbox list (option identifier to text).
			 *     - **Signature:** the image URL as a string, or an object with the image URL in `url`.
			 * @example My Text
			 */
			value?: string | number | string[] | Record<string, never>
		}
		DeleteContactsSuccessfulResponseDto: {
			/**
			 * @deprecated
			 * @description Legacy misspelling of `succeeded`. Deprecated; use `succeeded`.
			 * @example true
			 */
			succeded?: boolean
			/**
			 * @description Whether the delete operation succeeded
			 * @example true
			 */
			succeeded?: boolean
		}
		DeleteFollowersSuccessfulResponseDto: {
			/**
			 * @description Current followers after the operation
			 * @example [
			 *       "sx6wyHhbFdRXh302Lunr",
			 *       "sx6wyHhbFdRXh302LLss"
			 *     ]
			 */
			followers?: string[]
			/**
			 * @description Followers that were removed
			 * @example [
			 *       "Mx6wyHhbFdRXh302Luer",
			 *       "Ka6wyHhbFdRXh302LLsAm"
			 *     ]
			 */
			followersRemoved?: string[]
		}
		DeleteNoteSuccessfulResponseDto: {
			/**
			 * @deprecated
			 * @description Legacy misspelling of `succeeded`. Deprecated; use `succeeded`.
			 * @example true
			 */
			succeded?: boolean
			/**
			 * @description Whether the note was successfully deleted
			 * @example true
			 */
			succeeded?: boolean
		}
		DeleteTaskSuccessfulResponseDto: {
			/**
			 * @deprecated
			 * @description Legacy misspelling of `succeeded`. Deprecated; use `succeeded`.
			 * @example true
			 */
			succeded?: boolean
			/**
			 * @description Whether the task was successfully deleted
			 * @example true
			 */
			succeeded?: boolean
		}
		DndSettingSchema: {
			/**
			 * @description DND code or reason
			 * @example OPTED_OUT
			 */
			code?: string
			/**
			 * @description Custom message associated with the DND setting
			 * @example Do not contact via this channel
			 */
			message?: string
			/**
			 * @description Do Not Disturb status for this channel
			 * @example active
			 * @enum {string}
			 */
			status: 'active' | 'inactive' | 'permanent'
		}
		DndSettingsSchema: {
			/**
			 * @description DND settings for phone calls
			 * @example {
			 *       "status": "active",
			 *       "message": "Do not call",
			 *       "code": "all"
			 *     }
			 */
			Call?: components['schemas']['DndSettingSchema']
			/**
			 * @description DND settings for email
			 * @example {
			 *       "status": "active",
			 *       "message": "Do not email",
			 *       "code": "all"
			 *     }
			 */
			Email?: components['schemas']['DndSettingSchema']
			/**
			 * @description DND settings for Facebook
			 * @example {
			 *       "status": "active",
			 *       "message": "Do not contact via FB",
			 *       "code": "all"
			 *     }
			 */
			FB?: components['schemas']['DndSettingSchema']
			/**
			 * @description DND settings for Google My Business
			 * @example {
			 *       "status": "active",
			 *       "message": "Do not contact via GMB",
			 *       "code": "all"
			 *     }
			 */
			GMB?: components['schemas']['DndSettingSchema']
			/**
			 * @description DND settings for SMS
			 * @example {
			 *       "status": "active",
			 *       "message": "Do not SMS",
			 *       "code": "all"
			 *     }
			 */
			SMS?: components['schemas']['DndSettingSchema']
			/**
			 * @description DND settings for WhatsApp
			 * @example {
			 *       "status": "active",
			 *       "message": "Do not WhatsApp",
			 *       "code": "all"
			 *     }
			 */
			WhatsApp?: components['schemas']['DndSettingSchema']
		}
		DuplicateContactResponseDto: {
			/**
			 * @description The matching contact in the same shape as the Get Contact response, or `null` when no duplicate was found
			 * @example {
			 *       "id": "ocQHyuzHvysMo5N5VsXc",
			 *       "locationId": "C2QujeCh8ZnC7al2InWR",
			 *       "firstName": "John",
			 *       "lastName": "Deo",
			 *       "email": "JohnDeo@gmail.com",
			 *       "phone": "+18832327657"
			 *     }
			 */
			contact: components['schemas']['DuplicateContactSchema'] | null
			/**
			 * @description Field the duplicate was matched on. Absent when no duplicate was found. A match on `email` is reported as `contactId` (historical naming).
			 * @example contactId
			 * @enum {string}
			 */
			matchingField?:
				| 'contactId'
				| 'fingerprint'
				| 'whatsappBsuid'
				| 'number'
				| 'facebookId'
				| 'instagramId'
				| 'qboId'
				| 'shopifyId'
				| 'tikTokLeadId'
				| 'facebook_lead_id'
				| 'gmbId'
				| 'linkedInLeadId'
				| 'clientPortalId'
		}
		DuplicateContactSchema: {
			/**
			 * @description Additional emails associated with the contact
			 * @example [
			 *       {
			 *         "email": "rosan@deos.com"
			 *       }
			 *     ]
			 */
			additionalEmails?: components['schemas']['ContactsAddtionalEmailsResponseDto'][]
			/**
			 * @description Additional phone numbers associated with the contact
			 * @example [
			 *       {
			 *         "phone": "+18832327657",
			 *         "phoneLabel": "Mobile"
			 *       }
			 *     ]
			 */
			additionalPhones?: components['schemas']['ContactsAdditionalPhonesPayloadDto'][]
			/**
			 * @description Street address of the contact
			 * @example 3535 1st St N
			 */
			address1?: string
			/**
			 * @description User Id the contact is assigned to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			assignedTo?: string
			/**
			 * @deprecated
			 * @description Deprecated: leftover field, not populated. Contact files are stored as documents on the contact, not here, so this is empty or absent (older records may still carry stale values). It is not part of the documented contact webhook payloads, but stale values on older records can still appear there. Do not rely on this field.
			 * @example []
			 */
			attachments?: string[]
			/**
			 * @description First-touch attribution source details for the contact
			 * @example {
			 *       "url": "Trigger Link",
			 *       "campaign": "Summer Sale"
			 *     }
			 */
			attributionSource?: components['schemas']['AttributionSource']
			/**
			 * @description Business Id the contact is associated with
			 * @example 641c094001436dbc2081e642
			 */
			businessId?: string
			/**
			 * @description City of the contact
			 * @example Birmingham
			 */
			city?: string
			/**
			 * @description Company name of the contact
			 * @example DGS VolMAX
			 */
			companyName?: string
			/**
			 * @description Country of the contact
			 * @example US
			 */
			country?: string
			/**
			 * @description Custom field values of the contact. Always returned; an empty array when the contact has no custom field values.
			 * @example [
			 *       {
			 *         "id": "6dvNaf7VhkQ9snc5vnjJ"
			 *       }
			 *     ]
			 */
			customFields: components['schemas']['CustomFieldSchema'][]
			/**
			 * @description Date and time the contact was added (ISO 8601)
			 * @example 2021-07-02T05:18:26.704Z
			 */
			dateAdded: string
			/**
			 * @description Date of birth of the contact (YYYY-MM-DD)
			 * @example 1990-09-25
			 */
			dateOfBirth?: string
			/**
			 * @description Date and time the contact was last updated (ISO 8601)
			 * @example 2021-07-02T05:18:26.704Z
			 */
			dateUpdated?: string
			/**
			 * @description Global Do Not Disturb switch for all channels; omitted when never set (treat as `false`), and when `true` every channel is blocked irrespective of current `dndSettings`
			 * @example true
			 */
			dnd?: boolean
			/**
			 * @description Per-channel DND settings for the contact, keyed by channel (`Call`, `Email`, `SMS`, `WhatsApp`, `GMB`, `FB`, `RCS`), each with `status`, `message` and `code`
			 * @example {
			 *       "Call": {
			 *         "status": "active",
			 *         "message": "Do not call"
			 *       },
			 *       "Email": {
			 *         "status": "inactive"
			 *       }
			 *     }
			 */
			dndSettings?: Record<string, never>
			/**
			 * @description Email address of the contact
			 * @example rubika@deos.com
			 */
			email?: string
			/**
			 * @description Lowercase version of the contact email
			 * @example rubika@deos.com
			 */
			emailLowerCase?: string
			/**
			 * @description Where the contact came from when it was created by an import from another system: the import request, the app that ran it and the user who started it. Absent for contacts that were not imported. Treat it as read-only. Other keys can appear on contacts created before this format.
			 * @example {
			 *       "importRequestId": "6650f1c2a4b3c2d1e0f9a8b7",
			 *       "appId": "6650f1c2a4b3c2d1e0f9a8b6",
			 *       "appName": "HubSpot",
			 *       "userId": "ve9EPM428h8vShlRW1KT"
			 *     }
			 */
			externalImportMetaData?: components['schemas']['ExternalImportMetaDataSchema']
			/**
			 * @description First name of the contact
			 * @example rubika
			 */
			firstName?: string
			/**
			 * @description Lowercase version of the contact first name
			 * @example rubika
			 */
			firstNameLowerCase?: string
			/**
			 * @description Lowercase version of the contact full name
			 * @example rubika deo
			 */
			fullNameLowerCase?: string
			/**
			 * @deprecated
			 * @description Gender of the contact. Before v4, Create, Update and Upsert accept it, and the contact returned by Get, lookup, duplicate search and the write responses includes it; Search results do not. Deprecated: from v4 on it is neither accepted nor returned, so store gender in a contact custom field instead.
			 * @example male
			 */
			gender?: string
			/**
			 * @description Unique identifier of the contact
			 * @example seD4PfOuKoVMLkEZqohJ
			 */
			id: string
			/**
			 * @description Do Not Disturb for inbound communication from the contact, independent of `dnd` and `dndSettings`; omitted when never set (treat as `inactive`), and when `all` is `active` inbound calls and SMS from the contact are blocked
			 * @example {
			 *       "all": {
			 *         "status": "active",
			 *         "message": "Do not contact me"
			 *       }
			 *     }
			 */
			inboundDndSettings?: components['schemas']['InboundDndSettingsSchema']
			/**
			 * @description Search keyword associated with the contact
			 * @example test
			 */
			keyword?: string
			/**
			 * @description Date and time of last activity on this contact (ISO 8601)
			 * @example 2021-07-16T11:39:30.564Z
			 */
			lastActivity?: string
			/**
			 * @description Last-touch attribution source details for the contact
			 * @example {
			 *       "url": "Organic Search",
			 *       "campaign": "Brand Awareness"
			 *     }
			 */
			lastAttributionSource?: components['schemas']['AttributionSource']
			/**
			 * @description Last name of the contact
			 * @example Deo
			 */
			lastName?: string
			/**
			 * @description Lowercase version of the contact last name
			 * @example deo
			 */
			lastNameLowerCase?: string
			/**
			 * @description Identifier of the location the contact belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Full name of the contact
			 * @example rubika deo
			 */
			name?: string
			/**
			 * @description Phone number of the contact
			 * @example +18832327657
			 */
			phone?: string
			/**
			 * @description Label for the primary phone number
			 * @example Mobile
			 * @enum {string}
			 */
			phoneLabel?: 'Home' | 'Work' | 'Mobile' | 'Landline'
			/**
			 * @description Postal code of the contact
			 * @example 35061
			 */
			postalCode?: string
			/**
			 * @description URL of the contact profile photo
			 * @example https://storage.googleapis.com/msgsndr/location/contact/profile-photo.jpg
			 */
			profilePhoto?: string
			/**
			 * @description Review request counters for the contact
			 * @example {
			 *       "reviewEmailSent": 1,
			 *       "reviewSmsSent": 1
			 *     }
			 */
			review?: components['schemas']['ReviewObjectDto']
			/**
			 * @description Scores of the contact, one per score profile. Each key is the identifier of a score profile in the location, and each value is the contact's current score for it. Scores change when workflows or score profile rules add or subtract points, so a score can be negative. Absent when the contact has never been scored.
			 * @example {
			 *       "6578278e879ad2646715ba9c": 25
			 *     }
			 */
			scoring?: {
				[key: string]: number
			}
			/**
			 * @description Whether email verification was skipped for this contact
			 * @example false
			 */
			skipEmailVerification?: boolean
			/**
			 * @description Source from which the contact was created
			 * @example public api
			 */
			source?: string
			/**
			 * @description Social Security Number (if applicable)
			 * @example 123-45-6789
			 */
			ssn?: string
			/**
			 * @description State of the contact
			 * @example AL
			 */
			state?: string
			/**
			 * @description List of tags associated with the contact
			 * @example [
			 *       "nisi sint commodo amet",
			 *       "consequat"
			 *     ]
			 */
			tags?: string[]
			/**
			 * @description Timezone of the contact (IANA time zone name)
			 * @example Asia/Kolkata
			 */
			timezone?: string
			/**
			 * @description Contact type. One of the options of the location's Contact Type field, `lead` or `customer` by default. A contact created without a matching type gets the first option, which is `lead` by default.
			 * @example lead
			 */
			type?: string
			/**
			 * @description visitorId is the Unique ID assigned to each Live chat visitor.
			 * @example ve9EPM428h8vShlRW1KT
			 */
			visitorId?: string
			/**
			 * @description Website URL of the contact
			 * @example https://www.tesla.com
			 */
			website?: string
		}
		ExternalImportMetaDataSchema: {
			/**
			 * @description Identifier of the marketplace app that ran the import
			 * @example 6650f1c2a4b3c2d1e0f9a8b6
			 */
			appId?: string
			/**
			 * @description Name of the app that ran the import
			 * @example HubSpot
			 */
			appName?: string
			/**
			 * @description Identifier of the import request that created the contact
			 * @example 6650f1c2a4b3c2d1e0f9a8b7
			 */
			importRequestId?: string
			/**
			 * @description Identifier of the user who started the import
			 * @example ve9EPM428h8vShlRW1KT
			 */
			userId?: string
		}
		FileField: {
			/**
			 * @deprecated
			 * @description Deprecated. Use `fieldValue` instead.
			 * @example {
			 *       "f31175d4-2b06-4fc6-b7bc-74cd814c68cb": {
			 *         "meta": {
			 *           "fieldname": "1HeGizb13P0odwgOgKSs",
			 *           "originalname": "IMG_20231215_164412935.jpg",
			 *           "encoding": "7bit",
			 *           "mimetype": "image/jpeg",
			 *           "size": 1786611,
			 *           "uuid": "f31175d4-2b06-4fc6-b7bc-74cd814c68cb"
			 *         },
			 *         "url": "https://services.leadconnectorhq.com/documents/download/w2M9qTZ0ZJz8rGt02jdJ",
			 *         "documentId": "w2M9qTZ0ZJz8rGt02jdJ"
			 *       }
			 *     }
			 */
			field_value?: Record<string, never>
			/**
			 * @description File upload value (preferred format). An object mapping file identifiers to their metadata and download URLs.
			 *
			 *     Files are uploaded using the **Upload Files to Custom Fields** endpoint (`POST /forms/upload-custom-files`) and associated with the contact. Both the upload response and the Get Contact API return this object.
			 *
			 *     Each key represents a file identifier (the UUID from the upload field name `<custom_field_id>_<file_id>`), with:
			 *     - `meta`: File metadata.
			 *     - `url`: File download URL.
			 * @example {
			 *       "f31175d4-2b06-4fc6-b7bc-74cd814c68cb": {
			 *         "meta": {
			 *           "fieldname": "1HeGizb13P0odwgOgKSs",
			 *           "originalname": "IMG_20231215_164412935.jpg",
			 *           "encoding": "7bit",
			 *           "mimetype": "image/jpeg",
			 *           "size": 1786611,
			 *           "uuid": "f31175d4-2b06-4fc6-b7bc-74cd814c68cb"
			 *         },
			 *         "url": "https://services.leadconnectorhq.com/documents/download/w2M9qTZ0ZJz8rGt02jdJ",
			 *         "documentId": "w2M9qTZ0ZJz8rGt02jdJ"
			 *       }
			 *     }
			 */
			fieldValue?: Record<string, never>
			/**
			 * @description Identifier of the custom field. Send `id` or `key`; when both are sent, `id` is used. On API version v4 and later an entry with neither returns 422; earlier versions skip that entry.
			 * @example 6dvNaf7VhkQ9snc5vnjJ
			 */
			id?: string
			/**
			 * @description Key of the custom field (its `fieldKey`), used when `id` is not sent. Send `id` or `key`; when both are sent, `id` is used.
			 * @example my_custom_field
			 */
			key?: string
		}
		FollowersDTO: {
			/**
			 * @description List of user Ids to follow or unfollow the contact
			 * @example [
			 *       "sx6wyHhbFdRXh302Lunr",
			 *       "sx6wyHhbFdRXh302Lunr"
			 *     ]
			 */
			followers: string[]
		}
		ForbiddenDTO: {
			/** @example Forbidden */
			error?: string
			/** @example You do not have permission to access this resource */
			message?: string
			/** @example 403 */
			statusCode?: number
		}
		GetContectByIdSchema: {
			/**
			 * @description Additional emails associated with the contact
			 * @example [
			 *       {
			 *         "email": "rosan@deos.com"
			 *       }
			 *     ]
			 */
			additionalEmails?: components['schemas']['ContactsAddtionalEmailsResponseDto'][]
			/**
			 * @description Additional phone numbers associated with the contact
			 * @example [
			 *       {
			 *         "phone": "+18832327657",
			 *         "phoneLabel": "Mobile"
			 *       }
			 *     ]
			 */
			additionalPhones?: components['schemas']['ContactsAdditionalPhonesPayloadDto'][]
			/**
			 * @description Street address of the contact
			 * @example 3535 1st St N
			 */
			address1?: string
			/**
			 * @description User Id the contact is assigned to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			assignedTo?: string
			/**
			 * @deprecated
			 * @description Deprecated: leftover field, not populated. Contact files are stored as documents on the contact, not here, so this is empty or absent (older records may still carry stale values). It is not part of the documented contact webhook payloads, but stale values on older records can still appear there. Do not rely on this field.
			 * @example []
			 */
			attachments?: string[]
			/**
			 * @description First-touch attribution source details for the contact
			 * @example {
			 *       "url": "Trigger Link",
			 *       "campaign": "Summer Sale"
			 *     }
			 */
			attributionSource?: components['schemas']['AttributionSource']
			/**
			 * @description Business Id the contact is associated with
			 * @example 641c094001436dbc2081e642
			 */
			businessId?: string
			/**
			 * @description City of the contact
			 * @example Birmingham
			 */
			city?: string
			/**
			 * @description Company name of the contact
			 * @example DGS VolMAX
			 */
			companyName?: string
			/**
			 * @description Country of the contact
			 * @example US
			 */
			country?: string
			/**
			 * @description Custom field values of the contact. Always returned; an empty array when the contact has no custom field values.
			 * @example [
			 *       {
			 *         "id": "6dvNaf7VhkQ9snc5vnjJ"
			 *       }
			 *     ]
			 */
			customFields: components['schemas']['CustomFieldSchema'][]
			/**
			 * @description Date and time the contact was added (ISO 8601)
			 * @example 2021-07-02T05:18:26.704Z
			 */
			dateAdded: string
			/**
			 * @description Date of birth of the contact (YYYY-MM-DD)
			 * @example 1990-09-25
			 */
			dateOfBirth?: string
			/**
			 * @description Date and time the contact was last updated (ISO 8601)
			 * @example 2021-07-02T05:18:26.704Z
			 */
			dateUpdated?: string
			/**
			 * @description Global Do Not Disturb switch for all channels; omitted when never set (treat as `false`), and when `true` every channel is blocked irrespective of current `dndSettings`
			 * @example true
			 */
			dnd?: boolean
			/**
			 * @description Per-channel DND settings; the object or a channel is omitted when never set (treat as `inactive`), and a channel is blocked when its status is `active` or `permanent`, or when `dnd` is `true`
			 * @example {
			 *       "Call": {
			 *         "status": "active",
			 *         "message": "Do not call"
			 *       },
			 *       "Email": {
			 *         "status": "inactive"
			 *       }
			 *     }
			 */
			dndSettings?: components['schemas']['DndSettingsSchema']
			/**
			 * @description Email address of the contact
			 * @example rubika@deos.com
			 */
			email?: string
			/**
			 * @description Lowercase version of the contact email
			 * @example rubika@deos.com
			 */
			emailLowerCase?: string
			/**
			 * @description Where the contact came from when it was created by an import from another system: the import request, the app that ran it and the user who started it. Absent for contacts that were not imported. Treat it as read-only. Other keys can appear on contacts created before this format.
			 * @example {
			 *       "importRequestId": "6650f1c2a4b3c2d1e0f9a8b7",
			 *       "appId": "6650f1c2a4b3c2d1e0f9a8b6",
			 *       "appName": "HubSpot",
			 *       "userId": "ve9EPM428h8vShlRW1KT"
			 *     }
			 */
			externalImportMetaData?: components['schemas']['ExternalImportMetaDataSchema']
			/**
			 * @description First name of the contact
			 * @example rubika
			 */
			firstName?: string
			/**
			 * @description Lowercase version of the contact first name
			 * @example rubika
			 */
			firstNameLowerCase?: string
			/**
			 * @description Lowercase version of the contact full name
			 * @example rubika deo
			 */
			fullNameLowerCase?: string
			/**
			 * @deprecated
			 * @description Gender of the contact. Before v4, Create, Update and Upsert accept it, and the contact returned by Get, lookup, duplicate search and the write responses includes it; Search results do not. Deprecated: from v4 on it is neither accepted nor returned, so store gender in a contact custom field instead.
			 * @example male
			 */
			gender?: string
			/**
			 * @description Unique identifier of the contact
			 * @example seD4PfOuKoVMLkEZqohJ
			 */
			id: string
			/**
			 * @description Do Not Disturb for inbound communication from the contact, independent of `dnd` and `dndSettings`; omitted when never set (treat as `inactive`), and when `all` is `active` inbound calls and SMS from the contact are blocked
			 * @example {
			 *       "all": {
			 *         "status": "active",
			 *         "message": "Do not contact me"
			 *       }
			 *     }
			 */
			inboundDndSettings?: components['schemas']['InboundDndSettingsSchema']
			/**
			 * @description Search keyword associated with the contact
			 * @example test
			 */
			keyword?: string
			/**
			 * @description Date and time of last activity on this contact (ISO 8601)
			 * @example 2021-07-16T11:39:30.564Z
			 */
			lastActivity?: string
			/**
			 * @description Last-touch attribution source details for the contact
			 * @example {
			 *       "url": "Organic Search",
			 *       "campaign": "Brand Awareness"
			 *     }
			 */
			lastAttributionSource?: components['schemas']['AttributionSource']
			/**
			 * @description Last name of the contact
			 * @example Deo
			 */
			lastName?: string
			/**
			 * @description Lowercase version of the contact last name
			 * @example deo
			 */
			lastNameLowerCase?: string
			/**
			 * @description Identifier of the location the contact belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Full name of the contact
			 * @example rubika deo
			 */
			name?: string
			/**
			 * @description Phone number of the contact
			 * @example +18832327657
			 */
			phone?: string
			/**
			 * @description Label for the primary phone number
			 * @example Mobile
			 * @enum {string}
			 */
			phoneLabel?: 'Home' | 'Work' | 'Mobile' | 'Landline'
			/**
			 * @description Postal code of the contact
			 * @example 35061
			 */
			postalCode?: string
			/**
			 * @description URL of the contact profile photo
			 * @example https://storage.googleapis.com/msgsndr/location/contact/profile-photo.jpg
			 */
			profilePhoto?: string
			/**
			 * @description Review request counters for the contact
			 * @example {
			 *       "reviewEmailSent": 1,
			 *       "reviewSmsSent": 1
			 *     }
			 */
			review?: components['schemas']['ReviewObjectDto']
			/**
			 * @description Scores of the contact, one per score profile. Each key is the identifier of a score profile in the location, and each value is the contact's current score for it. Scores change when workflows or score profile rules add or subtract points, so a score can be negative. Absent when the contact has never been scored.
			 * @example {
			 *       "6578278e879ad2646715ba9c": 25
			 *     }
			 */
			scoring?: {
				[key: string]: number
			}
			/**
			 * @description Whether email verification was skipped for this contact
			 * @example false
			 */
			skipEmailVerification?: boolean
			/**
			 * @description Source from which the contact was created
			 * @example public api
			 */
			source?: string
			/**
			 * @description Social Security Number (if applicable)
			 * @example 123-45-6789
			 */
			ssn?: string
			/**
			 * @description State of the contact
			 * @example AL
			 */
			state?: string
			/**
			 * @description List of tags associated with the contact
			 * @example [
			 *       "nisi sint commodo amet",
			 *       "consequat"
			 *     ]
			 */
			tags?: string[]
			/**
			 * @description Timezone of the contact (IANA time zone name)
			 * @example Asia/Kolkata
			 */
			timezone?: string
			/**
			 * @description Contact type. One of the options of the location's Contact Type field, `lead` or `customer` by default. A contact created without a matching type gets the first option, which is `lead` by default.
			 * @example lead
			 */
			type?: string
			/**
			 * @description visitorId is the Unique ID assigned to each Live chat visitor.
			 * @example ve9EPM428h8vShlRW1KT
			 */
			visitorId?: string
			/**
			 * @description Website URL of the contact
			 * @example https://www.tesla.com
			 */
			website?: string
		}
		GetCreateUpdateNoteSuccessfulResponseDto: {
			/**
			 * @description Note details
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
		GetEventSchema: {
			/**
			 * @description Address for the appointment
			 * @example Address
			 */
			address?: string
			/**
			 * @description Appointment status
			 * @example booked
			 */
			appointmentStatus?: string
			/**
			 * @description List of resource Ids assigned to the appointment
			 * @example [
			 *       "YlWd2wuCAZQzh2cH1fVZ",
			 *       "YlWd2wuCAZQzh2cH1fVZ"
			 *     ]
			 */
			assignedResources?: string[]
			/**
			 * @description User Id assigned to the appointment
			 * @example YlWd2wuCAZQzh2cH1fVZ
			 */
			assignedUserId?: string
			/**
			 * @description Calendar Id associated with the appointment
			 * @example YlWd2wuCAZQzh2cH1fVZ
			 */
			calendarId?: string
			/**
			 * @description Contact Id associated with the appointment
			 * @example YlWd2wuCAZQzh2cH1fVZ
			 */
			contactId?: string
			/**
			 * @description Date the appointment was created
			 * @example 2021-07-16 11:00:00
			 */
			dateAdded?: string
			/**
			 * @description Date the appointment was last updated
			 * @example 2021-07-16 11:30:00
			 */
			dateUpdated?: string
			/**
			 * @description End time of the appointment
			 * @example 2021-07-16 11:30:00
			 */
			endTime?: string
			/**
			 * @description Group Id of the appointment
			 * @example YlWd2wuCAZQzh2cH1fVZ
			 */
			groupId?: string
			/**
			 * @description Unique identifier of the appointment
			 * @example YS3jaqqeehkR2Is80miy
			 */
			id?: string
			/**
			 * @description Location Id of the appointment
			 * @example YlWd2wuCAZQzh2cH1fVZ
			 */
			locationId?: string
			/**
			 * @description Notes for the appointment
			 * @example test
			 */
			notes?: string
			/**
			 * @description Start time of the appointment
			 * @example 2021-07-16 11:00:00
			 */
			startTime?: string
			/**
			 * @description Status of the appointment
			 * @example booked
			 */
			status?: string
			/**
			 * @description Title of the appointment
			 * @example Test
			 */
			title?: string
			/**
			 * @description List of user Ids assigned to the appointment
			 * @example [
			 *       "YlWd2wuCAZQzh2cH1fVZ",
			 *       "YlWd2wuCAZQzh2cH1fVZ"
			 *     ]
			 */
			users?: string[]
		}
		GetEventsSuccessfulResponseDto: {
			/**
			 * @description List of appointments
			 * @example [
			 *       {
			 *         "id": "YS3jaqqeehkR2Is80miy",
			 *         "calendarId": "YlWd2wuCAZQzh2cH1fVZ",
			 *         "status": "booked",
			 *         "title": "Test",
			 *         "assignedUserId": "YlWd2wuCAZQzh2cH1fVZ",
			 *         "notes": "test",
			 *         "startTime": "2021-07-16 11:00:00",
			 *         "endTime": "2021-07-16 11:30:00"
			 *       }
			 *     ]
			 */
			events?: components['schemas']['GetEventSchema'][]
		}
		GetNoteSchema: {
			/**
			 * @description Body content of the note
			 * @example lorem ipsum
			 */
			body?: string
			/**
			 * @description Plain-text version of the note body, with HTML tags removed and entities decoded
			 * @example lorem ipsum
			 */
			bodyText?: string
			/**
			 * @description Business Id associated with the note. Present only when the note is attached to a business.
			 * @example TUcmRxWrjqzJS8EjkxNK
			 */
			businessId?: string
			/**
			 * @description Hex color code for the note
			 * @example #FFAA00
			 */
			color?: string
			/**
			 * @description Contact Id associated with the note
			 * @example TUcmRxWrjqzJS8EjkxNK
			 */
			contactId?: string
			/**
			 * @description Date the note was added (ISO 8601 format)
			 * @example 2021-07-08T12:02:11.285Z
			 */
			dateAdded?: string
			/**
			 * @description Unique identifier of the note
			 * @example HGPcayliwcdoUFzvbTok
			 */
			id?: string
			/**
			 * @description Whether the note is pinned
			 * @example false
			 */
			pinned?: boolean
			/**
			 * @description Every record the note is attached to, such as contacts, businesses, opportunities and custom object records.
			 * @example [
			 *       {
			 *         "objectKey": "contact",
			 *         "recordId": "TUcmRxWrjqzJS8EjkxNK"
			 *       },
			 *       {
			 *         "objectKey": "opportunity",
			 *         "recordId": "632c34b4c9b7da3358ac9891"
			 *       }
			 *     ]
			 */
			relations?: components['schemas']['NoteRelationResponseSchema'][]
			/**
			 * @description Title of the note
			 * @example Follow-up summary
			 */
			title?: string
			/**
			 * @description User Id of the note author
			 * @example TUcmRxWrjqzJS8EjkxNK
			 */
			userId?: string
		}
		GetNotesListSuccessfulResponseDto: {
			/**
			 * @description List of notes
			 * @example [
			 *       {
			 *         "id": "HGPcayliwcdoUFzvbTok",
			 *         "body": "lorem ipsum",
			 *         "userId": "TUcmRxWrjqzJS8EjkxNK",
			 *         "dateAdded": "2021-07-08T12:02:11.285Z",
			 *         "contactId": "TUcmRxWrjqzJS8EjkxNK"
			 *       }
			 *     ]
			 */
			notes?: components['schemas']['GetNoteSchema'][]
		}
		InboundDndSettingSchema: {
			/**
			 * @description Custom message associated with the inbound DND setting
			 * @example Please do not contact me via this channel
			 */
			message?: string
			/**
			 * @description Inbound DND status for this channel
			 * @example active
			 * @enum {string}
			 */
			status: 'active' | 'inactive'
		}
		InboundDndSettingsSchema: {
			/**
			 * @description Inbound DND settings applied to all channels
			 * @example {
			 *       "status": "active",
			 *       "message": "Do not contact me"
			 *     }
			 */
			all?: components['schemas']['InboundDndSettingSchema']
		}
		LargeTextField: {
			/**
			 * @deprecated
			 * @description Deprecated. Use `fieldValue` instead.
			 * @example My Text
			 */
			field_value?: string
			/**
			 * @description Large text value for the custom field (preferred format).
			 * @example My Text
			 */
			fieldValue?: string
			/**
			 * @description Identifier of the custom field. Send `id` or `key`; when both are sent, `id` is used. On API version v4 and later an entry with neither returns 422; earlier versions skip that entry.
			 * @example 6dvNaf7VhkQ9snc5vnjJ
			 */
			id?: string
			/**
			 * @description Key of the custom field (its `fieldKey`), used when `id` is not sent. Send `id` or `key`; when both are sent, `id` is used.
			 * @example my_custom_field
			 */
			key?: string
		}
		MonetoryField: {
			/**
			 * @deprecated
			 * @description Deprecated. Use `fieldValue` instead.
			 * @example 100.5
			 */
			field_value?: number | string
			/**
			 * @description Monetary value for the custom field (preferred format): a number, or a numeric string such as `"100.5"`. The value is saved as a number rounded to 2 decimal places.
			 *
			 *     - **Negative values:** on API version v4 and later the sign is kept, for a number (`-12.5`) and for a string (`"-12.5"`). Earlier versions keep the sign of a number but drop it from a string.
			 *     - **Currency:** no currency is saved with the value. It is shown in the currency set for the location. A currency symbol (`$`, `€`, `£`, `₹`, `¥`) or thousands separators in a string are accepted and not saved, and do not convert the amount.
			 * @example 100.5
			 */
			fieldValue?: number | string
			/**
			 * @description Identifier of the custom field. Send `id` or `key`; when both are sent, `id` is used. On API version v4 and later an entry with neither returns 422; earlier versions skip that entry.
			 * @example 6dvNaf7VhkQ9snc5vnjJ
			 */
			id?: string
			/**
			 * @description Key of the custom field (its `fieldKey`), used when `id` is not sent. Send `id` or `key`; when both are sent, `id` is used.
			 * @example my_custom_field
			 */
			key?: string
		}
		MultiSelectField: {
			/**
			 * @deprecated
			 * @description Deprecated. Use `fieldValue` instead.
			 * @example [
			 *       "test",
			 *       "test2"
			 *     ]
			 */
			field_value?: string[]
			/**
			 * @description Array of selected values for the custom field (preferred format).
			 * @example [
			 *       "test",
			 *       "test2"
			 *     ]
			 */
			fieldValue?: string[]
			/**
			 * @description Identifier of the custom field. Send `id` or `key`; when both are sent, `id` is used. On API version v4 and later an entry with neither returns 422; earlier versions skip that entry.
			 * @example 6dvNaf7VhkQ9snc5vnjJ
			 */
			id?: string
			/**
			 * @description Key of the custom field (its `fieldKey`), used when `id` is not sent. Send `id` or `key`; when both are sent, `id` is used.
			 * @example my_custom_field
			 */
			key?: string
		}
		NoteRelationResponseSchema: {
			/**
			 * @description Object the record belongs to: a standard object key such as "contact", "business" or "opportunity", or a custom object key such as "custom_objects.pet".
			 * @example business
			 */
			objectKey?: string
			/**
			 * @description Id of the record the note is attached to
			 * @example 632c34b4c9b7da3358ac9891
			 */
			recordId?: string
		}
		NotesDTO: {
			/**
			 * @description Body content of the note
			 * @example lorem ipsum
			 */
			body: string
			/**
			 * @description Hex color code for the note
			 * @example #FFAA00
			 */
			color?: string
			/**
			 * @description Whether the note is pinned
			 * @example false
			 */
			pinned?: boolean
			/**
			 * @description Title of the note
			 * @example Follow-up summary
			 */
			title?: string
			/**
			 * @description User Id of the note author
			 * @example GCs5KuzPqTls7vWclkEV
			 */
			userId?: string
		}
		NumericField: {
			/**
			 * @deprecated
			 * @description Deprecated. Use `fieldValue` instead.
			 * @example 100
			 */
			field_value?: number | string
			/**
			 * @description Numeric value for the custom field (preferred format): a number, or a numeric string such as `"100"`.
			 *
			 *     - **Negative values:** on API version v4 and later the sign is kept, for a number (`-5`) and for a string (`"-5"`). Earlier versions keep the sign of a number but drop it from a string, so `"-5"` is saved as `5`.
			 * @example 100
			 */
			fieldValue?: number | string
			/**
			 * @description Identifier of the custom field. Send `id` or `key`; when both are sent, `id` is used. On API version v4 and later an entry with neither returns 422; earlier versions skip that entry.
			 * @example 6dvNaf7VhkQ9snc5vnjJ
			 */
			id?: string
			/**
			 * @description Key of the custom field (its `fieldKey`), used when `id` is not sent. Send `id` or `key`; when both are sent, `id` is used.
			 * @example my_custom_field
			 */
			key?: string
		}
		RadioField: {
			/**
			 * @deprecated
			 * @description Deprecated. Use `fieldValue` instead.
			 * @example My Selected Option
			 */
			field_value?: string
			/**
			 * @description Selected radio option value for the custom field (preferred format).
			 * @example My Selected Option
			 */
			fieldValue?: string
			/**
			 * @description Identifier of the custom field. Send `id` or `key`; when both are sent, `id` is used. On API version v4 and later an entry with neither returns 422; earlier versions skip that entry.
			 * @example 6dvNaf7VhkQ9snc5vnjJ
			 */
			id?: string
			/**
			 * @description Key of the custom field (its `fieldKey`), used when `id` is not sent. Send `id` or `key`; when both are sent, `id` is used.
			 * @example my_custom_field
			 */
			key?: string
		}
		ReviewObjectDto: {
			/**
			 * @description Number of review request emails sent to the contact
			 * @example 1
			 */
			reviewEmailSent?: number
			/**
			 * @description Number of review request SMS sent to the contact
			 * @example 1
			 */
			reviewSmsSent?: number
		}
		SearchBodyV2DTO: {
			/**
			 * @description Only contacts assigned to this user. The same as a `filters` item on `assignedTo` with operator `eq`.
			 * @example 182goXVW3lIExEQPOnd3
			 */
			assignedTo?: string
			/**
			 * @description Faster pagination for large result sets: the matching contacts are not counted, so the response carries `hasMore` instead of `total`.
			 *     - `hasMore`: `true` when another page exists, `false` on the last page.
			 *     - `total` is **not returned**. For the exact count, send the same filters without `fastPagination`; `pageLimit: 0` returns only `total`.
			 *     - With `page`, the last page inside the **10,000**-result window returns `hasMore: false` even when more contacts match. Use `searchAfter` to page past it.
			 *
			 *     Response without `fastPagination` (default)
			 *
			 *     ```json
			 *     {
			 *       "contacts": [
			 *         {
			 *           "id": "102goXVW3lIExEQPOnd3",
			 *           "searchAfter": [
			 *             1730700000000,
			 *             "102goXVW3lIExEQPOnd3"
			 *           ]
			 *         }
			 *       ],
			 *       "total": 1245
			 *     }
			 *     ```
			 *
			 *     Response with `fastPagination: true`
			 *
			 *     ```json
			 *     {
			 *       "contacts": [
			 *         {
			 *           "id": "102goXVW3lIExEQPOnd3",
			 *           "searchAfter": [
			 *             1730700000000,
			 *             "102goXVW3lIExEQPOnd3"
			 *           ]
			 *         }
			 *       ],
			 *       "hasMore": true
			 *     }
			 *     ```
			 * @default false
			 * @example false
			 */
			fastPagination: boolean
			/**
			 * @description Filters, or groups of filters, to narrow the results. Each filter has three parts:
			 *     1. **Field**: the contact attribute the filter applies to, e.g. `firstNameLowerCase`.
			 *     2. **Operator**: the comparison to run on the field, e.g. `eq` or `contains`.
			 *     3. **Value**: the value the field is compared with; a string, number or other type that fits the field.
			 *
			 *     - Each item is either a **filter** (`field`, `operator`, `value`) or a **group** (`group`: `AND` / `OR`, with nested `filters`).
			 *     - ⚠️ By default every filter in the `filters` array is combined with **AND**.
			 *     - Results can take a few seconds to reflect recent changes.
			 *
			 *     Example: first name contains `john` and an email is set, and the city is New York or the state is California
			 *
			 *     ```json
			 *     [
			 *       {
			 *         "group": "AND",
			 *         "filters": [
			 *           {
			 *             "field": "firstNameLowerCase",
			 *             "operator": "contains",
			 *             "value": "john"
			 *           },
			 *           {
			 *             "field": "email",
			 *             "operator": "exists"
			 *           }
			 *         ]
			 *       },
			 *       {
			 *         "group": "OR",
			 *         "filters": [
			 *           {
			 *             "field": "city",
			 *             "operator": "eq",
			 *             "value": "New York"
			 *           },
			 *           {
			 *             "field": "state",
			 *             "operator": "eq",
			 *             "value": "California"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 *     ```
			 *
			 *     **Contacts changed since a time** (incremental sync): Filter `dateUpdated` using `range` with `gte` set to your last sync time. Sort by `dateUpdated` ascending and paginate using `searchAfter`.
			 *     - **Time range:** `gte` and `lte` are inclusive; `gt` and `lt` are exclusive. Use ISO 8601 timestamps with a time zone (e.g., `2026-11-05T20:21:00.000Z`). `dateUpdated` has millisecond precision.
			 *     - **Updates:** `dateUpdated` changes when a contact is updated, including custom field updates. Formula field recalculations do not update `dateUpdated`.
			 *     - **Indexing delay:** Changes appear in search results after a delay that can vary. Start each sync from a time earlier than your previous sync time so the windows overlap, and de-duplicate by contact `id`. For more reliable tracking, periodically reconcile records or use [ContactCreate](/docs/webhook/ContactCreate) and [ContactUpdate](/docs/webhook/ContactUpdate) webhooks.
			 *     - **Pagination:** To get the next page, pass the `searchAfter` value of the last returned contact unchanged. Results are not a snapshot, so contacts updated during pagination may appear more than once. To resume a later sync, filter by `dateUpdated` again instead of reusing an old `searchAfter`.
			 *     - **Deletions:** Deleted contacts are excluded from results. Use the [ContactDelete](/docs/webhook/ContactDelete) webhook to track deletions. If a deleted contact is restored, its `dateUpdated` changes and the next sync returns it.
			 * @example [
			 *       {
			 *         "field": "dnd",
			 *         "operator": "eq",
			 *         "value": true
			 *       },
			 *       {
			 *         "field": "dateUpdated",
			 *         "operator": "range",
			 *         "value": {
			 *           "gte": "2026-11-01T00:00:00Z"
			 *         }
			 *       },
			 *       {
			 *         "group": "OR",
			 *         "filters": [
			 *           {
			 *             "field": "firstNameLowerCase",
			 *             "operator": "eq",
			 *             "value": "alex"
			 *           },
			 *           {
			 *             "field": "lastNameLowerCase",
			 *             "operator": "eq",
			 *             "value": "peter"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			filters?: {
				/**
				 * @description Field to filter on (filter item). The supported fields, grouped as in the Contacts Search API reference, with the operators each one supports:
				 *
				 *     ### Contact Information
				 *
				 *     | Display name | Field name | Supported operators | Example |
				 *     | --- | --- | --- | --- |
				 *     | Contact Id | `id` | `eq`, `not_eq` | `{ "field": "id", "operator": "eq", "value": "{contactId}" }` |
				 *     | Contact Name | `contactName` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "contactName", "operator": "eq", "value": "John Doe" }` |
				 *     | Address | `address` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "address", "operator": "contains", "value": "Main Street" }` |
				 *     | Assigned | `assignedTo` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "assignedTo", "operator": "eq", "value": "{userId}" }` |
				 *     | Business Name | `businessName` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "businessName", "operator": "contains", "value": "acme" }` |
				 *     | City | `city` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "city", "operator": "eq", "value": "New York" }` |
				 *     | Country | `country` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "country", "operator": "eq", "value": "US" }` |
				 *     | Company Name | `companyName` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "companyName", "operator": "eq", "value": "XYZ Corp" }` |
				 *     | Created At | `dateAdded` | `range`, `exists`, `not_exists` | `{ "field": "dateAdded", "operator": "range", "value": { "gte": "2026-01-01T00:00:00Z", "lte": "2026-12-31T23:59:59Z" } }` |
				 *     | Updated At | `dateUpdated` | `range`, `exists`, `not_exists` | `{ "field": "dateUpdated", "operator": "range", "value": { "gte": "2026-11-01T00:00:00Z" } }` |
				 *     | DND | `dnd` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "dnd", "operator": "eq", "value": true }` |
				 *     | Email | `email` | `eq`, `not_eq`, `exists`, `not_exists`<br>`contains` and `not_contains` are not yet supported | `{ "field": "email", "operator": "eq", "value": "john@example.com" }` |
				 *     | Followers | `followers` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "followers", "operator": "eq", "value": "{userId}" }` |
				 *     | First Name Lower Case | `firstNameLowerCase` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "firstNameLowerCase", "operator": "eq", "value": "john" }` |
				 *     | First Name (Without Lower Case) | Coming soon! | Coming soon! | Coming soon! |
				 *     | Last Name Lower Case | `lastNameLowerCase` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "lastNameLowerCase", "operator": "contains", "value": "doe" }` |
				 *     | Last Name (Without Lower Case) | Coming soon! | Coming soon! | Coming soon! |
				 *     | Is Valid Whatsapp | `isValidWhatsapp` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "isValidWhatsapp", "operator": "eq", "value": true }` |
				 *     | Last Email Clicked Date | `lastEmailClickedDate` | `range`, `exists`, `not_exists` | `{ "field": "lastEmailClickedDate", "operator": "range", "value": { "gte": "2026-01-01T00:00:00Z", "lte": "2026-12-31T23:59:59Z" } }` |
				 *     | Last Email Opened Date | `lastEmailOpenedDate` | `range`, `exists`, `not_exists` | `{ "field": "lastEmailOpenedDate", "operator": "exists" }` |
				 *     | Phone<br>Pass the correct country code, e.g. `+917010000000` | `phone` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "phone", "operator": "eq", "value": "+917010000000" }` |
				 *     | Postal Zip Code | `postalCode` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "postalCode", "operator": "eq", "value": "10001" }` |
				 *     | Source | `source` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "source", "operator": "eq", "value": "Website" }` |
				 *     | State | `state` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "state", "operator": "eq", "value": "California" }` |
				 *     | Tags | `tags` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "tags", "operator": "eq", "value": "vip" }` |
				 *     | Timezone<br>e.g. `Pacific/Honolulu` | `timezone` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "timezone", "operator": "eq", "value": "Pacific/Honolulu" }` |
				 *     | Contact Type | `type` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "type", "operator": "eq", "value": "lead" }` |
				 *     | Is Valid Email<br>Applies only if Email Validation is enabled for the location | `validEmail` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "validEmail", "operator": "eq", "value": true }` |
				 *     | Website | `website` | `eq`, `not_eq`, `exists`, `not_exists`<br>`contains` and `not_contains` are not yet supported | `{ "field": "website", "operator": "exists" }` |
				 *     | Date of Birth | `dateOfBirth` | `range`, `exists`, `not_exists` | `{ "field": "dateOfBirth", "operator": "range", "value": { "gte": "1990-01-01", "lte": "1990-12-31" } }` |
				 *
				 *     ### Contact Activity
				 *
				 *     | Display name | Field name | Supported operators | Example |
				 *     | --- | --- | --- | --- |
				 *     | Last Appointment - Confirmed/Open | `lastAppointment` | `range`, `exists`, `not_exists` | `{ "field": "lastAppointment", "operator": "range", "value": { "gte": "2026-01-01T00:00:00Z", "lte": "2026-12-31T23:59:59Z" } }` |
				 *     | Workflow (Active) | `activeWorkflows` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "activeWorkflows", "operator": "eq", "value": "{workflowId}" }` |
				 *     | Workflow (Finished) | `finishedWorkflows` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "finishedWorkflows", "operator": "eq", "value": "{workflowId}" }` |
				 *     | Last Activity | `lastActivity` | `range`, `exists`, `not_exists` | `{ "field": "lastActivity", "operator": "range", "value": { "gte": "2026-10-01T00:00:00Z" } }` |
				 *
				 *     ### Opportunity Information
				 *
				 *     | Display name | Field name | Supported operators | Example |
				 *     | --- | --- | --- | --- |
				 *     | Pipeline | field `opportunities`<br>sub field `pipelineId` | field: `nested`<br>sub field: `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "opportunities", "operator": "nested", "value": [ { "field": "pipelineId", "operator": "eq", "value": "{pipelineId}" } ] }` |
				 *     | Pipeline Stage | field `opportunities`<br>sub field `pipelineStageId` | field: `nested`<br>sub field: `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "opportunities", "operator": "nested", "value": [ { "field": "pipelineStageId", "operator": "eq", "value": "{pipelineStageId}" } ] }` |
				 *     | Pipeline Status | field `opportunities`<br>sub field `status` | field: `nested`<br>sub field: `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "opportunities", "operator": "nested", "value": [ { "field": "status", "operator": "eq", "value": "open" } ] }` |
				 *
				 *     Example: opportunities combination filter, open opportunities in one pipeline stage
				 *
				 *     ```json
				 *     {
				 *       "field": "opportunities",
				 *       "operator": "nested",
				 *       "value": [
				 *         {
				 *           "field": "pipelineId",
				 *           "operator": "eq",
				 *           "value": "{pipelineId}"
				 *         },
				 *         {
				 *           "field": "pipelineStageId",
				 *           "operator": "eq",
				 *           "value": "{pipelineStageId}"
				 *         },
				 *         {
				 *           "field": "status",
				 *           "operator": "eq",
				 *           "value": "open"
				 *         }
				 *       ]
				 *     }
				 *     ```
				 *
				 *     You can combine 2 or more sub-fields under the `opportunities` nested filter.
				 *
				 *     ### Custom Fields
				 *
				 *     | Display name | Field name | Supported operators | Example |
				 *     | --- | --- | --- | --- |
				 *     | TEXT, LARGE_TEXT, SINGLE_OPTIONS, RADIO, PHONE | `customFields.{customFieldId}` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "customFields.{customFieldId}", "operator": "contains", "value": "gold" }` |
				 *     | CHECKBOX, MULTIPLE_OPTIONS | `customFields.{customFieldId}` | `eq`, `not_eq`, `exists`, `not_exists` | `{ "field": "customFields.{customFieldId}", "operator": "eq", "value": [ "Newsletter", "Promotions" ] }` |
				 *     | NUMERICAL, MONETORY | `customFields.{customFieldId}` | `range`, `exists`, `not_exists`, `eq`, `not_eq` | `{ "field": "customFields.{customFieldId}", "operator": "range", "value": { "gte": 100, "lte": 500 } }` |
				 *     | DATE | `customFields.{customFieldId}` | `range`, `exists`, `not_exists` | `{ "field": "customFields.{customFieldId}", "operator": "range", "value": { "gte": "2026-01-01", "lte": "2026-12-31" } }` |
				 *     | TEXTBOX_LIST | `customFields.{customFieldId}.{optionId}` | `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists` | `{ "field": "customFields.{customFieldId}.{optionId}", "operator": "eq", "value": "Line one" }` |
				 *
				 *     - Custom field: `customFields.{customFieldId}`, e.g. `customFields.OBj007JIEmLP0IEHdV1l`.
				 *     - TEXTBOX_LIST: add the option id, `customFields.{customFieldId}.{optionId}`, e.g. `customFields.OBj007JIEmLP0IEHdV1l.c1b70ec9-664f-400f-a3fc-6f7912c5e310`.
				 *     - CHECKBOX / MULTIPLE_OPTIONS: `value` is an option, or an array of options to match any of them.
				 *     - `email` and `phone` match only the primary email and phone of a contact, not its additional emails or phone numbers. To find a contact by an additional email or phone, use `query` or Get Duplicate Contact.
				 * @example tags
				 */
				field?: string
				/**
				 * @description Array of filters or nested filter groups to be grouped together (group item), in the same form as this item
				 * @example [
				 *       {
				 *         "field": "firstNameLowerCase",
				 *         "operator": "eq",
				 *         "value": "alex"
				 *       },
				 *       {
				 *         "field": "lastNameLowerCase",
				 *         "operator": "eq",
				 *         "value": "peter"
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
				 *     - **Character limit:** 75
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "tags",
				 *       "operator": "eq",
				 *       "value": "vip"
				 *     }
				 *     ```
				 *
				 *     #### `not_eq`: Not Equals
				 *
				 *     - **Value type:** Number, String, Boolean
				 *     - **Character limit:** 75
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "type",
				 *       "operator": "not_eq",
				 *       "value": "lead"
				 *     }
				 *     ```
				 *
				 *     #### `contains`: Contains
				 *
				 *     - **Value type:** String, at least 3 characters (any length on `tags`, `assigned_to` or `assignedTo`)
				 *     - **Character limit:** 75
				 *     - ⚠️ The `contains` operator does not support special characters.
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "firstNameLowerCase",
				 *       "operator": "contains",
				 *       "value": "john"
				 *     }
				 *     ```
				 *
				 *     #### `not_contains`: Not Contains
				 *
				 *     - **Value type:** String, at least 3 characters (any length on `tags`, `assigned_to` or `assignedTo`)
				 *     - **Character limit:** 75
				 *     - ⚠️ The `not_contains` operator does not support special characters.
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "city",
				 *       "operator": "not_contains",
				 *       "value": "york"
				 *     }
				 *     ```
				 *
				 *     #### `wildcard`: Matches a pattern
				 *
				 *     - **Value type:** String with `*` (any characters) or `?` (one character), at least 3 characters besides them
				 *     - **Character limit:** 75
				 *     - Matched as typed (case sensitive). Only some text fields support it, such as `city` and `source`.
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "city",
				 *       "operator": "wildcard",
				 *       "value": "New*"
				 *     }
				 *     ```
				 *
				 *     #### `not_wildcard`: Does not match a pattern
				 *
				 *     - **Value type:** String with `*` (any characters) or `?` (one character), at least 3 characters besides them
				 *     - **Character limit:** 75
				 *     - Matched as typed (case sensitive). Only some text fields support it, such as `city` and `source`.
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "source",
				 *       "operator": "not_wildcard",
				 *       "value": "Web*"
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
				 *       "field": "email",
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
				 *       "field": "phone",
				 *       "operator": "not_exists"
				 *     }
				 *     ```
				 *
				 *     #### `range`: Range
				 *
				 *     - **Value type:** An object with `gte` / `lte` (or `gt` / `lt`) bounds: dates for date fields, numbers for number fields
				 *     - **Character limit:** 75
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "dateAdded",
				 *       "operator": "range",
				 *       "value": {
				 *         "gte": "2026-01-01T00:00:00Z",
				 *         "lte": "2026-06-30T23:59:59Z"
				 *       }
				 *     }
				 *     ```
				 *
				 *     #### `nested`: Opportunity filters
				 *
				 *     - **Value type:** An array of filters on the `opportunities` sub-fields (`pipelineId`, `pipelineStageId`, `status`); all must match
				 *     - **Character limit:** As for each sub-filter
				 *
				 *     Example
				 *
				 *     ```json
				 *     {
				 *       "field": "opportunities",
				 *       "operator": "nested",
				 *       "value": [
				 *         {
				 *           "field": "pipelineId",
				 *           "operator": "eq",
				 *           "value": "{pipelineId}"
				 *         },
				 *         {
				 *           "field": "status",
				 *           "operator": "eq",
				 *           "value": "open"
				 *         }
				 *       ]
				 *     }
				 *     ```
				 * @example eq
				 */
				operator?: string
				/**
				 * @description Value to compare with (filter item). A string, number or boolean for most operators; `{ gte, lte, gt, lt }` for `range`; omitted for `exists` / `not_exists`. Text values can be up to 75 characters. `contains`, `not_contains`, `wildcard` and `not_wildcard` need at least 3, except `contains` / `not_contains` on `tags`, `assigned_to` or `assignedTo`.
				 * @example vip
				 */
				value?:
					| string
					| number
					| boolean
					| string[]
					| Record<string, never>
			}[]
			/**
			 * @description Location Id to search in. **Required.**
			 * @example 5DP41231LkQsiKESj6rh
			 */
			locationId?: string
			/**
			 * @description Page number for standard pagination, starting at 1.
			 *     - Standard pagination returns up to **10,000** records in total, at most 500 per request: `page × pageLimit` must not exceed 10,000. For example, `page: 20` with `pageLimit: 500` returns the last set.
			 *     - To go past 10,000 records, use `searchAfter`.
			 *     - ⚠️ `page` is ignored when `searchAfter` is a non-empty array: results start right after the cursor. Send one or the other.
			 * @default 1
			 * @example 1
			 */
			page: number
			/**
			 * @description Number of contacts per page. **Required.** Maximum 500.
			 * @example 20
			 */
			pageLimit?: number
			/**
			 * @description Text to search for. It is matched against the contact fields marked searchable in the location's Custom Fields Settings. For email and phone, it also matches additional emails and phone numbers. Maximum 75 characters.
			 * @example tom
			 */
			query?: string
			/**
			 * @description Use this to get the next page of results.
			 *
			 *     • Copy the `searchAfter` value from the last contact in the previous response and send it here unchanged. Its values can be numbers or strings.
			 *
			 *     • You need it to go past the first **10,000** contacts.
			 *
			 *     • When you send it, `page` is ignored.
			 *
			 *     • To start from the first page, leave it out or send an empty list (`[]`).
			 *
			 *     • If the response has no contacts, you have reached the end.
			 * @example [
			 *       1700000000000,
			 *       "ocQHyuzHvysMo5N5VsXc"
			 *     ]
			 */
			searchAfter?: (string | number)[]
			/**
			 * @description Sort order, applied in the order given. Contacts that tie are ordered by id, so `searchAfter` paging is stable.
			 * @example [
			 *       {
			 *         "field": "firstNameLowerCase",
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
				 * @description Field to sort on (sort item). The supported sort fields:
				 *
				 *     #### First Name (Lowercase): `firstNameLowerCase`
				 *
				 *     Example: first names A to Z
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "firstNameLowerCase",
				 *         "direction": "asc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Last Name (Lowercase): `lastNameLowerCase`
				 *
				 *     Example: last names A to Z
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "lastNameLowerCase",
				 *         "direction": "asc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Business Name: `businessName`
				 *
				 *     Example: business names A to Z
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "businessName",
				 *         "direction": "asc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Date Created: `dateAdded`
				 *
				 *     Example: newest contacts first
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "dateAdded",
				 *         "direction": "desc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Date Updated: `dateUpdated`
				 *
				 *     Example: most recently updated contacts first
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "dateUpdated",
				 *         "direction": "desc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Email: `email`
				 *
				 *     Example: emails A to Z
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "email",
				 *         "direction": "asc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### DND: `dnd`
				 *
				 *     Example: contacts with DND on first
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "dnd",
				 *         "direction": "desc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Source: `source`
				 *
				 *     Example: sources A to Z
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "source",
				 *         "direction": "asc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Last Activity: `lastActivity`
				 *
				 *     Example: most recent activity first
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "lastActivity",
				 *         "direction": "desc"
				 *       }
				 *     ]
				 *     ```
				 *
				 *     #### Combining sorts
				 *
				 *     You can combine 2 sorts at once; they apply in the order given.
				 *
				 *     Example: newest contacts first, then by first name
				 *
				 *     ```json
				 *     [
				 *       {
				 *         "field": "dateAdded",
				 *         "direction": "desc"
				 *       },
				 *       {
				 *         "field": "firstNameLowerCase",
				 *         "direction": "asc"
				 *       }
				 *     ]
				 *     ```
				 * @example dateAdded
				 */
				field?: string
			}[]
		}
		SearchContactSuccessResponseDto: {
			/**
			 * @description List of contacts matching the search criteria. Omitted when `pageLimit` is 0.
			 * @example [
			 *       {
			 *         "id": "102goXVW3lIExEQPOnd3",
			 *         "locationId": "502goXVW3lIExEQPOnd3",
			 *         "firstName": "john",
			 *         "lastName": "doe",
			 *         "email": "john@example.com",
			 *         "phone": "+14155550123",
			 *         "dateAdded": "2024-06-06T18:54:57.221Z"
			 *       }
			 *     ]
			 */
			contacts?: components['schemas']['Contact'][]
			/**
			 * @description Returned only when `fastPagination` is true, in place of `total`. `true` when another page exists, `false` on the last page.
			 * @example true
			 */
			hasMore?: boolean
			/**
			 * @description Total number of contacts matching the search criteria. Not returned when `fastPagination` is true; for the exact count, send the same filters without `fastPagination`.
			 * @example 120
			 */
			total?: number
		}
		SearchCountSuccessResponseDto: {
			/**
			 * @description Number of contacts that match the request. `null` when the count did not finish in time; retry.
			 * @example 120
			 */
			count: number | null
		}
		SingleSelectField: {
			/**
			 * @deprecated
			 * @description Deprecated. Use `fieldValue` instead.
			 * @example My Selected Option
			 */
			field_value?: string
			/**
			 * @description Selected option value for the custom field (preferred format).
			 * @example My Selected Option
			 */
			fieldValue?: string
			/**
			 * @description Identifier of the custom field. Send `id` or `key`; when both are sent, `id` is used. On API version v4 and later an entry with neither returns 422; earlier versions skip that entry.
			 * @example 6dvNaf7VhkQ9snc5vnjJ
			 */
			id?: string
			/**
			 * @description Key of the custom field (its `fieldKey`), used when `id` is not sent. Send `id` or `key`; when both are sent, `id` is used.
			 * @example my_custom_field
			 */
			key?: string
		}
		TagsDTO: {
			/**
			 * @description List of tags to add or remove
			 * @example [
			 *       "minim",
			 *       "velit magna"
			 *     ]
			 */
			tags: string[]
		}
		TaskByIsSuccessfulResponseDto: {
			/**
			 * @description Task details
			 * @example {
			 *       "id": "lJpzYrWdpkC2hX6t2yue",
			 *       "title": "test",
			 *       "body": "testing",
			 *       "assignedTo": "tesTUcmRxWrjqzJS8EjkxNK",
			 *       "dueDate": "2021-07-08T02:30:00.000Z",
			 *       "completed": true,
			 *       "contactId": "lJpzYrWdpkC2hX6t2yue"
			 *     }
			 */
			task?: components['schemas']['TaskSchema']
		}
		TaskSchema: {
			/**
			 * @description User Id to whom the task is assigned
			 * @example tesTUcmRxWrjqzJS8EjkxNKting
			 */
			assignedTo?: string
			/**
			 * @description Body or description of the task
			 * @example testing
			 */
			body?: string
			/**
			 * @description Whether the task is completed
			 * @example true
			 */
			completed?: boolean
			/**
			 * @description Contact Id associated with the task
			 * @example lJpzYrWdpkC2hX6t2yue
			 */
			contactId?: string
			/**
			 * @description Due date of the task (ISO 8601 format)
			 * @example 2021-07-08T02:30:00.000Z
			 */
			dueDate?: string
			/**
			 * @description Unique identifier of the task
			 * @example lJpzYrWdpkC2hX6t2yue
			 */
			id?: string
			/**
			 * @description Title of the task
			 * @example test
			 */
			title?: string
		}
		TasksListSuccessfulResponseDto: {
			/**
			 * @description List of tasks
			 * @example [
			 *       {
			 *         "id": "lJpzYrWdpkC2hX6t2yue",
			 *         "title": "test",
			 *         "body": "testing",
			 *         "assignedTo": "tesTUcmRxWrjqzJS8EjkxNK",
			 *         "dueDate": "2021-07-08T02:30:00.000Z",
			 *         "completed": true,
			 *         "contactId": "lJpzYrWdpkC2hX6t2yue"
			 *       }
			 *     ]
			 */
			tasks?: components['schemas']['TaskSchema'][]
		}
		TextField: {
			/**
			 * @deprecated
			 * @description Deprecated. Use `fieldValue` instead.
			 * @example My Text
			 */
			field_value?: string
			/**
			 * @description Text value for the custom field (preferred format).
			 * @example My Text
			 */
			fieldValue?: string
			/**
			 * @description Identifier of the custom field. Send `id` or `key`; when both are sent, `id` is used. On API version v4 and later an entry with neither returns 422; earlier versions skip that entry.
			 * @example 6dvNaf7VhkQ9snc5vnjJ
			 */
			id?: string
			/**
			 * @description Key of the custom field (its `fieldKey`), used when `id` is not sent. Send `id` or `key`; when both are sent, `id` is used.
			 * @example my_custom_field
			 */
			key?: string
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
		UpdateContactDto: {
			/**
			 * @description ⚠️ Always send the primary together with the additionals (email with additionalEmails).
			 *
			 *     Array of { email }, maximum 10. `email` stays the contact's primary email. Additional values are extra addresses on the same contact.
			 *
			 *     If the location has uniqueness check enabled on email and any email you send (primary or additional) already belongs to another contact, the request fails with BadRequest (400) and nothing is saved.
			 * @example [
			 *       {
			 *         "email": "rosan@deos.com"
			 *       }
			 *     ]
			 */
			additionalEmails?: components['schemas']['ContactsAdditionalEmailsPayloadDto'][]
			/**
			 * @description ⚠️ Always send the primary together with the additionals (phone with additionalPhones).
			 *
			 *     Array of { phone, phoneLabel? }, maximum 10. `phoneLabel` is one of Home, Work, Mobile, Landline. `phone` stays the contact's primary phone. Additional values are extra numbers on the same contact.
			 *
			 *     If the location has uniqueness check enabled on phone and any phone number you send (primary or additional) already belongs to another contact, the request fails with BadRequest (400) and nothing is saved.
			 * @example [
			 *       {
			 *         "phone": "+18832327657",
			 *         "phoneLabel": "Mobile"
			 *       }
			 *     ]
			 */
			additionalPhones?: components['schemas']['ContactsAdditionalPhonesPayloadDto'][]
			/**
			 * @description Street address of the contact
			 * @example 3535 1st St N
			 */
			address1?: string | null
			/**
			 * @description User's Id
			 * @example y0BeYjuRIlDwsDcOHOJo
			 */
			assignedTo?: string | null
			/**
			 * @description City of the contact
			 * @example Dolomite
			 */
			city?: string | null
			/**
			 * @description Country of the contact, as an ISO 3166-1 alpha-2 code, for example `US` or `GB`. The code is not case-sensitive, and the English country name (or `UK`) is also accepted. Either way, the upper-case code is saved. A value that is not recognised is ignored and the current country is kept. An empty string is rejected with 422. A phone number sent without a country code is read as a number in this country. Send `null` to remove it. If the contact has no country and the request does not set one, the location's country is saved, or the agency's country if the location has none.
			 * @example US
			 */
			country?: string | null
			/**
			 * @description List of custom field values to assign to the contact
			 * @example [
			 *       {
			 *         "id": "6dvNaf7VhkQ9snc5vnjJ",
			 *         "key": "my_custom_field",
			 *         "fieldValue": "My Text"
			 *       }
			 *     ]
			 */
			customFields?: (
				| components['schemas']['TextField']
				| components['schemas']['LargeTextField']
				| components['schemas']['SingleSelectField']
				| components['schemas']['RadioField']
				| components['schemas']['NumericField']
				| components['schemas']['MonetoryField']
				| components['schemas']['CheckboxField']
				| components['schemas']['MultiSelectField']
				| components['schemas']['FileField']
			)[]
			/**
			 * @description The birth date of the contact. Supported formats: YYYY/MM/DD, MM/DD/YYYY, YYYY-MM-DD, MM-DD-YYYY, YYYY.MM.DD, MM.DD.YYYY, YYYY_MM_DD, MM_DD_YYYY
			 * @example 1990-09-25
			 */
			dateOfBirth?: string | null
			/**
			 * @description Global Do Not Disturb switch for all channels; `true` blocks every channel irrespective of current `dndSettings`, and it does not add or change any `dndSettings` entry
			 * @example true
			 */
			dnd?: boolean
			/**
			 * @description Per-channel DND settings, independent of the global `dnd` switch; channel keys are `Call`, `Email`, `SMS`, `WhatsApp`, `GMB` and `FB` on this Version, and lowercase keys are rejected with 422.
			 *
			 *     Channels you leave out keep their current status. The `permanent` status is normally set by the platform, for example after an SMS opt-out. Through this API:
			 *
			 *     - Create Contact, and Upsert when it creates a contact, reject `permanent` on any channel with 401.
			 *     - Update Contact, and Upsert when it updates a contact, can set `Email` to `permanent` and can change a `permanent` `Email` back to `active` or `inactive`.
			 *     - Changing `SMS` or `WhatsApp` to or from `permanent` returns 401. Changing `Call`, `GMB` or `FB` to or from `permanent` returns 400.
			 *     - Sending `permanent` for a channel that is already `permanent` is accepted. The status stays `permanent`, and the `message` and `code` of the channel are replaced with the values you send.
			 * @example {
			 *       "Call": {
			 *         "status": "active",
			 *         "message": "Do not call"
			 *       },
			 *       "Email": {
			 *         "status": "inactive"
			 *       }
			 *     }
			 */
			dndSettings?: components['schemas']['DndSettingsSchema']
			/**
			 * @description Email address of the contact
			 * @example rosan@deos.com
			 */
			email?: string | null
			/**
			 * @description First name of the contact
			 * @example rosan
			 */
			firstName?: string | null
			/**
			 * @deprecated
			 * @description Gender of the contact. Before v4, Create, Update and Upsert accept it, and the contact returned by Get, lookup, duplicate search and the write responses includes it; Search results do not. Deprecated: from v4 on it is neither accepted nor returned, so store gender in a contact custom field instead.
			 * @example male
			 */
			gender?: string
			/**
			 * @description Do Not Disturb for inbound communication from the contact, independent of `dnd` and `dndSettings`; only the `all` key is accepted, with status `active` or `inactive`, and any other key is rejected with 422
			 * @example {
			 *       "all": {
			 *         "status": "active",
			 *         "message": "Do not contact me"
			 *       }
			 *     }
			 */
			inboundDndSettings?: components['schemas']['InboundDndSettingsSchema']
			/**
			 * @description Last name of the contact
			 * @example Deo
			 */
			lastName?: string | null
			/**
			 * @description Full name of the contact
			 * @example rosan Deo
			 */
			name?: string | null
			/**
			 * @description Phone number of the contact.
			 *
			 *     Phone numbers in `phone` and `additionalPhones` are saved in E.164 format, for example `+14155550123`. Send E.164 when you can. A number without a country code is read as a number in the `country` you send. If you do not send `country`, the contact's saved country is used on update, then the location's country, then US. Spaces, dashes and brackets are removed.
			 * @example +14155550123
			 */
			phone?: string | null
			/**
			 * @description Postal code of the contact. A number is saved as a string. On update, send `null` to remove it. An empty string leaves it unchanged.
			 * @example 35061
			 */
			postalCode?: string | null
			/**
			 * @description Source from which the contact was updated
			 * @example public api
			 */
			source?: string | null
			/**
			 * @description State of the contact
			 * @example AL
			 */
			state?: string | null
			/**
			 * @description Replaces all of the contact's tags with this list. Tags that are not in the list are removed from the contact, and an empty array removes every tag. Leave this field out to keep the current tags. Tag names are saved in lowercase, and a tag that does not exist in the location yet is created.
			 *
			 *     To add or remove tags without replacing the others, use Add Tags (`POST /contacts/{contactId}/tags`) or Remove Tags (`DELETE /contacts/{contactId}/tags`).
			 * @example [
			 *       "nisi sint commodo amet",
			 *       "consequat"
			 *     ]
			 */
			tags?: string[]
			/**
			 * @description Timezone of the contact
			 * @example America/Chihuahua
			 */
			timezone?: string | null
			/**
			 * @description Contact type. One of the options of the location's Contact Type field (`lead` and `customer` by default), matched by option value or option name, ignoring case. A value that matches no option does not change the contact's type.
			 * @example lead
			 */
			type?: string
			/**
			 * @description Website URL of the contact
			 * @example https://www.tesla.com
			 */
			website?: string | null
		}
		UpdateContactsSuccessfulResponseDto: {
			/**
			 * @description The updated contact details
			 * @example {
			 *       "id": "seD4PfOuKoVMLkEZqohJ",
			 *       "name": "rubika deo",
			 *       "firstName": "rubika",
			 *       "lastName": "Deo",
			 *       "email": "rubika@deos.com",
			 *       "phone": "+18832327657",
			 *       "locationId": "ve9EPM428h8vShlRW1KT"
			 *     }
			 */
			contact: components['schemas']['GetContectByIdSchema']
			/**
			 * @deprecated
			 * @description Legacy misspelling of `succeeded`. Deprecated; use `succeeded`.
			 * @example true
			 */
			succeded: boolean
			/**
			 * @description Whether the update operation succeeded
			 * @example true
			 */
			succeeded: boolean
		}
		UpdateNoteDTO: {
			/**
			 * @description Body content of the note
			 * @example lorem ipsum
			 */
			body?: string
			/**
			 * @description Hex color code for the note
			 * @example #FFAA00
			 */
			color?: string
			/**
			 * @description Whether the note is pinned
			 * @example false
			 */
			pinned?: boolean
			/**
			 * @description Title of the note
			 * @example Follow-up summary
			 */
			title?: string
			/**
			 * @description User Id of the note author
			 * @example GCs5KuzPqTls7vWclkEV
			 */
			userId?: string
		}
		UpdateTagsDTO: {
			/**
			 * @description list of contact ids to be processed. Minimum 1, maximum 500 per request.
			 * @example [
			 *       "qFSqySFkVvNzOSqgGqFi",
			 *       "abcdef",
			 *       "qFSqySFkVvNzOSqgGqFi",
			 *       "3ualbhnV7j3n3a9r2moD"
			 *     ]
			 */
			contacts: string[]
			/**
			 * @description location id from where the bulk request is executed
			 * @example asdrwHvLUxlfw5SqKVCN
			 */
			locationId: string
			/**
			 * @description Optional. If `true`, removes all tags from the contacts, and `tags` can be empty. Can only be used with the `remove` type. Defaults to `false`.
			 * @example false
			 */
			removeAllTags?: boolean
			/**
			 * @description list of tags to be added or removed. Minimum 1, maximum 50 per request. Can be empty only when removeAllTags is true.
			 * @example [
			 *       "tag-1",
			 *       "tag-2"
			 *     ]
			 */
			tags: string[]
		}
		UpdateTagsResponseDTO: {
			/**
			 * @description Number of errors encountered during the operation
			 * @example 0
			 */
			errorCount: number
			/**
			 * @description Responses for each contact processed
			 * @example [
			 *       {
			 *         "contactId": "qFSqySFkVvNzOSqgGqFi",
			 *         "message": "Tags updated",
			 *         "type": "success",
			 *         "oldTags": [
			 *           "tag-1",
			 *           "tag-2"
			 *         ],
			 *         "tagsAdded": [],
			 *         "tagsRemoved": []
			 *       },
			 *       {
			 *         "contactId": "abcdef",
			 *         "message": "contact id is not a valid firebase id",
			 *         "type": "error"
			 *       },
			 *       {
			 *         "contactId": "qFSqySFkVvNzOSqgGqFi",
			 *         "message": "contact is deleted",
			 *         "type": "error"
			 *       },
			 *       {
			 *         "contactId": "3ualbhnV7j3n3a9r2moD",
			 *         "message": "contact does not belong to location",
			 *         "type": "error"
			 *       }
			 *     ]
			 */
			responses: string[]
			/**
			 * @deprecated
			 * @description Legacy misspelling of `succeeded`. Deprecated; use `succeeded`.
			 * @example true
			 */
			succeded: boolean
			/**
			 * @description Indicates if the operation was successful
			 * @example true
			 */
			succeeded: boolean
		}
		UpdateTaskBody: {
			/**
			 * @description User Id to whom the task is assigned
			 * @example hxHGVRb1YJUscrCB8eXK
			 */
			assignedTo?: string
			/**
			 * @description Body or description of the task
			 * @example loram ipsum
			 */
			body?: string
			/**
			 * @description Whether the task is completed
			 * @example true
			 */
			completed?: boolean
			/**
			 * @description Due date of the task (ISO 8601 format)
			 * @example 2020-10-25T11:00:00Z
			 */
			dueDate?: string
			/**
			 * @description Title of the task
			 * @example First Task
			 */
			title?: string
		}
		UpdateTaskStatusParams: {
			/**
			 * @description Whether the task is completed
			 * @example true
			 */
			completed: boolean
		}
		UpsertContactDto: {
			/**
			 * @description Street address of the contact
			 * @example 3535 1st St N
			 */
			address1?: string | null
			/**
			 * @description User's Id
			 * @example y0BeYjuRIlDwsDcOHOJo
			 */
			assignedTo?: string
			/**
			 * @description City of the contact
			 * @example Dolomite
			 */
			city?: string | null
			/**
			 * @description Company name of the contact
			 * @example DGS VolMAX
			 */
			companyName?: string | null
			/**
			 * @description Country of the contact, as an ISO 3166-1 alpha-2 code, for example `US` or `GB`. The code is not case-sensitive, and the English country name (or `UK`) is also accepted. Either way, the upper-case code is saved. An empty string, or any other value, is rejected with 422. A phone number sent without a country code is read as a number in this country. When a contact is created without a country, the location's country is saved, or the agency's country if the location has none.
			 * @example US
			 */
			country?: string | null
			/**
			 * @description Set to `true` to always create a new contact, without looking for an existing one. This works only at a location that allows duplicate contacts (the "Allow Duplicate Contact" setting).
			 *
			 *     - `true`, and the location allows duplicate contacts: Upsert creates a new contact. It does not look for a matching contact.
			 *     - `true`, and the location does not allow duplicate contacts: this field is ignored. Upsert looks for a matching contact, updates it if found, and creates a new contact if not.
			 *     - `false` or not sent: Upsert looks for a matching contact, updates it if found, and creates a new contact if not. This is the same whether or not the location allows duplicate contacts.
			 *
			 *     See the Upsert Contact description for how a matching contact is found.
			 * @default false
			 * @example false
			 */
			createNewIfDuplicateAllowed: boolean
			/**
			 * @description List of custom field values to assign to the contact
			 * @example [
			 *       {
			 *         "id": "6dvNaf7VhkQ9snc5vnjJ",
			 *         "key": "my_custom_field",
			 *         "fieldValue": "My Text"
			 *       }
			 *     ]
			 */
			customFields?: (
				| components['schemas']['TextField']
				| components['schemas']['LargeTextField']
				| components['schemas']['SingleSelectField']
				| components['schemas']['RadioField']
				| components['schemas']['NumericField']
				| components['schemas']['MonetoryField']
				| components['schemas']['CheckboxField']
				| components['schemas']['MultiSelectField']
				| components['schemas']['FileField']
			)[]
			/**
			 * @description The birth date of the contact. Supported formats: YYYY/MM/DD, MM/DD/YYYY, YYYY-MM-DD, MM-DD-YYYY, YYYY.MM.DD, MM.DD.YYYY, YYYY_MM_DD, MM_DD_YYYY
			 * @example 1990-09-25
			 */
			dateOfBirth?: string | null
			/**
			 * @description Global Do Not Disturb switch for all channels; `true` blocks every channel irrespective of current `dndSettings`, and it does not add or change any `dndSettings` entry
			 * @example true
			 */
			dnd?: boolean
			/**
			 * @description Per-channel DND settings, independent of the global `dnd` switch; channel keys are `Call`, `Email`, `SMS`, `WhatsApp`, `GMB` and `FB` on this Version, and lowercase keys are rejected with 422.
			 *
			 *     Channels you leave out keep their current status. The `permanent` status is normally set by the platform, for example after an SMS opt-out. Through this API:
			 *
			 *     - Create Contact, and Upsert when it creates a contact, reject `permanent` on any channel with 401.
			 *     - Update Contact, and Upsert when it updates a contact, can set `Email` to `permanent` and can change a `permanent` `Email` back to `active` or `inactive`.
			 *     - Changing `SMS` or `WhatsApp` to or from `permanent` returns 401. Changing `Call`, `GMB` or `FB` to or from `permanent` returns 400.
			 *     - Sending `permanent` for a channel that is already `permanent` is accepted. The status stays `permanent`, and the `message` and `code` of the channel are replaced with the values you send.
			 * @example {
			 *       "Call": {
			 *         "status": "active",
			 *         "message": "Do not call"
			 *       },
			 *       "Email": {
			 *         "status": "inactive"
			 *       }
			 *     }
			 */
			dndSettings?: components['schemas']['DndSettingsSchema']
			/**
			 * @description Email address of the contact
			 * @example rosan@deos.com
			 */
			email?: string | null
			/**
			 * @description First name of the contact
			 * @example Rosan
			 */
			firstName?: string | null
			/**
			 * @deprecated
			 * @description Gender of the contact. Before v4, Create, Update and Upsert accept it, and the contact returned by Get, lookup, duplicate search and the write responses includes it; Search results do not. Deprecated: from v4 on it is neither accepted nor returned, so store gender in a contact custom field instead.
			 * @example male
			 */
			gender?: string
			/**
			 * @description Do Not Disturb for inbound communication from the contact, independent of `dnd` and `dndSettings`; only the `all` key is accepted, with status `active` or `inactive`, and any other key is rejected with 422
			 * @example {
			 *       "all": {
			 *         "status": "active",
			 *         "message": "Do not contact me"
			 *       }
			 *     }
			 */
			inboundDndSettings?: components['schemas']['InboundDndSettingsSchema']
			/**
			 * @description Last name of the contact
			 * @example Deo
			 */
			lastName?: string | null
			/**
			 * @description Location Id the contact should be created under
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Full name of the contact
			 * @example Rosan Deo
			 */
			name?: string | null
			/**
			 * @description Phone number of the contact.
			 *
			 *     Phone numbers in `phone` and `additionalPhones` are saved in E.164 format, for example `+14155550123`. Send E.164 when you can. A number without a country code is read as a number in the `country` you send. If you do not send `country`, the contact's saved country is used on update, then the location's country, then US. Spaces, dashes and brackets are removed.
			 * @example +14155550123
			 */
			phone?: string | null
			/**
			 * @description Postal code of the contact. A number is saved as a string. On update, send `null` to remove it. An empty string leaves it unchanged.
			 * @example 35061
			 */
			postalCode?: string | null
			/**
			 * @description Source from which the contact was created
			 * @example public api
			 */
			source?: string
			/**
			 * @description State of the contact
			 * @example AL
			 */
			state?: string | null
			/**
			 * @description Tags for the contact. When Upsert creates a contact, the contact gets these tags. When Upsert updates an existing contact, this list replaces all of the contact's tags: tags that are not in the list are removed, and an empty array removes every tag. Leave this field out to keep the current tags. Tag names are saved in lowercase, and a tag that does not exist in the location yet is created.
			 *
			 *     To add or remove tags without replacing the others, use Add Tags (`POST /contacts/{contactId}/tags`) or Remove Tags (`DELETE /contacts/{contactId}/tags`).
			 * @example [
			 *       "nisi sint commodo amet",
			 *       "consequat"
			 *     ]
			 */
			tags?: string[]
			/**
			 * @description Timezone of the contact
			 * @example America/Chihuahua
			 */
			timezone?: string | null
			/**
			 * @description Contact type. One of the options of the location's Contact Type field (`lead` and `customer` by default), matched by option value or option name, ignoring case. When Upsert creates the contact, a value that is not sent or matches no option gives the contact the first option. When Upsert updates a contact, a value that matches no option does not change the contact's type.
			 * @example lead
			 */
			type?: string
			/**
			 * @description Website URL of the contact
			 * @example https://www.tesla.com
			 */
			website?: string | null
		}
		UpsertContactsSuccessfulResponseDto: {
			/**
			 * @description The upserted contact details
			 * @example {
			 *       "id": "seD4PfOuKoVMLkEZqohJ",
			 *       "name": "rubika deo",
			 *       "firstName": "rubika",
			 *       "lastName": "Deo",
			 *       "email": "rubika@deos.com",
			 *       "phone": "+18832327657",
			 *       "locationId": "ve9EPM428h8vShlRW1KT"
			 *     }
			 */
			contact: components['schemas']['GetContectByIdSchema']
			/**
			 * @description Whether a new contact was created (true) or an existing one was updated (false)
			 * @example true
			 */
			new: boolean
			/**
			 * @description Unique trace identifier for this operation
			 * @example abc123trace
			 */
			traceId?: string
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
	'get-contacts': {
		parameters: {
			query: {
				/** @description Limit Per Page records count. will allow maximum up to 100 and default will be 20 */
				limit?: number
				/** @description Location Id */
				locationId: string
				/** @description Contact Query */
				query?: string
				/** @description Start Afte */
				startAfter?: number
				/** @description Start After Id */
				startAfterId?: string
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
					'application/json': components['schemas']['ContactsSearchSuccessfulResponseDto']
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
			/** @description Unauthorized. Returned when the token is missing or invalid, does not have the scope this endpoint requires ("The token is not authorized for this scope."), or cannot be used for this location or its user (for example "Token's user type mismatch!" or "You are not authorised to access this location!"). */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Forbidden. Returned when the token does not have access to the location of the contact or of the requested `locationId`. The message is "The token does not have access to this location." */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ForbiddenDTO']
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
		}
	}
	'create-contact': {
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
				'application/json': components['schemas']['CreateContactDto']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateContactsSuccessfulResponseDto']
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
			/** @description Unauthorized. Returned when the token is missing or invalid, does not have the scope this endpoint requires ("The token is not authorized for this scope."), or cannot be used for this location or its user (for example "Token's user type mismatch!" or "You are not authorised to access this location!"). */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Forbidden. Returned when the token does not have access to the location of the contact or of the requested `locationId`. The message is "The token does not have access to this location." */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ForbiddenDTO']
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
		}
	}
	'get-contact': {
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
				/** @description Contact Id */
				contactId: string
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
					'application/json': components['schemas']['ContactsByIdSuccessfulResponseDto']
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
			/** @description Unauthorized. Returned when the token is missing or invalid, does not have the scope this endpoint requires ("The token is not authorized for this scope."), or cannot be used for this location or its user (for example "Token's user type mismatch!" or "You are not authorised to access this location!"). */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Forbidden. Returned when the token does not have access to the location of the contact or of the requested `locationId`. The message is "The token does not have access to this location." */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ForbiddenDTO']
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
		}
	}
	'update-contact': {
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
				/** @description Contact Id */
				contactId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateContactDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UpdateContactsSuccessfulResponseDto']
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
			/** @description Unauthorized. Returned when the token is missing or invalid, does not have the scope this endpoint requires ("The token is not authorized for this scope."), or cannot be used for this location or its user (for example "Token's user type mismatch!" or "You are not authorised to access this location!"). */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Forbidden. Returned when the token does not have access to the location of the contact or of the requested `locationId`. The message is "The token does not have access to this location." */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ForbiddenDTO']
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
		}
	}
	'delete-contact': {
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
				/** @description Unique identifier of the contact */
				contactId: string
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
					'application/json': components['schemas']['DeleteContactsSuccessfulResponseDto']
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
			/** @description Unauthorized. Returned when the token is missing or invalid, does not have the scope this endpoint requires ("The token is not authorized for this scope."), or cannot be used for this location or its user (for example "Token's user type mismatch!" or "You are not authorised to access this location!"). */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Forbidden. Returned when the token does not have access to the location of the contact or of the requested `locationId`. The message is "The token does not have access to this location." */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ForbiddenDTO']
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
		}
	}
	'get-appointments-for-contact': {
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
				/** @description Contact Id */
				contactId: string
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
					'application/json': components['schemas']['GetEventsSuccessfulResponseDto']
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
	'add-contact-to-campaign': {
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
				/** @description Campaign Id */
				campaignId: string
				/** @description Contact Id */
				contactId: string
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
					'application/json': components['schemas']['CreateDeleteCantactsCampaignsSuccessfulResponseDto']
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
	'remove-contact-from-campaign': {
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
				/** @description Campaign Id */
				campaignId: string
				/** @description Contact Id */
				contactId: string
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
					'application/json': components['schemas']['CreateDeleteCantactsCampaignsSuccessfulResponseDto']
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
	'remove-contact-from-every-campaign': {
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
				/** @description Contact Id */
				contactId: string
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
					'application/json': components['schemas']['CreateDeleteCantactsCampaignsSuccessfulResponseDto']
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
	'add-followers-contact': {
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
				/** @description Contact Id */
				contactId: string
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
	'remove-followers-contact': {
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
				/** @description Contact Id */
				contactId: string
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
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DeleteFollowersSuccessfulResponseDto']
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
	'get-all-notes': {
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
				/** @description Contact Id */
				contactId: string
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
					'application/json': components['schemas']['GetNotesListSuccessfulResponseDto']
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
	'create-note': {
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
				/** @description Contact Id */
				contactId: string
			}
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
	'get-note': {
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
				/** @description Contact Id */
				contactId: string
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
	'update-note': {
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
				/** @description Contact Id */
				contactId: string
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
	'delete-note': {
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
				/** @description Contact Id */
				contactId: string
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
	'add-tags': {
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
				/** @description Contact Id */
				contactId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['TagsDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateAddTagSuccessfulResponseDto']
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
	'remove-tags': {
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
				/** @description Contact Id */
				contactId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['TagsDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateDeleteTagSuccessfulResponseDto']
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
	'get-all-tasks': {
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
				/** @description Contact Id */
				contactId: string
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
					'application/json': components['schemas']['TasksListSuccessfulResponseDto']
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
	'create-task': {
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
				/** @description Contact Id */
				contactId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateTaskParams']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TaskByIsSuccessfulResponseDto']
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
	'get-task': {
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
				/** @description Contact Id */
				contactId: string
				/** @description Task Id */
				taskId: string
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
					'application/json': components['schemas']['TaskByIsSuccessfulResponseDto']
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
	'update-task': {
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
				/** @description Contact Id */
				contactId: string
				/** @description Task Id */
				taskId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateTaskBody']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TaskByIsSuccessfulResponseDto']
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
	'delete-task': {
		parameters: {
			query?: {
				/** @description When `true`, deletes the task entirely. When `false` or omitted, only removes the task's association with this contact and keeps the task. */
				deleteTask?: boolean
			}
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Contact Id */
				contactId: string
				/** @description Task Id */
				taskId: string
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
					'application/json': components['schemas']['DeleteTaskSuccessfulResponseDto']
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
	'update-task-completed': {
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
				/** @description Contact Id */
				contactId: string
				/** @description Task Id */
				taskId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateTaskStatusParams']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TaskByIsSuccessfulResponseDto']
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
	'add-contact-to-workflow': {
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
				/** @description Contact Id */
				contactId: string
				/** @description Workflow Id */
				workflowId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateWorkflowDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ContactsWorkflowSuccessfulResponseDto']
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
	'delete-contact-from-workflow': {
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
				/** @description Contact Id */
				contactId: string
				/** @description Workflow Id */
				workflowId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateWorkflowDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ContactsWorkflowSuccessfulResponseDto']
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
	'add-remove-contact-from-business': {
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
				'application/json': components['schemas']['ContactsBusinessUpdate']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ContactsBulkUpateResponse']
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
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Whether to add the tags to or remove them from the contacts */
				type: 'add' | 'remove'
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateTagsDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UpdateTagsResponseDTO']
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
	'get-contacts-by-businessId': {
		parameters: {
			query: {
				/** @description Maximum number of records per page (up to 100, default 25) */
				limit?: string
				/** @description Location Id */
				locationId: string
				/** @description Matches the start of the contact's name, company name, email or tag, or of the phone number when the value is a number. */
				query?: string
				/** @description Number of records to skip */
				skip?: string
				/**
				 * @description Cursor for the next page. Copy the `startAfter` value of the last contact in the previous response. It holds two values: the contact's indexed name and its contact identifier.
				 *
				 *     - Send it as one comma-separated string (`startAfter=eleanor sakai,xurJiljRhcxpwRYXbxUU`) or as the parameter repeated twice (`startAfter=eleanor sakai&startAfter=xurJiljRhcxpwRYXbxUU`).
				 *     - Use the repeated form when the name contains a comma.
				 *     - When `startAfter` is sent, `skip` is ignored.
				 */
				startAfter?: string | string[]
			}
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Business Id */
				businessId: string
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
					'application/json': components['schemas']['ContactsSearchSuccessfulResponseDto']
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
			/** @description Unauthorized. Returned when the token is missing or invalid, does not have the scope this endpoint requires ("The token is not authorized for this scope."), or cannot be used for this location or its user (for example "Token's user type mismatch!" or "You are not authorised to access this location!"). */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Forbidden. Returned when the token does not have access to the location of the contact or of the requested `locationId`. The message is "The token does not have access to this location." */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ForbiddenDTO']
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
		}
	}
	'search-contacts-advanced': {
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
				'application/json': components['schemas']['SearchBodyV2DTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['SearchContactSuccessResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'count-contacts': {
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
				'application/json': {
					/**
					 * @description Filters, or groups of filters, the same as `filters` on Search Contacts. Top-level items are combined with AND.
					 * @example [
					 *       {
					 *         "field": "tags",
					 *         "operator": "eq",
					 *         "value": "vip"
					 *       },
					 *       {
					 *         "group": "OR",
					 *         "filters": [
					 *           {
					 *             "field": "type",
					 *             "operator": "eq",
					 *             "value": "lead"
					 *           },
					 *           {
					 *             "field": "type",
					 *             "operator": "eq",
					 *             "value": "customer"
					 *           }
					 *         ]
					 *       }
					 *     ]
					 */
					filters?: {
						/**
						 * @description Field to filter on (filter item)
						 * @example tags
						 */
						field?: string
						/**
						 * @description Nested filters or groups, in the same form (group item)
						 * @example [
						 *       {
						 *         "field": "type",
						 *         "operator": "eq",
						 *         "value": "lead"
						 *       }
						 *     ]
						 */
						filters?: Record<string, never>[]
						/**
						 * @description How the nested filters are combined (group item)
						 * @example OR
						 * @enum {string}
						 */
						group?: 'AND' | 'OR'
						/**
						 * @description Operator (filter item), e.g. `eq`, `not_eq`, `contains`, `not_contains`, `exists`, `not_exists`, `range`. See the filters reference on Search Contacts for the operators each field supports.
						 * @example eq
						 */
						operator?: string
						/**
						 * @description Value to compare with (filter item). Not sent for `exists` / `not_exists`; `{ gte, lte, gt, lt }` for `range`.
						 * @example vip
						 */
						value?:
							| string
							| number
							| boolean
							| string[]
							| Record<string, never>
					}[]
					/**
					 * @description Location Id
					 * @example ve9EPM428h8vShlRW1KT
					 */
					locationId: string
					/**
					 * @description Free-text search, the same as `query` on Search Contacts
					 * @example john
					 */
					query?: string
				}
			}
		}
		responses: {
			/** @description Success */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['SearchCountSuccessResponseDto']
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
			/** @description Forbidden - the token does not have access to this location */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ForbiddenDTO']
				}
			}
			/** @description Unprocessable Entity - locationId is missing */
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
	'get-duplicate-contact': {
		parameters: {
			query: {
				/** @description Email — URL-encoded. E.g. test+abc@gmail.com → test%2Babc%40gmail.com */
				email?: string
				/** @description Location Id */
				locationId: string
				/** @description Phone number to look for. URL-encode it, so `+14155550123` becomes `%2B14155550123`. */
				number?: string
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
			/** @description The matching contact along with the field it was matched on, or `contact: null` when there is no duplicate */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DuplicateContactResponseDto']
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
	'upsert-contact': {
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
				'application/json': components['schemas']['UpsertContactDto']
			}
		}
		responses: {
			/** @description Successful response. Upsert returns 201 for both outcomes: when it creates a new contact and when it matches or updates an existing one. Use the **new** field to tell them apart: true means a contact was created, false means an existing contact was used. */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UpsertContactsSuccessfulResponseDto']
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
			/** @description Unauthorized. Returned when the token is missing or invalid, does not have the scope this endpoint requires ("The token is not authorized for this scope."), or cannot be used for this location or its user (for example "Token's user type mismatch!" or "You are not authorised to access this location!"). */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Forbidden. Returned when the token does not have access to the location of the contact or of the requested `locationId`. The message is "The token does not have access to this location." */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ForbiddenDTO']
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
		}
	}
}
