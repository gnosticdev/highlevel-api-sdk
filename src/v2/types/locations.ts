export interface paths {
	'/locations/': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create Sub-Account (Formerly Location)
		 * @description <div>
		 *                       <p>Create a new Sub-Account (Formerly Location) based on the data provided</p>
		 *                       <div>
		 *     <span>
		 *                          :::info
		 *      This feature is only available on Agency Pro ($497) plan.
		 *      :::
		 *      </span>
		 *                       </div>
		 *                     </div>
		 */
		post: operations['create-location']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Sub-Account (Formerly Location)
		 * @description Get details of a Sub-Account (Formerly Location) by passing the sub-account id
		 */
		get: operations['get-location']
		/**
		 * Put Sub-Account (Formerly Location)
		 * @description Update a Sub-Account (Formerly Location) based on the data provided
		 */
		put: operations['put-location']
		post?: never
		/**
		 * Delete Sub-Account (Formerly Location)
		 * @description Delete a Sub-Account (Formerly Location) from the Agency
		 */
		delete: operations['delete-location']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/conversationChannels/{type}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Conversation Channel
		 * @description Get the conversation channel providers configured for a location by type (SMS or Email)
		 */
		get: operations['get-conversation-channel']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/customFields': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Custom Fields
		 * @description Get Custom Fields
		 */
		get: operations['get-custom-fields']
		put?: never
		/**
		 * Create Custom Field
		 * @description Create Custom Field
		 */
		post: operations['create-custom-field']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/customFields/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Custom Field
		 * @description Get Custom Field
		 */
		get: operations['get-custom-field']
		/**
		 * Update Custom Field
		 * @description Update Custom Field
		 */
		put: operations['update-custom-field']
		post?: never
		/**
		 * Delete Custom Field
		 * @description Delete Custom Field
		 */
		delete: operations['delete-custom-field']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/customFields/upload': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Uploads File to customFields
		 * @description Uploads File to customFields
		 */
		post: operations['upload-file-customFields']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/customValues': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Custom Values
		 * @deprecated
		 * @description Get Custom Values. Use [GET /locations/{locationId}/custom-values](/docs/v3/ghl/locations/get-custom-values-v-3) with the header `Version: v3` instead. Returns every custom value of the location in one response. There is no paging: `limit` and `skip` are ignored.
		 */
		get: operations['get-custom-values']
		put?: never
		/**
		 * Create Custom Value
		 * @deprecated
		 * @description Create Custom Value. Use [POST /locations/{locationId}/custom-values](/docs/v3/ghl/locations/create-custom-value-v-3) with the header `Version: v3` instead. The merge key (`fieldKey`) is built from the name: runs of whitespace (spaces, tabs, new lines) become `_`, every character other than a-z, A-Z, 0-9 and `_` is removed (accented letters included), and the result is lowercased. For example `ZZ Mixed Case Name` → `zz_mixed_case_name`, `zz Ünïcödé café` → `zz_ncd_caf`, `zz-dash/slash.dot` → `zzdashslashdot`. The key is set once, at create: renaming the custom value keeps its key. Two names that give the same key clash (400). A name with none of those characters (only spaces, symbols or non-Latin letters) builds an empty key, and only one custom value per location can have it. `value` is optional and has no length limit.
		 */
		post: operations['create-custom-value']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/customValues/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Custom Value
		 * @deprecated
		 * @description Get Custom Value. Use [GET /locations/{locationId}/custom-values/{id}](/docs/v3/ghl/locations/get-custom-value-v-3) with the header `Version: v3` instead.
		 */
		get: operations['get-custom-value']
		/**
		 * Update Custom Value
		 * @deprecated
		 * @description Update Custom Value. Use [PUT /locations/{locationId}/custom-values/{id}](/docs/v3/ghl/locations/update-custom-value-v-3) with the header `Version: v3` instead. Renaming a custom value keeps its merge key (`fieldKey`): the key is set once, at create. A new name that would build the key of another custom value is refused (400). `value` has no length limit. Send `value` on every update: an update without it clears the stored value.
		 */
		put: operations['update-custom-value']
		post?: never
		/**
		 * Delete Custom Value
		 * @deprecated
		 * @description Delete Custom Value. Use [DELETE /locations/{locationId}/custom-values/{id}](/docs/v3/ghl/locations/delete-custom-value-v-3) with the header `Version: v3` instead.
		 */
		delete: operations['delete-custom-value']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/permissions': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Permissions
		 * @deprecated
		 * @description Deprecated. Get Sub-Account (Formerly Location) permissions. Use `GET /locations/{locationId}/features` (feature-permissions framework) by sending the `Version: v3` header.
		 */
		get: operations['get-location-permissions']
		/**
		 * Update Permissions
		 * @deprecated
		 * @description Deprecated. Update Sub-Account (Formerly Location) permissions. Use `PUT /locations/{locationId}/features` or `PATCH /locations/{locationId}/features` (feature-permissions framework) by sending the `Version: v3` header.
		 */
		put: operations['update-location-permissions']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/recurring-tasks': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create Recurring Task
		 * @description Create Recurring Task
		 */
		post: operations['create-recurring-task']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/recurring-tasks/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Recurring Task By Id
		 * @description Get Recurring Task By Id
		 */
		get: operations['get-recurring-task-by-id']
		/**
		 * Update Recurring Task
		 * @description Update Recurring Task
		 */
		put: operations['update-recurring-task']
		post?: never
		/**
		 * Delete Recurring Task
		 * @description Delete Recurring Task
		 */
		delete: operations['delete-recurring-task']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/tags': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Tags
		 * @description Get Sub-Account (Formerly Location) Tags
		 */
		get: operations['get-location-tags']
		put?: never
		/**
		 * Create Tag
		 * @description Creates a tag in the sub-account. The name is stored lowercased and trimmed, and names are unique ignoring case: creating a name that already exists returns 400.
		 */
		post: operations['create-tag']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/tags/{tagId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get tag by id
		 * @description Get tag by id
		 */
		get: operations['get-tag-by-id']
		/**
		 * Update tag
		 * @description Updates a tag. A new name is stored lowercased and trimmed; renaming to a name another tag already has returns 400.
		 */
		put: operations['update-tag']
		post?: never
		/**
		 * Delete tag
		 * @description Delete tag
		 */
		delete: operations['delete-tag']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/tasks/search': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Task Search Filter
		 * @description Task Search
		 */
		post: operations['task-search']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/templates': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * GET all or email/sms templates
		 * @description GET all or email/sms templates
		 */
		get: operations['GET-all-or-email-sms-templates']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/templates/{id}': {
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
		 * DELETE an email/sms template
		 * @description DELETE an email/sms template
		 */
		delete: operations['DELETE-an-email-sms-template']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/{locationId}/timezones': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Fetch Timezones
		 * @description Fetch the available timezones
		 */
		get: operations['get-timezones']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/locations/search': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Search
		 * @description Search Sub-Account (Formerly Location)
		 */
		get: operations['search-locations']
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
		BusinessSchema: {
			/** @example MIG 14, Delhi */
			address?: string
			/** @example delhi */
			city?: string
			/** @example IN */
			country?: string
			/** @example https://dummyimage.com/o/locationPhotos%2Fve9EPM428h8vShlRW1KT.jpeg */
			logoUrl?: string
			/** @example dentist */
			name?: string
			/** @example 567654 */
			postalCode?: string
			/** @example delhi */
			state?: string
			/** @example America/Chicago */
			timezone?: string
			/** @example https://gohighlevel.com/ */
			website?: string
		}
		ConversationChannelEntrySchema: {
			conversationProvider: components['schemas']['ConversationProviderSchema']
		}
		ConversationChannelSchema: {
			/** @description List of Email providers configured for this location */
			Email?: components['schemas']['ConversationChannelEntrySchema'][]
			/** @description List of SMS providers configured for this location */
			SMS?: components['schemas']['ConversationChannelEntrySchema'][]
		}
		ConversationProviderSchema: {
			/**
			 * @description Provider ID
			 * @example twilio_provider
			 */
			_id: string
			/**
			 * @description Whether this is the default provider
			 * @example true
			 */
			default: boolean
			/**
			 * @description Provider name
			 * @example Twilio
			 */
			name: string
			/**
			 * @description Provider type
			 * @example SMS
			 * @enum {string}
			 */
			type: 'SMS' | 'Email'
		}
		CreateCustomFieldsDTO: {
			/**
			 * @example [
			 *       ".pdf",
			 *       ".docx",
			 *       ".jpeg"
			 *     ]
			 */
			acceptedFormat?: string[]
			/**
			 * @description Data type of the custom field.
			 * @example TEXT
			 * @enum {string}
			 */
			dataType:
				| 'TEXT'
				| 'LARGE_TEXT'
				| 'NUMERICAL'
				| 'PHONE'
				| 'MONETORY'
				| 'CHECKBOX'
				| 'SINGLE_OPTIONS'
				| 'MULTIPLE_OPTIONS'
				| 'FLOAT'
				| 'TIME'
				| 'DATE'
				| 'TEXTBOX_LIST'
				| 'FILE_UPLOAD'
				| 'SIGNATURE'
				| 'RADIO'
				| 'URL'
				| 'DATE_TIME'
				| 'USER'
				| 'RICH_TEXT'
			/**
			 * @description Date/time validation. Required for TIME and DATE_TIME; optional for DATE when using validation rules.
			 * @example {
			 *       "mode": "range",
			 *       "rangeMin": "2026-01-01",
			 *       "rangeMax": "2026-12-31"
			 *     }
			 */
			dateTimeValidation?: components['schemas']['DateTimeValidationDto']
			/** @example false */
			isMultipleFile?: boolean
			/** @example 2 */
			maxNumberOfFiles?: number
			/**
			 * @description Model of the custom field you want to create
			 * @example opportunity
			 * @enum {string}
			 */
			model?: 'contact' | 'opportunity'
			/** @example Custom Field */
			name: string
			/**
			 * @description Option rendering mode for RADIO / CHECKBOX. One of TEXT_ONLY, TEXT_WITH_ICON, TEXT_WITH_IMAGE. Defaults to TEXT_ONLY.
			 * @example TEXT_WITH_IMAGE
			 * @enum {string}
			 */
			optionDisplayType?:
				| 'TEXT_ONLY'
				| 'TEXT_WITH_ICON'
				| 'TEXT_WITH_IMAGE'
			/** @example Placeholder Text */
			placeholder?: string
			/**
			 * @default 0
			 * @example 0
			 */
			position: number
			textBoxListOptions?: (
				| components['schemas']['textBoxListOptionsSchema']
				| components['schemas']['textBoxListOptionsSchema']
			)[]
			/**
			 * @description URL validation rules. Required when dataType is URL.
			 * @example {
			 *       "mode": "allow_only",
			 *       "allowedDomains": [
			 *         "example.com"
			 *       ]
			 *     }
			 */
			urlValidation?: components['schemas']['UrlValidationDto']
			/**
			 * @description User field options. Required when dataType is USER. multiSelect cannot be changed after create.
			 * @example {
			 *       "multiSelect": false
			 *     }
			 */
			userFieldConfig?: components['schemas']['UserFieldConfigDto']
		}
		CreateLocationDto: {
			/**
			 * @description The address of the business for which sub-account is created
			 * @example 4th fleet street
			 */
			address?: string
			/**
			 * @description The city where the business is located for which sub-account is created
			 * @example New York
			 */
			city?: string
			/**
			 * @description Company/Agency Id
			 * @example UAXssdawIWAWD
			 */
			companyId: string
			/**
			 * @description The 2 letter country-code in which the business is present for which sub-account is created
			 * @example US
			 * @enum {string}
			 */
			country?:
				| 'AF'
				| 'AX'
				| 'AL'
				| 'DZ'
				| 'AS'
				| 'AD'
				| 'AO'
				| 'AI'
				| 'AQ'
				| 'AG'
				| 'AR'
				| 'AM'
				| 'AW'
				| 'AU'
				| 'AT'
				| 'AZ'
				| 'BS'
				| 'BH'
				| 'BD'
				| 'BB'
				| 'BY'
				| 'BE'
				| 'BZ'
				| 'BJ'
				| 'BM'
				| 'BT'
				| 'BO'
				| 'BA'
				| 'BW'
				| 'BV'
				| 'BR'
				| 'IO'
				| 'BN'
				| 'BG'
				| 'BF'
				| 'BI'
				| 'KH'
				| 'CM'
				| 'CA'
				| 'CV'
				| 'KY'
				| 'CF'
				| 'TD'
				| 'CL'
				| 'CN'
				| 'CX'
				| 'CC'
				| 'CO'
				| 'KM'
				| 'CG'
				| 'CD'
				| 'CK'
				| 'CR'
				| 'CI'
				| 'HR'
				| 'CU'
				| 'CY'
				| 'CZ'
				| 'DK'
				| 'DJ'
				| 'DM'
				| 'DO'
				| 'EC'
				| 'EG'
				| 'SV'
				| 'GQ'
				| 'ER'
				| 'EE'
				| 'ET'
				| 'FK'
				| 'FO'
				| 'FJ'
				| 'FI'
				| 'FR'
				| 'GF'
				| 'PF'
				| 'TF'
				| 'GA'
				| 'GM'
				| 'GE'
				| 'DE'
				| 'GH'
				| 'GI'
				| 'GR'
				| 'GL'
				| 'GD'
				| 'GP'
				| 'GU'
				| 'GT'
				| 'GG'
				| 'GN'
				| 'GW'
				| 'GY'
				| 'HT'
				| 'HM'
				| 'VA'
				| 'HN'
				| 'HK'
				| 'HU'
				| 'IS'
				| 'IN'
				| 'ID'
				| 'IR'
				| 'IQ'
				| 'IE'
				| 'IM'
				| 'IL'
				| 'IT'
				| 'JM'
				| 'JP'
				| 'JE'
				| 'JO'
				| 'KZ'
				| 'KE'
				| 'KI'
				| 'KP'
				| 'KR'
				| 'XK'
				| 'KW'
				| 'KG'
				| 'LA'
				| 'LV'
				| 'LB'
				| 'LS'
				| 'LR'
				| 'LY'
				| 'LI'
				| 'LT'
				| 'LU'
				| 'MO'
				| 'MK'
				| 'MG'
				| 'MW'
				| 'MY'
				| 'MV'
				| 'ML'
				| 'MT'
				| 'MH'
				| 'MQ'
				| 'MR'
				| 'MU'
				| 'YT'
				| 'MX'
				| 'FM'
				| 'MD'
				| 'MC'
				| 'MN'
				| 'ME'
				| 'MS'
				| 'MA'
				| 'MZ'
				| 'MM'
				| 'NA'
				| 'NR'
				| 'NP'
				| 'NL'
				| 'AN'
				| 'NC'
				| 'NZ'
				| 'NI'
				| 'NE'
				| 'NG'
				| 'NU'
				| 'NF'
				| 'MP'
				| 'NO'
				| 'OM'
				| 'PK'
				| 'PW'
				| 'PS'
				| 'PA'
				| 'PG'
				| 'PY'
				| 'PE'
				| 'PH'
				| 'PN'
				| 'PL'
				| 'PT'
				| 'PR'
				| 'QA'
				| 'RE'
				| 'RO'
				| 'RU'
				| 'RW'
				| 'SH'
				| 'KN'
				| 'LC'
				| 'MF'
				| 'PM'
				| 'VC'
				| 'WS'
				| 'SM'
				| 'ST'
				| 'SA'
				| 'SN'
				| 'RS'
				| 'SC'
				| 'SL'
				| 'SG'
				| 'SX'
				| 'SK'
				| 'SI'
				| 'SB'
				| 'SO'
				| 'ZA'
				| 'GS'
				| 'ES'
				| 'LK'
				| 'SD'
				| 'SR'
				| 'SJ'
				| 'SZ'
				| 'SE'
				| 'CH'
				| 'SY'
				| 'TW'
				| 'TJ'
				| 'TZ'
				| 'TH'
				| 'TL'
				| 'TG'
				| 'TK'
				| 'TO'
				| 'TT'
				| 'TN'
				| 'TR'
				| 'TM'
				| 'TC'
				| 'TV'
				| 'UG'
				| 'GB'
				| 'UA'
				| 'AE'
				| 'US'
				| 'UM'
				| 'UY'
				| 'UZ'
				| 'VU'
				| 'VE'
				| 'VN'
				| 'VG'
				| 'VI'
				| 'WF'
				| 'EH'
				| 'YE'
				| 'ZM'
				| 'ZW'
			/** @description The mailgun credentials for location */
			mailgun?: components['schemas']['MailgunSchema']
			/**
			 * @description The name for the sub-account/location
			 * @example Mark Shoes
			 */
			name: string
			/**
			 * @description The phone number of the business for which sub-account is created with the appropriate country-code
			 * @example +1410039940
			 */
			phone?: string
			/**
			 * @description The postal code of the business for which sub-account is created
			 * @example 567654
			 */
			postalCode?: string
			/**
			 * @example {
			 *       "firstName": "John",
			 *       "lastName": "Doe",
			 *       "email": "john.doe@mail.com"
			 *     }
			 */
			prospectInfo?: components['schemas']['ProspectInfoDto']
			/** @description The default settings for location */
			settings?: components['schemas']['SettingsSchema']
			/**
			 * @description The snapshot ID to be loaded into the location.
			 * @example XXXXXXXXXXX
			 */
			snapshotId?: string
			/** @description The social media links for location */
			social?: components['schemas']['SocialSchema']
			/**
			 * @description The state in which the business operates for which sub-account is created
			 * @example Illinois
			 */
			state?: string
			/**
			 * @description The timezone of the business for which sub-account is created
			 * @example US/Central
			 */
			timezone?: string
			/**
			 * @deprecated
			 * @description (DEPRECATED) The twilio credentials for location
			 */
			twilio?: components['schemas']['TwilioSchema']
			/**
			 * @description The website of the business for which sub-account is created
			 * @example https://yourwebsite.com
			 */
			website?: string
		}
		CreateLocationSuccessfulResponseDto: {
			/**
			 * @description The address of the business for which sub-account is created
			 * @example 4th fleet street
			 */
			address?: string
			/**
			 * @description The city where the business is located for which sub-account is created
			 * @example New York
			 */
			city?: string
			/**
			 * @description Company/Agency Id
			 * @example UAXssdawIWAWD
			 */
			companyId?: string
			/**
			 * @description The country in which the business is present for which sub-account is created
			 * @example US
			 * @enum {string}
			 */
			country?:
				| 'AF'
				| 'AX'
				| 'AL'
				| 'DZ'
				| 'AS'
				| 'AD'
				| 'AO'
				| 'AI'
				| 'AQ'
				| 'AG'
				| 'AR'
				| 'AM'
				| 'AW'
				| 'AU'
				| 'AT'
				| 'AZ'
				| 'BS'
				| 'BH'
				| 'BD'
				| 'BB'
				| 'BY'
				| 'BE'
				| 'BZ'
				| 'BJ'
				| 'BM'
				| 'BT'
				| 'BO'
				| 'BA'
				| 'BW'
				| 'BV'
				| 'BR'
				| 'IO'
				| 'BN'
				| 'BG'
				| 'BF'
				| 'BI'
				| 'KH'
				| 'CM'
				| 'CA'
				| 'CV'
				| 'KY'
				| 'CF'
				| 'TD'
				| 'CL'
				| 'CN'
				| 'CX'
				| 'CC'
				| 'CO'
				| 'KM'
				| 'CG'
				| 'CD'
				| 'CK'
				| 'CR'
				| 'CI'
				| 'HR'
				| 'CU'
				| 'CY'
				| 'CZ'
				| 'DK'
				| 'DJ'
				| 'DM'
				| 'DO'
				| 'EC'
				| 'EG'
				| 'SV'
				| 'GQ'
				| 'ER'
				| 'EE'
				| 'ET'
				| 'FK'
				| 'FO'
				| 'FJ'
				| 'FI'
				| 'FR'
				| 'GF'
				| 'PF'
				| 'TF'
				| 'GA'
				| 'GM'
				| 'GE'
				| 'DE'
				| 'GH'
				| 'GI'
				| 'GR'
				| 'GL'
				| 'GD'
				| 'GP'
				| 'GU'
				| 'GT'
				| 'GG'
				| 'GN'
				| 'GW'
				| 'GY'
				| 'HT'
				| 'HM'
				| 'VA'
				| 'HN'
				| 'HK'
				| 'HU'
				| 'IS'
				| 'IN'
				| 'ID'
				| 'IR'
				| 'IQ'
				| 'IE'
				| 'IM'
				| 'IL'
				| 'IT'
				| 'JM'
				| 'JP'
				| 'JE'
				| 'JO'
				| 'KZ'
				| 'KE'
				| 'KI'
				| 'KP'
				| 'KR'
				| 'XK'
				| 'KW'
				| 'KG'
				| 'LA'
				| 'LV'
				| 'LB'
				| 'LS'
				| 'LR'
				| 'LY'
				| 'LI'
				| 'LT'
				| 'LU'
				| 'MO'
				| 'MK'
				| 'MG'
				| 'MW'
				| 'MY'
				| 'MV'
				| 'ML'
				| 'MT'
				| 'MH'
				| 'MQ'
				| 'MR'
				| 'MU'
				| 'YT'
				| 'MX'
				| 'FM'
				| 'MD'
				| 'MC'
				| 'MN'
				| 'ME'
				| 'MS'
				| 'MA'
				| 'MZ'
				| 'MM'
				| 'NA'
				| 'NR'
				| 'NP'
				| 'NL'
				| 'AN'
				| 'NC'
				| 'NZ'
				| 'NI'
				| 'NE'
				| 'NG'
				| 'NU'
				| 'NF'
				| 'MP'
				| 'NO'
				| 'OM'
				| 'PK'
				| 'PW'
				| 'PS'
				| 'PA'
				| 'PG'
				| 'PY'
				| 'PE'
				| 'PH'
				| 'PN'
				| 'PL'
				| 'PT'
				| 'PR'
				| 'QA'
				| 'RE'
				| 'RO'
				| 'RU'
				| 'RW'
				| 'SH'
				| 'KN'
				| 'LC'
				| 'MF'
				| 'PM'
				| 'VC'
				| 'WS'
				| 'SM'
				| 'ST'
				| 'SA'
				| 'SN'
				| 'RS'
				| 'SC'
				| 'SL'
				| 'SG'
				| 'SX'
				| 'SK'
				| 'SI'
				| 'SB'
				| 'SO'
				| 'ZA'
				| 'GS'
				| 'ES'
				| 'LK'
				| 'SD'
				| 'SR'
				| 'SJ'
				| 'SZ'
				| 'SE'
				| 'CH'
				| 'SY'
				| 'TW'
				| 'TJ'
				| 'TZ'
				| 'TH'
				| 'TL'
				| 'TG'
				| 'TK'
				| 'TO'
				| 'TT'
				| 'TN'
				| 'TR'
				| 'TM'
				| 'TC'
				| 'TV'
				| 'UG'
				| 'GB'
				| 'UA'
				| 'AE'
				| 'US'
				| 'UM'
				| 'UY'
				| 'UZ'
				| 'VU'
				| 'VE'
				| 'VN'
				| 'VG'
				| 'VI'
				| 'WF'
				| 'EH'
				| 'YE'
				| 'ZM'
				| 'ZW'
			/** @example test.msgsndr.com */
			domain?: string
			/**
			 * @description The email for the sub-account/location
			 * @example john.doe@mail.com
			 */
			email?: string
			/**
			 * @description Location Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			id?: string
			/**
			 * @description The name for the sub-account/location
			 * @example Mark Shoes
			 */
			name?: string
			/**
			 * @description The phone number of the business for which sub-account is created
			 * @example +1410039940
			 */
			phone?: string
			/**
			 * @description The postal code of the business for which sub-account is created
			 * @example 567654
			 */
			postalCode?: string
			/** @description The default settings for location */
			settings?: components['schemas']['SettingsSchema']
			/** @description The social media links for location */
			social?: components['schemas']['SocialSchema']
			/**
			 * @description The state in which the business operates for which sub-account is created
			 * @example Illinois
			 */
			state?: string
			/**
			 * @description The timezone of the business for which sub-account is created
			 * @example US/Central
			 */
			timezone?: string
			/**
			 * @description The website of the business for which sub-account is created
			 * @example https://yourwebsite.com
			 */
			website?: string
		}
		CustomFieldDeleteSuccessfulResponseDto: {
			/** @example true */
			succeded?: boolean
		}
		CustomFieldSchema: {
			/**
			 * @description Data type of the custom field.
			 * @example TEXT
			 * @enum {string}
			 */
			dataType?:
				| 'TEXT'
				| 'LARGE_TEXT'
				| 'NUMERICAL'
				| 'PHONE'
				| 'MONETORY'
				| 'CHECKBOX'
				| 'SINGLE_OPTIONS'
				| 'MULTIPLE_OPTIONS'
				| 'FLOAT'
				| 'TIME'
				| 'DATE'
				| 'TEXTBOX_LIST'
				| 'FILE_UPLOAD'
				| 'SIGNATURE'
				| 'RADIO'
				| 'URL'
				| 'DATE_TIME'
				| 'USER'
				| 'RICH_TEXT'
			/**
			 * @description Date/time validation (DATE, TIME, DATE_TIME).
			 * @example {
			 *       "mode": "range",
			 *       "rangeMin": "2026-01-01",
			 *       "rangeMax": "2026-12-31"
			 *     }
			 */
			dateTimeValidation?: components['schemas']['DateTimeValidationDto']
			/** @example contact.pincode */
			fieldKey?: string
			/** @example 3sv6UEo51C9Bmpo1cKTq */
			id?: string
			/** @example false */
			isAllowedCustomOption?: boolean
			/** @example true */
			isMultiFileAllowed?: boolean
			/** @example 3sv6UEo51C9Bmpo1cKTq */
			locationId?: string
			/** @example 4 */
			maxFileLimit?: number
			/**
			 * @description Model of the custom field
			 * @example opportunity
			 * @enum {string}
			 */
			model?: 'contact' | 'opportunity'
			/** @example pincode */
			name?: string
			/**
			 * @description Option rendering mode for RADIO / CHECKBOX. One of TEXT_ONLY, TEXT_WITH_ICON, TEXT_WITH_IMAGE.
			 * @example TEXT_WITH_IMAGE
			 * @enum {string}
			 */
			optionDisplayType?:
				| 'TEXT_ONLY'
				| 'TEXT_WITH_ICON'
				| 'TEXT_WITH_IMAGE'
			/** @example [] */
			picklistImageOptions?: string[]
			/**
			 * @example [
			 *       "first option"
			 *     ]
			 */
			picklistOptions?: string[]
			/** @example Pin code */
			placeholder?: string
			/** @example 0 */
			position?: number
			/**
			 * @description URL validation (URL fields).
			 * @example {
			 *       "mode": "allow_only",
			 *       "allowedDomains": [
			 *         "example.com"
			 *       ]
			 *     }
			 */
			urlValidation?: components['schemas']['UrlValidationDto']
			/**
			 * @description User field config (USER fields).
			 * @example {
			 *       "multiSelect": false
			 *     }
			 */
			userFieldConfig?: components['schemas']['UserFieldConfigDto']
		}
		CustomFieldsListSuccessfulResponseDto: {
			customFields?: components['schemas']['CustomFieldSchema'][]
		}
		CustomFieldSuccessfulResponseDto: {
			customField?: components['schemas']['CustomFieldSchema']
		}
		CustomRRulesOptions: {
			/**
			 * @description Max number of task executions
			 * @example 10
			 */
			count?: number
			/**
			 * @description Create Task If Over Due
			 * @example true
			 */
			createTaskIfOverDue?: boolean
			/**
			 * @description 1, 2, 3, ..., 27, 31
			 * @example 15
			 */
			dayOfMonth?: number
			/**
			 * @example MO
			 * @enum {string}
			 */
			dayOfWeek?: 'MO' | 'TU' | 'WE' | 'TH' | 'FR' | 'SA' | 'SU'
			/**
			 * @description Due after seconds
			 * @example 23404000
			 */
			dueAfterSeconds: number
			/**
			 * @description End Date
			 * @example 2021-09-30T00:00:00.000Z
			 */
			endDate?: string
			/** @example 2 */
			interval: number
			/**
			 * @example monthly
			 * @enum {string}
			 */
			intervalType: 'yearly' | 'monthly' | 'weekly' | 'daily' | 'hourly'
			/**
			 * @description 1, 2, ....., 11, 12
			 * @example 1
			 */
			monthOfYear?: number
			/**
			 * @description Start Date
			 * @example 2021-09-30T00:00:00.000Z
			 */
			startDate: string
		}
		CustomValueDeleteSuccessfulResponseDto: {
			/**
			 * @deprecated
			 * @description Legacy, misspelled name of `succeeded`. No version returns it: every delete answers `succeeded`.
			 * @example true
			 */
			succeded?: boolean
			/**
			 * @description Indicates whether the custom value was successfully deleted.
			 * @example true
			 */
			succeeded?: boolean
		}
		CustomValueIdSuccessfulResponseDto: {
			/**
			 * @description The requested custom value object
			 * @example {
			 *       "id": "rWQ709Pb62syqGLceg1x",
			 *       "name": "Custom Field",
			 *       "fieldKey": "{{ custom_values.custom_field }}",
			 *       "value": "Value",
			 *       "locationId": "ve9EPM428h8vShlRW1KT"
			 *     }
			 */
			customValue?: components['schemas']['CustomValueSchema']
		}
		CustomValueNotFoundDTO: {
			/**
			 * @description HTTP status text
			 * @example Not Found
			 */
			error: string
			/**
			 * @description Why the request was refused
			 * @example The custom value id is invalid.
			 */
			message: string
			/**
			 * @description HTTP status code
			 * @example 404
			 */
			statusCode: number
		}
		CustomValueSchema: {
			/**
			 * @description Template variable key used to reference this value, built from the name when the custom value was created: runs of whitespace (spaces, tabs, new lines) become `_`, every character other than a-z, A-Z, 0-9 and `_` is removed (accented letters included), and the result is lowercased. For example `ZZ Mixed Case Name` → `zz_mixed_case_name`, `zz Ünïcödé café` → `zz_ncd_caf`, `zz-dash/slash.dot` → `zzdashslashdot`. The key is set once, at create: renaming the custom value keeps its key. Two names that give the same key clash (400). A name with none of those characters (only spaces, symbols or non-Latin letters) builds an empty key, and only one custom value per location can have it.
			 * @example {{ custom_values.custom_field }}
			 */
			fieldKey?: string
			/**
			 * @description Unique identifier of the custom value
			 * @example rWQ709Pb62syqGLceg1x
			 */
			id?: string
			/**
			 * @description Location ID this custom value belongs to
			 * @example rWQ709Pb6dasyqGLceg1x
			 */
			locationId?: string
			/**
			 * @description Name/label of the custom value
			 * @example Custom Field
			 */
			name?: string
			/**
			 * @description The actual value stored
			 * @example Value
			 */
			value?: string
		}
		customValuesDTO: {
			/**
			 * @description Name/label of the custom value. Leading and trailing spaces are removed. On create, the merge key (`fieldKey`) is built from it: runs of whitespace (spaces, tabs, new lines) become `_`, every character other than a-z, A-Z, 0-9 and `_` is removed (accented letters included), and the result is lowercased. For example `ZZ Mixed Case Name` → `zz_mixed_case_name`, `zz Ünïcödé café` → `zz_ncd_caf`, `zz-dash/slash.dot` → `zzdashslashdot`. The key is set once, at create: renaming the custom value keeps its key. Two names that give the same key clash (400). A name with none of those characters (only spaces, symbols or non-Latin letters) builds an empty key, and only one custom value per location can have it.
			 * @example Custom Field Name
			 */
			name: string
			/**
			 * @description The value to store for this custom value. Optional: a custom value can be created without one. Leading and trailing spaces are removed. There is no length limit.
			 * @example Value
			 */
			value?: string
		}
		CustomValuesListSuccessfulResponseDto: {
			/**
			 * @description Array of custom values for the location
			 * @example []
			 */
			customValues?: components['schemas']['CustomValueSchema'][]
		}
		DateTimeValidationDto: {
			/**
			 * @description For future_only: minimum days from today before a date is selectable
			 * @example 2
			 */
			bufferDays?: number
			/**
			 * @description Days of week 0=Sunday..6=Saturday. Works alongside future_only, past_only, or range modes.
			 * @example [
			 *       1,
			 *       2,
			 *       3,
			 *       4,
			 *       5
			 *     ]
			 */
			daysAllowed?: number[]
			/**
			 * @description For DATE_TIME fields: collect date only, time only, or both (defaults per product if omitted).
			 * @example date_and_time
			 * @enum {string}
			 */
			inputType?: 'date_only' | 'time_only' | 'date_and_time'
			/**
			 * @description any: no restriction. future_only: value must be in future. past_only: value must be in past. range: value within rangeMin-rangeMax.
			 * @example any
			 * @enum {string}
			 */
			mode?: 'any' | 'future_only' | 'past_only' | 'range'
			/**
			 * @description Required when mode is range. ISO date or datetime string
			 * @example 2026-12-31
			 */
			rangeMax?: string
			/**
			 * @description Required when mode is range. ISO date or datetime string
			 * @example 2026-01-01
			 */
			rangeMin?: string
			/**
			 * @description For future_only: rolling window in days from today (e.g. 30 = next 30 days). Mutually exclusive with bufferDays.
			 * @example 30
			 */
			rollingDays?: number
		}
		DeleteRecurringTaskResponseDTO: {
			/**
			 * @description Recurring Task Id
			 * @example sx6wyHhbFdRXh302Lunr
			 */
			id: string
			/**
			 * @description Success
			 * @example true
			 */
			success: boolean
		}
		DuplicateKeyBadRequestDTO: {
			/**
			 * @description HTTP status text
			 * @example Bad Request
			 */
			error?: string
			/**
			 * @description Why the request was refused
			 * @example A custom value with the same key already exists.
			 */
			message: string
			/** @description Only on a merge-key clash: the custom value that already has the key. Absent for every other 400, when the name builds no key (only spaces, symbols or non-Latin letters), and when an update keeps the name. */
			meta?: components['schemas']['DuplicateKeyMetaDto']
			/**
			 * @description HTTP status code
			 * @example 400
			 */
			statusCode: number
		}
		DuplicateKeyMetaDto: {
			/**
			 * @description Id of the custom value that already has the merge key. Its name can differ from the one sent (a rename keeps the key): GET it for its current name before a PUT.
			 * @example kOBjMVAJhFuUeYIojVet
			 */
			existingId: string
			/**
			 * @description The merge key, as the reads return it.
			 * @example {{ custom_values.office_phone }}
			 */
			fieldKey: string
		}
		EmailTemplateSchema: {
			/** @example [] */
			attachments?: unknown[][]
			/** @example <html><head><style>body{font-family: sans-serif;}</style></head><body>testing</body></html> */
			html?: string
			/** @example subject text */
			subject?: string
		}
		FileUploadBody: {
			/**
			 * @description Id(Contact Id/Opportunity Id/Custom Field Id)
			 * @example aWdODOBVOlH1RUFKWQke
			 */
			id?: string
			/**
			 * @description Max number of files
			 * @example 15
			 */
			maxFiles?: string
		}
		FileUploadResponseDto: {
			/**
			 * @description Meta data of uploaded files
			 * @example [
			 *       {
			 *         "fieldname": "FileName.csv",
			 *         "originalname": "FileName.csv",
			 *         "encoding": "7bit",
			 *         "mimetype": "text/csv",
			 *         "size": 2061,
			 *         "url": "https://highlevel-private-staging.storage.googleapis.com/location/Ar4JQgIyuzRsVuwD9RSK/custom-Field/UpZLmohmKEQYn0ymqplY/56e0d7fc-085c-4a07-9e1d-6d8fdac7e710.csv"
			 *       }
			 *     ]
			 */
			meta?: string[]
			/**
			 * @description Uploaded files
			 * @example {
			 *       "FileName.csv": "https://highlevel-private-staging.storage.googleapis.com/location/Ar4JQgIyuzRsVuwD9RSK/custom-Field/UpZLmohmKEQYn0ymqplY/56e0d7fc-085c-4a07-9e1d-6d8fdac7e710.csv"
			 *     }
			 */
			uploadedFiles?: Record<string, never>
		}
		GetConversationChannelListSuccessfulResponseDto: {
			conversationChannel: components['schemas']['ConversationChannelSchema']
		}
		GetEmailTemplateResponseSchema: {
			/** @example 2022-01-27T12:31:19.679Z */
			dateAdded?: string
			/** @example 2yMwhgTNO19bpintqrap */
			id?: string
			/** @example ve9EPM428h8vShlRW1KT */
			locationId?: string
			/** @example email template */
			name?: string
			template?: components['schemas']['EmailTemplateSchema']
			/** @example email */
			type?: string
		}
		GetLocationByIdSchema: {
			/** @example ganthi nagar, gyanbabu chauk motihati */
			address?: string
			business?: components['schemas']['BusinessSchema']
			/** @example motihari */
			city?: string
			/** @example 5DP4iH6HLkQsiKESj6rh */
			companyId?: string
			/** @example IN */
			country?: string
			/** @example test.msgsndr.com */
			domain?: string
			/** @example rane@due.com */
			email?: string
			/** @example Dr. Rane */
			firstName?: string
			/** @example ve9EPM428h8vShlRW1KT */
			id?: string
			/** @example deo */
			lastName?: string
			/** @example https://dummyimage.com/o/locationPhotos%2Fve9EPM428h8vShlRW1KT.jpeg */
			logoUrl?: string
			/** @example dentist */
			name?: string
			/** @example +919039160788 */
			phone?: string
			/** @example 567654 */
			postalCode?: string
			reseller?: Record<string, never>
			settings?: components['schemas']['SettingsSchema']
			social?: components['schemas']['SocialSchema']
			/** @example Loca */
			state?: string
			/** @example America/Chicago */
			timezone?: string
			/** @example https://gohighlevel.com/ */
			website?: string
		}
		GetLocationByIdSuccessfulResponseDto: {
			location?: components['schemas']['GetLocationByIdSchema']
		}
		GetLocationSchema: {
			/**
			 * @description The address of the business for which sub-account is created
			 * @example 4th fleet street
			 */
			address?: string
			/**
			 * @description The city where the business is located for which sub-account is created
			 * @example New York
			 */
			city?: string
			/**
			 * @description The country in which the business is present for which sub-account is created
			 * @example US
			 */
			country?: string
			/**
			 * @description The email for the sub-account/location
			 * @example john.doe@mail.com
			 */
			email?: string
			/**
			 * @description Location Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			id?: string
			/**
			 * @description The name for the sub-account/location
			 * @example Mark Shoes
			 */
			name?: string
			/**
			 * @description The phone number of the business for which sub-account is created
			 * @example +1410039940
			 */
			phone?: string
			/**
			 * @description The postal code of the business for which sub-account is created
			 * @example 567654
			 */
			postalCode?: string
			/** @description The default settings for location */
			settings?: components['schemas']['SettingsSchema']
			/** @description The social media links for location */
			social?: components['schemas']['SocialSchema']
			/**
			 * @description The state in which the business operates for which sub-account is created
			 * @example Illinois
			 */
			state?: string
			/**
			 * @description The timezone of the business for which sub-account is created
			 * @example US/Central
			 */
			timezone?: string
			/**
			 * @description The website of the business for which sub-account is created
			 * @example https://yourwebsite.com
			 */
			website?: string
		}
		GetSmsTemplateResponseSchema: {
			/** @example 2022-01-27T12:31:19.679Z */
			dateAdded?: string
			/** @example 2yMwhgTNO19bpintqrap */
			id?: string
			/** @example ve9EPM428h8vShlRW1KT */
			locationId?: string
			/** @example sms template */
			name?: string
			template?: components['schemas']['SmsTemplateSchema']
			/** @example sms */
			type?: string
			/** @example [] */
			urlAttachments?: string[]
		}
		GetTemplatesSuccessfulResponseDto: {
			templates?: (
				| components['schemas']['GetSmsTemplateResponseSchema']
				| components['schemas']['GetEmailTemplateResponseSchema']
			)[]
			/** @example 100 */
			totalCount?: number
		}
		LocationDeletedSuccessfulResponseDto: {
			/**
			 * @description Success message of the API
			 * @example Deleted location with id: ve9EPM428h8vShlRW1KT
			 */
			message: string
			/**
			 * @description Success status of the API
			 * @example true
			 */
			success: boolean
		}
		LocationTagDeleteSuccessfulResponseDto: {
			/** @example true */
			succeded?: boolean
		}
		LocationTagsSchema: {
			/**
			 * @description ID of the category the tag belongs to. Null when the tag is uncategorized.
			 * @example abc123categoryId
			 */
			categoryId?: string | null
			/**
			 * @description Color: hex (#RGB, #RRGGBB), CSS name (blue, red), rgb()/hsl(), or gradient.
			 * @example #6B7280
			 */
			color?: string | null
			/**
			 * @description Description of the tag. Null when none was set.
			 * @example High-intent prospect
			 */
			description?: string | null
			/** @example flGwEuzsfJOia1i1ikRN */
			id?: string
			/** @example ve9EPM428h8vShlRW1KT */
			locationId?: string
			/** @example minim aliquip anim */
			name?: string
		}
		LocationTagsSuccessfulResponseDto: {
			tags?: components['schemas']['LocationTagsSchema'][]
		}
		LocationTagSuccessfulResponseDto: {
			tag?: components['schemas']['LocationTagsSchema']
		}
		LocationTaskListSuccessfulResponseDto: {
			tasks?: unknown[][]
		}
		MailgunSchema: {
			/**
			 * @description API key provided by Mailgun
			 * @example key-XXXXXXXXXXX
			 */
			apiKey: string
			/**
			 * @description Domain connected with Mailgun
			 * @example replies.yourdomain.com
			 */
			domain: string
		}
		PermissionsResponseDto: {
			/**
			 * @description Enabled permission names for the sub-account
			 * @example [
			 *       "crm",
			 *       "workflow"
			 *     ]
			 */
			permissions: (
				| '2-way-text-messaging'
				| 'gmb-messaging'
				| 'web-chat'
				| 'reputation-management'
				| 'facebook-messenger'
				| 'gmb-call-tracking'
				| 'missed-call-text-back'
				| 'text-to-pay'
				| 'calendar'
				| 'crm'
				| 'opportunities'
				| 'email-marketing'
				| 'form-builder'
				| 'survey-builder'
				| 'trigger-links'
				| 'html-builder'
				| 'sms-email-templates'
				| 'funnels'
				| 'websites'
				| 'workflow'
				| 'membership'
				| 'all-reports'
				| 'triggers'
				| 'campaigns'
				| 'launchpad'
			)[]
		}
		ProspectInfoDto: {
			/**
			 * @description Email of the prospect
			 * @example john.doe@mail.com
			 */
			email: string
			/**
			 * @description First name of the prospect
			 * @example John
			 */
			firstName: string
			/**
			 * @description Last name of the prospect
			 * @example Doe
			 */
			lastName: string
		}
		RecurringTaskCreateDTO: {
			/**
			 * @description Contact Id
			 * @example [
			 *       "sx6wyHhbFdRXh302Lunr"
			 *     ]
			 */
			contactIds?: string[]
			/**
			 * @description Description of the task
			 * @example Task Description
			 */
			description?: string
			/**
			 * @description Create initial task or not
			 * @example true
			 */
			ignoreTaskCreation?: boolean
			/**
			 * @description Assigned To
			 * @example [
			 *       "sx6wyHhbFdRXh302Lunr"
			 *     ]
			 */
			owners?: string[]
			/**
			 * @description Recurring rules
			 * @example {
			 *       "intervalType": "hourly",
			 *       "interval": 1,
			 *       "startDate": "2025-07-23T10:00:00.000Z",
			 *       "dueAfterSeconds": 600
			 *     }
			 */
			rruleOptions: components['schemas']['CustomRRulesOptions']
			/**
			 * @description Name of the task
			 * @example Task Name
			 */
			title: string
		}
		RecurringTaskResponseDTO: {
			/**
			 * @description Assigned To
			 * @example sx6wyHhbFdRXh302Lunr
			 */
			assignedTo?: string
			/**
			 * @description Contact Id
			 * @example v5cEPM428h8vShlRW1KT
			 */
			contactId?: string
			/**
			 * @description Created At
			 * @example 2021-04-15T10:00:00.000Z
			 */
			createdAt: string
			/**
			 * @description Deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Description of the task
			 * @example Task Description
			 */
			description: string
			/**
			 * @description Recurring Task Id
			 * @example sx6wyHhbFdRXh302Lunr
			 */
			id: string
			/**
			 * @description Location Id
			 * @example sx6wyHhbFdRXh302Lunr
			 */
			locationId: string
			/**
			 * @description Recurring rules
			 * @example {
			 *       "createTaskIfOverDue": false,
			 *       "interval": 1,
			 *       "intervalType": "hourly",
			 *       "startDate": "2024-10-29T12:34:03.000Z",
			 *       "dueAfterSeconds": 600,
			 *       "count": 550
			 *     }
			 */
			rruleOptions: components['schemas']['CustomRRulesOptions']
			/**
			 * @description Name of the task
			 * @example Task Name
			 */
			title: string
			/**
			 * @description Total Occurrence
			 * @example 10
			 */
			totalOccurrence: number
			/**
			 * @description Updated At
			 * @example 2021-04-15T10:00:00.000Z
			 */
			updatedAt: string
		}
		RecurringTaskSingleResponseDTO: {
			/** @description Recurring Tasks */
			recurringTask: components['schemas']['RecurringTaskResponseDTO']
		}
		RecurringTaskUpdateDTO: {
			/**
			 * @description Contact Id
			 * @example [
			 *       "sx6wyHhbFdRXh302Lunr"
			 *     ]
			 */
			contactIds?: string[]
			/**
			 * @description Description of the task
			 * @example Task Description
			 */
			description?: string
			/**
			 * @description Create initial task or not
			 * @example true
			 */
			ignoreTaskCreation?: boolean
			/**
			 * @description Assigned To
			 * @example [
			 *       "sx6wyHhbFdRXh302Lunr"
			 *     ]
			 */
			owners?: string[]
			/**
			 * @description Recurring rules
			 * @example {
			 *       "intervalType": "hourly",
			 *       "interval": 1,
			 *       "startDate": "2025-07-23T10:00:00.000Z",
			 *       "dueAfterSeconds": 600
			 *     }
			 */
			rruleOptions?: components['schemas']['CustomRRulesOptions']
			/**
			 * @description Name of the task
			 * @example Task Name
			 */
			title?: string
		}
		SearchSuccessfulResponseDto: {
			locations?: components['schemas']['GetLocationSchema'][]
		}
		SettingsSchema: {
			/** @example false */
			allowDuplicateContact?: boolean
			/** @example false */
			allowDuplicateOpportunity?: boolean
			/** @example false */
			allowFacebookNameMerge?: boolean
			/** @example false */
			disableContactTimezone?: boolean
		}
		SmsTemplateSchema: {
			/** @example [] */
			attachments?: unknown[][]
			/** @example sms body */
			body?: string
		}
		SnapshotPutSchema: {
			/**
			 * @description Snaptshot ID
			 * @example XXXXXXXXXXX
			 */
			id: string
			/**
			 * @description If you want override all conflicted assets then pass true. Default value is false.
			 * @default false
			 * @example false
			 */
			override: boolean
		}
		SocialSchema: {
			/**
			 * @description Instagram URL
			 * @example https://www.blogRss.com/
			 */
			blogRss?: string
			/**
			 * @description Facebook URL
			 * @example https://www.facebook.com/
			 */
			facebookUrl?: string
			/**
			 * @description Foursquare URL
			 * @example https://www.foursquare.com/
			 */
			foursquare?: string
			/**
			 * @description Google Business Places ID
			 * @example ChIJJGPdVbQTrjsRGUkefteUeFk
			 */
			googlePlacesId?: string
			/**
			 * @description Googleplus URL
			 * @example https://www.googleplus.com/
			 */
			googlePlus?: string
			/**
			 * @description Instagram URL
			 * @example https://www.instagram.com/
			 */
			instagram?: string
			/**
			 * @description LinkedIn URL
			 * @example https://www.linkedIn.com/
			 */
			linkedIn?: string
			/**
			 * @description Instagram URL
			 * @example https://www.pinterest.com/
			 */
			pinterest?: string
			/**
			 * @description Twitter URL
			 * @example https://www.foutwitterrsquare.com/
			 */
			twitter?: string
			/**
			 * @description Yelp URL
			 * @example https://www.yelp.com/
			 */
			yelp?: string
			/**
			 * @description Instagram URL
			 * @example https://www.youtube.com/
			 */
			youtube?: string
		}
		TagBadRequestDto: {
			/**
			 * @description HTTP error name
			 * @example Bad Request
			 */
			error?: string
			/**
			 * @description Error message describing why the request is invalid
			 * @example The tag name is already exist.
			 */
			message?: string
			/** @description Present only when the name is already used by another tag in the sub-account. */
			meta?: components['schemas']['TagBadRequestMetaDto']
			/**
			 * @description HTTP status code
			 * @example 400
			 */
			statusCode?: number
		}
		TagBadRequestMetaDto: {
			/**
			 * @description ID of the tag that already has the requested name
			 * @example flGwEuzsfJOia1i1ikRN
			 */
			existingId: string
		}
		tagBody: {
			/**
			 * @description Category ID to assign to tag. Null or omit for uncategorized.
			 * @example abc123categoryId
			 */
			categoryId?: string | null
			/**
			 * @description Color: hex (#RGB, #RRGGBB), CSS name (blue, red), rgb()/hsl(), or gradient.
			 * @example #6B7280
			 */
			color?: string
			/**
			 * @description Optional tag description (max 200 chars)
			 * @example High-intent prospect ready to convert
			 */
			description?: string
			/**
			 * @description Tag name, up to 1000 characters. Stored lowercased and trimmed, and unique in the sub-account ignoring case.
			 * @example Tag
			 */
			name: string
		}
		TaskSearchParamsDto: {
			/**
			 * @description Assigned User Ids
			 * @example [
			 *       "0004Mtfsd11SBU1mBPgd"
			 *     ]
			 */
			assignedTo?: string[]
			/**
			 * @description Bussiness Id
			 * @example 6348240b98722079e5417332
			 */
			businessId?: string
			/**
			 * @description Task Completed Or Pending
			 * @example true
			 */
			completed?: boolean
			/**
			 * @description Contact Ids
			 * @example [
			 *       "dSMo5jnqkJyh8YeGXM7k",
			 *       "j5WESpmRj816VtyUuWwh"
			 *     ]
			 */
			contactId?: string[]
			/**
			 * @description Limit To Api
			 * @default 25
			 * @example 10
			 */
			limit: number
			/**
			 * @description Search Value
			 * @example Task Name
			 */
			query?: string
			/**
			 * @description Number Of Tasks To Skip
			 * @default 0
			 * @example 10
			 */
			skip: number
		}
		textBoxListOptionsSchema: {
			/** @example First */
			label?: string
			/** @example  */
			prefillValue?: string
		}
		TwilioSchema: {
			/**
			 * @description Auth token provided by Twilio
			 * @example 77_XXXXXXXXXXX
			 */
			authToken: string
			/**
			 * @description SID provided by Twilio
			 * @example AC_XXXXXXXXXXX
			 */
			sid: string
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
		UpdateCustomFieldsDTO: {
			/**
			 * @example [
			 *       ".pdf",
			 *       ".docx",
			 *       ".jpeg"
			 *     ]
			 */
			acceptedFormat?: string[]
			/**
			 * @description When provided, replaces date/time validation rules (DATE, TIME, DATE_TIME fields only).
			 * @example {
			 *       "mode": "range",
			 *       "rangeMin": "2026-01-01",
			 *       "rangeMax": "2026-12-31"
			 *     }
			 */
			dateTimeValidation?: components['schemas']['DateTimeValidationDto']
			/** @example false */
			isMultipleFile?: boolean
			/** @example 2 */
			maxNumberOfFiles?: number
			/**
			 * @description Model of the custom field you want to update
			 * @example opportunity
			 * @enum {string}
			 */
			model?: 'contact' | 'opportunity'
			/** @example Custom Field */
			name: string
			/**
			 * @description When provided, updates the option rendering mode (RADIO / CHECKBOX only). One of TEXT_ONLY, TEXT_WITH_ICON, TEXT_WITH_IMAGE.
			 * @example TEXT_WITH_IMAGE
			 * @enum {string}
			 */
			optionDisplayType?:
				| 'TEXT_ONLY'
				| 'TEXT_WITH_ICON'
				| 'TEXT_WITH_IMAGE'
			/** @example Placeholder Text */
			placeholder?: string
			/**
			 * @default 0
			 * @example 0
			 */
			position: number
			textBoxListOptions?: (
				| components['schemas']['textBoxListOptionsSchema']
				| components['schemas']['textBoxListOptionsSchema']
			)[]
			/**
			 * @description When provided, replaces URL validation rules (URL fields only).
			 * @example {
			 *       "mode": "allow_only",
			 *       "allowedDomains": [
			 *         "example.com"
			 *       ]
			 *     }
			 */
			urlValidation?: components['schemas']['UrlValidationDto']
			/**
			 * @description When provided, updates user field options except multiSelect (immutable after create).
			 * @example {
			 *       "multiSelect": false
			 *     }
			 */
			userFieldConfig?: components['schemas']['UserFieldConfigDto']
		}
		UpdateLocationDto: {
			/**
			 * @description The address of the business for which sub-account is created
			 * @example 4th fleet street
			 */
			address?: string
			/**
			 * @description The city where the business is located for which sub-account is created
			 * @example New York
			 */
			city?: string
			/**
			 * @description Company/Agency Id
			 * @example UAXssdawIWAWD
			 */
			companyId: string
			/**
			 * @description The country in which the business is present for which sub-account is created
			 * @example US
			 * @enum {string}
			 */
			country?:
				| 'AF'
				| 'AX'
				| 'AL'
				| 'DZ'
				| 'AS'
				| 'AD'
				| 'AO'
				| 'AI'
				| 'AQ'
				| 'AG'
				| 'AR'
				| 'AM'
				| 'AW'
				| 'AU'
				| 'AT'
				| 'AZ'
				| 'BS'
				| 'BH'
				| 'BD'
				| 'BB'
				| 'BY'
				| 'BE'
				| 'BZ'
				| 'BJ'
				| 'BM'
				| 'BT'
				| 'BO'
				| 'BA'
				| 'BW'
				| 'BV'
				| 'BR'
				| 'IO'
				| 'BN'
				| 'BG'
				| 'BF'
				| 'BI'
				| 'KH'
				| 'CM'
				| 'CA'
				| 'CV'
				| 'KY'
				| 'CF'
				| 'TD'
				| 'CL'
				| 'CN'
				| 'CX'
				| 'CC'
				| 'CO'
				| 'KM'
				| 'CG'
				| 'CD'
				| 'CK'
				| 'CR'
				| 'CI'
				| 'HR'
				| 'CU'
				| 'CY'
				| 'CZ'
				| 'DK'
				| 'DJ'
				| 'DM'
				| 'DO'
				| 'EC'
				| 'EG'
				| 'SV'
				| 'GQ'
				| 'ER'
				| 'EE'
				| 'ET'
				| 'FK'
				| 'FO'
				| 'FJ'
				| 'FI'
				| 'FR'
				| 'GF'
				| 'PF'
				| 'TF'
				| 'GA'
				| 'GM'
				| 'GE'
				| 'DE'
				| 'GH'
				| 'GI'
				| 'GR'
				| 'GL'
				| 'GD'
				| 'GP'
				| 'GU'
				| 'GT'
				| 'GG'
				| 'GN'
				| 'GW'
				| 'GY'
				| 'HT'
				| 'HM'
				| 'VA'
				| 'HN'
				| 'HK'
				| 'HU'
				| 'IS'
				| 'IN'
				| 'ID'
				| 'IR'
				| 'IQ'
				| 'IE'
				| 'IM'
				| 'IL'
				| 'IT'
				| 'JM'
				| 'JP'
				| 'JE'
				| 'JO'
				| 'KZ'
				| 'KE'
				| 'KI'
				| 'KP'
				| 'KR'
				| 'XK'
				| 'KW'
				| 'KG'
				| 'LA'
				| 'LV'
				| 'LB'
				| 'LS'
				| 'LR'
				| 'LY'
				| 'LI'
				| 'LT'
				| 'LU'
				| 'MO'
				| 'MK'
				| 'MG'
				| 'MW'
				| 'MY'
				| 'MV'
				| 'ML'
				| 'MT'
				| 'MH'
				| 'MQ'
				| 'MR'
				| 'MU'
				| 'YT'
				| 'MX'
				| 'FM'
				| 'MD'
				| 'MC'
				| 'MN'
				| 'ME'
				| 'MS'
				| 'MA'
				| 'MZ'
				| 'MM'
				| 'NA'
				| 'NR'
				| 'NP'
				| 'NL'
				| 'AN'
				| 'NC'
				| 'NZ'
				| 'NI'
				| 'NE'
				| 'NG'
				| 'NU'
				| 'NF'
				| 'MP'
				| 'NO'
				| 'OM'
				| 'PK'
				| 'PW'
				| 'PS'
				| 'PA'
				| 'PG'
				| 'PY'
				| 'PE'
				| 'PH'
				| 'PN'
				| 'PL'
				| 'PT'
				| 'PR'
				| 'QA'
				| 'RE'
				| 'RO'
				| 'RU'
				| 'RW'
				| 'SH'
				| 'KN'
				| 'LC'
				| 'MF'
				| 'PM'
				| 'VC'
				| 'WS'
				| 'SM'
				| 'ST'
				| 'SA'
				| 'SN'
				| 'RS'
				| 'SC'
				| 'SL'
				| 'SG'
				| 'SX'
				| 'SK'
				| 'SI'
				| 'SB'
				| 'SO'
				| 'ZA'
				| 'GS'
				| 'ES'
				| 'LK'
				| 'SD'
				| 'SR'
				| 'SJ'
				| 'SZ'
				| 'SE'
				| 'CH'
				| 'SY'
				| 'TW'
				| 'TJ'
				| 'TZ'
				| 'TH'
				| 'TL'
				| 'TG'
				| 'TK'
				| 'TO'
				| 'TT'
				| 'TN'
				| 'TR'
				| 'TM'
				| 'TC'
				| 'TV'
				| 'UG'
				| 'GB'
				| 'UA'
				| 'AE'
				| 'US'
				| 'UM'
				| 'UY'
				| 'UZ'
				| 'VU'
				| 'VE'
				| 'VN'
				| 'VG'
				| 'VI'
				| 'WF'
				| 'EH'
				| 'YE'
				| 'ZM'
				| 'ZW'
			/** @description The mailgun credentials for location */
			mailgun?: components['schemas']['MailgunSchema']
			/**
			 * @description The name for the sub-account/location
			 * @example Mark Shoes
			 */
			name?: string
			/**
			 * @description The phone number of the business for which sub-account is created
			 * @example +1410039940
			 */
			phone?: string
			/**
			 * @description The postal code of the business for which sub-account is created
			 * @example 567654
			 */
			postalCode?: string
			/**
			 * @example {
			 *       "firstName": "John",
			 *       "lastName": "Doe",
			 *       "email": "john.doe@mail.com"
			 *     }
			 */
			prospectInfo?: components['schemas']['ProspectInfoDto']
			/** @description The default settings for location */
			settings?: components['schemas']['SettingsSchema']
			/** @description The snapshot to be updated in the location. */
			snapshot?: components['schemas']['SnapshotPutSchema']
			/** @description The social media links for location */
			social?: components['schemas']['SocialSchema']
			/**
			 * @description The state in which the business operates for which sub-account is created
			 * @example Illinois
			 */
			state?: string
			/**
			 * @description The timezone of the business for which sub-account is created
			 * @example US/Central
			 */
			timezone?: string
			/**
			 * @deprecated
			 * @description (DEPRECATED) The twilio credentials for location
			 */
			twilio?: components['schemas']['TwilioSchema']
			/**
			 * @description The website of the business for which sub-account is created
			 * @example https://yourwebsite.com
			 */
			website?: string
		}
		UpdatePermissionsDto: {
			/**
			 * @description Permission plan values to apply for the sub-account
			 * @example [
			 *       "crm",
			 *       "workflow"
			 *     ]
			 */
			permissions: (
				| '2-way-text-messaging'
				| 'gmb-messaging'
				| 'web-chat'
				| 'reputation-management'
				| 'facebook-messenger'
				| 'gmb-call-tracking'
				| 'missed-call-text-back'
				| 'text-to-pay'
				| 'calendar'
				| 'crm'
				| 'opportunities'
				| 'email-marketing'
				| 'form-builder'
				| 'survey-builder'
				| 'trigger-links'
				| 'html-builder'
				| 'sms-email-templates'
				| 'funnels'
				| 'websites'
				| 'workflow'
				| 'membership'
				| 'all-reports'
				| 'triggers'
				| 'campaigns'
				| 'launchpad'
			)[]
		}
		UrlValidationDto: {
			/**
			 * @description Domains accepted when mode is allow_only
			 * @example [
			 *       "example.com"
			 *     ]
			 */
			allowedDomains?: string[]
			/**
			 * @description Domains rejected when mode is block
			 * @example []
			 */
			blockedDomains?: string[]
			/**
			 * @description allow_all: any url. allow_only: only allowedDomains. block: anything but blockedDomains.
			 * @example allow_all
			 * @enum {string}
			 */
			mode?: 'allow_all' | 'allow_only' | 'block'
		}
		UserFieldConfigDto: {
			/**
			 * @description Single or multi-select; cannot change after create
			 * @example false
			 */
			multiSelect?: boolean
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
	'create-location': {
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
				'application/json': components['schemas']['CreateLocationDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateLocationSuccessfulResponseDto']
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
	'get-location': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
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
					'application/json': components['schemas']['GetLocationByIdSuccessfulResponseDto']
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
	'put-location': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateLocationDto']
			}
		}
		responses: {
			/** @description Successful update response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateLocationSuccessfulResponseDto']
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
	'delete-location': {
		parameters: {
			query: {
				/**
				 * @description Boolean value to indicate whether to delete Twilio Account or not
				 * @example false
				 */
				deleteTwilioAccount: boolean
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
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
					'application/json': components['schemas']['LocationDeletedSuccessfulResponseDto']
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
	'get-conversation-channel': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
				/** @description Channel type to retrieve providers for */
				type: 'SMS' | 'Email'
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Retrieved all the conversation channels */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetConversationChannelListSuccessfulResponseDto']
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
	'get-custom-fields': {
		parameters: {
			query?: {
				/**
				 * @description Model of the custom field you want to retrieve
				 * @example opportunity
				 */
				model?: 'contact' | 'opportunity' | 'all'
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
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
					'application/json': components['schemas']['CustomFieldsListSuccessfulResponseDto']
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
	'create-custom-field': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateCustomFieldsDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CustomFieldSuccessfulResponseDto']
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
	'get-custom-field': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Custom Field Id or Field Key (e.g. "contact.first_name" or "opportunity.pipeline_id") */
				id: string
				/** @description Location Id */
				locationId: string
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
					'application/json': components['schemas']['CustomFieldSuccessfulResponseDto']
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
	'update-custom-field': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Custom Field Id
				 * @example 00NhGCcN1tlO8ZHcu7Wb
				 */
				id: string
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateCustomFieldsDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CustomFieldSuccessfulResponseDto']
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
	'delete-custom-field': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Custom Field Id
				 * @example 00NhGCcN1tlO8ZHcu7Wb
				 */
				id: string
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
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
					'application/json': components['schemas']['CustomFieldDeleteSuccessfulResponseDto']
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
	'upload-file-customFields': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'multipart/form-data': components['schemas']['FileUploadBody']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FileUploadResponseDto']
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
	'get-custom-values': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location Id */
				locationId: unknown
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
					'application/json': components['schemas']['CustomValuesListSuccessfulResponseDto']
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
	'create-custom-value': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['customValuesDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CustomValueIdSuccessfulResponseDto']
				}
			}
			/** @description Bad Request. When the name builds the merge key of another custom value, the body also carries `meta: { existingId, fieldKey }`: the id of that custom value and the key. To update it instead, GET `existingId` and PUT its current `name` with the new `value`: PUT requires `name` and stores the one sent, so sending the name just tried would undo a rename made since (v4 PATCH with only `value` keeps the name). */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DuplicateKeyBadRequestDTO']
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
	'get-custom-value': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Custom Value Id */
				id: string
				/** @description Location Id */
				locationId: string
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
					'application/json': components['schemas']['CustomValueIdSuccessfulResponseDto']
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
			/** @description No custom value with this id in the location. An id that has been deleted is answered with 400 `The custom value id is invalid.` instead (restore it first). */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CustomValueNotFoundDTO']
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
	'update-custom-value': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Custom Value Id */
				id: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['customValuesDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CustomValueIdSuccessfulResponseDto']
				}
			}
			/** @description Bad Request. When a new name builds the merge key of another custom value, the body also carries `meta: { existingId, fieldKey }`: the id of that custom value and the key. A request that keeps the name can still be refused this way, without `meta`; the key never changes after create. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DuplicateKeyBadRequestDTO']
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
			/** @description No custom value with this id in the location. An id that has been deleted is answered with 400 `The custom value id is invalid.` instead (restore it first). */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CustomValueNotFoundDTO']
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
	'delete-custom-value': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Custom Value Id */
				id: string
				/** @description Location Id */
				locationId: string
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
					'application/json': components['schemas']['CustomValueDeleteSuccessfulResponseDto']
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
			/** @description No custom value with this id in the location. An id that has been deleted is answered with 400 `The custom value id is invalid.` instead (restore it first). */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CustomValueNotFoundDTO']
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
	'get-location-permissions': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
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
					'application/json': components['schemas']['PermissionsResponseDto']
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
	'update-location-permissions': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdatePermissionsDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['PermissionsResponseDto']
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
	'create-recurring-task': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['RecurringTaskCreateDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['RecurringTaskSingleResponseDTO']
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
	'get-recurring-task-by-id': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Recurring Task Id */
				id: string
				/** @description Location Id */
				locationId: string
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
					'application/json': components['schemas']['RecurringTaskSingleResponseDTO']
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
	'update-recurring-task': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Recurring Task Id */
				id: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['RecurringTaskUpdateDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['RecurringTaskSingleResponseDTO']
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
	'delete-recurring-task': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Recurring Task Id */
				id: string
				/** @description Location Id */
				locationId: string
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
					'application/json': components['schemas']['DeleteRecurringTaskResponseDTO']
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
	'get-location-tags': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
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
					'application/json': components['schemas']['LocationTagsSuccessfulResponseDto']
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
	'create-tag': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['tagBody']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LocationTagSuccessfulResponseDto']
				}
			}
			/** @description Bad Request. When the name is already used by another tag, `meta.existingId` is that tag id. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TagBadRequestDto']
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
	'get-tag-by-id': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
				/**
				 * @description Tag Id
				 * @example flGwEuzsfJOia1i1ikRN
				 */
				tagId: string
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
					'application/json': components['schemas']['LocationTagSuccessfulResponseDto']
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
	'update-tag': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
				/**
				 * @description Tag Id
				 * @example flGwEuzsfJOia1i1ikRN
				 */
				tagId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['tagBody']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LocationTagSuccessfulResponseDto']
				}
			}
			/** @description Bad Request. When the name is already used by another tag, `meta.existingId` is that tag id. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TagBadRequestDto']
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
	'delete-tag': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
				/**
				 * @description Tag Id
				 * @example flGwEuzsfJOia1i1ikRN
				 */
				tagId: string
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
					'application/json': components['schemas']['LocationTagDeleteSuccessfulResponseDto']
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
	'task-search': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['TaskSearchParamsDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LocationTaskListSuccessfulResponseDto']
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
	'GET-all-or-email-sms-templates': {
		parameters: {
			query: {
				/** @example false */
				deleted?: boolean
				/** @example 25 */
				limit?: string
				/**
				 * @description Origin Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				originId: string
				/** @example 1 */
				skip?: string
				type?: 'sms' | 'email' | 'whatsapp'
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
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
					'application/json': components['schemas']['GetTemplatesSuccessfulResponseDto']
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
	'DELETE-an-email-sms-template': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Template Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				id: string
				/**
				 * @description Location Id
				 * @example ve9EPM428h8vShlRW1KT
				 */
				locationId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			200: {
				headers: {
					[name: string]: unknown
				}
				content?: never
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
	'get-timezones': {
		parameters: {
			query?: never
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
				content?: never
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
	'search-locations': {
		parameters: {
			query?: {
				/**
				 * @description The company/agency id on which you want to perform the search
				 * @example 5DP4iH6HLkQsiKESj6rh
				 */
				companyId?: string
				/** @example johndoe@mail.com */
				email?: string
				/**
				 * @description The value by which the results should be limited. Default will be 10
				 * @example 10
				 */
				limit?: string
				/**
				 * @description The order in which the results should be returned - Allowed values asc, desc. Default will be asc
				 * @example asc
				 */
				order?: string
				/**
				 * @description The value by which the results should be skipped. Default will be 0
				 * @example 1
				 */
				skip?: string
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
					'application/json': components['schemas']['SearchSuccessfulResponseDto']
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
