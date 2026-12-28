export interface paths {
	'/phone-system/number-pools': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List number pools
		 * @description Returns number pools for the location. Requires locationId as a query parameter.
		 */
		get: operations['getNumberPoolList']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/phone-system/numbers/location/{locationId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List active numbers
		 * @deprecated
		 * @description List active numbers.
		 */
		get: operations['active-numbers']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/phone-system/numbers/location/{locationId}/available': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List available phone numbers
		 * @description Search Twilio inventory for purchasable phone numbers in a country for the given location.
		 */
		get: operations['listAvailableNumbersForACountry']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/phone-system/numbers/location/{locationId}/purchase': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Purchase number for location
		 * @deprecated
		 * @description Purchase number for location.
		 */
		post: operations['purchase-number-for-location']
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
		ListNumberItemResponseDto: {
			/**
			 * @description Address SID used for regulated number purchases
			 * @example ADXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
			 */
			addressSid?: string
			/**
			 * @description Bundle SID used for regulated number purchases
			 * @example BUXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
			 */
			bundleSid?: string
			/**
			 * @description Phone number capabilities
			 * @example {
			 *       "voice": true,
			 *       "sms": true,
			 *       "mms": true,
			 *       "fax": false
			 *     }
			 */
			capabilities?: components['schemas']['NumberCapabilitiesDto']
			/**
			 * @description ISO country code for the number
			 * @example US
			 */
			countryCode?: string
			/**
			 * @description Date the number was added
			 * @example 2024-01-01T00:00:00.000Z
			 */
			dateAdded?: Record<string, never>
			/**
			 * @description Legacy created-at field returned by some providers
			 * @example 2024-01-01T00:00:00.000Z
			 */
			dateCreated?: Record<string, never>
			/**
			 * @description Date the number was last updated
			 * @example 2024-01-01T00:00:00.000Z
			 */
			dateUpdated?: Record<string, never>
			/**
			 * @description Forwarding number in E.164 format
			 * @example +17745678903
			 */
			forwardingNumber?: string
			/**
			 * @description Human-friendly label for the number
			 * @example Main line
			 */
			friendlyName?: string
			/**
			 * @description Inbound call service metadata
			 * @example {
			 *       "type": "ivr",
			 *       "value": "flow-123"
			 *     }
			 */
			inboundCallService?: {
				[key: string]: unknown
			}
			/**
			 * @description Whether this is the default outbound number
			 * @example true
			 */
			isDefaultNumber?: boolean
			/**
			 * @description Whether group conversations are enabled
			 * @example true
			 */
			isGroupConversationEnabled?: boolean
			/**
			 * @description Ring-all user IDs linked to the number
			 * @example [
			 *       "user-123",
			 *       "user-456"
			 *     ]
			 */
			linkedRingAllUsers?: string[]
			/**
			 * @description Linked user ID if the number is assigned
			 * @example user-123
			 */
			linkedUser?: string | null
			/**
			 * @description Provider origin for the number
			 * @example twilio
			 */
			origin?: string
			/**
			 * @description Phone number in E.164 format
			 * @example +17745678902
			 */
			phoneNumber: string
			/**
			 * @description Provider number identifier
			 * @example PNXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
			 */
			sid?: string
			/**
			 * @description Phone number type
			 * @example local
			 */
			type?: string
		}
		ListNumbersV3Http200ResponseDto: {
			/**
			 * @description V3 list payload: numbers, pagination fields, isUnderLc (renamed from isUnderGhl), etc.
			 * @example {
			 *       "numbers": [
			 *         {
			 *           "phoneNumber": "+17745678902",
			 *           "friendlyName": "Main line",
			 *           "countryCode": "US"
			 *         }
			 *       ],
			 *       "isUnderLc": true,
			 *       "pageSize": 50,
			 *       "page": 0,
			 *       "accountStatus": "active",
			 *       "total": 1
			 *     }
			 */
			data: components['schemas']['ListNumbersV3ResponseDto']
			/**
			 * @description Human-readable success message.
			 * @example OK
			 */
			message: string
			/**
			 * @description Outcome indicator from the shared success helper.
			 * @example success
			 * @enum {string}
			 */
			status: 'success'
			/**
			 * @description HTTP status echoed in the response body.
			 * @example 200
			 */
			statusCode: number
		}
		ListNumbersV3ResponseDto: {
			/**
			 * @description Twilio account status for the location
			 * @example active
			 */
			accountStatus?: string
			/**
			 * @description Whether the account is managed under LC. Renamed from isUnderGhl.
			 * @example true
			 */
			isUnderLc?: boolean
			/**
			 * @description Active numbers available for the location
			 * @example [
			 *       {
			 *         "phoneNumber": "+17745678902",
			 *         "friendlyName": "Main line",
			 *         "sid": "PNXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
			 *         "countryCode": "US",
			 *         "capabilities": {
			 *           "voice": true,
			 *           "sms": true,
			 *           "mms": true,
			 *           "fax": false
			 *         },
			 *         "type": "local",
			 *         "isDefaultNumber": true
			 *       }
			 *     ]
			 */
			numbers: components['schemas']['ListNumberItemResponseDto'][]
			/**
			 * @description The zero-based page index requested
			 * @example 0
			 */
			page?: number
			/**
			 * @description The page size requested
			 * @example 50
			 */
			pageSize?: number
			/**
			 * @description Optional RCS sender IDs returned with the number list
			 * @example [
			 *       {
			 *         "number": "rcs-sender-id",
			 *         "numberType": "rcsSenderId",
			 *         "friendlyName": "Brand Sender",
			 *         "rcsMeta": {
			 *           "brandId": "brand-123"
			 *         }
			 *       }
			 *     ]
			 */
			rcsSenderIds?: components['schemas']['RcsSenderIdResponseDto'][]
			/**
			 * @description Total number of active numbers when available
			 * @example 2
			 */
			total?: number
		}
		NumberCapabilitiesDto: {
			/**
			 * @description Whether the number supports fax
			 * @example false
			 */
			fax?: boolean
			/**
			 * @description Whether the number supports MMS
			 * @example true
			 */
			mms?: boolean
			/**
			 * @description Whether the number supports SMS
			 * @example true
			 */
			sms?: boolean
			/**
			 * @description Whether the number supports voice calls
			 * @example true
			 */
			voice?: boolean
		}
		PurchaseNumberForLocationV3Http201ResponseDto: {
			/**
			 * @description V3 purchase payload: purchased number, location, Twilio account id, and underLcAccount.
			 * @example {
			 *       "number": "+17745678902",
			 *       "locationId": "tDtDnQdgm2LXpyiqYvZ6",
			 *       "id": "twilio-account-123",
			 *       "underLcAccount": false
			 *     }
			 */
			data: components['schemas']['PurchaseNumberForLocationV3ResponseDto']
			/**
			 * @description Human-readable success message.
			 * @example Number purchase successful
			 */
			message: string
			/**
			 * @description Outcome indicator from the shared success helper.
			 * @example success
			 * @enum {string}
			 */
			status: 'success'
			/**
			 * @description HTTP status echoed in the response body.
			 * @example 201
			 */
			statusCode: number
		}
		PurchaseNumberForLocationV3ResponseDto: {
			/**
			 * @description Twilio account document identifier
			 * @example twilio-account-123
			 */
			id: string
			/**
			 * @description Location that owns the Twilio / numbers account
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			locationId: string
			/**
			 * @description E.164 phone number that was purchased (from the request body)
			 * @example +17745678902
			 */
			number: string
			/**
			 * @description Whether the account is managed under LC. Renamed from under_ghl_account in the legacy document.
			 * @example false
			 */
			underLcAccount: boolean
		}
		PurchasePhoneNumberBodyDto: {
			/**
			 * @description addressSid twilio address id
			 * @example ADXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
			 */
			addressSid: string
			/**
			 * @description bundleSid twilio bundle id
			 * @example BUXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
			 */
			bundleSid: string
			/**
			 * @description country for which the phone numbers are being requested
			 * @example US
			 */
			countryCode: string
			/**
			 * @description fingerprintId is request id which is unique for every purchase number request
			 * @example purchase-req-abc-123
			 */
			fingerprintId: string
			/**
			 * @description locality of the user in which number is being purchased
			 * @example Austin
			 */
			locality: string
			/**
			 * @description type of phone number to be purchased
			 * @example local
			 */
			numberType: Record<string, never>
			/**
			 * @description stripe payment intent id
			 * @example pi_3Oxxxxxxxxxxxxxxxxxxxx
			 */
			paymentIntentId: string
			/**
			 * @description stripe registered payment method id
			 * @example pm_1Oxxxxxxxxxxxxxxxx
			 */
			paymentMethodId: string
			/**
			 * @description phoneNumber to purchase
			 * @example 830236932
			 */
			phoneNumber: string
			/**
			 * @description region of the user in which number is being purchased
			 * @example TX
			 */
			region: string
			/**
			 * @description Skip location-level KYC verification if agency-level compliance has already been verified
			 * @example false
			 */
			skipLocationKYC: boolean
			/**
			 * @description stripe account id
			 * @example acct_1Oxxxxxxxxxxxxxxxx
			 */
			stripeAccountId: string
		}
		RcsSenderIdResponseDto: {
			/**
			 * @description Human-friendly label for the sender ID
			 * @example Brand Sender
			 */
			friendlyName?: string
			/**
			 * @description RCS sender ID
			 * @example rcs-sender-id
			 */
			number: string
			/**
			 * @description Entry type
			 * @example rcsSenderId
			 */
			numberType: string
			/**
			 * @description RCS sender metadata
			 * @example {
			 *       "brandId": "brand-123"
			 *     }
			 */
			rcsMeta?: {
				[key: string]: unknown
			}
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
	getNumberPoolList: {
		parameters: {
			query: {
				/** @description Location ID to scope the number pool list */
				locationId: string
			}
			header?: never
			path?: never
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description List of number pools for the location. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'active-numbers': {
		parameters: {
			query?: {
				/** @description Include RCS Sender IDs */
				includeRcsSenderIds?: boolean
				/** @description Number search Filter */
				searchFilter?: string
				/** @description When true, exclude numbers assigned to number pools from the list. */
				skipNumberPool?: boolean
			}
			header?: never
			path: {
				locationId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Returns a list of active numbers. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	listAvailableNumbersForACountry: {
		parameters: {
			query: {
				/** @description anywhere are the numbers required anywhere in phone number */
				anywhere: string
				/** @description country for which the phone numbers are being requested */
				countryCode: string
				/** @description firstPart is the beginning of the phone number */
				firstPart: string
				/** @description lastPart is the ending of the phone number */
				lastPart: string
				/** @description requested phone numbers should have mms functionality */
				mmsEnabled: boolean
				/** @description comma separated types of phone number required */
				numberTypes: string[]
				/** @description requested phone numbers should have sms functionality */
				smsEnabled: boolean
				/** @description requested phone numbers should have voice functionality */
				voiceEnabled: boolean
			}
			header?: never
			path: {
				/** @description Location ID as string */
				locationId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Available phone numbers matching the search criteria. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'purchase-number-for-location': {
		parameters: {
			query?: never
			header?: never
			path: {
				/** @description Location ID as string */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['PurchasePhoneNumberBodyDto']
			}
		}
		responses: {
			201: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
}
