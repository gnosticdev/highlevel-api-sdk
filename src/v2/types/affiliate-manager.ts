export interface paths {
	'/affiliate-manager/{locationId}/affiliate/{affiliateId}/payout-method': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List Payout Methods
		 * @description List the payout methods stored for an affiliate. Bank account values are returned as their last four characters only.
		 */
		get: operations['list-payout-methods']
		put?: never
		/**
		 * Create Payout Method
		 * @description Store a payout method for an affiliate. An affiliate can hold one PayPal and one bank method; the first method stored becomes the primary one. Bank fields are validated against the requirements of the account country.
		 */
		post: operations['create-payout-method']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/affiliate/{affiliateId}/payout-method/{payoutMethodId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update Payout Method
		 * @description Replace the stored details of a payout method. The payout method type cannot be changed, and the method must belong to the affiliate named in the path.
		 */
		put: operations['update-payout-method']
		post?: never
		/**
		 * Delete Payout Method
		 * @description Delete a payout method. The primary method cannot be deleted while the affiliate holds more than one.
		 */
		delete: operations['delete-payout-method']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/affiliate/{affiliateId}/payout-method/{payoutMethodId}/primary': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		/**
		 * Mark Payout Method As Primary
		 * @description Make this payout method the one payouts default to. Any other method stops being primary.
		 */
		patch: operations['mark-payout-method-primary']
		trace?: never
	}
	'/affiliate-manager/{locationId}/affiliates': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List Affiliates
		 * @description Retrieve the list of affiliates for a location.
		 */
		get: operations['list-affiliates']
		put?: never
		/**
		 * Create Affiliate
		 * @description Create an affiliate for a location. An affiliate already registered with the same email in this location is updated instead of duplicated.
		 */
		post: operations['create-affiliate']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/affiliates/{affiliateId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Affiliate
		 * @description Retrieve a single affiliate by id for a location.
		 */
		get: operations['get-affiliate']
		/**
		 * Update Affiliate
		 * @description Replace an affiliate for a location. Fields omitted from the body are cleared, so send the complete affiliate.
		 */
		put: operations['update-affiliate']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/affiliates/{affiliateId}/customer/{customerId}': {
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
		 * Delete customer
		 * @description Delete a lead or customer for an affiliate.
		 */
		delete: operations['delete-customer']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/affiliates/{affiliateId}/customers': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List customers
		 * @description Retrieve the list of customers for an affiliate.
		 */
		get: operations['list-customers']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/affiliates/{affiliateId}/customers/{customerId}/state': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		/**
		 * Update customer state
		 * @description Update the disabled state of a customer for an affiliate.
		 */
		patch: operations['update-customer-state']
		trace?: never
	}
	'/affiliate-manager/{locationId}/affiliates/{affiliateId}/lead/create': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create customer lead
		 * @description Create or update a lead for an affiliate customer.
		 */
		post: operations['create-customer-lead']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/affiliates/{affiliateId}/lead/validate': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Validate customer lead
		 * @description Check whether a lead already exists for an affiliate customer.
		 */
		get: operations['validate-customer-lead']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/affiliates/{affiliateId}/status': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update Affiliate Status
		 * @description Activate or deactivate an affiliate. Sending the same value again leaves the affiliate unchanged.
		 */
		put: operations['update-affiliate-status']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/affiliates/{affiliateId}/tax-form': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Upload affiliate tax form
		 * @description Upload a W-8 or W-9 document for an affiliate. Send the document as multipart/form-data; the storage location is assigned by the server.
		 */
		post: operations['upload-affiliate-tax-form']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/campaigns': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List Campaigns
		 * @description Retrieve the list of affiliate campaigns for a location.
		 */
		get: operations['list-campaigns']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/campaigns/{campaignId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Campaign
		 * @description Retrieve a single affiliate campaign by id for a location.
		 */
		get: operations['get-campaign']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/commission': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create commission
		 * @description Create a manual commission for a customer.
		 */
		post: operations['create-commission']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/commission/{commissionId}': {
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
		 * Delete commission
		 * @description Delete a commission and update its associated payout.
		 */
		delete: operations['delete-commission']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/commission/{commissionId}/deny': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Deny commission
		 * @description Deny a commission and move its payout to denied status.
		 */
		put: operations['deny-commission']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/commission/{commissionId}/status': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update commission status
		 * @description Update the status of a commission and its associated payout.
		 */
		put: operations['update-commission-status']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/commissions': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List Commissions
		 * @description Retrieve the list of commissions for a location.
		 */
		get: operations['list-commissions']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/country-bank-mapping': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List Country Bank Mappings
		 * @description List the bank fields each supported country requires, for building a bank payout method. This is shared reference data, identical for every location.
		 */
		get: operations['list-country-bank-mappings']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/media': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List affiliate media
		 * @description Retrieve media files and folders for a location.
		 */
		get: operations['list-affiliate-media']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/media/{mediaId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update affiliate media
		 * @description Update a media file or folder for a location.
		 */
		put: operations['update-affiliate-media']
		post?: never
		/**
		 * Delete affiliate media
		 * @description Delete a media file or folder for a location.
		 */
		delete: operations['delete-affiliate-media']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/{locationId}/payouts': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List Payouts
		 * @description Retrieve the list of payouts for a location.
		 */
		get: operations['list-payouts']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/affiliate-campaign/{locationId}/affiliate/{affiliateId}/move-campaign': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Move Affiliate To Campaign
		 * @description Move an affiliate from one campaign to another. The target campaign must be live and belong to the same location, and the affiliate must not already be enrolled in it.
		 */
		post: operations['move-affiliate-campaign']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/affiliate-campaign/{locationId}/affiliate/{affiliateId}/referral-id': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update Affiliate Referral Id
		 * @description Set the referral id an affiliate is tracked by on a campaign. The referral link is rebuilt around the new id, and the id must be unused across the location.
		 */
		put: operations['update-affiliate-referral-id']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/affiliate-campaign/{locationId}/campaign/{campaignId}/affiliate/{affiliateId}/suspension': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update Affiliate Suspension
		 * @description Suspend or reinstate an affiliate on a campaign. Suspending cancels their pending and denied payouts, commissions and transactions; reinstating returns cancelled ones to pending.
		 */
		put: operations['update-affiliate-suspension']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/affiliate-manager/affiliate-campaign/{locationId}/referral-id/validate': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Validate Referral Id
		 * @description Check whether a referral id is free to use. Referral ids are unique across a location, so a taken id reports as unavailable even when it belongs to a different campaign.
		 */
		get: operations['validate-referral-id']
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
		AffiliateAuditResponseDto: {
			/**
			 * @description Channel of the action
			 * @example oauth
			 */
			channel?: string
			/**
			 * @description Source of the action
			 * @example oauth
			 */
			source?: string
			/**
			 * @description Source id of the actor
			 * @example source_123
			 */
			sourceId?: string
			/**
			 * @description Source name of the actor
			 * @example Marketplace App
			 */
			sourceName?: string
			/**
			 * @description Timestamp when the action happened
			 * @example 2024-06-16T00:00:00.000Z
			 */
			timestamp?: string
		}
		AffiliateCampaignActionResponseDto: {
			/**
			 * @description Human readable outcome
			 * @example Affiliate suspended successfully
			 */
			message: string
			/**
			 * @description Whether the action completed
			 * @example true
			 */
			success: boolean
		}
		AffiliateListMetaResponseDto: {
			/**
			 * @description Total affiliates matching the applied filters
			 * @example 42
			 */
			count: number
		}
		AffiliateMediaResponseDTO: {
			/**
			 * @description Media identifier
			 * @example 63d376de11be1d26d38f7369
			 */
			_id?: string
			/**
			 * @description Alternative identifier
			 * @example ve9EPM428h8vShlRW1KT
			 */
			altId?: string
			/**
			 * @description Alternative identifier type
			 * @example media
			 */
			altType?: string
			/**
			 * @description Campaign identifiers associated with the media
			 * @example [
			 *       "63d376de11be1d26d38f7369"
			 *     ]
			 */
			campaignIds?: string[]
			/**
			 * @description Campaigns associated with the media
			 * @example [
			 *       {
			 *         "_id": "63d376de11be1d26d38f7369",
			 *         "name": "Summer campaign"
			 *       }
			 *     ]
			 */
			campaigns?: components['schemas']['MediaCampaignResponseDTO'][]
			/**
			 * @description Content type
			 * @example image/png
			 */
			contentType?: string
			/**
			 * Format: date-time
			 * @description Creation time
			 * @example 2024-01-01T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Whether the media is deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Location identifier
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId?: string
			/**
			 * @description Media name
			 * @example brand-logo.png
			 */
			name?: string
			/**
			 * @description Parent folder identifier
			 * @example 63d376de11be1d26d38f7369
			 */
			parentId?: string
			/**
			 * @description Media size in bytes
			 * @example 45678
			 */
			size?: number
			/**
			 * @description Media type
			 * @example file
			 * @enum {string}
			 */
			type?: 'folder' | 'file'
			/**
			 * Format: date-time
			 * @description Last update time
			 * @example 2024-01-01T00:00:00.000Z
			 */
			updatedAt?: string
			/**
			 * @description Media URL
			 * @example https://example.com/brand-logo.png
			 */
			url?: string
		}
		AffiliateReferralIdResponseDto: {
			/**
			 * @description Campaign the referral id belongs to
			 * @example 6385d230f6d19db03eef6fb2
			 */
			campaignId: string
			/**
			 * @description The referral id now stored for this affiliate
			 * @example john122
			 */
			referralId: string
			/**
			 * @description Referral link carrying the new referral id
			 * @example https://link.example.com/campaign?am_id=john122
			 */
			referralLink: string
		}
		AffiliateSuspensionDto: {
			/**
			 * @description Whether the affiliate is suspended on this campaign. Suspending cancels their pending and denied payouts, commissions and transactions; unsuspending returns cancelled ones to pending.
			 * @example true
			 */
			isSuspended: boolean
		}
		BadRequestDTO: {
			/** @example Bad Request */
			message?: string
			/** @example 400 */
			statusCode?: number
		}
		BankDetailsDto: {
			/**
			 * @description Name on the account
			 * @example John Doe
			 */
			accountHolderName: string
			/**
			 * @description Country the account is held in
			 * @example United States
			 */
			bankCountry: string
			/**
			 * @description Bank fields required by the account country
			 * @example [
			 *       {
			 *         "key": "accountNumber",
			 *         "value": "12345678"
			 *       },
			 *       {
			 *         "key": "routingNumber",
			 *         "value": "021000021"
			 *       }
			 *     ]
			 */
			fields: components['schemas']['BankFieldDto'][]
			/** @description Address of the account holder */
			recipientAddress: components['schemas']['BankRecipientAddressDto']
		}
		BankFieldDto: {
			/**
			 * @description Field key, as declared by the country bank mapping
			 * @example accountNumber
			 */
			key: string
			/**
			 * @description Value for the field
			 * @example 12345678
			 */
			value: string
		}
		BankRecipientAddressDto: {
			/**
			 * @description City of the account holder
			 * @example San Francisco
			 */
			city: string
			/**
			 * @description Country of the account holder
			 * @example United States
			 */
			country: string
			/**
			 * @description Postal code of the account holder
			 * @example 94105
			 */
			postalCode: string
			/**
			 * @description State or province of the account holder
			 * @example California
			 */
			state?: string
		}
		CampaignListItemResponseDto: {
			/**
			 * @description Campaign id
			 * @example 6385d230f6d19db03eef6fb2
			 */
			_id: string
			/**
			 * @description Whether setup fees count towards commission
			 * @example false
			 */
			calculateSetupFee?: boolean
			/**
			 * @description First tier commission value
			 * @example 10
			 */
			commission?: number
			/**
			 * @description Commission accrued on the campaign
			 * @example 150
			 */
			commissionAmount?: number
			/**
			 * @description Number of commission tiers
			 * @example 1
			 */
			commissionTier?: number
			/**
			 * @description First tier commission type
			 * @example percentage
			 * @enum {string}
			 */
			commissionType?: 'flat' | 'percentage'
			/**
			 * @description Referral cookie lifetime in days
			 * @example 30
			 */
			cookieLife: number
			/**
			 * @description Campaign creation timestamp
			 * @example 2026-01-01T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Campaign currency
			 * @example USD
			 */
			currency?: string
			/**
			 * @description Customers attributed to the campaign
			 * @example 12
			 */
			customer?: number
			/**
			 * @description Campaign description
			 * @example Affiliate campaign for the summer launch
			 */
			description?: string
			/**
			 * @description Domain the referral link points at
			 * @example example.com
			 */
			domain?: string
			/**
			 * @description Customers who dropped out
			 * @example 2
			 */
			droppedOut?: number
			/**
			 * @description Whether sub affiliates are auto enrolled
			 * @example true
			 */
			enableAutoEnrollSubAffiliate?: boolean
			/**
			 * @description Whether sub affiliate signup is enabled
			 * @example false
			 */
			enableSubAffiliateLink?: boolean
			/**
			 * @description Whether one commission applies to every product on the campaign
			 * @example true
			 */
			isGlobalCommission?: boolean
			/**
			 * @description Number of lead commission tiers
			 * @example 1
			 */
			leadCommissionTier?: number
			/**
			 * @description Leads attributed to the campaign
			 * @example 34
			 */
			leads?: number
			/**
			 * @description Whether the campaign is live
			 * @example true
			 */
			liveMode: boolean
			/**
			 * @description Location id the campaign belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Campaign name
			 * @example Summer launch
			 */
			name: string
			/**
			 * @description How often affiliates are paid out
			 * @example PAY_30
			 * @enum {string}
			 */
			payoutFrequency?:
				| 'PAY_7'
				| 'PAY_15'
				| 'PAY_30'
				| 'PAY_45'
				| 'PAY_60'
				| 'PAY_90'
			/**
			 * @description Referral link slug
			 * @example summer-launch
			 */
			referralPermalink?: string
			/**
			 * @description Full referral link
			 * @example https://example.com/summer-launch
			 */
			referralRealLink?: string
			/**
			 * @description Revenue attributed to the campaign
			 * @example 1500
			 */
			revenue?: number
			/**
			 * @description Second tier commission value
			 * @example 5
			 */
			secondTierCommission?: number
			/**
			 * @description Second tier commission type
			 * @example percentage
			 * @enum {string}
			 */
			secondTierCommissionType?: 'flat' | 'percentage'
			/**
			 * @description Funnel or page step id being tracked
			 * @example 6385d230f6d19db03eef6fb3
			 */
			stepId?: string
			/**
			 * @description Sub affiliate signup link
			 * @example https://example.com/sub-affiliate-signup
			 */
			subAfLink?: string
			/**
			 * @description Sub track type
			 * @example product
			 * @enum {string}
			 */
			subTrackType?: 'lead' | 'product' | 'donation'
			/**
			 * @description What the campaign tracks
			 * @example funnels
			 * @enum {string}
			 */
			trackType?:
				| 'forms'
				| 'surveys'
				| 'calenders'
				| 'funnels'
				| 'websites'
				| 'store'
				| 'external_source'
				| 'community'
			/**
			 * @description Campaign update timestamp
			 * @example 2026-01-02T00:00:00.000Z
			 */
			updatedAt?: string
		}
		CampaignListMetaResponseDto: {
			/**
			 * @description Total campaigns matching the applied filters
			 * @example 42
			 */
			count: number
		}
		CampaignProductResponseDto: {
			/**
			 * @description Mapping id
			 * @example 6385d230f6d19db03eef6fc1
			 */
			_id: string
			/**
			 * @description Commission value recorded for this product
			 * @example 25
			 */
			commission?: number | null
			/**
			 * @description Commission type recorded for this product
			 * @example flat
			 */
			commissionType?: string | null
			/**
			 * @description Price on the campaign
			 * @example price_1MoBy5AbCdEfGhIj
			 */
			priceId: string
			/**
			 * @description Product this price belongs to
			 * @example 6385d230f6d19db03eef6fb9
			 */
			productId?: string | null
			/**
			 * @description Product name at the time it was added
			 * @example Starter Course
			 */
			productName: string
		}
		CommissionActionResponseDto: {
			/**
			 * @description Whether the operation completed successfully
			 * @example true
			 */
			succeeded: boolean
		}
		CommissionAffiliateResponseDto: {
			/**
			 * @description Affiliate id
			 * @example 6385d230f6d19db03eef6fb2
			 */
			_id?: string
			/**
			 * @description Affiliate email
			 * @example affiliate@example.com
			 */
			email?: string
			/**
			 * @description Affiliate display name
			 * @example John Doe
			 */
			name?: string
		}
		CommissionAuditResponseDto: {
			/**
			 * @description Channel the action came through
			 * @example OAUTH
			 */
			channel?: string
			/**
			 * @description Timestamp when the action happened
			 * @example 2024-06-16T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Source of the action
			 * @example INTEGRATION
			 */
			source?: string
			/**
			 * @description Source id of the actor
			 * @example 6385d230f6d19db03eef6fb7
			 */
			sourceId?: string
			/**
			 * @description Source name of the actor
			 * @example Marketplace App
			 */
			sourceName?: string
		}
		CommissionCampaignResponseDto: {
			/**
			 * @description Campaign id
			 * @example 6385d230f6d19db03eef6fb2
			 */
			id?: string
			/**
			 * @description Whether the campaign is in live mode
			 * @example true
			 */
			liveMode?: boolean
			/**
			 * @description Campaign name
			 * @example Summer Promo
			 */
			name?: string
		}
		CommissionCustomerResponseDto: {
			/**
			 * @description Customer id
			 * @example 6385d230f6d19db03eef6fb2
			 */
			_id?: string
			/**
			 * @description Customer email
			 * @example john@example.com
			 */
			email?: string
			/**
			 * @description Customer first name
			 * @example John
			 */
			firstName?: string
			/**
			 * @description Customer last name
			 * @example Doe
			 */
			lastName?: string
			/**
			 * @description Customer type
			 * @example customer
			 */
			type?: string
		}
		CommissionLengthResponseDto: {
			/**
			 * @description Number of payments or days, per lengthType
			 * @example 3
			 */
			length: number
			/**
			 * @description Whether commission runs forever, for a number of payments, or for a period
			 * @example by-count
			 * @enum {string}
			 */
			lengthType: 'life-time' | 'by-count' | 'time-span'
		}
		CommissionListItemResponseDto: {
			/**
			 * @description Commission id
			 * @example 6385d230f6d19db03eef6fb2
			 */
			_id: string
			/** @description Affiliate details */
			affiliate?: components['schemas']['CommissionAffiliateResponseDto']
			/**
			 * @description Affiliate id
			 * @example 6385d230f6d19db03eef6fb2
			 */
			affiliateId?: string
			/**
			 * @description Base amount
			 * @example 100
			 */
			amount?: number
			/** @description Campaign details */
			campaign?: components['schemas']['CommissionCampaignResponseDto']
			/**
			 * @description Campaign name
			 * @example Summer Promo
			 */
			campaignName?: string
			/**
			 * @description Commission percentage or value
			 * @example 25
			 */
			commission?: number
			/**
			 * @description Commission amount
			 * @example 25
			 */
			commissionAmount?: number
			/**
			 * @description Commission type
			 * @example percentage
			 */
			commissionType?: string
			/**
			 * @description Created at
			 * @example 2024-06-16T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Currency
			 * @example USD
			 */
			currency?: string
			/** @description Customer details */
			customer?: components['schemas']['CommissionCustomerResponseDto']
			/**
			 * @description Due date
			 * @example 2024-06-30T00:00:00.000Z
			 */
			dueAt?: string
			/**
			 * @description Event id
			 * @example evt_123
			 */
			eventId?: string
			/**
			 * @description Whether the item is a trial commission
			 * @example false
			 */
			isTrial?: boolean
			/**
			 * @description Whether the commission is in live mode
			 * @example true
			 */
			liveMode?: boolean
			/**
			 * @description Payout id
			 * @example 6385d230f6d19db03eef6fb2
			 */
			payoutId?: string
			/**
			 * @description Product commission amount
			 * @example 25
			 */
			productCommission?: number
			/**
			 * @description Product id
			 * @example 6385d230f6d19db03eef6fb2
			 */
			productId?: string
			/**
			 * @description Product name
			 * @example Basic Plan
			 */
			productName?: string
			/**
			 * @description Quantity
			 * @example 1
			 */
			qty?: number
			/**
			 * @description Commission Status
			 * @example approved
			 * @enum {string}
			 */
			status?: 'pending' | 'approved' | 'paid' | 'denied'
			/**
			 * @description Commission tier
			 * @example 1
			 */
			tier?: number
			/**
			 * @description Transaction time
			 * @example 2024-06-16T00:00:00.000Z
			 */
			transactionAt?: string
			/**
			 * @description Transaction id
			 * @example txn_123
			 */
			transactionId?: string
			/**
			 * @description Unit discount
			 * @example 5
			 */
			unitDiscount?: number
		}
		CommissionListMetaResponseDto: {
			/**
			 * @description Total commissions matching the filters
			 * @example 42
			 */
			count: number
		}
		/** @enum {string} */
		CommissionStatus: 'pending' | 'approved' | 'paid' | 'denied'
		CommissionTierResponseDto: {
			/** @description How long commission keeps accruing */
			commissionLength?: components['schemas']['CommissionLengthResponseDto']
			/** @description Rate applied to any product without an override */
			defaultCommission?: components['schemas']['CommissionValueResponseDto']
			/**
			 * @description Per-price overrides, which win over defaultCommission
			 * @example [
			 *       {
			 *         "productId": "6385d230f6d19db03eef6fb9",
			 *         "productName": "Starter Course",
			 *         "priceId": "price_1MoBy5AbCdEfGhIj",
			 *         "commissionType": "flat",
			 *         "commission": 25
			 *       }
			 *     ]
			 */
			productBasedCommission?: components['schemas']['ProductCommissionResponseDto'][]
			/**
			 * @description Tier this configuration applies to
			 * @example 1
			 */
			tier: number
			/** @description Reduced or raised rate after an initial run of payments */
			variableCommission?: components['schemas']['VariableCommissionResponseDto']
		}
		CommissionValueResponseDto: {
			/**
			 * @description Commission value, in percent or in campaign currency
			 * @example 10
			 */
			commission: number
			/**
			 * @description Whether the commission is a percentage or a flat amount
			 * @example percentage
			 * @enum {string}
			 */
			commissionType: 'flat' | 'percentage'
		}
		CountryBankFieldResponseDto: {
			/**
			 * @description Example value
			 * @example DE89370400440532013000
			 */
			example: string
			/**
			 * @description Key to send this field under when storing a bank payout method
			 * @example IBAN
			 */
			key: string
			/**
			 * @description Label for the field
			 * @example IBAN
			 */
			name: string
			/**
			 * @description Whether the field must be supplied for this country
			 * @example true
			 */
			required: boolean
			/**
			 * @description Input type the field expects
			 * @example text
			 */
			type: string
			/**
			 * @description Regular expression the value must match, or null when the field is unconstrained
			 * @example ^[A-Z]{2}[0-9A-Z]{13,32}$
			 */
			validationRegexp?: string | null
		}
		CountryBankMappingListMetaResponseDto: {
			/**
			 * @description Number of countries returned
			 * @example 55
			 */
			count: number
		}
		CountryBankMappingResponseDto: {
			/**
			 * @description Country bank mapping Id
			 * @example 6385d230f6d19db03eef6fb2
			 */
			_id: string
			/**
			 * @description Country the fields apply to
			 * @example Germany
			 */
			country: string
			/**
			 * @description Bank fields this country requires
			 * @example [
			 *       {
			 *         "key": "IBAN",
			 *         "name": "IBAN",
			 *         "type": "text",
			 *         "required": true,
			 *         "example": "DE89370400440532013000",
			 *         "validationRegexp": "^[A-Z]{2}[0-9A-Z]{13,32}$"
			 *       }
			 *     ]
			 */
			fields: components['schemas']['CountryBankFieldResponseDto'][]
		}
		CreateCommissionDto: {
			/**
			 * @description Affiliate Id
			 * @example 6385d230f6d19db03eef6fb2
			 */
			affiliateId: string
			/**
			 * @description Amount. Must not be negative.
			 * @example 100
			 */
			amount: number
			/**
			 * @description Campaign Id
			 * @example 6385d230f6d19db03eef6fb3
			 */
			campaignId: string
			/**
			 * @description ISO 4217 currency code
			 * @example USD
			 * @enum {string}
			 */
			currency:
				| 'USD'
				| 'CAD'
				| 'EUR'
				| 'AED'
				| 'AFN'
				| 'ALL'
				| 'AMD'
				| 'ARS'
				| 'AUD'
				| 'AZN'
				| 'BAM'
				| 'BBD'
				| 'BDT'
				| 'BGN'
				| 'BHD'
				| 'BIF'
				| 'BMD'
				| 'BND'
				| 'BOB'
				| 'BRL'
				| 'BWP'
				| 'BYR'
				| 'BZD'
				| 'CDF'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CRC'
				| 'CVE'
				| 'CZK'
				| 'DJF'
				| 'DKK'
				| 'DOP'
				| 'DZD'
				| 'EEK'
				| 'EGP'
				| 'ERN'
				| 'ETB'
				| 'GBP'
				| 'GEL'
				| 'GHS'
				| 'GNF'
				| 'GTQ'
				| 'HKD'
				| 'HNL'
				| 'HRK'
				| 'HUF'
				| 'IDR'
				| 'ILS'
				| 'INR'
				| 'IQD'
				| 'IRR'
				| 'ISK'
				| 'JMD'
				| 'JOD'
				| 'JPY'
				| 'KGS'
				| 'KES'
				| 'KHR'
				| 'KMF'
				| 'KRW'
				| 'KWD'
				| 'KZT'
				| 'LBP'
				| 'LKR'
				| 'LTL'
				| 'LVL'
				| 'LYD'
				| 'MAD'
				| 'MDL'
				| 'MGA'
				| 'MKD'
				| 'MMK'
				| 'MOP'
				| 'MUR'
				| 'MXN'
				| 'MYR'
				| 'MZN'
				| 'NAD'
				| 'NGN'
				| 'NIO'
				| 'NOK'
				| 'NPR'
				| 'NZD'
				| 'OMR'
				| 'PAB'
				| 'PEN'
				| 'PHP'
				| 'PKR'
				| 'PLN'
				| 'PYG'
				| 'QAR'
				| 'RON'
				| 'RSD'
				| 'RUB'
				| 'RWF'
				| 'SAR'
				| 'SDG'
				| 'SEK'
				| 'SGD'
				| 'SOS'
				| 'SRD'
				| 'SYP'
				| 'THB'
				| 'TND'
				| 'TOP'
				| 'TRY'
				| 'TTD'
				| 'TWD'
				| 'TZS'
				| 'UAH'
				| 'UGX'
				| 'UYU'
				| 'UZS'
				| 'VEF'
				| 'VND'
				| 'VUV'
				| 'XAF'
				| 'XCD'
				| 'XOF'
				| 'YER'
				| 'ZAR'
				| 'ZMK'
				| 'CUP'
				| 'KPW'
				| 'MRO'
				| 'ANG'
				| 'STN'
				| 'TMT'
				| 'ZWD'
				| 'KYD'
				| 'WST'
				| 'AWG'
				| 'AOA'
				| 'BSD'
				| 'BYN'
				| 'FJD'
				| 'FKP'
				| 'GIP'
				| 'GMD'
				| 'GYD'
				| 'HTG'
				| 'LAK'
				| 'LRD'
				| 'LSL'
				| 'MNT'
				| 'MVR'
				| 'MWK'
				| 'PGK'
				| 'SCR'
				| 'SHP'
				| 'SLE'
				| 'STD'
				| 'SZL'
				| 'TJS'
				| 'XPF'
				| 'ZMW'
			/**
			 * @description Customer Id
			 * @example 6385d230f6d19db03eef6fb4
			 */
			customerId: string
			/**
			 * @description Description
			 * @example Manual commission
			 */
			description?: string
			/**
			 * Format: date-time
			 * @description Event Date
			 * @example 2023-08-02T00:00:00.000Z
			 */
			eventDate?: string
			/**
			 * @description Event Id
			 * @example manual-event-123
			 */
			eventId?: string
		}
		CreateCommissionResponseDto: {
			/**
			 * @description Commission id
			 * @example 6385d230f6d19db03eef6fb2
			 */
			_id: string
			/**
			 * @description Affiliate id
			 * @example 6385d230f6d19db03eef6fb2
			 */
			affiliateId: string
			/**
			 * @description Base amount the commission was calculated on
			 * @example 100
			 */
			amount: number
			/**
			 * @description Campaign id
			 * @example 6385d230f6d19db03eef6fb3
			 */
			campaignId: string
			/**
			 * @description Configured commission percentage or flat value
			 * @example 25
			 */
			commission?: number
			/**
			 * @description Calculated commission amount
			 * @example 25
			 */
			commissionAmount?: number
			/**
			 * @description Commission type
			 * @example percentage
			 */
			commissionType?: string
			/**
			 * @description Created at timestamp
			 * @example 2024-06-16T00:00:00.000Z
			 */
			createdAt: string
			/**
			 * @description Created by audit metadata
			 * @example {
			 *       "source": "INTEGRATION",
			 *       "channel": "OAUTH",
			 *       "sourceId": "6385d230f6d19db03eef6fb7",
			 *       "sourceName": "Marketplace App"
			 *     }
			 */
			createdBy?: components['schemas']['CommissionAuditResponseDto']
			/**
			 * @description How the commission was created
			 * @example manual
			 * @enum {string}
			 */
			creationSource:
				| 'order'
				| 'invoice'
				| 'manual'
				| 'external-payment'
				| 'lead-commission'
				| 'first-promoter'
			/**
			 * @description Currency
			 * @example USD
			 */
			currency: string
			/**
			 * @description Customer id
			 * @example 6385d230f6d19db03eef6fb4
			 */
			customerId: string
			/**
			 * @description Whether the commission is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Due date
			 * @example 2024-06-30T00:00:00.000Z
			 */
			dueAt?: string
			/**
			 * @description Event id supplied on the request
			 * @example manual-event-123
			 */
			eventId?: string
			/**
			 * @description Whether the commission is a trial commission
			 * @example false
			 */
			isTrial?: boolean
			/**
			 * @description Last updated by audit metadata
			 * @example {
			 *       "source": "INTEGRATION",
			 *       "channel": "OAUTH",
			 *       "sourceId": "6385d230f6d19db03eef6fb7",
			 *       "sourceName": "Marketplace App"
			 *     }
			 */
			lastUpdatedBy?: components['schemas']['CommissionAuditResponseDto']
			/**
			 * @description Whether the commission is in live mode
			 * @example true
			 */
			liveMode?: boolean
			/**
			 * @description Location id the commission belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Month the commission is paid out in
			 * @example 2024-06-01T00:00:00.000Z
			 */
			payoutAt?: string
			/**
			 * @description Payout the commission was added to
			 * @example 6385d230f6d19db03eef6fb6
			 */
			payoutId?: string
			/**
			 * @description Product name the commission was earned on
			 * @example Manual Commission
			 */
			plan?: string
			/**
			 * @description Product id the commission was earned on. Always "manual" for a manually created commission
			 * @example manual
			 */
			productId: string
			/**
			 * @description Quantity
			 * @example 1
			 */
			qty: number
			/**
			 * @description Commission Status
			 * @example approved
			 * @enum {string}
			 */
			status?: 'pending' | 'approved' | 'paid' | 'denied'
			/**
			 * @description Commission tier
			 * @example first
			 * @enum {string}
			 */
			tier:
				| 'first'
				| 'second'
				| 'third'
				| 'fourth'
				| 'fifth'
				| 'sixth'
				| 'seventh'
			/**
			 * @description Transaction id. Generated for manual commissions, which have no upstream transaction
			 * @example 6385d230f6d19db03eef6fb5
			 */
			transactionId: string
			/**
			 * @description Unit discount applied before calculating the commission
			 * @example 0
			 */
			unitDiscount?: number
			/**
			 * @description Updated at timestamp
			 * @example 2024-06-16T00:00:00.000Z
			 */
			updatedAt: string
		}
		CreateLead: {
			/**
			 * @description Campaign Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			campaignId: string
			/**
			 * @description CRM contact identifier
			 * @example ve9EPM428h8vShlRW1KT
			 */
			contactId?: string
			/**
			 * @description email
			 * @example john@deo.com
			 */
			email: string
			/**
			 * @description First Name
			 * @example John
			 */
			firstName?: string
			/**
			 * @description Last Name
			 * @example Deo
			 */
			lastName?: string
			/**
			 * @description phone
			 * @example +91 88888 88888
			 */
			phone?: string
		}
		CreateRequest: {
			/**
			 * @description Address
			 * @example 123 Main St
			 */
			address?: string
			/**
			 * @description Email
			 * @example john@deo.com
			 */
			affiliateEmail: string
			/**
			 * @description First Name
			 * @example John
			 */
			affiliateFirstName?: string
			/**
			 * @description Last Name
			 * @example Deo
			 */
			affiliateLastName?: string
			/**
			 * @description Avatar URL
			 * @example https://example.com/avatar.jpg
			 */
			avatar?: string
			/**
			 * @description Campaign to enrol the affiliate into
			 * @example 6385d230f6d19db03eef6fb2
			 */
			campaignId?: string
			/**
			 * @description Company the affiliate represents
			 * @example Acme Inc
			 */
			companyName?: string
			/**
			 * @description Company Phone Number
			 * @example +1 888 888-8888
			 */
			companyPhoneNumber?: string
			/**
			 * @description Country
			 * @example US
			 */
			country?: string
			/**
			 * @description Facebook URL
			 * @example https://facebook.com/profile
			 */
			facebookUrl?: string
			/**
			 * @description Instagram URL
			 * @example https://instagram.com/profile
			 */
			instagramUrl?: string
			/**
			 * @description LinkedIn URL
			 * @example https://linkedin.com/in/profile
			 */
			linkedInUrl?: string
			/**
			 * @description Affiliate this one is a sub affiliate of
			 * @example 63d376de11be1d26d38f7369
			 */
			parentAffiliateId?: string
			/**
			 * @description Phone Number
			 * @example +1 888 888-8888
			 */
			phoneNumber?: string
			/**
			 * @description Commission tier the affiliate sits on within the campaign
			 * @example 2
			 */
			tier?: number
			/**
			 * @description Twitter URL
			 * @example https://twitter.com/profile
			 */
			twitterUrl?: string
			/**
			 * @description VAT ID
			 * @example VAT12345
			 */
			vatId?: string
			/**
			 * @description Website
			 * @example https://google.com
			 */
			websiteUrl?: string
			/**
			 * @description YouTube URL
			 * @example https://youtube.com/channel
			 */
			youtubeUrl?: string
		}
		CreateUpdateRequest: {
			/** @description Bank Details (required if method is BANK) */
			bankDetails?: components['schemas']['BankDetailsDto']
			/**
			 * @description Payout method to store the details under
			 * @example PAYPAL
			 * @enum {string}
			 */
			payoutMethod: 'PAYPAL' | 'BANK'
			/**
			 * @description PayPal Email (required if method is PAYPAL)
			 * @example john@deo.com
			 */
			paypalEmail?: string
		}
		CustomerCampaignResponseDTO: {
			/**
			 * @description Campaign identifier
			 * @example ve9EPM428h8vShlRW1KT
			 */
			_id?: string
			/**
			 * @description Commission percentage or value
			 * @example 25
			 */
			commission?: number
			/**
			 * @description Number of commission tiers
			 * @example 1
			 */
			commissionTier?: number
			/**
			 * @description Commission type
			 * @example percentage
			 */
			commissionType?: string
			/**
			 * @description Referral cookie lifetime in days
			 * @example 365
			 */
			cookieLife?: number
			/**
			 * Format: date-time
			 * @description Campaign creation timestamp
			 * @example 2026-01-01T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Campaign currency
			 * @example USD
			 */
			currency?: string
			/**
			 * @description Whether the campaign is deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Campaign description
			 * @example Summer promo campaign
			 */
			description?: string
			/**
			 * @description Campaign domain
			 * @example https://example.com
			 */
			domain?: string
			/**
			 * @description Number of lead commission tiers
			 * @example 1
			 */
			leadCommissionTier?: number
			/**
			 * @description Whether the campaign is in live mode
			 * @example true
			 */
			liveMode?: boolean
			/**
			 * @description Campaign name
			 * @example Summer Promo
			 */
			name?: string
			/**
			 * @description Payout frequency
			 * @example PAY_15
			 */
			payoutFrequency?: string
			/**
			 * @description Referral permalink slug
			 * @example P0YvWFJd8JDbFjEm2B8v
			 */
			referralPermalink?: string
			/**
			 * @description Referral link with the affiliate id placeholder
			 * @example https://example.com/payment_page?am_id=<<affiliate_id>>
			 */
			referralRealLink?: string
			/**
			 * @description What the campaign tracks
			 * @example funnels
			 */
			trackType?: string
			/**
			 * Format: date-time
			 * @description Campaign update timestamp
			 * @example 2026-01-01T00:00:00.000Z
			 */
			updatedAt?: string
		}
		CustomerListItemResponseDTO: {
			/**
			 * @description Customer identifier
			 * @example ve9EPM428h8vShlRW1KT
			 */
			_id: string
			/**
			 * @description Affiliate identifier
			 * @example ve9EPM428h8vShlRW1KT
			 */
			affiliateId: string
			/**
			 * @description Campaign the customer was attributed to
			 * @example {
			 *       "_id": "ve9EPM428h8vShlRW1KT",
			 *       "name": "Summer Promo",
			 *       "currency": "USD",
			 *       "liveMode": true
			 *     }
			 */
			campaign?: components['schemas']['CustomerCampaignResponseDTO']
			/**
			 * @description Campaign identifier
			 * @example ve9EPM428h8vShlRW1KT
			 */
			campaignId: string
			/**
			 * @description Total first-tier commission earned on this customer
			 * @example 25
			 */
			commissionAmount?: number
			/**
			 * @description Contact identifier
			 * @example ve9EPM428h8vShlRW1KT
			 */
			contactId: string
			/**
			 * Format: date-time
			 * @description Customer creation timestamp
			 * @example 2026-01-01T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Currency of the commission amounts
			 * @example USD
			 */
			currency?: string
			/**
			 * @description Whether the customer is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * Format: date-time
			 * @description Customer due date
			 * @example 2026-01-01T00:00:00.000Z
			 */
			dueAt?: string
			/**
			 * @description Customer email address
			 * @example john.doe@example.com
			 */
			email?: string
			/**
			 * @description Customer first name
			 * @example John
			 */
			firstName?: string
			/**
			 * @description Whether the customer is disabled
			 * @example true
			 */
			isDisabled: boolean
			/**
			 * @description Customer last name
			 * @example Doe
			 */
			lastName?: string
			/**
			 * @description Default currency of the location
			 * @example USD
			 */
			locationCurrency?: string
			/**
			 * @description Location identifier
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Customer first and last name joined
			 * @example John Doe
			 */
			name?: string
			/**
			 * @description Customer phone number
			 * @example +15551234567
			 */
			phone?: string
			/**
			 * @description Comma-separated plan names the customer has commissions for
			 * @example Basic Plan, Pro Plan
			 */
			planName?: string
			/**
			 * @description Total revenue attributed to this customer
			 * @example 100
			 */
			revenue?: number
			/**
			 * @description Subscription identifier
			 * @example sub_123
			 */
			subscriptionId?: string
			/**
			 * @description Customer type
			 * @example customer
			 * @enum {string}
			 */
			type?: 'lead' | 'customer' | 'dropped'
			/**
			 * Format: date-time
			 * @description Customer update timestamp
			 * @example 2026-01-01T00:00:00.000Z
			 */
			updatedAt?: string
		}
		CustomerResponseDTO: {
			/**
			 * @description Customer identifier
			 * @example ve9EPM428h8vShlRW1KT
			 */
			_id: string
			/**
			 * @description Affiliate identifier
			 * @example ve9EPM428h8vShlRW1KT
			 */
			affiliateId: string
			/**
			 * @description Campaign identifier
			 * @example ve9EPM428h8vShlRW1KT
			 */
			campaignId: string
			/**
			 * @description Contact identifier
			 * @example ve9EPM428h8vShlRW1KT
			 */
			contactId: string
			/**
			 * Format: date-time
			 * @description Customer creation timestamp
			 * @example 2026-01-01T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Whether the customer is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * Format: date-time
			 * @description Customer due date
			 * @example 2026-01-01T00:00:00.000Z
			 */
			dueAt?: string
			/**
			 * @description Customer email address
			 * @example john.doe@example.com
			 */
			email?: string
			/**
			 * @description Customer first name
			 * @example John
			 */
			firstName?: string
			/**
			 * @description Whether the customer is disabled
			 * @example true
			 */
			isDisabled: boolean
			/**
			 * @description Customer last name
			 * @example Doe
			 */
			lastName?: string
			/**
			 * @description Location identifier
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Customer phone number
			 * @example +15551234567
			 */
			phone?: string
			/**
			 * @description Subscription identifier
			 * @example sub_123
			 */
			subscriptionId?: string
			/**
			 * @description Customer type
			 * @example customer
			 * @enum {string}
			 */
			type?: 'lead' | 'customer' | 'dropped'
			/**
			 * Format: date-time
			 * @description Customer update timestamp
			 * @example 2026-01-01T00:00:00.000Z
			 */
			updatedAt?: string
		}
		DeleteCustomerErrorResponseDTO: {
			/**
			 * @description Reason the lead/customer could not be deleted
			 * @example Lead/customer not found
			 */
			message: string
			/**
			 * @description Whether the lead/customer was deleted
			 * @example false
			 */
			succeeded: boolean
		}
		DeleteCustomerResponseDTO: {
			/**
			 * @description Whether the lead/customer was deleted
			 * @example true
			 */
			succeeded: boolean
		}
		GetAffiliateResponseDto: {
			/**
			 * @description Affiliate id
			 * @example 63d147176c5bbc30e9e091a4
			 */
			_id: string
			/**
			 * @description Whether the affiliate is active
			 * @example true
			 */
			active?: boolean
			/**
			 * @description Affiliate address
			 * @example 123 Main St
			 */
			address?: string
			/**
			 * @description Affiliate avatar URL
			 * @example https://example.com/avatar.png
			 */
			avatar?: string
			/**
			 * @description Campaign ids
			 * @example [
			 *       "650173614761b33c46d33b19"
			 *     ]
			 */
			campaignIds?: string[]
			/**
			 * @description Commission tier the affiliate sits in
			 * @example 1
			 */
			commissionTier?: number
			/**
			 * @description Company name
			 * @example Doe Media LLC
			 */
			companyName?: string
			/**
			 * @description Company phone number
			 * @example +1 888 888-8888
			 */
			companyPhoneNumber?: string
			/**
			 * @description Contact id associated with the affiliate
			 * @example ve9EPM428h8vShlRW1KT
			 */
			contactId?: string
			/**
			 * @description Country the affiliate was created with
			 * @example US
			 */
			country?: string
			/**
			 * @description Created at timestamp
			 * @example 2024-06-16T00:00:00.000Z
			 */
			createdAt?: string
			/** @description Who created the affiliate */
			createdBy?: components['schemas']['AffiliateAuditResponseDto']
			/**
			 * @description Whether the affiliate is deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Affiliate email
			 * @example john.doe@example.com
			 */
			email: string
			/**
			 * @description Facebook URL
			 * @example https://facebook.com/johndoe
			 */
			facebookUrl?: string
			/**
			 * @description Affiliate first name
			 * @example John
			 */
			firstName?: string
			/**
			 * @description Instagram URL
			 * @example https://instagram.com/johndoe
			 */
			instagramUrl?: string
			/**
			 * @description Affiliate last name
			 * @example Doe
			 */
			lastName?: string
			/** @description Who last updated the affiliate */
			lastUpdatedBy?: components['schemas']['AffiliateAuditResponseDto']
			/**
			 * @description LinkedIn URL
			 * @example https://linkedin.com/in/johndoe
			 */
			linkedInUrl?: string
			/**
			 * @description Location id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Affiliate phone number
			 * @example +1 888 888-8888
			 */
			phone?: string
			/**
			 * @description Affiliate revenue
			 * @example 1250.5
			 */
			revenue?: number
			/**
			 * @description Twitter URL
			 * @example https://twitter.com/johndoe
			 */
			twitterUrl?: string
			/**
			 * @description Updated at timestamp
			 * @example 2024-06-16T00:00:00.000Z
			 */
			updatedAt?: string
			/**
			 * @description VAT ID
			 * @example VAT123
			 */
			vatId?: string
			/**
			 * @description W-8 form URL
			 * @example https://example.com/tax-forms/w8.pdf
			 */
			w8Form?: string
			/**
			 * @description W-9 form URL
			 * @example https://example.com/tax-forms/w9.pdf
			 */
			w9Form?: string
			/**
			 * @description Website URL
			 * @example https://example.com
			 */
			websiteUrl?: string
			/**
			 * @description YouTube URL
			 * @example https://youtube.com/channel
			 */
			youtubeUrl?: string
		}
		GetCampaignResponseDto: {
			/**
			 * @description Campaign id
			 * @example 6385d230f6d19db03eef6fb2
			 */
			_id: string
			/**
			 * @description Whether setup fees count towards commission
			 * @example false
			 */
			calculateSetupFee?: boolean
			/**
			 * @description First tier commission value
			 * @example 10
			 */
			commission?: number
			/**
			 * @description Number of commission tiers
			 * @example 1
			 */
			commissionTier?: number
			/**
			 * @description First tier commission type
			 * @example percentage
			 * @enum {string}
			 */
			commissionType?: 'flat' | 'percentage'
			/**
			 * @description Per-tier commission configuration. This is what the commission engine applies; the flat commissionType and commission fields are the legacy fallback used only when this is empty.
			 * @example [
			 *       {
			 *         "tier": 1,
			 *         "defaultCommission": {
			 *           "commissionType": "percentage",
			 *           "commission": 10
			 *         },
			 *         "commissionLength": {
			 *           "lengthType": "by-count",
			 *           "length": 3
			 *         }
			 *       }
			 *     ]
			 */
			commissionV2?: components['schemas']['CommissionTierResponseDto'][]
			/**
			 * @description Referral cookie lifetime in days
			 * @example 30
			 */
			cookieLife: number
			/**
			 * @description Campaign creation timestamp
			 * @example 2026-01-01T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Campaign currency
			 * @example USD
			 */
			currency?: string
			/**
			 * @description Campaign description
			 * @example Affiliate campaign for the summer launch
			 */
			description?: string
			/**
			 * @description Domain the referral link points at
			 * @example example.com
			 */
			domain?: string
			/**
			 * @description Whether sub affiliates are auto enrolled
			 * @example true
			 */
			enableAutoEnrollSubAffiliate?: boolean
			/**
			 * @description Whether sub affiliate signup is enabled
			 * @example false
			 */
			enableSubAffiliateLink?: boolean
			/**
			 * @description Whether one commission applies to every product on the campaign
			 * @example true
			 */
			isGlobalCommission?: boolean
			/**
			 * @description Number of lead commission tiers
			 * @example 1
			 */
			leadCommissionTier?: number
			/**
			 * @description Per-tier lead commission configuration, applied to lead-tracking campaigns
			 * @example [
			 *       {
			 *         "tier": 1,
			 *         "defaultCommission": {
			 *           "commissionType": "flat",
			 *           "commission": 5
			 *         }
			 *       }
			 *     ]
			 */
			leadCommissionV2?: components['schemas']['LeadCommissionTierResponseDto'][]
			/**
			 * @description Whether the campaign is live
			 * @example true
			 */
			liveMode: boolean
			/**
			 * @description Location id the campaign belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Campaign name
			 * @example Summer launch
			 */
			name: string
			/**
			 * @description How often affiliates are paid out
			 * @example PAY_30
			 * @enum {string}
			 */
			payoutFrequency?:
				| 'PAY_7'
				| 'PAY_15'
				| 'PAY_30'
				| 'PAY_45'
				| 'PAY_60'
				| 'PAY_90'
			/**
			 * @description Products and prices attached to the campaign. For commission calculation use commissionV2[].productBasedCommission, which is typed and authoritative.
			 * @example [
			 *       {
			 *         "_id": "6385d230f6d19db03eef6fc1",
			 *         "productId": "6385d230f6d19db03eef6fb9",
			 *         "priceId": "price_1MoBy5AbCdEfGhIj",
			 *         "productName": "Starter Course",
			 *         "commission": 25,
			 *         "commissionType": "flat"
			 *       }
			 *     ]
			 */
			products?: components['schemas']['CampaignProductResponseDto'][]
			/**
			 * @description Referral link slug
			 * @example summer-launch
			 */
			referralPermalink?: string
			/**
			 * @description Full referral link
			 * @example https://example.com/summer-launch
			 */
			referralRealLink?: string
			/**
			 * @description Second tier commission value
			 * @example 5
			 */
			secondTierCommission?: number
			/**
			 * @description Second tier commission type
			 * @example percentage
			 * @enum {string}
			 */
			secondTierCommissionType?: 'flat' | 'percentage'
			/**
			 * @description Funnel or page step id being tracked
			 * @example 6385d230f6d19db03eef6fb3
			 */
			stepId?: string
			/**
			 * @description Sub affiliate signup link
			 * @example https://example.com/sub-affiliate-signup
			 */
			subAfLink?: string
			/**
			 * @description Sub track type
			 * @example product
			 * @enum {string}
			 */
			subTrackType?: 'lead' | 'product' | 'donation'
			/**
			 * @description What the campaign tracks
			 * @example funnels
			 * @enum {string}
			 */
			trackType?:
				| 'forms'
				| 'surveys'
				| 'calenders'
				| 'funnels'
				| 'websites'
				| 'store'
				| 'external_source'
				| 'community'
			/**
			 * @description Campaign update timestamp
			 * @example 2026-01-02T00:00:00.000Z
			 */
			updatedAt?: string
		}
		GetCommissionListResponseDto: {
			/**
			 * @description Commission list
			 * @example [
			 *       {
			 *         "_id": "6385d230f6d19db03eef6fb2",
			 *         "productId": "6385d230f6d19db03eef6fb2",
			 *         "productName": "Basic Plan",
			 *         "qty": 1,
			 *         "productCommission": 25,
			 *         "commissionAmount": 25,
			 *         "amount": 100,
			 *         "commission": 25,
			 *         "commissionType": "percentage",
			 *         "campaignName": "Summer Promo",
			 *         "transactionAt": "2024-06-16T00:00:00.000Z",
			 *         "transactionId": "txn_123",
			 *         "affiliateId": "6385d230f6d19db03eef6fb2",
			 *         "payoutId": "6385d230f6d19db03eef6fb2",
			 *         "status": "pending"
			 *       }
			 *     ]
			 */
			commissions: components['schemas']['CommissionListItemResponseDto'][]
			/** @description Pagination metadata */
			meta?: components['schemas']['CommissionListMetaResponseDto']
		}
		GetPayoutListResponseDto: {
			/** @description Pagination metadata */
			meta?: components['schemas']['PayoutListMetaResponseDto']
			/**
			 * @description Payout list
			 * @example [
			 *       {
			 *         "_id": "69c0ee71c501d6b731110028",
			 *         "locationId": "Lx1EI6YIgQYMQi0ytFXv",
			 *         "affiliateId": "6792254b535e27b9ab02be63",
			 *         "campaignId": "695e70357e5c8d108c41d160",
			 *         "currency": "USD",
			 *         "amount": 700,
			 *         "status": "pending",
			 *         "payoutMonth": "2026-06-01T00:00:00.000Z",
			 *         "dueAt": "2026-06-29T00:00:00.000Z",
			 *         "paidMethod": "manual",
			 *         "deleted": false,
			 *         "createdAt": "2026-03-23T07:40:33.034Z",
			 *         "updatedAt": "2026-03-23T09:18:03.320Z",
			 *         "affiliate": {
			 *           "_id": "6792254b535e27b9ab02be63",
			 *           "firstName": "John",
			 *           "lastName": "Deo",
			 *           "phone": "+915979490952",
			 *           "deleted": false,
			 *           "locationId": "Lx1EI6YIgQYMQi0ytFXv",
			 *           "active": true,
			 *           "createdAt": "2025-01-23T11:17:31.157Z",
			 *           "contactId": "3gLOpQH8ESSPpHW3JUAn"
			 *         },
			 *         "campaign": "New Invite Flow",
			 *         "affiliateName": "John Deo",
			 *         "affiliateEmail": "johndeo@gmail.com",
			 *         "payoutMethod": "PAYPAL"
			 *       }
			 *     ]
			 */
			payouts: components['schemas']['PayoutListItemResponseDto'][]
		}
		LeadCommissionTierResponseDto: {
			/** @description Flat amount paid per lead — commissionType is always flat here */
			defaultCommission?: components['schemas']['CommissionValueResponseDto']
			/**
			 * @description Tier this configuration applies to
			 * @example 1
			 */
			tier: number
		}
		ListAffiliateMediaResponseDTO: {
			/**
			 * @description Media files and folders
			 * @example [
			 *       {
			 *         "_id": "63d376de11be1d26d38f7369",
			 *         "name": "brand-logo.png",
			 *         "type": "file"
			 *       }
			 *     ]
			 */
			mediaList: components['schemas']['AffiliateMediaResponseDTO'][]
			/**
			 * @description Pagination metadata
			 * @example {
			 *       "count": 1
			 *     }
			 */
			meta?: components['schemas']['MediaListMetaResponseDTO']
		}
		ListAffiliatesResponseDto: {
			/**
			 * @description Affiliate list
			 * @example [
			 *       {
			 *         "_id": "63d147176c5bbc30e9e091a4",
			 *         "firstName": "John",
			 *         "lastName": "Doe",
			 *         "email": "john.doe@example.com",
			 *         "phone": "+1 888 888-8888",
			 *         "locationId": "ve9EPM428h8vShlRW1KT",
			 *         "active": true,
			 *         "contactId": "ve9EPM428h8vShlRW1KT",
			 *         "createdAt": "2024-06-16T00:00:00.000Z"
			 *       }
			 *     ]
			 */
			affiliates: components['schemas']['OAuthAffiliateListItemResponseDto'][]
			/**
			 * @description Pagination metadata
			 * @example {
			 *       "count": 10
			 *     }
			 */
			meta: components['schemas']['AffiliateListMetaResponseDto']
		}
		ListCampaignsResponseDto: {
			/**
			 * @description Campaigns for the location
			 * @example [
			 *       {
			 *         "_id": "6385d230f6d19db03eef6fb2",
			 *         "locationId": "ve9EPM428h8vShlRW1KT",
			 *         "name": "Summer launch",
			 *         "trackType": "funnels",
			 *         "liveMode": true,
			 *         "currency": "USD",
			 *         "cookieLife": 30,
			 *         "commissionType": "percentage",
			 *         "commission": 10,
			 *         "customer": 12,
			 *         "leads": 34,
			 *         "revenue": 1500,
			 *         "commissionAmount": 150
			 *       }
			 *     ]
			 */
			campaigns: components['schemas']['CampaignListItemResponseDto'][]
			/**
			 * @description Pagination metadata
			 * @example {
			 *       "count": 42
			 *     }
			 */
			meta: components['schemas']['CampaignListMetaResponseDto']
		}
		ListCountryBankMappingsResponseDto: {
			/**
			 * @description Supported countries and their bank fields
			 * @example [
			 *       {
			 *         "_id": "6385d230f6d19db03eef6fb2",
			 *         "country": "Germany",
			 *         "fields": [
			 *           {
			 *             "key": "IBAN",
			 *             "name": "IBAN",
			 *             "type": "text",
			 *             "required": true,
			 *             "example": "DE89370400440532013000",
			 *             "validationRegexp": "^[A-Z]{2}[0-9A-Z]{13,32}$"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			countryBankMappings: components['schemas']['CountryBankMappingResponseDto'][]
			/**
			 * @description Pagination metadata
			 * @example {
			 *       "count": 55
			 *     }
			 */
			meta: components['schemas']['CountryBankMappingListMetaResponseDto']
		}
		ListCustomersMetaDTO: {
			/**
			 * @description Total number of matching customers
			 * @example 1
			 */
			count: number
		}
		ListCustomersResponseDTO: {
			/**
			 * @description Customers associated with the affiliate
			 * @example [
			 *       {
			 *         "_id": "ve9EPM428h8vShlRW1KT",
			 *         "locationId": "ve9EPM428h8vShlRW1KT",
			 *         "affiliateId": "ve9EPM428h8vShlRW1KT",
			 *         "campaignId": "ve9EPM428h8vShlRW1KT",
			 *         "contactId": "ve9EPM428h8vShlRW1KT",
			 *         "firstName": "John",
			 *         "lastName": "Doe",
			 *         "name": "John Doe",
			 *         "email": "john.doe@example.com",
			 *         "phone": "+15551234567",
			 *         "type": "customer",
			 *         "deleted": false,
			 *         "isDisabled": false,
			 *         "revenue": 100,
			 *         "commissionAmount": 25,
			 *         "planName": "Basic Plan",
			 *         "currency": "USD",
			 *         "locationCurrency": "USD",
			 *         "createdAt": "2026-01-01T00:00:00.000Z",
			 *         "updatedAt": "2026-01-01T00:00:00.000Z"
			 *       }
			 *     ]
			 */
			customers: components['schemas']['CustomerListItemResponseDTO'][]
			/**
			 * @description Pagination metadata
			 * @example {
			 *       "count": 1
			 *     }
			 */
			meta: components['schemas']['ListCustomersMetaDTO']
		}
		ListPayoutMethodsResponseDto: {
			/**
			 * @description Pagination metadata
			 * @example {
			 *       "count": 2
			 *     }
			 */
			meta: components['schemas']['PayoutMethodListMetaResponseDto']
			/**
			 * @description Payout methods for the affiliate
			 * @example [
			 *       {
			 *         "_id": "63e35ac8b4dac93dfc2757c7",
			 *         "locationId": "ve9EPM428h8vShlRW1KT",
			 *         "affiliateId": "6385d230f6d19db03eef6fb2",
			 *         "method": "PAYPAL",
			 *         "paypalEmail": "john@doe.com",
			 *         "isPrimary": true,
			 *         "createdAt": "2024-06-16T00:00:00.000Z",
			 *         "updatedAt": "2024-06-16T00:00:00.000Z"
			 *       }
			 *     ]
			 */
			payoutMethods: components['schemas']['PayoutMethodResponseDto'][]
		}
		MediaCampaignResponseDTO: {
			/**
			 * @description Campaign identifier
			 * @example 63d376de11be1d26d38f7369
			 */
			_id: string
			/**
			 * @description Campaign name
			 * @example Summer campaign
			 */
			name: string
		}
		MediaListMetaResponseDTO: {
			/**
			 * @description Number of media records
			 * @example 1
			 */
			count: number
		}
		MoveAffiliateToCampaignDto: {
			/**
			 * @description Move mode — 1 keeps recurrent commissions in the old campaign, 2 moves all data with the original AM id
			 * @example 1
			 * @enum {number}
			 */
			moveMode: 1 | 2
			/**
			 * @description Whether to send a welcome email to this affiliate after moving. If the target campaign has welcome emails disabled, no email will be sent even if this is turned on. If the campaign has it enabled, you can disable it here to skip sending for this affiliate.
			 * @default true
			 * @example true
			 */
			sendWelcomeEmail: boolean
			/**
			 * @description Source Campaign Id
			 * @example 6385d230f6d19db03eef6fb2
			 */
			sourceCampaignId: string
			/**
			 * @description Target Campaign Id
			 * @example 6512c3a1f6d19db03eef7a04
			 */
			targetCampaignId: string
		}
		OAuthAffiliateListItemResponseDto: {
			/**
			 * @description Affiliate id
			 * @example 63d147176c5bbc30e9e091a4
			 */
			_id: string
			/**
			 * @description Whether the affiliate is active
			 * @example true
			 */
			active?: boolean
			/**
			 * @description Affiliate address
			 * @example 123 Main St
			 */
			address?: string
			/**
			 * @description Affiliate avatar URL
			 * @example https://example.com/avatar.png
			 */
			avatar?: string
			/**
			 * @description Campaign ids
			 * @example [
			 *       "650173614761b33c46d33b19"
			 *     ]
			 */
			campaignIds?: string[]
			/**
			 * @description Click count
			 * @example 100
			 */
			clickCount?: number
			/**
			 * @description Commission tier the affiliate sits in
			 * @example 1
			 */
			commissionTier?: number
			/**
			 * @description Company name
			 * @example Doe Media LLC
			 */
			companyName?: string
			/**
			 * @description Company phone number
			 * @example +1 888 888-8888
			 */
			companyPhoneNumber?: string
			/**
			 * @description Contact id associated with the affiliate
			 * @example ve9EPM428h8vShlRW1KT
			 */
			contactId?: string
			/**
			 * @description Country the affiliate was created with
			 * @example US
			 */
			country?: string
			/**
			 * @description Created at timestamp
			 * @example 2024-06-16T00:00:00.000Z
			 */
			createdAt?: string
			/** @description Who created the affiliate */
			createdBy?: components['schemas']['AffiliateAuditResponseDto']
			/**
			 * @description Currency of revenue, paid and owned
			 * @example USD
			 */
			currency?: string
			/**
			 * @description Customer count
			 * @example 15
			 */
			customer?: number
			/**
			 * @description Whether the affiliate is deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Dropped customer count
			 * @example 2
			 */
			droppedCustomer?: number
			/**
			 * @description Affiliate email
			 * @example john.doe@example.com
			 */
			email: string
			/**
			 * @description Facebook URL
			 * @example https://facebook.com/johndoe
			 */
			facebookUrl?: string
			/**
			 * @description Affiliate first name
			 * @example John
			 */
			firstName?: string
			/**
			 * @description Instagram URL
			 * @example https://instagram.com/johndoe
			 */
			instagramUrl?: string
			/**
			 * @description Affiliate last name
			 * @example Doe
			 */
			lastName?: string
			/** @description Who last updated the affiliate */
			lastUpdatedBy?: components['schemas']['AffiliateAuditResponseDto']
			/**
			 * @description Lead count
			 * @example 5
			 */
			lead?: number
			/**
			 * @description LinkedIn URL
			 * @example https://linkedin.com/in/johndoe
			 */
			linkedInUrl?: string
			/**
			 * @description Location id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Commission owed but not yet paid — approved and pending commission combined
			 * @example 750
			 */
			owned?: number
			/**
			 * @description Commission already paid out
			 * @example 500
			 */
			paid?: number
			/**
			 * @description Affiliate phone number
			 * @example +1 888 888-8888
			 */
			phone?: string
			/**
			 * @description Affiliate revenue
			 * @example 1250.5
			 */
			revenue?: number
			/**
			 * @description Twitter URL
			 * @example https://twitter.com/johndoe
			 */
			twitterUrl?: string
			/**
			 * @description Updated at timestamp
			 * @example 2024-06-16T00:00:00.000Z
			 */
			updatedAt?: string
			/**
			 * @description VAT ID
			 * @example VAT123
			 */
			vatId?: string
			/**
			 * @description W-8 form URL
			 * @example https://example.com/tax-forms/w8.pdf
			 */
			w8Form?: string
			/**
			 * @description W-9 form URL
			 * @example https://example.com/tax-forms/w9.pdf
			 */
			w9Form?: string
			/**
			 * @description Website URL
			 * @example https://example.com
			 */
			websiteUrl?: string
			/**
			 * @description YouTube URL
			 * @example https://youtube.com/channel
			 */
			youtubeUrl?: string
		}
		/** @enum {string} */
		'Payout Status':
			| 'pending'
			| 'approved'
			| 'paid'
			| 'denied'
			| 'canceled'
			| 'payment_failed'
		PayoutListItemResponseDto: {
			/**
			 * @description Payout id
			 * @example 65df04201e428a0c5ebb6571
			 */
			_id: string
			/** @description Affiliate details */
			affiliate?: components['schemas']['OAuthAffiliateListItemResponseDto']
			/**
			 * @description Affiliate email
			 * @example john.doe@example.com
			 */
			affiliateEmail?: string
			/**
			 * @description Affiliate id
			 * @example 65df04201e428a0c5ebb6572
			 */
			affiliateId: string
			/**
			 * @description Affiliate display name
			 * @example John Doe
			 */
			affiliateName?: string
			/**
			 * @description Alternate id
			 * @example alt_123
			 */
			altId?: string
			/**
			 * @description Payout amount
			 * @example 150
			 */
			amount: number
			/**
			 * @description The public slice of an open gateway attempt.
			 * @example {
			 *       "batchId": "A1B2C3D4E5F6G",
			 *       "startedAt": "2026-08-11T09:00:00.000Z"
			 *     }
			 */
			attempt?: Record<string, never>
			/**
			 * @description Campaign name
			 * @example Summer Promo
			 */
			campaign?: string
			/**
			 * @description Campaign id
			 * @example 65df04201e428a0c5ebb6573
			 */
			campaignId?: string
			/**
			 * @description Created at timestamp
			 * @example 2024-06-16T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Payout currency
			 * @example USD
			 */
			currency: string
			/**
			 * @description Whether the payout is deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Payout due date
			 * @example 2024-06-30T00:00:00.000Z
			 */
			dueAt?: string
			/**
			 * @description Why a gateway declined this payout, newest last. Present only on a failed payout.
			 * @example [
			 *       {
			 *         "reasonCode": "batch_denied",
			 *         "errorMessage": "Declined by risk review",
			 *         "debugId": "a1b2c3d4e5f6",
			 *         "transactionStatus": "DENIED",
			 *         "failedAt": "2026-08-11T09:05:00.000Z"
			 *       }
			 *     ]
			 */
			failureHistory?: unknown[][]
			/**
			 * @description What an in-flight payout is waiting for. Present only while a gateway still holds it.
			 * @example waiting_to_be_claimed
			 * @enum {string}
			 */
			gatewayProgress?:
				| 'submitted'
				| 'processing'
				| 'waiting_to_be_claimed'
				| 'on_hold'
				| 'unknown_status'
			/**
			 * @description What to show for a gateway-settled payout. Resolved by the backend; not a stored field.
			 * @example processing
			 * @enum {string}
			 */
			gatewayState?: 'paid' | 'processing' | 'failed' | 'none'
			/**
			 * @description Whether the payout is migrated
			 * @example false
			 */
			isMigrated?: boolean
			/**
			 * @description Location id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Payout paid date
			 * @example 2024-06-30T00:00:00.000Z
			 */
			paidAt?: string
			/**
			 * @description Payout metadata
			 * @example {
			 *       "paidBy": {
			 *         "source": "WEB_USER",
			 *         "channel": "APP",
			 *         "sourceId": "hxHGVRb1YJUscrCB8eXK",
			 *         "sourceName": "John Deo",
			 *         "timestamp": "Tue Mar 31 2026 04:50:47 GMT+0000"
			 *       },
			 *       "paymentMode": "test",
			 *       "payoutBatchId": "A8K4MCH3ZFVVU",
			 *       "payoutItemId": "EY4K5APF2PUXE",
			 *       "transactionId": "86S70255S66320927",
			 *       "activityId": "1Y42411261716960J",
			 *       "status": "UNCLAIMED",
			 *       "payoutItemFee": {
			 *         "currency": "USD",
			 *         "value": "0.25"
			 *       },
			 *       "payoutItem": {
			 *         "recipientType": "EMAIL",
			 *         "amount": {
			 *           "currency": "USD",
			 *           "value": "2.50"
			 *         },
			 *         "receiver": "johndeo@gmail.com",
			 *         "receiverWallet": "PAYPAL",
			 *         "senderItemId": "LC_PAYOUT_69cb528b2f33ea3d05fe64cc"
			 *       }
			 *     }
			 */
			paidMeta?: Record<string, never>
			/**
			 * @description Payout paid method
			 * @example manual
			 */
			paidMethod?: string
			/**
			 * @description Primary payout method
			 * @example paypal
			 */
			payoutMethod?: string
			/**
			 * @description Payout month
			 * @example 2024-06-01T00:00:00.000Z
			 */
			payoutMonth?: string
			/**
			 * @description Payout status. `payment_failed` is new: approved, attempted, and declined by the gateway.
			 * @example pending
			 * @enum {string}
			 */
			status?:
				| 'pending'
				| 'approved'
				| 'paid'
				| 'denied'
				| 'canceled'
				| 'payment_failed'
			/**
			 * @description Updated at timestamp
			 * @example 2024-06-17T00:00:00.000Z
			 */
			updatedAt?: string
		}
		PayoutListMetaResponseDto: {
			/**
			 * @description Total payouts matching the filters
			 * @example 42
			 */
			count: number
		}
		PayoutMethodActionResponseDto: {
			/**
			 * @description Human readable outcome
			 * @example Payout method deleted successfully
			 */
			message: string
			/**
			 * @description Whether the action completed
			 * @example true
			 */
			success: boolean
		}
		PayoutMethodBankDetailsResponseDto: {
			/**
			 * @description Name on the account
			 * @example John Doe
			 */
			accountHolderName: string
			/**
			 * @description Country the account is held in
			 * @example United States
			 */
			bankCountry: string
			/**
			 * @description Bank fields required by the account country, with values reduced to their last four characters
			 * @example [
			 *       {
			 *         "key": "accountNumber",
			 *         "value": "********5678"
			 *       },
			 *       {
			 *         "key": "bankName",
			 *         "value": "Bank of America"
			 *       }
			 *     ]
			 */
			fields: components['schemas']['PayoutMethodBankFieldResponseDto'][]
			/** @description Address of the account holder */
			recipientAddress: components['schemas']['PayoutMethodRecipientAddressResponseDto']
		}
		PayoutMethodBankFieldResponseDto: {
			/**
			 * @description Field key, as declared by the country bank mapping
			 * @example accountNumber
			 */
			key: string
			/**
			 * @description Account-identifying values are masked to their last four characters, with the rest replaced by asterisks so the length is preserved. Descriptive fields such as the bank and branch name are returned in full.
			 * @example ********5678
			 */
			value: string
		}
		PayoutMethodListMetaResponseDto: {
			/**
			 * @description Total payout methods for the affiliate
			 * @example 2
			 */
			count: number
		}
		PayoutMethodRecipientAddressResponseDto: {
			/**
			 * @description City
			 * @example San Francisco
			 */
			city: string
			/**
			 * @description Country of the account holder
			 * @example United States
			 */
			country: string
			/**
			 * @description Postal code
			 * @example 94105
			 */
			postalCode: string
			/**
			 * @description State or province
			 * @example California
			 */
			state?: string
		}
		PayoutMethodResponseDto: {
			/**
			 * @description Payout method id
			 * @example 63e35ac8b4dac93dfc2757c7
			 */
			_id: string
			/**
			 * @description Affiliate the payout method belongs to
			 * @example 6385d230f6d19db03eef6fb2
			 */
			affiliateId: string
			/** @description Bank details, when the method is BANK */
			bankDetails?: components['schemas']['PayoutMethodBankDetailsResponseDto']
			/**
			 * @description Created at timestamp
			 * @example 2024-06-16T00:00:00.000Z
			 */
			createdAt: string
			/**
			 * @description Whether payouts default to this method
			 * @example true
			 */
			isPrimary: boolean
			/**
			 * @description Location the payout method belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Payout method type
			 * @example PAYPAL
			 * @enum {string}
			 */
			method: 'PAYPAL' | 'BANK'
			/**
			 * @description PayPal email, when the method is PAYPAL
			 * @example john@doe.com
			 */
			paypalEmail?: string
			/**
			 * @description Updated at timestamp
			 * @example 2024-06-16T00:00:00.000Z
			 */
			updatedAt: string
		}
		ProductCommissionResponseDto: {
			/**
			 * @description Override commission value
			 * @example 25
			 */
			commission: number
			/**
			 * @description Whether the override is a percentage or a flat amount
			 * @example flat
			 * @enum {string}
			 */
			commissionType: 'flat' | 'percentage'
			/**
			 * @description Price the override applies to
			 * @example price_1MoBy5AbCdEfGhIj
			 */
			priceId: string
			/**
			 * @description Product the override applies to
			 * @example 6385d230f6d19db03eef6fb9
			 */
			productId: string
			/**
			 * @description Product name at the time the override was set
			 * @example Starter Course
			 */
			productName: string
		}
		StatusRequest: {
			/**
			 * @description Action
			 * @example pending
			 * @enum {string}
			 */
			action: 'pending' | 'approved' | 'paid' | 'denied'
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
		UpdateAffiliateMediaDto: {
			/**
			 * @description Updated file or folder name
			 * @example File/Folder Name
			 */
			name?: string
			/**
			 * @description Updated parent folder identifier
			 * @example 63d376de11be1d26d38f7369
			 */
			parentId?: string
		}
		UpdateAffiliateStatusDto: {
			/**
			 * @description Whether the affiliate is active. Sending the same value twice leaves the affiliate unchanged.
			 * @example false
			 */
			active: boolean
		}
		UpdateReferralIdDto: {
			/**
			 * @description Campaign the affiliate is enrolled in
			 * @example 6385d230f6d19db03eef6fb2
			 */
			campaignId: string
			/**
			 * @description New referral id. Must be unused across the location.
			 * @example john122
			 */
			referralId: string
		}
		UpdateStateDTO: {
			/**
			 * @description disabled
			 * @example true
			 */
			isDisabled: boolean
		}
		UploadTaxFormPublicDto: {
			/**
			 * Format: binary
			 * @description Tax form document. Allowed types: application/pdf. Maximum 5 MB.
			 * @example w9.pdf
			 */
			file: string
			/**
			 * @description Which tax form the uploaded document is
			 * @example w8Form
			 * @enum {string}
			 */
			formType: 'w8Form' | 'w9Form'
		}
		UploadTaxFormPublicResponseDto: {
			/**
			 * @description Affiliate the form belongs to
			 * @example 6336c7285ad8e6c08298f7fc
			 */
			affiliateId: string
			/**
			 * @description Which tax form was stored
			 * @example w9Form
			 * @enum {string}
			 */
			formType: 'w8Form' | 'w9Form'
			/**
			 * @description Whether the tax form was stored
			 * @example true
			 */
			succeeded: boolean
		}
		ValidateCreateLeadResponseDTO: {
			/**
			 * @description Whether a matching customer already exists
			 * @example false
			 */
			exist: boolean
		}
		ValidateReferralIdResponseDto: {
			/**
			 * @description Whether the referral id is free to use in this location
			 * @example true
			 */
			available: boolean
		}
		VariableCommissionResponseDto: {
			/**
			 * @description Variable rate commission value
			 * @example 5
			 */
			commission?: number
			/**
			 * @description Variable rate commission type
			 * @example flat
			 * @enum {string}
			 */
			commissionType?: 'flat' | 'percentage'
			/**
			 * @description Payments after which the variable rate takes over
			 * @example 2
			 */
			count?: number
			/**
			 * @description Whether a different rate applies after the first payments
			 * @example yes
			 * @enum {string}
			 */
			enabled?: 'yes' | 'no'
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
	'list-payout-methods': {
		parameters: {
			query?: {
				/** @description Maximum number of payout methods to return */
				limit?: number
				/** @description Number of payout methods to skip */
				skip?: number
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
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
					'application/json': components['schemas']['ListPayoutMethodsResponseDto']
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
			/** @description Forbidden */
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
		}
	}
	'create-payout-method': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateUpdateRequest']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['PayoutMethodResponseDto']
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
			/** @description Forbidden */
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
		}
	}
	'update-payout-method': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
				/** @description Location Id */
				locationId: string
				/** @description Payout Method Id */
				payoutMethodId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateUpdateRequest']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['PayoutMethodResponseDto']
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
			/** @description Forbidden */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Not Found */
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
		}
	}
	'delete-payout-method': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
				/** @description Location Id */
				locationId: string
				/** @description Payout Method Id */
				payoutMethodId: string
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
					'application/json': components['schemas']['PayoutMethodActionResponseDto']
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
			/** @description Forbidden */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Not Found */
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
		}
	}
	'mark-payout-method-primary': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
				/** @description Location Id */
				locationId: string
				/** @description Payout Method Id */
				payoutMethodId: string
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
					'application/json': components['schemas']['PayoutMethodResponseDto']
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
			/** @description Forbidden */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Not Found */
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
		}
	}
	'list-affiliates': {
		parameters: {
			query?: {
				/** @description Filter affiliates by active status */
				active?: boolean
				/** @description Filter affiliates by campaign ID */
				campaignId?: string
				/** @description Filter affiliates created on or after this date (YYYY-MM-DD) */
				fromDate?: string
				/** @description Maximum number of records to return. Maximum allowed value is 100. A value of 0 is treated as the default of 10. */
				limit?: number
				/** @description Search affiliates by name or email */
				query?: string
				/** @description Number of records to skip for pagination */
				skip?: number
				/** @description Filter affiliates created on or before this date (YYYY-MM-DD) */
				toDate?: string
			}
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
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ListAffiliatesResponseDto']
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
	'create-affiliate': {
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
				'application/json': components['schemas']['CreateRequest']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetAffiliateResponseDto']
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
			/** @description Forbidden */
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
		}
	}
	'get-affiliate': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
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
					'application/json': components['schemas']['GetAffiliateResponseDto']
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
	'update-affiliate': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateRequest']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetAffiliateResponseDto']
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
			/** @description Forbidden */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Affiliate not found */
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
		}
	}
	'delete-customer': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
				/** @description Customer Id */
				customerId: string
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
					'application/json': components['schemas']['DeleteCustomerResponseDTO']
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
			/** @description Not Found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DeleteCustomerErrorResponseDTO']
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
	'list-customers': {
		parameters: {
			query?: {
				/** @description Campaign Id */
				campaignId?: string
				/** @description Commission Status */
				commissionStatus?: string
				/** @description Number of customers to return, maximum 100 */
				limit?: number
				/** @description query */
				query?: string
				/** @description Number of customers to skip */
				skip?: number
				/** @description Customer Type */
				status?: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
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
					'application/json': components['schemas']['ListCustomersResponseDTO']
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
			/** @description Forbidden */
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
		}
	}
	'update-customer-state': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
				/** @description Customer Id */
				customerId: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateStateDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CustomerResponseDTO']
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
			/** @description Forbidden */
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
		}
	}
	'create-customer-lead': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateLead']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CustomerResponseDTO']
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
			/** @description Forbidden */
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
		}
	}
	'validate-customer-lead': {
		parameters: {
			query: {
				/** @description Campaign Id */
				campaignId: string
				/** @description Lead email address */
				email: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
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
					'application/json': components['schemas']['ValidateCreateLeadResponseDTO']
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
			/** @description Forbidden */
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
		}
	}
	'update-affiliate-status': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateAffiliateStatusDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetAffiliateResponseDto']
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
			/** @description Forbidden */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Affiliate not found */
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
		}
	}
	'upload-affiliate-tax-form': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'multipart/form-data': components['schemas']['UploadTaxFormPublicDto']
			}
		}
		responses: {
			/** @description Tax form uploaded */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UploadTaxFormPublicResponseDto']
				}
			}
			/** @description Missing file, file is not a PDF, or unsupported form type */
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
			/** @description Forbidden */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description File exceeds the 5 MB limit */
			413: {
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
		}
	}
	'list-campaigns': {
		parameters: {
			query?: {
				/** @description Number of campaigns to return, maximum 100 */
				limit?: number
				/** @description Return only campaigns in live mode */
				onlyActiveLiveMode?: boolean
				/** @description Filter campaigns whose name contains this text */
				query?: string
				/** @description Number of campaigns to skip */
				skip?: number
				/** @description Comma separated track types */
				trackTypes?: (
					| 'forms'
					| 'surveys'
					| 'calenders'
					| 'funnels'
					| 'websites'
					| 'store'
					| 'external_source'
					| 'community'
				)[]
			}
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
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ListCampaignsResponseDto']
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
			/** @description Forbidden */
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
		}
	}
	'get-campaign': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign Id */
				campaignId: string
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
					'application/json': components['schemas']['GetCampaignResponseDto']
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
			/** @description Forbidden */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Not Found */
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
		}
	}
	'create-commission': {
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
				'application/json': components['schemas']['CreateCommissionDto']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateCommissionResponseDto']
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
			/** @description Forbidden */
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
		}
	}
	'delete-commission': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Commission Id */
				commissionId: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Commission deleted */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CommissionActionResponseDto']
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
			/** @description Forbidden */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Commission not found */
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
		}
	}
	'deny-commission': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Commission Id */
				commissionId: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Commission denied */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CommissionActionResponseDto']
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
			/** @description Forbidden */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Commission or payout not found */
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
		}
	}
	'update-commission-status': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Commission Id */
				commissionId: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['StatusRequest']
			}
		}
		responses: {
			/** @description Commission status updated */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CommissionActionResponseDto']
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
			/** @description Forbidden */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Commission or payout not found */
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
		}
	}
	'list-commissions': {
		parameters: {
			query?: {
				/** @description Affiliate Id */
				affiliateId?: string
				/** @description Campaign Id */
				campaignId?: string
				/** @description Filter commissions created on or after this date (YYYY-MM-DD) */
				fromDate?: string
				/** @description Maximum number of records to return. Maximum allowed value is 100. */
				limit?: number
				/** @description Query */
				query?: string
				/** @description Number of records to skip for pagination */
				skip?: number
				/** @description Status */
				status?: components['schemas']['CommissionStatus']
				/** @description Filter commissions created on or before this date (YYYY-MM-DD) */
				toDate?: string
			}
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
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetCommissionListResponseDto']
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
	'list-country-bank-mappings': {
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
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ListCountryBankMappingsResponseDto']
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
			/** @description Forbidden */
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
		}
	}
	'list-affiliate-media': {
		parameters: {
			query?: {
				/** @description Filter media by campaign */
				campaignId?: string
				/** @description Maximum number of records to return. Maximum allowed value is 100. */
				limit?: number
				/** @description Filter by media type */
				mediaType?: 'folder' | 'file'
				/** @description Filter media by parent folder */
				parentId?: string
				/** @description Search media by name */
				query?: string
				/** @description Show image set for global campaign */
				showGlobal?: boolean
				/** @description Number of records to skip */
				skip?: number
				/** @description Sort order for returned media */
				sortByType?:
					| 'name-a-to-z'
					| 'name-z-to-a'
					| 'updatedAt-newest'
					| 'updatedAt-oldest'
			}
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
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ListAffiliateMediaResponseDTO']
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
			/** @description Forbidden */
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
		}
	}
	'update-affiliate-media': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location Id */
				locationId: string
				/** @description Media Id */
				mediaId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateAffiliateMediaDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['AffiliateMediaResponseDTO']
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
			/** @description Forbidden */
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
		}
	}
	'delete-affiliate-media': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location Id */
				locationId: string
				/** @description Media Id */
				mediaId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Media deleted */
			204: {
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
			/** @description Forbidden */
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
		}
	}
	'list-payouts': {
		parameters: {
			query?: {
				/** @description Affiliate Id */
				affiliateId?: string
				/** @description Campaign Id */
				campaignId?: string
				/** @description Filter payouts on or before this date (ISO 8601) */
				end?: string
				/** @description Filter by whether a payment gateway is still working on the payout. true drives the Processing tab; false excludes in-flight rows from Approved and Paid. Omit for the previous behaviour of no filter. */
				inFlight?: boolean
				/** @description Maximum number of records to return */
				limit?: number
				/** @description query */
				query?: string
				/** @description Number of records to skip for pagination */
				skip?: number
				/** @description Filter payouts on or after this date (ISO 8601) */
				start?: string
				/** @description Payout Status */
				status?: components['schemas']['Payout Status']
			}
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
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetPayoutListResponseDto']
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
	'move-affiliate-campaign': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['MoveAffiliateToCampaignDto']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['AffiliateCampaignActionResponseDto']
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
			/** @description Forbidden */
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
		}
	}
	'update-affiliate-referral-id': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateReferralIdDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['AffiliateReferralIdResponseDto']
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
			/** @description Forbidden */
			403: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Not Found */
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
		}
	}
	'update-affiliate-suspension': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Affiliate Id */
				affiliateId: string
				/** @description Campaign Id */
				campaignId: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['AffiliateSuspensionDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['AffiliateCampaignActionResponseDto']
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
			/** @description Forbidden */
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
		}
	}
	'validate-referral-id': {
		parameters: {
			query: {
				/** @description Referral id to check, as it would appear in a referral link */
				referralId: string
			}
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
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ValidateReferralIdResponseDto']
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
			/** @description Forbidden */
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
		}
	}
}
