export interface paths {
	'/ad-publishing/facebook/ad-accounts': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get ad accounts
		 * @description Retrieve Facebook ad accounts available for the connected user
		 */
		get: operations['fb-get-ad-accounts']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/ad-accounts/{adAccountId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get ad account details
		 * @description Retrieve details of a specific Facebook ad account
		 */
		get: operations['fb-get-ad-account']
		put?: never
		post?: never
		/**
		 * Delete ad account
		 * @description Remove a Facebook ad account connection from a location
		 */
		delete: operations['fb-delete-ad-account']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/ads': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Upsert ad
		 * @description Create or update a Facebook ad
		 */
		put: operations['fb-upsert-ad']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/ads/{adId}': {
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
		 * Delete ad
		 * @description Delete a Facebook ad by ID
		 */
		delete: operations['fb-delete-ad']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/ads/{adId}/duplicate': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Duplicate ad
		 * @description Duplicate an existing Facebook ad
		 */
		post: operations['fb-duplicate-ad']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/ads/{adId}/pause': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Pause ad
		 * @description Pause a running Facebook ad
		 */
		post: operations['fb-pause-ad']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/ads/{adId}/resume': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Resume ad
		 * @description Resume a paused Facebook ad
		 */
		post: operations['fb-resume-ad']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/adsets': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Upsert adset
		 * @description Create or update a Facebook ad set
		 */
		put: operations['fb-upsert-adset']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/adsets/{adSetId}': {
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
		 * Delete ad set
		 * @description Delete a Facebook ad set by ID
		 */
		delete: operations['fb-delete-adset']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/adsets/{adSetId}/duplicate': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Duplicate ad set
		 * @description Duplicate an existing Facebook ad set
		 */
		post: operations['fb-duplicate-adset']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/adsets/{adSetId}/pause': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Pause ad set
		 * @description Pause a running Facebook ad set
		 */
		post: operations['fb-pause-adset']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/adsets/{adSetId}/resume': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Resume ad set
		 * @description Resume a paused Facebook ad set
		 */
		post: operations['fb-resume-adset']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/campaign/{campaignId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get campaign with linked entities
		 * @description Retrieve a Facebook campaign with its linked adsets and ads
		 */
		get: operations['fb-get-campaign']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/campaigns': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Upsert campaign
		 * @description Create or update a Facebook campaign
		 */
		put: operations['fb-upsert-campaign']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/campaigns/{campaignId}': {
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
		 * Delete campaign
		 * @description Delete a Facebook campaign by ID
		 */
		delete: operations['fb-delete-campaign']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/campaigns/{campaignId}/duplicate': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Duplicate campaign
		 * @description Duplicate an existing Facebook campaign
		 */
		post: operations['fb-duplicate-campaign']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/campaigns/{campaignId}/pause': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Pause campaign
		 * @description Pause a running Facebook campaign
		 */
		post: operations['fb-pause-campaign']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/campaigns/{campaignId}/publish': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Publish campaign
		 * @description Queue a Facebook campaign for publishing and push it live to Facebook. Publishing runs asynchronously, so the campaign comes back in the state it was queued in — `publishingStatus` is still `DRAFT` on the campaign and on every ad set and ad, and no Facebook ids are attached yet. Poll GET /facebook/campaigns/{campaignId}/publishing-progress for the outcome.
		 */
		post: operations['fb-publish-campaign']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/campaigns/{campaignId}/publishing-progress': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get campaign publishing progress
		 * @description Returns Redis-backed publish progress for a campaign while it is publishing to Meta. Used by the validation funnel UI to poll step counts and completion state.
		 */
		get: operations['fb-get-campaign-publishing-progress']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/campaigns/{campaignId}/resume': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Resume campaign
		 * @description Resume a paused Facebook campaign
		 */
		post: operations['fb-resume-campaign']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/conversation-forms': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get conversation forms
		 * @description Retrieve Facebook conversation lead forms for a location. Without `limit` the response is a plain array. When `limit` is provided (max 100) the response is a paginated `{ conversationForms, paging }` envelope; pass `after` (from `paging.next`) to fetch the next batch.
		 */
		get: operations['fb-get-conversation-forms']
		put?: never
		/**
		 * Create conversation form
		 * @description Create a Messenger conversation form. Note the created record is returned in its raw stored form rather than the shape the listing endpoint uses: the identifier comes back as `_id` instead of `id`, and the internal `__v` version key is included.
		 */
		post: operations['fb-create-conversation-form']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/custom-audience': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get custom audiences
		 * @description Retrieve Facebook custom audiences for a location. Without `limit` the response is a plain array. When `limit` is provided (max 100) the response is a paginated `{ customAudiences, paging }` envelope; pass `after` (from `paging.next`) to fetch the next batch. By default each item is returned in full; pass `projection` (comma-separated, dot-notation for nested fields, e.g. ?projection=id,name,dataSource.type) to return only the requested fields — any value outside the known field set is rejected.
		 */
		get: operations['fb-get-custom-audiences']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/custom-audience/{customAudienceId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get custom audience by ID
		 * @description Retrieve one custom audience with its full detail. Returns more than the listing endpoint: Meta adds the fields relevant to the audience subtype (`retentionDays` and `customerFileSource` for customer lists, `rule` and `pixelId` for website audiences, `lookalikeSpec` for lookalikes), and this service appends `extras` describing the local smart-list or CSV source when the audience is a user-provided customer list.
		 */
		get: operations['fb-get-custom-audience-by-id']
		/**
		 * Update custom audience
		 * @description Rename a Facebook custom audience or change its description. Only those two fields can be updated; membership is changed through the member endpoints. The audience is also queued for reprocessing, so the acknowledgement does not mean downstream state has caught up.
		 */
		put: operations['fb-update-custom-audience']
		post?: never
		/**
		 * Delete custom audience
		 * @description Delete a Facebook custom audience by ID
		 */
		delete: operations['fb-delete-custom-audience']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/custom-audience/{customAudienceId}/member': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Add custom audience member
		 * @description Add a single contact to a Facebook custom audience. The contact is resolved from `contactId` and its identifiers are hashed before being sent to Meta. Use the batch endpoint for more than one member.
		 */
		put: operations['fb-add-custom-audience-member']
		post?: never
		/**
		 * Remove custom audience member
		 * @description Remove a single contact from a Facebook custom audience. Note this DELETE takes a request body carrying `locationId` and `contactId`, rather than identifying the member through the path or query.
		 */
		delete: operations['fb-remove-custom-audience-member']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/custom-audience/{customAudienceId}/member/batch': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Batch update audience members
		 * @description Add or remove members in bulk from a Facebook custom audience, sourced from a CSV or one or more smart lists — at least one of `csvPath` or `smartlistIds` is required. The work is queued rather than performed inline, so the acknowledgement confirms only that the job was accepted; nothing about the outcome is reported here. Unlike the single-member endpoints this one answers with `{ success: true }` rather than a status-and-message body.
		 */
		put: operations['fb-batch-update-audience-members']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/entity': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get entities
		 * @description Retrieve campaigns, ad sets, or ads for a location. `entityType` selects which, and each returns a `{ data }` envelope whose item shape differs — the id key is `campaignId`, `adSetId`, or `adId` respectively, and the status fields differ too: campaigns carry both `status` and `effectiveStatus`, ad sets only `effectiveStatus`, and ads only `status`. `next` is returned only when the branch pages through Meta, so treat its absence as the end of the results rather than assuming a cursor. For `CAMPAIGN`, `type=INTEGRATION` queries Meta while `type=AD_MANAGER` reads campaigns this service published, filtered to `PAUSED` and `PUBLISHED`. `ADSET` requires `campaignId`; `AD` accepts `adSetId` for a single ad set or `campaignId` to page across the campaign.
		 */
		get: operations['fb-get-entity']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/integration': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Facebook integration
		 * @description Retrieve the Facebook ad integration details for a location
		 */
		get: operations['fb-get-integration']
		put?: never
		/**
		 * Create Facebook integration
		 * @description Create a Facebook ad integration for a location with page and ad account
		 */
		post: operations['fb-create-integration']
		/**
		 * Delete Facebook integration
		 * @description Remove the Facebook ad integration from a location
		 */
		delete: operations['fb-delete-integration']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/lead-form/{leadFormId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get lead form by ID
		 * @description Retrieve a lead form by id. Pass `isDraft=true` to read an unpublished local draft instead, in which case `leadFormId` accepts either the bare id or the `draft_`-prefixed form the listing endpoint reports. The two branches return different shapes, and neither matches the shape the listing endpoint returns for the same form: the published branch carries the full Meta definition (context card, thank-you page, legal content) but no `status`, `createdTime`, or `pageId`, while the draft branch returns the stored document verbatim under `_id`.
		 */
		get: operations['fb-get-lead-form']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/me': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get current Facebook user
		 * @description Retrieve the authenticated Facebook user profile for a location
		 */
		get: operations['fb-get-current-user']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/page': {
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
		 * Delete page connection
		 * @deprecated
		 * @description Remove a Facebook page connection from a location. Deprecated: use DELETE /ad-publishing/facebook/pages/{pageId} with header version: v4.
		 */
		delete: operations['fb-delete-page']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/page/{pageId}/forms': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get page lead forms
		 * @description Retrieve lead gen forms for a specific Facebook page (published + drafts), sorted newest-first by `createdTime`. By default each form is returned in full (including its `questions`) as a plain array; pass `projection` (comma-separated) to return only the requested fields — any value outside the known field set is rejected. Pass `limit` (max 100) for a `{ forms, paging }` envelope; use `after` (from `paging.next`) to fetch the next batch.
		 */
		get: operations['fb-get-page-lead-forms']
		put?: never
		/**
		 * Create page lead form
		 * @description Create a lead gen form. With `isDraft: true` the form is stored locally and returned as a draft; without it the form is published to Facebook and the Meta record is returned. The two responses share almost no fields. Publishing enforces at least one question and a complete `thankYouPage` (title, body, buttonText) where a draft save enforces neither. Pass `draftFormId` when publishing an existing draft to have it deleted afterwards — either the bare id or the `draft_`-prefixed form is accepted, and cleanup failures are logged rather than surfaced.
		 */
		post: operations['fb-create-page-lead-form']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/page/{pageId}/instagram': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Instagram accounts for page
		 * @description Retrieve Instagram accounts linked to a specific Facebook page
		 */
		get: operations['fb-get-instagram-accounts']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/page/default': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Set default page
		 * @description Set the default Facebook page for a location
		 */
		put: operations['fb-set-default-page']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/pages': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Facebook pages
		 * @description Retrieve Facebook pages for the connected account. Without `limit` the response is an array of pages (this array response will soon be deprecated — migrate to the paginated form). When `limit` is provided the response is a paginated `{ pages, paging }` envelope; pass `after` (from `paging.next`) to fetch the next batch.
		 */
		get: operations['fb-get-pages']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/pixels': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get conversion pixels
		 * @description Retrieve Facebook conversion pixels for a location. `channel` selects between two unrelated behaviours. For `FACEBOOK` (the default) the response is `{ items, total }`, or a paginated `{ items, paging }` envelope when `limit` (max 100) is given — pass `after` from `paging.next` for the next batch — and `projection` (comma-separated, from `createdAt`, `fbIsCrmPixel`, `fbPixelCode`, `fbPixelId`, `name`, `type`) narrows each item. For `IG` the response is instead a bare array of Instagram datasets carrying only an id, and `limit`, `after`, and `projection` are ignored.
		 */
		get: operations['fb-get-pixels']
		/**
		 * Upsert conversion pixel
		 * @description Create a Facebook conversion pixel, or rename an existing one by passing `conversionPixelId`. The two paths acknowledge differently: a create returns the new id, a rename returns only `{ success: true }`. Renaming is the only update supported, and it rejects `type: INSTAGRAM_DM`. Creating an `INSTAGRAM_DM` dataset requires `igUserId` and fails if one already exists for that account.
		 */
		put: operations['fb-upsert-pixel']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/reporting': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get reporting data
		 * @description Retrieve aggregated Facebook ad reporting metrics for a location. `grouped` holds one row per `groupBy` period, or a single row covering the whole range when `groupBy` is omitted, and `totals` aggregates across them. Both objects only carry the metrics named in `fields`. Be aware that ratio metrics (`cpm`, `ctr`, `frequency`) are summed rather than weighted in `totals`, and that `cost_per_conversion` and `cost_per_result` are placeholders that always read `0` — their real values live under `costPerConversion` and `costPerResult`.
		 */
		get: operations['fb-get-reporting']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/reporting/campaign/{campaignId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get campaign reporting
		 * @description Retrieve reporting for one campaign as a flat object, not the `{ grouped, totals }` envelope the account-level report uses. Merges the locally stored campaign, Meta insights for the window, and CDP-attributed contacts. The campaign must be published — one without an `fbCampaignId` is rejected. Note `results.lead` (Meta lead actions) and `leads` (CDP attributed contacts) measure different things and routinely disagree.
		 */
		get: operations['fb-get-campaign-reporting']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/reporting/list': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get reporting list
		 * @deprecated
		 * @description Retrieve campaigns, ad sets, or ads with their reporting metrics. `listType` selects the entity and changes the item shape; `adsets` and `ads` additionally require `campaignId`. Entities Meta has no insights for are still returned, padded with a fixed zero row that carries fewer fields than a real one. Note `none` is accepted by validation but has no handler and fails with a 409. Deprecated: use GET /ad-publishing/facebook/reporting/rows with header version: v4.
		 */
		get: operations['fb-get-reporting-list']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/facebook/targeting/search': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Search targeting options
		 * @description Search Facebook targeting options for ad set audience building. `type` selects which taxonomy is searched and determines the response shape: `geolocation` returns places, `interest` returns interests, behaviours, and demographics, and `language` returns locales. Geolocation and interest results are passed through from Facebook, so their fields are snake_case.
		 */
		get: operations['fb-search-targeting']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/ad-accounts': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Google ad accounts
		 * @description Retrieve Google Ads accounts available for the connected user
		 */
		get: operations['google-get-ad-accounts']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/ad-accounts/{adAccountId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get ad account details
		 * @description Retrieve details of a specific Google Ads account
		 */
		get: operations['google-get-ad-account-details']
		put?: never
		post?: never
		/**
		 * Delete ad account
		 * @description Remove a Google Ads account connection from a location
		 */
		delete: operations['google-delete-ad-account']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/ads': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Upsert Google campaign
		 * @description Create or update a full Google Ads campaign structure
		 */
		put: operations['google-upsert-campaign']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/ads/{adId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Google campaign by ID
		 * @description Retrieve a specific Google Ads campaign by ID
		 */
		get: operations['google-get-campaign-by-id']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/ads/{adId}/publish': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Publish ad
		 * @description Publish a Google ad and push it live
		 */
		post: operations['google-publish-ad']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/ads/{adId}/publishing-progress': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get ad publishing progress
		 * @description Returns Redis-backed publish progress for a Google campaign while it is publishing. Used by the publish progress UI to poll step counts and completion state.
		 */
		get: operations['google-get-publishing-progress']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/assets': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get assets
		 * @description Retrieve Google Ads creative assets for a location. Without `limit` the response is a plain array of assets. When `limit` is provided (max 100, default 100) the response is a paginated `{ assets, paging }` envelope; pass `pageToken` (from `paging.next`) to fetch the next batch.
		 */
		get: operations['google-get-assets']
		put?: never
		/**
		 * Upsert assets
		 * @description Create or update Google Ads creative assets
		 */
		post: operations['google-upsert-assets']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/audiences': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get audiences
		 * @description Retrieve Google Ads combined audiences for a location. Without `limit` the response is a plain array. When `limit` is provided (max 100, default 100) the response is a paginated `{ audiences, paging }` envelope; pass `pageToken` (from `paging.next`) to fetch the next batch.
		 */
		get: operations['google-get-audiences']
		/**
		 * Upsert audience
		 * @description Create or update a Google Ads combined audience
		 */
		put: operations['google-upsert-audience']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/audiences/{audienceId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get audience by ID
		 * @description Retrieve a specific Google Ads combined audience by ID
		 */
		get: operations['google-get-audience-by-id']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/conversion-goals': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get conversion goals
		 * @description Retrieve Google Ads conversion goals for a location. Without `limit` the response is a plain array. When `limit` is provided (max 100, default 100) the response is a paginated `{ conversionGoals, paging }` envelope; pass `pageToken` (from `paging.next`) to fetch the next batch.
		 */
		get: operations['google-get-conversion-goals']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/conversions': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get conversions
		 * @description Retrieve Google Ads conversion actions for a location. The response shape is selected by `type`. When `type` is `AD_MANAGER`: without `limit` a plain array of full conversion actions, and with `limit` (max 100, default 100) a paginated `{ conversions, paging }` envelope — pass `pageToken` (from `paging.next`) for the next batch. When `type` is omitted or `AD_WORDS`, a different, minimal snake_case projection is returned and `limit`, `pageToken`, `startDate`, `endDate`, `conversionType` and `category` are all ignored.
		 */
		get: operations['google-get-conversions']
		/**
		 * Upsert conversion
		 * @description Create or update a Google Ads conversion action
		 */
		put: operations['google-upsert-conversion']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/conversions/{conversionId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get conversion by ID
		 * @description Retrieve a specific Google Ads conversion action by ID
		 */
		get: operations['google-get-conversion-by-id']
		put?: never
		post?: never
		/**
		 * Delete conversion
		 * @description Delete a Google Ads conversion action by ID
		 */
		delete: operations['google-delete-conversion']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/entity': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get entities
		 * @description Retrieve Google campaigns, ad groups, or ads based on entity type
		 */
		get: operations['google-get-entity']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/integration': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Google integration
		 * @description Retrieve the Google Ads integration details for a location
		 */
		get: operations['google-get-integration']
		put?: never
		/**
		 * Create Google integration
		 * @description Create a Google Ads integration for a location
		 */
		post: operations['google-create-integration']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/keyword-ideas': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Get keyword ideas
		 * @description Retrieve keyword suggestions for Google Ads campaigns
		 */
		post: operations['google-get-keyword-ideas']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/me': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get current Google user
		 * @description Retrieve the authenticated Google user info for a location
		 */
		get: operations['google-get-current-user']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/reporting': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get reporting data
		 * @description Retrieve aggregated Google Ads reporting metrics for a location
		 */
		get: operations['google-get-reporting']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/reporting/campaign/{campaignId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get campaign reporting
		 * @description Retrieve reporting metrics for a specific Google campaign
		 */
		get: operations['google-get-campaign-reporting']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/reporting/list': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get reporting list
		 * @deprecated
		 * @description Retrieve a list of Google campaigns or ad groups with reporting data. Deprecated: use GET /ad-publishing/google/reporting/rows with header version: v4.
		 */
		get: operations['google-get-reporting-list']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/segments': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get segments
		 * @description Retrieve Google Ads audience segments for a location. Without `limit` the response is a plain array. When `limit` is provided (max 100, default 100) the response is a paginated `{ segments, paging }` envelope; pass `pageToken` (from `paging.next`) to fetch the next batch.
		 */
		get: operations['google-get-segments']
		/**
		 * Upsert segment
		 * @description Create or update a Google Ads audience segment
		 */
		put: operations['google-upsert-segment']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/segments/{segmentId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get segment by ID
		 * @description Retrieve a specific Google Ads audience segment by ID
		 */
		get: operations['google-get-segment-by-id']
		put?: never
		post?: never
		/**
		 * Delete segment
		 * @description Delete a Google Ads audience segment by ID
		 */
		delete: operations['google-delete-segment']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/segments/offline-user-list-job': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create offline user list job
		 * @description Create a job to upload users to a Google customer match list
		 */
		post: operations['google-create-offline-user-list-job']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/target-interests': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get target interests
		 * @description Retrieve affinity and in-market audience options for Google Ads targeting. Without `limit` the response is a plain array of root interests (each with a nested children tree). When `limit` is provided (max 100) the response is a paginated `{ targetInterests, paging }` envelope — a page counts root interests; pass `pageToken` (from `paging.next`) to fetch the next batch. By default each node is returned in full; pass `projection` (comma-separated, e.g. ?projection=name,userInterestId,children) to return only the requested fields — selecting `children` prunes the whole tree recursively with the same selection, and any value outside the known field set is rejected.
		 */
		get: operations['google-get-target-interests']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/google/targeting/search': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Search targeting options
		 * @description Search Google geo-locations for ad targeting
		 */
		get: operations['google-search-targeting']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/linkedin/{accountId}/form': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create lead form
		 * @deprecated
		 * @description Create a new LinkedIn lead gen form for an ad account. Deprecated: use POST /ad-publishing/linkedin/accounts/{accountId}/form with header version: v4.
		 */
		post: operations['li-create-lead-form']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/linkedin/{accountId}/forms': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get lead forms
		 * @deprecated
		 * @description Retrieve LinkedIn lead gen forms for an ad account. By default each form is returned in full as a plain array; pass `projection` (comma-separated, dot-notation for nested fields) to return only the requested fields — any value outside the known field set is rejected. When `limit` is provided (max 100) the response is a paginated `{ leadForms, paging }` envelope; pass `pageToken` (from `paging.next`) to fetch the next batch. Deprecated: use GET /ad-publishing/linkedin/accounts/{accountId}/forms with header version: v4.
		 */
		get: operations['li-get-lead-forms']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/linkedin/{adId}/status': {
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
		 * Update ad status
		 * @deprecated
		 * @description Pause or resume a LinkedIn ad, campaign, or ad group. Deprecated: use PATCH /ad-publishing/linkedin/ads/{adId}/status with header version: v4.
		 */
		patch: operations['li-update-ad-status']
		trace?: never
	}
	'/ad-publishing/linkedin/ad-account': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get ad account details
		 * @deprecated
		 * @description Retrieve details of a specific LinkedIn ad account. Deprecated: use GET /ad-publishing/linkedin/ad-accounts/{adAccountId} with header version: v4.
		 */
		get: operations['li-get-ad-account-details']
		put?: never
		post?: never
		/**
		 * Delete ad account
		 * @deprecated
		 * @description Remove a LinkedIn ad account connection from a location. Deprecated: use DELETE /ad-publishing/linkedin/ad-accounts/{adAccountId} with header version: v4.
		 */
		delete: operations['li-delete-ad-account']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/linkedin/ad-accounts': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get LinkedIn ad accounts
		 * @description Retrieve LinkedIn Ads accounts available for the connected user
		 */
		get: operations['li-get-ad-accounts']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/linkedin/ads': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Upsert ad campaign group
		 * @description Create or update a LinkedIn ad campaign group with campaigns and ads
		 */
		put: operations['li-upsert-campaign-group']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/linkedin/ads/{adId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get ad campaign group
		 * @description Retrieve a LinkedIn ad campaign group by ID
		 */
		get: operations['li-get-campaign-group']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/linkedin/ads/{adId}/publish': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Publish ad campaign group
		 * @description Publish a LinkedIn ad campaign group and push it live
		 */
		post: operations['li-publish-campaign-group']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/linkedin/integration': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get LinkedIn integration
		 * @description Retrieve the LinkedIn Ads integration details for a location
		 */
		get: operations['li-get-integration']
		put?: never
		/**
		 * Create LinkedIn integration
		 * @description Create a LinkedIn Ads integration for a location with ad account details
		 */
		post: operations['li-create-integration']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/linkedin/me': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get current LinkedIn user
		 * @description Retrieve the authenticated LinkedIn user info for a location
		 */
		get: operations['li-get-current-user']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/linkedin/reporting': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get ad analytics
		 * @description Retrieve LinkedIn Ads analytics data with configurable pivot and time grouping
		 */
		get: operations['li-get-ad-analytics']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/linkedin/reporting/campaign-group/{campaignGroupId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get campaign group reporting
		 * @description Retrieve reporting metrics for a specific LinkedIn campaign group
		 */
		get: operations['li-get-campaign-group-reporting']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/linkedin/reporting/list': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get reporting list
		 * @deprecated
		 * @description Retrieve a list of LinkedIn campaigns or campaign groups with reporting data. Deprecated: use GET /ad-publishing/linkedin/reporting/rows with header version: v4.
		 */
		get: operations['li-get-reporting-list']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/ad-publishing/linkedin/targeting/search': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Search targeting options
		 * @description Search LinkedIn targeting facets such as locations, industries, and job titles
		 */
		get: operations['li-search-targeting']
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
		AdCampaignDTO: {
			/**
			 * @description Parent campaign group identifier
			 * @example cg_abc123
			 */
			adCampaignGroupId?: string
			/**
			 * @description LinkedIn campaign resource ID
			 * @example 123456789
			 */
			adCampaignId?: string
			/**
			 * @description Ads in the campaign
			 * @example [
			 *       {
			 *         "name": "Ad 1",
			 *         "headline": "Your next career move"
			 *       }
			 *     ]
			 */
			ads?: components['schemas']['LinkedInAdDTO'][]
			/**
			 * @description Campaign audience targeting
			 * @example {
			 *       "geoLocations": [
			 *         {
			 *           "name": "United States",
			 *           "urn": "urn:li:geo:103644278",
			 *           "facetUrn": "urn:li:adTargetingFacet:locations",
			 *           "selectionType": "include"
			 *         }
			 *       ],
			 *       "targetAudience": {
			 *         "include": [
			 *           [
			 *             {
			 *               "urn": "urn:li:skill:1",
			 *               "name": "JavaScript",
			 *               "categoryName": "Skill",
			 *               "facet": "urn:li:adTargetingFacet:skills"
			 *             }
			 *           ]
			 *         ],
			 *         "exclude": [
			 *           {
			 *             "facet": "urn:li:adTargetingFacet:staffCountRanges",
			 *             "values": [
			 *               "urn:li:staffCountRange:SIZE_1"
			 *             ]
			 *           }
			 *         ]
			 *       }
			 *     }
			 */
			audience?: components['schemas']['AudienceDTO']
			/**
			 * @description LinkedIn campaign type
			 * @example SPONSORED_UPDATES
			 */
			campaignType?: string
			/**
			 * @description Internal campaign identifier
			 * @example camp_abc123
			 */
			id?: string
			/**
			 * @description LinkedIn API error message
			 * @example Bid below minimum
			 */
			linkedInError?: string
			/**
			 * @description Campaign locale
			 * @example {
			 *       "country": "US",
			 *       "language": "en"
			 *     }
			 */
			locale?: components['schemas']['LocaleDTO']
			/**
			 * @description Creative media type for the campaign
			 * @example STANDARD_UPDATE
			 * @enum {string}
			 */
			mediaType?: 'STANDARD_UPDATE' | 'SINGLE_VIDEO' | 'CAROUSEL'
			/**
			 * @description Additional campaign metadata
			 * @example {}
			 */
			meta?: Record<string, never>
			/**
			 * @description Campaign name
			 * @example Q1 Lead Gen Campaign
			 */
			name?: string
			/**
			 * @description Publishing status
			 * @example PUBLISHED
			 * @enum {string}
			 */
			publishingStatus?:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHED'
				| 'PUBLISHING'
				| 'FAILED'
				| 'IN_REVIEW'
				| 'PAUSED'
				| 'ARCHIVED'
				| 'WITH_ISSUES'
				| 'REJECTED'
			/**
			 * @description Bid unit cost
			 * @example {
			 *       "amount": 500
			 *     }
			 */
			unitCost?: components['schemas']['UnitCostDTO']
		}
		AdCampaignGroupDataDTO: {
			/**
			 * @description Ad budget optimization mode
			 * @example MAXIMUM_DELIVERY
			 * @enum {string}
			 */
			adBudgetOptimization?: 'MAXIMUM_DELIVERY' | 'COST_CAP'
			/**
			 * @description LinkedIn campaign group resource ID
			 * @example 123456789
			 */
			adCampaignGroupId?: string
			/**
			 * @description Child ad campaigns
			 * @example [
			 *       {
			 *         "name": "Campaign 1",
			 *         "publishingStatus": "PUBLISHED"
			 *       }
			 *     ]
			 */
			adCampaigns?: components['schemas']['AdCampaignDTO'][]
			/**
			 * @description Campaign group budget
			 * @example {
			 *       "budgetType": "DAILY",
			 *       "amount": 10000
			 *     }
			 */
			budget?: components['schemas']['LinkedInBudgetDTO']
			/**
			 * @description User-provided overrides for custom_values merge tags used in ad copy
			 * @example {
			 *       "{{ custom_values.pet_name }}": "Fluffy"
			 *     }
			 */
			customValueMappings?: Record<string, never>
			/**
			 * @description Internal ID
			 * @example cg_abc123
			 */
			id?: string
			/**
			 * @description LinkedIn ad account identifier
			 * @example 12345678
			 */
			linkedInAdAccountId?: string
			/**
			 * @description LinkedIn API error message
			 * @example Budget below minimum
			 */
			linkedInError?: string
			/**
			 * @description Location ID
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description Additional metadata
			 * @example {}
			 */
			meta?: Record<string, never>
			/**
			 * @description Campaign group name
			 * @example Q1 Lead Gen
			 */
			name?: string
			/**
			 * @description Campaign group objective
			 * @example LEAD_GENERATION
			 * @enum {string}
			 */
			objectiveType?: 'LEAD_GENERATION' | 'WEBSITE_VISIT'
			/**
			 * @description Publishing status
			 * @example PUBLISHED
			 * @enum {string}
			 */
			publishingStatus?:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHED'
				| 'PUBLISHING'
				| 'FAILED'
				| 'IN_REVIEW'
				| 'PAUSED'
				| 'ARCHIVED'
				| 'WITH_ISSUES'
				| 'REJECTED'
			/**
			 * @description Whether the campaign group has unpublished changes
			 * @example false
			 */
			unpublishedChanges?: boolean
		}
		AdScheduleTargetDTO: {
			/**
			 * @description Day of the week for this schedule
			 * @example MONDAY
			 * @enum {string}
			 */
			dayOfWeek:
				| 'MONDAY'
				| 'TUESDAY'
				| 'WEDNESDAY'
				| 'THURSDAY'
				| 'FRIDAY'
				| 'SATURDAY'
				| 'SUNDAY'
			/**
			 * @description End hour in 24h format (0-23)
			 * @example 17
			 */
			endHour: number
			/**
			 * @description Minute mark the schedule ends at
			 * @example ZERO
			 * @enum {string}
			 */
			endMinute: 'ZERO' | 'FIFTEEN' | 'THIRTY' | 'FORTY_FIVE'
			/**
			 * @description Start hour in 24h format (0-23)
			 * @example 9
			 */
			startHour: number
			/**
			 * @description Minute mark the schedule starts at
			 * @example ZERO
			 * @enum {string}
			 */
			startMinute: 'ZERO' | 'FIFTEEN' | 'THIRTY' | 'FORTY_FIVE'
		}
		AdSetBudgetDTO: {
			/**
			 * @description Ad set budget in account currency
			 * @example 100
			 */
			amount?: number
			/**
			 * @description Budget type
			 * @example DAILY
			 * @enum {string}
			 */
			budgetType?: 'DAILY' | 'LIFETIME'
			/**
			 * @description Schedule end date
			 * @example 2024-01-31
			 */
			scheduleEndDate?: string
			/**
			 * @description Schedule start date
			 * @example 2024-01-01
			 */
			scheduleStartDate?: string
		}
		AudienceCustomAudienceItemDTO: {
			/**
			 * @description Custom audience ID
			 * @example 23851234567890
			 */
			id: string
			/**
			 * @description Custom audience name
			 * @example Website Visitors - Last 30 Days
			 */
			name: string
		}
		AudienceDimensionDTO: {
			/**
			 * @description Age range filter. Only the first entry is applied. Google accepts fixed buckets, so `minAge` must be one of 18, 25, 35, 45, 55, 65 and `maxAge`, when supplied, one of 24, 34, 44, 54, 64; `minAge` must be less than `maxAge`. Omit `maxAge` for the open-ended 65+ bucket. Values outside these are rejected with 400. Note this is the user-list age shape and differs from the `AGE_RANGE_*` strings used for campaign demographic targeting.
			 * @example [
			 *       {
			 *         "minAge": 25,
			 *         "maxAge": 34
			 *       }
			 *     ]
			 */
			ageRanges?: {
				/**
				 * @description Upper bound of the age bucket, inclusive. Omit for the open-ended 65+ bucket.
				 * @example 34
				 * @enum {number}
				 */
				maxAge?: 24 | 34 | 44 | 54 | 64
				/**
				 * @description Lower bound of the age bucket, inclusive
				 * @example 25
				 * @enum {number}
				 */
				minAge: 18 | 25 | 35 | 45 | 55 | 65
			}[]
			/**
			 * @description Audience segment references used for targeting
			 * @example {
			 *       "customAudiences": [
			 *         "customers/6776452901/customAudiences/456"
			 *       ],
			 *       "userLists": [
			 *         "customers/6776452901/userLists/9215680180"
			 *       ],
			 *       "userInterests": [
			 *         "customers/6776452901/userInterests/80351"
			 *       ]
			 *     }
			 */
			audienceSegments?: components['schemas']['AudienceSegmentsDTO']
			/**
			 * @description Gender targets
			 * @example [
			 *       "MALE",
			 *       "FEMALE"
			 *     ]
			 */
			genders?: ('MALE' | 'FEMALE' | 'UNDETERMINED')[]
			/**
			 * @description Include unknown age
			 * @example false
			 */
			isAgeUnknown?: boolean
			/**
			 * @description Parental status targets
			 * @example [
			 *       "PARENT"
			 *     ]
			 */
			parentalStatuses?: ('PARENT' | 'NOT_A_PARENT' | 'UNDETERMINED')[]
		}
		AudienceDTO: {
			/**
			 * @description Geographic location targets
			 * @example [
			 *       {
			 *         "name": "India",
			 *         "urn": "urn:li:geo:102713980",
			 *         "facetUrn": "urn:li:adTargetingFacet:locations",
			 *         "selectionType": "include"
			 *       }
			 *     ]
			 */
			geoLocations?: components['schemas']['GeoLocationDTO'][]
			/**
			 * @description Target audience attribute selections
			 * @example {
			 *       "include": [
			 *         [
			 *           {
			 *             "urn": "urn:li:geo:103644278",
			 *             "name": "United States",
			 *             "categoryName": "Location",
			 *             "facet": "urn:li:adTargetingFacet:locations"
			 *           }
			 *         ]
			 *       ],
			 *       "exclude": [
			 *         [
			 *           {
			 *             "urn": "urn:li:skill:1",
			 *             "name": "JavaScript",
			 *             "categoryName": "Skill",
			 *             "facet": "urn:li:adTargetingFacet:skills"
			 *           }
			 *         ]
			 *       ]
			 *     }
			 */
			targetAudience?: components['schemas']['TargetAudienceDTO']
		}
		AudienceInterestDTO: {
			/**
			 * @description Interest ID
			 * @example 6003139266461
			 */
			id: string
			/**
			 * @description Interest name
			 * @example Fitness and wellness
			 */
			name: string
			/**
			 * @description Interest category type (defaults to "interests" if omitted)
			 * @example interests
			 */
			type?: string
		}
		AudienceLocaleDTO: {
			/**
			 * @description Facebook locale key
			 * @example 6
			 */
			key: number
			/**
			 * @description Locale display name
			 * @example English (US)
			 */
			name: string
		}
		AudienceLocationDTO: {
			/**
			 * @description ISO 3166-1 alpha-2 code of the country the location is in. Used to declare Meta regional regulated categories (e.g. Singapore, Taiwan).
			 * @example US
			 */
			countryCode?: string
			/**
			 * @description Name of the country the location is in
			 * @example United States
			 */
			countryName?: string
			/**
			 * @description Geometry data for address-based targeting
			 * @example {
			 *       "location": {
			 *         "lat": 40.7128,
			 *         "lng": -74.006
			 *       },
			 *       "locationType": "APPROXIMATE"
			 *     }
			 */
			geometry?: components['schemas']['AudienceLocationGeometry']
			/**
			 * @description Facebook location key
			 * @example US
			 */
			key: string
			/**
			 * @description Location display name
			 * @example United States
			 */
			name: string
			/**
			 * @description Targeting radius around the location (for city/address types)
			 * @example 25
			 */
			radius?: number
			/**
			 * @description Unit for the targeting radius
			 * @example mi
			 * @enum {string}
			 */
			radiusUnit?: 'km' | 'mi'
			/**
			 * @description Whether the location is included or excluded from targeting
			 * @example include
			 * @enum {string}
			 */
			selectionType: 'include' | 'exclude'
			/**
			 * @description Geographic location type
			 * @example country
			 * @enum {string}
			 */
			type:
				| 'country'
				| 'city'
				| 'region'
				| 'country_group'
				| 'geo_market'
				| 'large_geo_area'
				| 'medium_geo_area'
				| 'small_geo_area'
				| 'subcity'
				| 'neighborhood'
				| 'zip'
				| 'address'
		}
		AudienceLocationGeometry: {
			/**
			 * @description Geographic coordinates
			 * @example {
			 *       "lat": 40.7128,
			 *       "lng": -74.006
			 *     }
			 */
			location: Record<string, never>
			/**
			 * @description Geocoding result type
			 * @example APPROXIMATE
			 */
			locationType: string
		}
		AudiencePlacementsDTO: {
			/**
			 * @description Facebook placement positions
			 * @example [
			 *       "feed",
			 *       "right_hand_column",
			 *       "marketplace"
			 *     ]
			 */
			facebook?: string[]
			/**
			 * @description Instagram placement positions
			 * @example [
			 *       "stream",
			 *       "story",
			 *       "explore"
			 *     ]
			 */
			instagram?: string[]
			/**
			 * @description Messenger placement positions
			 * @example [
			 *       "messenger_home"
			 *     ]
			 */
			messenger?: string[]
		}
		AudienceSegmentsDTO: {
			/**
			 * @description Resource names of custom audience segments
			 * @example [
			 *       "customers/123/customAudiences/456"
			 *     ]
			 */
			customAudiences?: string[]
			/**
			 * @description Resource names of user interest segments (in-market or affinity audiences)
			 * @example [
			 *       "customers/123/userInterests/321"
			 *     ]
			 */
			userInterests?: string[]
			/**
			 * @description Resource names of user lists (remarketing lists, customer match lists, etc.)
			 * @example [
			 *       "customers/123/userLists/789"
			 *     ]
			 */
			userLists?: string[]
		}
		BadRequestDTO: {
			/** @example Bad Request */
			message?: string
			/** @example 400 */
			statusCode?: number
		}
		Budget: {
			/**
			 * @description Budget amount in account currency, greater than zero
			 * @example 1000
			 */
			amount: number
			/**
			 * @description Budget type
			 * @example DAILY
			 * @enum {string}
			 */
			budgetType: 'DAILY' | 'LIFETIME'
			/**
			 * @description Schedule end date
			 * @example 2024-01-31
			 */
			scheduleEndDate?: string
			/**
			 * @description Schedule start date
			 * @example 2024-01-01
			 */
			scheduleStartDate?: string
		}
		CallAssetPayloadDTO: {
			/**
			 * @description Ad schedule targets restricting when the call asset is shown
			 * @example [
			 *       {
			 *         "startMinute": "ZERO",
			 *         "endMinute": "ZERO",
			 *         "dayOfWeek": "MONDAY",
			 *         "startHour": 9,
			 *         "endHour": 17
			 *       }
			 *     ]
			 */
			adScheduleTargets?: components['schemas']['AdScheduleTargetDTO'][]
			/**
			 * @description Call conversion action resource name
			 * @example customers/123/conversionActions/456
			 */
			callConversionAction?: string
			/**
			 * @description Two-letter ISO country code
			 * @example US
			 */
			countryCode: string
			/**
			 * @description Phone number for call ads
			 * @example +14155551234
			 */
			phoneNumber: string
			/**
			 * @description Google Ads resource name for an existing call asset
			 * @example customers/123/assets/456
			 */
			resourceName?: string
		}
		CampaignDTO: {
			/**
			 * @description Campaign ad groups
			 * @example [
			 *       {
			 *         "id": "ag_1",
			 *         "name": "Ad Group 1",
			 *         "adContent": [
			 *           {
			 *             "name": "Ad 1",
			 *             "headlines": [
			 *               "Buy Now"
			 *             ],
			 *             "descriptions": [
			 *               "Great products"
			 *             ]
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			adGroups?: components['schemas']['GoogleAdGroupDTO'][]
			/**
			 * @description Ad schedule rules
			 * @example [
			 *       {
			 *         "dayOfWeek": "MONDAY",
			 *         "from": "09:00",
			 *         "to": "17:00"
			 *       }
			 *     ]
			 */
			adSchedule?: components['schemas']['GoogleAdScheduleDTO'][]
			/**
			 * @description Advanced options
			 * @example {
			 *       "source": "WEBSITE",
			 *       "postId": "post_abc123"
			 *     }
			 */
			advancedOptions?: Record<string, never>
			/**
			 * @description Channel sub type
			 * @example DEMAND_GEN
			 * @enum {string}
			 */
			advertisingChannelSubType?: 'DEMAND_GEN'
			/**
			 * @description Advertising channel. Only `SEARCH` and `DEMAND_GEN` campaigns can be built and published by this product; the other Google channels are readable on existing campaigns but cannot be created here.
			 * @example SEARCH
			 * @enum {string}
			 */
			advertisingChannelType: 'SEARCH' | 'DEMAND_GEN'
			/**
			 * @description Campaign assets
			 * @example {
			 *       "calls": [
			 *         "customers/6776452901/assets/112233445"
			 *       ],
			 *       "sitelinks": [
			 *         "customers/6776452901/assets/112233446"
			 *       ],
			 *       "images": [
			 *         "customers/6776452901/assets/112233448"
			 *       ]
			 *     }
			 */
			assets?: components['schemas']['GoogleAssetsDTO']
			/**
			 * @description Campaign audience targeting
			 * @example {
			 *       "geoLocations": [
			 *         {
			 *           "key": "geoTargetConstants/2840",
			 *           "name": "United States"
			 *         }
			 *       ]
			 *     }
			 */
			audience?: components['schemas']['GoogleCampaignAudienceDTO']
			/**
			 * @description Bidding strategy config
			 * @example {
			 *       "type": "MAXIMIZE_CONVERSIONS",
			 *       "value": 1000000
			 *     }
			 */
			biddingStrategy?: components['schemas']['GoogleBiddingStrategyDTO']
			/**
			 * @description Campaign budget
			 * @example {
			 *       "budgetType": "DAILY",
			 *       "amount": 5000,
			 *       "scheduleStartDate": "2024-01-01"
			 *     }
			 */
			budget?: components['schemas']['GoogleBudgetDTO']
			/**
			 * @description Campaign goal config
			 * @example {
			 *       "type": "WEBSITE_TRAFFIC",
			 *       "isCustomConversionGoal": false
			 *     }
			 */
			campaignGoal?: components['schemas']['GoogleCampaignGoalDTO']
			/**
			 * @description User-provided overrides for custom_values merge tags used in ad copy
			 * @example {
			 *       "{{ custom_values.pet_name }}": "Fluffy"
			 *     }
			 */
			customValueMappings?: Record<string, never>
			/**
			 * @description Goal type
			 * @example WEBSITE_TRAFFIC
			 * @enum {string}
			 */
			goalType?: 'WEBSITE_TRAFFIC' | 'LEAD'
			/**
			 * @description Google Ad account identifier
			 * @example 123-456-7890
			 */
			googleAdAccountId?: string
			/**
			 * @description Google Ads campaign resource ID
			 * @example customers/123/campaigns/456
			 */
			googleCampaignId?: string
			/**
			 * @description Campaign identifier
			 * @example camp_abc123
			 */
			id?: string
			/**
			 * @description EU political ads flag
			 * @example false
			 */
			isEuPoliticalAds?: boolean
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description Maximum CPC bid in micros
			 * @example 2000000
			 */
			maximumCpc?: number
			/**
			 * @description Campaign name
			 * @example My Campaign
			 */
			name: string
			/**
			 * @description Network settings
			 * @example {
			 *       "targetSearchNetwork": true,
			 *       "targetContentNetwork": false
			 *     }
			 */
			networkSettings?: components['schemas']['GoogleNetworkSettingsDTO']
			/**
			 * @description Publishing status
			 * @example PUBLISHED
			 * @enum {string}
			 */
			publishingStatus?:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHED'
				| 'PUBLISHING'
				| 'FAILED'
				| 'IN_REVIEW'
				| 'PAUSED'
				| 'ARCHIVED'
				| 'WITH_ISSUES'
				| 'REJECTED'
			/**
			 * @description Traffic source
			 * @example WEBSITE
			 */
			source?: string
			/**
			 * @description Whether the campaign has unpublished changes
			 * @example false
			 */
			unpublishedChanges?: boolean
		}
		ConsentDTO: {
			/**
			 * @description Whether consent checkbox is required
			 * @example true
			 */
			checkRequired: boolean
			/**
			 * @description Consent text
			 * @example {
			 *       "localized": {
			 *         "en_US": "I agree to receive marketing communications"
			 *       }
			 *     }
			 */
			consent: components['schemas']['LocalizedStringDTO']
			/**
			 * @description Consent identifier
			 * @example 1
			 */
			id: number
		}
		ConversionValueSettings: {
			/**
			 * @description When true, always uses the default value even if a transaction-specific value is provided
			 * @example false
			 */
			alwaysUseDefaultValue: boolean
			/**
			 * @description ISO 4217 currency code for the default value
			 * @example USD
			 */
			defaultCurrencyCode: string
			/**
			 * @description Default monetary value assigned to each conversion
			 * @example 10
			 */
			defaultValue: number
		}
		CreateConversationFormDTO: {
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description Conversation form name
			 * @example Welcome Form
			 */
			name: string
			/**
			 * @description Quick-reply questions shown in the welcome message of the conversation form
			 * @example [
			 *       {
			 *         "question": "How can we help?",
			 *         "response": "Thanks for reaching out! A team member will assist you shortly."
			 *       },
			 *       {
			 *         "question": "I want to learn more",
			 *         "response": "Great! Here is a link to our services."
			 *       }
			 *     ]
			 */
			questions: components['schemas']['WelcomeMessageQuestion'][]
			/**
			 * @description Welcome message text
			 * @example Hi! How can we help?
			 */
			text: string
		}
		CreateGoogleIntegrationDTO: {
			/**
			 * @description Ad account identifier
			 * @example 123-456-7890
			 */
			adAccountId: string
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description MCC identifier
			 * @example 987-654-3210
			 */
			mccId: string
		}
		CreateIntegrationDTO: {
			/**
			 * @description Ad account identifier
			 * @example act_123456
			 */
			adAccountId?: string
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description Facebook page ID
			 * @example 123456789
			 */
			pageId: string
		}
		CreateLeadFormDTO: {
			/**
			 * @description Custom disclaimer config
			 * @example {
			 *       "title": "Terms & Conditions",
			 *       "body": "By submitting...",
			 *       "checkboxes": [
			 *         {
			 *           "isRequired": true,
			 *           "text": "I agree",
			 *           "key": "terms"
			 *         }
			 *       ]
			 *     }
			 */
			customDisclaimer?: components['schemas']['CustomDisclaimer']
			/**
			 * @description Draft form ID
			 * @example 1234567890
			 */
			draftFormId?: string
			/**
			 * @description Greeting card config
			 * @example {
			 *       "title": "Welcome!",
			 *       "style": "LIST_STYLE",
			 *       "content": [
			 *         "Learn more about our services"
			 *       ]
			 *     }
			 */
			greetingCard?: components['schemas']['GreetingCard']
			/**
			 * @description If the form is a draft, set to true
			 * @example true
			 */
			isDraft?: boolean
			/**
			 * @description Locale
			 * @example EN_US
			 */
			locale?: string
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description Lead form name
			 * @example Contact Form
			 */
			name: string
			/**
			 * @description Privacy policy URL. Required when `isDraft` is false or omitted; optional for drafts.
			 * @example https://example.com/privacy
			 */
			privacyPolicyLink: string
			/**
			 * @description Privacy policy text
			 * @example We respect your privacy
			 */
			privacyPolicyText?: string
			/**
			 * @description Question page headline
			 * @example Tell us about yourself
			 */
			questionPageHeadline?: string
			/**
			 * @description List of questions displayed on the lead form. Required (non-empty) when `isDraft` is false or omitted; optional for drafts.
			 * @example [
			 *       {
			 *         "key": "full_name",
			 *         "type": "FULL_NAME"
			 *       },
			 *       {
			 *         "key": "email_address",
			 *         "type": "EMAIL"
			 *       },
			 *       {
			 *         "key": "preferred_time",
			 *         "type": "CUSTOM",
			 *         "options": [
			 *           {
			 *             "key": "morning",
			 *             "value": "Morning"
			 *           },
			 *           {
			 *             "key": "evening",
			 *             "value": "Evening"
			 *           }
			 *         ]
			 *       },
			 *       {
			 *         "key": "are_you_interested",
			 *         "label": "Are you interested?",
			 *         "type": "CUSTOM",
			 *         "options": [
			 *           {
			 *             "value": "Yes"
			 *           },
			 *           {
			 *             "value": "No"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			questions: components['schemas']['FormQuestion'][]
			/**
			 * @description Thank you page config. Required when `isDraft` is false or omitted; optional for drafts.
			 * @example {
			 *       "title": "Thank You!",
			 *       "body": "We will contact you soon",
			 *       "buttonText": "Visit Website",
			 *       "buttonType": "VIEW_WEBSITE",
			 *       "buttonLink": "https://example.com"
			 *     }
			 */
			thankYouPage: components['schemas']['ThankYouPage']
			/**
			 * @description Lead form type
			 * @example MORE_VOLUME
			 * @enum {string}
			 */
			type: 'MORE_VOLUME' | 'HIGHER_INTENT'
		}
		CreateLinkedinIntegrationDTO: {
			/**
			 * @description Ad account identifier
			 * @example 12345678
			 */
			adAccountId: string
			/**
			 * @description Ad account name
			 * @example My Ad Account
			 */
			adAccountName: string
			/**
			 * @description Currency code
			 * @example USD
			 */
			currencyCode: string
			/**
			 * @description Location identifier
			 * @example loc_123
			 */
			locationId: string
			/**
			 * @description Organization identifier
			 * @example 12345678
			 */
			organizationId: string
		}
		CreateOfflineUserListJobDTO: {
			/**
			 * @description CSV file path
			 * @example /uploads/users.csv
			 */
			csvPath?: string
			/**
			 * @description Dynamic list flag
			 * @example false
			 */
			isDynamic?: boolean
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description Smart list IDs
			 * @example [
			 *       "sl_123"
			 *     ]
			 */
			smartListIds?: string[]
			/**
			 * @description User list identifier
			 * @example ul_123
			 */
			userListId?: string
		}
		CreationLocaleDTO: {
			/**
			 * @description Country code
			 * @example US
			 */
			country: string
			/**
			 * @description Language code
			 * @example en
			 */
			language: string
		}
		CustomDisclaimer: {
			/**
			 * @description Disclaimer body text
			 * @example By submitting...
			 */
			body: string
			/**
			 * @description Consent checkboxes the user must agree to before submitting the form
			 * @example [
			 *       {
			 *         "isRequired": true,
			 *         "text": "I agree to the Terms & Conditions",
			 *         "key": "terms_checkbox"
			 *       },
			 *       {
			 *         "isRequired": false,
			 *         "text": "I would like to receive marketing emails",
			 *         "key": "marketing_optin"
			 *       }
			 *     ]
			 */
			checkboxes?: components['schemas']['CustomDisclaimerCheckbox'][]
			/**
			 * @description Disclaimer title
			 * @example Terms & Conditions
			 */
			title: string
		}
		CustomDisclaimerCheckbox: {
			/**
			 * @description Checkbox required flag
			 * @example true
			 */
			isRequired: boolean
			/**
			 * @description Checkbox unique key
			 * @example terms_checkbox
			 */
			key: string
			/**
			 * @description Checkbox text label
			 * @example I agree to terms
			 */
			text: string
		}
		FacebookAdAccountDetailDTO: {
			/**
			 * @description Account status
			 * @example ACTIVE
			 */
			accountStatus: string
			/**
			 * @description Owning Business Manager
			 * @example {
			 *       "id": "153049965367635",
			 *       "name": "Acme Marketing"
			 *     }
			 */
			business?: components['schemas']['FacebookBusinessDTO']
			/**
			 * @description Account billing currency, ISO 4217
			 * @example USD
			 */
			currency: string
			/**
			 * @description How the account is funded
			 * @example FACEBOOK_EXTENDED_CREDIT
			 */
			fundingType: string
			/**
			 * @description Ad account id, prefixed with `act_`
			 * @example act_357046700569338
			 */
			id: string
			/**
			 * @description Ad account name
			 * @example Acme - Production
			 */
			name: string
			/**
			 * @description IANA timezone the account reports in
			 * @example America/Los_Angeles
			 */
			timezoneName: string
		}
		FacebookAdAccountDTO: {
			/**
			 * @description Account status. `UNKNOWN` when Facebook returns a code the service does not map.
			 * @example ACTIVE
			 * @enum {string}
			 */
			accountStatus:
				| 'ACTIVE'
				| 'DISABLED'
				| 'UNSETTLED'
				| 'PENDING_RISK_REVIEW'
				| 'PENDING_SETTLEMENT'
				| 'IN_GRACE_PERIOD'
				| 'PENDING_CLOSURE'
				| 'CLOSED'
				| 'ANY_ACTIVE'
				| 'ANY_CLOSED'
				| 'UNKNOWN'
			/**
			 * @description Owning Business Manager. Absent for personal ad accounts that belong to no business.
			 * @example {
			 *       "id": "153049965367635",
			 *       "name": "Acme Marketing"
			 *     }
			 */
			business?: components['schemas']['FacebookBusinessDTO']
			/**
			 * @description Account billing currency, ISO 4217
			 * @example USD
			 */
			currency: string
			/**
			 * @description How the account is funded. `NONE` when no funding source is set.
			 * @example FACEBOOK_EXTENDED_CREDIT
			 */
			fundingType: string
			/**
			 * @description Ad account id, prefixed with `act_`
			 * @example act_357046700569338
			 */
			id: string
			/**
			 * @description True when this account is the one currently connected to the location
			 * @example false
			 */
			integrationConnected: boolean
			/**
			 * @description Ad account name
			 * @example Acme - Production
			 */
			name: string
		}
		FacebookAdDTO: {
			/**
			 * @description Parent ad set id
			 * @example 6a323f3f4454921db1498cd8
			 */
			adsetId: string
			/**
			 * @description Parent campaign id
			 * @example 6a323f3e4454921db1498ccf
			 */
			campaignId: string
			/**
			 * @description Created at
			 * @example 2026-06-17T06:31:27.661Z
			 */
			createdAt: string
			/**
			 * @description Call-to-action button
			 * @example GET_OFFER
			 */
			cta?: string
			/**
			 * @description Single description
			 * @example Fast and hassle-free
			 */
			description?: string
			/**
			 * @description Description variants
			 * @example [
			 *       {
			 *         "text": "Book a free demo",
			 *         "_id": "6a3245204454921db1499735"
			 *       }
			 *     ]
			 */
			descriptions: components['schemas']['FacebookAdTextVariantDTO'][]
			/**
			 * @description Instant form the ad routes to, when the conversion location is on-ad
			 * @example 36267736432839880
			 */
			destinationFormId?: string
			/**
			 * @description Click destination. `null` when the ad routes to an instant form instead.
			 * @example null
			 */
			destinationLink?: string | null
			/**
			 * @description Facebook ad id, set once published
			 * @example 120250378908850122
			 */
			fbAdId?: string
			/**
			 * @description Publish error from Facebook. `null` on reads when there is none.
			 * @example null
			 */
			fbError?: string | null
			/**
			 * @description Single headline. Used by carousel ads; mirrors the first `headlines` entry otherwise.
			 * @example Free home valuation
			 */
			headline?: string
			/**
			 * @description Headline variants
			 * @example [
			 *       {
			 *         "text": "Book a free demo",
			 *         "_id": "6a3245204454921db1499735"
			 *       }
			 *     ]
			 */
			headlines: components['schemas']['FacebookAdTextVariantDTO'][]
			/**
			 * @description Ad identifier
			 * @example 6a323f3f4454921db1498ce1
			 */
			id: string
			/**
			 * @description Creative media
			 * @example [
			 *       {
			 *         "type": "image",
			 *         "src": "https://staging.files.leadconnectorhq.com/file/abc/def.jpeg",
			 *         "name": "creative.jpeg",
			 *         "_id": "6a859661867e604d24f4d73d"
			 *       }
			 *     ]
			 */
			media: components['schemas']['FacebookAdMediaDTO'][]
			/**
			 * @description Creative format
			 * @example SINGLE
			 */
			mediaType: string
			/**
			 * @description Whether multi-advertiser ads are enabled
			 * @example true
			 */
			multiAdvertiserAds: boolean
			/**
			 * @description Ad name
			 * @example Ad 1
			 */
			name: string
			/**
			 * @description Single primary text. Carried alongside `primaryTexts`, mirroring its first entry.
			 * @example Get an instant estimate
			 */
			primaryText?: string
			/**
			 * @description Primary text variants. Used by SINGLE image and video ads.
			 * @example [
			 *       {
			 *         "text": "Book a free demo",
			 *         "_id": "6a3245204454921db1499735"
			 *       }
			 *     ]
			 */
			primaryTexts: components['schemas']['FacebookAdTextVariantDTO'][]
			/**
			 * @description Publishing status. On a published entity this is not the state you asked for but the `effective_status` Meta reports, mapped back — a pause or resume re-reads it live, so an ad awaiting review comes back `IN_REVIEW` rather than `PAUSED` or `PUBLISHED`. Any effective status this service does not recognise also maps to `IN_REVIEW`.
			 * @example PUBLISHED
			 * @enum {string}
			 */
			publishingStatus:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHING'
				| 'PUBLISHED'
				| 'PAUSED'
				| 'IN_REVIEW'
				| 'WITH_ISSUES'
				| 'REJECTED'
				| 'ARCHIVED'
				| 'FAILED'
			/**
			 * @description Whether the ad has edits not yet published
			 * @example false
			 */
			unpublishedChanges?: boolean
			/**
			 * @description Updated at
			 * @example 2026-08-19T11:45:39.340Z
			 */
			updatedAt: string
		}
		FacebookAdManagerEntityCampaignDTO: {
			/**
			 * @description Ad account the campaign belongs to
			 * @example act_357046700569338
			 */
			adAccountId: string
			/**
			 * @description Meta campaign id of the published campaign
			 * @example 120250392416560122
			 */
			campaignId: string
			/**
			 * @description Owning location
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Campaign name as stored locally
			 * @example Spring Promo
			 */
			name: string
			/**
			 * @description Local publishing status, not a Meta status
			 * @example PUBLISHED
			 * @enum {string}
			 */
			status: 'PAUSED' | 'PUBLISHED'
		}
		FacebookAdMediaDTO: {
			/**
			 * @description Mongo subdocument id
			 * @example 6a859661867e604d24f4d73d
			 */
			_id?: string
			/**
			 * @description Original file name
			 * @example creative.jpeg
			 */
			name: string
			/**
			 * @description Source URL of the uploaded file
			 * @example https://staging.files.leadconnectorhq.com/file/abc/def.jpeg
			 */
			src: string
			/**
			 * @description Media kind
			 * @example image
			 */
			type: string
		}
		FacebookAdsetAudienceDTO: {
			/**
			 * @description Maximum age targeted
			 * @example 65
			 */
			ageMax?: number
			/**
			 * @description Minimum age targeted
			 * @example 18
			 */
			ageMin?: number
			/**
			 * @description Genders as Facebook numeric codes, not names — `0` all, `1` male, `2` female. Empty array also means all.
			 * @example [
			 *       0
			 *     ]
			 */
			genders: number[]
			/**
			 * @description Geographic targeting
			 * @example [
			 *       {
			 *         "key": "IN",
			 *         "name": "India",
			 *         "type": "country",
			 *         "selectionType": "include",
			 *         "radius": 17,
			 *         "radiusUnit": "km",
			 *         "geometry": {
			 *           "location": {
			 *             "lat": 20.593684,
			 *             "lng": 78.96288
			 *           },
			 *           "locationType": "APPROXIMATE"
			 *         }
			 *       }
			 *     ]
			 */
			geoLocations: components['schemas']['FacebookGeoLocationDTO'][]
			/**
			 * @description Interest and behaviour targeting
			 * @example [
			 *       {
			 *         "id": "6016286626383",
			 *         "name": "Facebook access (mobile): tablets",
			 *         "type": "behaviors"
			 *       }
			 *     ]
			 */
			interests?: components['schemas']['FacebookAudienceInterestDTO'][]
			/**
			 * @description Placement positions per platform. Only meaningful when `placementType` is `manual`.
			 * @example {
			 *       "facebook": [
			 *         "feed",
			 *         "story"
			 *       ],
			 *       "instagram": [
			 *         "reels"
			 *       ],
			 *       "messenger": [
			 *         "messenger_home"
			 *       ]
			 *     }
			 */
			placements?: {
				[key: string]: unknown
			}
			/**
			 * @description Placement strategy
			 * @example manual
			 * @enum {string}
			 */
			placementType?: 'auto' | 'manual'
		}
		FacebookAdsetBudgetDTO: {
			/**
			 * @description Amount actually applied. Differs from `amount` on connect-your-BM pricing.
			 * @example 1
			 */
			actualAmount?: number
			/**
			 * @description Budget amount as entered
			 * @example 1
			 */
			amount: number
			/**
			 * @description Budget cadence
			 * @example DAILY
			 */
			budgetType: string
		}
		FacebookAdsetDTO: {
			/**
			 * @description Targeting
			 * @example {
			 *       "genders": [
			 *         0
			 *       ],
			 *       "geoLocations": [
			 *         {
			 *           "key": "IN",
			 *           "name": "India",
			 *           "type": "country",
			 *           "selectionType": "include",
			 *           "radius": 17,
			 *           "radiusUnit": "km",
			 *           "geometry": {
			 *             "location": {
			 *               "lat": 20.593684,
			 *               "lng": 78.96288
			 *             },
			 *             "locationType": "APPROXIMATE"
			 *           }
			 *         }
			 *       ],
			 *       "ageMin": 18,
			 *       "ageMax": 65,
			 *       "interests": [
			 *         {
			 *           "id": "6016286626383",
			 *           "name": "Facebook access (mobile): tablets",
			 *           "type": "behaviors"
			 *         }
			 *       ],
			 *       "placements": {
			 *         "facebook": [
			 *           "feed",
			 *           "story"
			 *         ],
			 *         "instagram": [
			 *           "reels"
			 *         ],
			 *         "messenger": [
			 *           "messenger_home"
			 *         ]
			 *       },
			 *       "placementType": "manual"
			 *     }
			 */
			audience: components['schemas']['FacebookAdsetAudienceDTO']
			/**
			 * @description Budget configuration
			 * @example {
			 *       "budgetType": "DAILY",
			 *       "amount": 1,
			 *       "actualAmount": 1
			 *     }
			 */
			budget: components['schemas']['FacebookAdsetBudgetDTO']
			/**
			 * @description Parent campaign id
			 * @example 6a323f3e4454921db1498ccf
			 */
			campaignId: string
			/**
			 * @description Where the conversion happens
			 * @example on_ad
			 */
			conversionLocation?: string
			/**
			 * @description Created at
			 * @example 2026-06-17T06:31:27.129Z
			 */
			createdAt: string
			/**
			 * @description Facebook ad set id, set once published
			 * @example 120250378906150122
			 */
			fbAdSetId?: string
			/**
			 * @description Publish error from Facebook. `null` on reads when there is none.
			 * @example null
			 */
			fbError?: string | null
			/**
			 * @description Ad set identifier
			 * @example 6a323f3f4454921db1498cd8
			 */
			id: string
			/**
			 * @description Instagram account the ads run under. `null` when not linked.
			 * @example null
			 */
			instagramActorId?: string | null
			/**
			 * @description Messaging destinations for click-to-message ads. Empty for other conversion locations.
			 * @example [
			 *       "MESSENGER",
			 *       "INSTAGRAM_DIRECT"
			 *     ]
			 */
			messagingPlatforms: string[]
			/**
			 * @description Ad set name
			 * @example Ad set 1
			 */
			name: string
			/**
			 * @description Page the ads run under
			 * @example 196684453527082
			 */
			pageId: string
			/**
			 * @description Publishing status. On a published entity this is not the state you asked for but the `effective_status` Meta reports, mapped back — a pause or resume re-reads it live, so an ad awaiting review comes back `IN_REVIEW` rather than `PAUSED` or `PUBLISHED`. Any effective status this service does not recognise also maps to `IN_REVIEW`.
			 * @example PUBLISHED
			 * @enum {string}
			 */
			publishingStatus:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHING'
				| 'PUBLISHED'
				| 'PAUSED'
				| 'IN_REVIEW'
				| 'WITH_ISSUES'
				| 'REJECTED'
				| 'ARCHIVED'
				| 'FAILED'
			/**
			 * @description Whether the ad set has edits not yet published
			 * @example false
			 */
			unpublishedChanges?: boolean
			/**
			 * @description Updated at
			 * @example 2026-08-19T11:42:35.835Z
			 */
			updatedAt: string
		}
		FacebookAdsetWithAdsDTO: {
			/**
			 * @description Ads in this ad set
			 * @example [
			 *       {
			 *         "id": "6a323f3f4454921db1498ce1",
			 *         "name": "Ad 1",
			 *         "campaignId": "6a323f3e4454921db1498ccf",
			 *         "adsetId": "6a323f3f4454921db1498cd8",
			 *         "fbAdId": "120250378908850122",
			 *         "publishingStatus": "PUBLISHED",
			 *         "fbError": null,
			 *         "mediaType": "SINGLE",
			 *         "cta": "GET_OFFER",
			 *         "multiAdvertiserAds": true,
			 *         "primaryTexts": [
			 *           {
			 *             "text": "Book a free demo",
			 *             "_id": "6a3245204454921db1499735"
			 *           }
			 *         ],
			 *         "headlines": [
			 *           {
			 *             "text": "Book a free demo",
			 *             "_id": "6a3245204454921db1499735"
			 *           }
			 *         ],
			 *         "descriptions": [
			 *           {
			 *             "text": "Book a free demo",
			 *             "_id": "6a3245204454921db1499735"
			 *           }
			 *         ],
			 *         "primaryText": "Get an instant estimate",
			 *         "headline": "Free home valuation",
			 *         "description": "Fast and hassle-free",
			 *         "media": [
			 *           {
			 *             "type": "image",
			 *             "src": "https://staging.files.leadconnectorhq.com/file/abc/def.jpeg",
			 *             "name": "creative.jpeg",
			 *             "_id": "6a859661867e604d24f4d73d"
			 *           }
			 *         ],
			 *         "destinationFormId": "36267736432839880",
			 *         "destinationLink": null,
			 *         "unpublishedChanges": false,
			 *         "createdAt": "2026-06-17T06:31:27.661Z",
			 *         "updatedAt": "2026-08-19T11:45:39.340Z"
			 *       }
			 *     ]
			 */
			ads: components['schemas']['FacebookAdDTO'][]
			/**
			 * @description Targeting
			 * @example {
			 *       "genders": [
			 *         0
			 *       ],
			 *       "geoLocations": [
			 *         {
			 *           "key": "IN",
			 *           "name": "India",
			 *           "type": "country",
			 *           "selectionType": "include",
			 *           "radius": 17,
			 *           "radiusUnit": "km",
			 *           "geometry": {
			 *             "location": {
			 *               "lat": 20.593684,
			 *               "lng": 78.96288
			 *             },
			 *             "locationType": "APPROXIMATE"
			 *           }
			 *         }
			 *       ],
			 *       "ageMin": 18,
			 *       "ageMax": 65,
			 *       "interests": [
			 *         {
			 *           "id": "6016286626383",
			 *           "name": "Facebook access (mobile): tablets",
			 *           "type": "behaviors"
			 *         }
			 *       ],
			 *       "placements": {
			 *         "facebook": [
			 *           "feed",
			 *           "story"
			 *         ],
			 *         "instagram": [
			 *           "reels"
			 *         ],
			 *         "messenger": [
			 *           "messenger_home"
			 *         ]
			 *       },
			 *       "placementType": "manual"
			 *     }
			 */
			audience: components['schemas']['FacebookAdsetAudienceDTO']
			/**
			 * @description Budget configuration
			 * @example {
			 *       "budgetType": "DAILY",
			 *       "amount": 1,
			 *       "actualAmount": 1
			 *     }
			 */
			budget: components['schemas']['FacebookAdsetBudgetDTO']
			/**
			 * @description Parent campaign id
			 * @example 6a323f3e4454921db1498ccf
			 */
			campaignId: string
			/**
			 * @description Where the conversion happens
			 * @example on_ad
			 */
			conversionLocation?: string
			/**
			 * @description Created at
			 * @example 2026-06-17T06:31:27.129Z
			 */
			createdAt: string
			/**
			 * @description Facebook ad set id, set once published
			 * @example 120250378906150122
			 */
			fbAdSetId?: string
			/**
			 * @description Publish error from Facebook. `null` on reads when there is none.
			 * @example null
			 */
			fbError?: string | null
			/**
			 * @description Ad set identifier
			 * @example 6a323f3f4454921db1498cd8
			 */
			id: string
			/**
			 * @description Instagram account the ads run under. `null` when not linked.
			 * @example null
			 */
			instagramActorId?: string | null
			/**
			 * @description Messaging destinations for click-to-message ads. Empty for other conversion locations.
			 * @example [
			 *       "MESSENGER",
			 *       "INSTAGRAM_DIRECT"
			 *     ]
			 */
			messagingPlatforms: string[]
			/**
			 * @description Ad set name
			 * @example Ad set 1
			 */
			name: string
			/**
			 * @description Page the ads run under
			 * @example 196684453527082
			 */
			pageId: string
			/**
			 * @description Publishing status. On a published entity this is not the state you asked for but the `effective_status` Meta reports, mapped back — a pause or resume re-reads it live, so an ad awaiting review comes back `IN_REVIEW` rather than `PAUSED` or `PUBLISHED`. Any effective status this service does not recognise also maps to `IN_REVIEW`.
			 * @example PUBLISHED
			 * @enum {string}
			 */
			publishingStatus:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHING'
				| 'PUBLISHED'
				| 'PAUSED'
				| 'IN_REVIEW'
				| 'WITH_ISSUES'
				| 'REJECTED'
				| 'ARCHIVED'
				| 'FAILED'
			/**
			 * @description Whether the ad set has edits not yet published
			 * @example false
			 */
			unpublishedChanges?: boolean
			/**
			 * @description Updated at
			 * @example 2026-08-19T11:42:35.835Z
			 */
			updatedAt: string
		}
		FacebookAdTextVariantDTO: {
			/**
			 * @description Mongo subdocument id. Note `_id`, not `id` — the transform applies to the top-level document only.
			 * @example 6a3245204454921db1499735
			 */
			_id?: string
			/**
			 * @description Variant text. May be an empty string for an unused slot.
			 * @example Book a free demo
			 */
			text: string
		}
		FacebookAudienceDataSourceDTO: {
			/**
			 * @description Facebook creation parameters, delivered as a JSON string rather than an object.
			 * @example []
			 */
			creationParams: string
			/**
			 * @description More specific origin within `type`. Observed pairings are `EVENT_BASED` with `WEB_PIXEL_HITS` or `ENGAGEMENT_EVENTS`, `SEED_BASED` with `PAGE_FANS` or `PLATFORM_USERS`, and `UNKNOWN` with `ANYTHING`, which is what a customer-list upload reports. Also passed through from Meta and not a closed list.
			 * @example WEB_PIXEL_HITS
			 */
			subType: string
			/**
			 * @description How the audience is populated. Passed through from Meta, which does not publish a closed list — `EVENT_BASED`, `SEED_BASED`, and `UNKNOWN` are the values seen in practice, so treat this as an open string rather than an exhaustive enum.
			 * @example EVENT_BASED
			 */
			type: string
		}
		FacebookAudienceDTO: {
			/**
			 * @description Maximum age for targeting
			 * @example 65
			 */
			ageMax?: number
			/**
			 * @description Minimum age for targeting
			 * @example 18
			 */
			ageMin?: number
			/**
			 * @description Gender targeting (1 = male, 2 = female)
			 * @example [
			 *       1,
			 *       2
			 *     ]
			 */
			genders?: number[]
			/**
			 * @description Geographic locations to target or exclude
			 * @example [
			 *       {
			 *         "key": "US",
			 *         "name": "United States",
			 *         "type": "country",
			 *         "selectionType": "include"
			 *       },
			 *       {
			 *         "key": "2421836",
			 *         "name": "New York",
			 *         "type": "city",
			 *         "selectionType": "include",
			 *         "radius": 25,
			 *         "radiusUnit": "mile"
			 *       }
			 *     ]
			 */
			geoLocations: components['schemas']['AudienceLocationDTO'][]
			/**
			 * @description Interest-based targeting criteria
			 * @example [
			 *       {
			 *         "id": "6003139266461",
			 *         "name": "Fitness and wellness",
			 *         "type": "interests"
			 *       }
			 *     ]
			 */
			interests?: components['schemas']['AudienceInterestDTO'][]
			/**
			 * @description Language locales to target
			 * @example [
			 *       {
			 *         "name": "English (US)",
			 *         "key": 6
			 *       }
			 *     ]
			 */
			locales?: components['schemas']['AudienceLocaleDTO'][]
			/**
			 * @description Lookalike audiences to target
			 * @example [
			 *       {
			 *         "id": "23851234567890",
			 *         "name": "Lookalike - Website Visitors"
			 *       }
			 *     ]
			 */
			lookalike?: components['schemas']['AudienceCustomAudienceItemDTO'][]
			/**
			 * @description Ad placement positions per platform (only used when placementType is "manual")
			 * @example {
			 *       "facebook": [
			 *         "feed"
			 *       ],
			 *       "instagram": [
			 *         "story"
			 *       ],
			 *       "messenger": [
			 *         "messenger_home"
			 *       ]
			 *     }
			 */
			placements?: components['schemas']['AudiencePlacementsDTO']
			/**
			 * @description Placement strategy — "auto" lets Facebook choose, "manual" uses the placements config
			 * @example auto
			 * @enum {string}
			 */
			placementType?: 'auto' | 'manual'
			/**
			 * @description Retargeting custom audiences to target
			 * @example [
			 *       {
			 *         "id": "23851234567891",
			 *         "name": "Website Visitors - Last 30 Days"
			 *       }
			 *     ]
			 */
			retargeting?: components['schemas']['AudienceCustomAudienceItemDTO'][]
		}
		FacebookAudienceInterestDTO: {
			/**
			 * @description Facebook targeting id
			 * @example 6016286626383
			 */
			id: string
			/**
			 * @description Display name
			 * @example Facebook access (mobile): tablets
			 */
			name: string
			/**
			 * @description Which targeting taxonomy the entry came from
			 * @example behaviors
			 */
			type?: string
		}
		FacebookAudienceSmartListDTO: {
			/**
			 * @description Smart list id
			 * @example Rd2L2sxaVc1hCQMDKfNm
			 */
			id: string
			/**
			 * @description Smart list name
			 * @example 3 months ago
			 */
			name: string
		}
		FacebookAudienceStatusDTO: {
			/**
			 * @description Meta status code. `200` is the healthy case; anything else is explained by `description`.
			 * @example 200
			 */
			code: number
			/**
			 * @description Human-readable status, safe to show to a user
			 * @example This audience is ready for use.
			 */
			description: string
		}
		FacebookAudienceWriteAckDTO: {
			/**
			 * @description Human-readable confirmation. Wording varies with the operation performed.
			 * @example Successfully updated audience
			 */
			msg: string
			/**
			 * @description Always 200. Mirrors the HTTP status rather than reporting anything additional.
			 * @example 200
			 */
			status: number
		}
		FacebookBusinessDTO: {
			/**
			 * @description Business Manager id
			 * @example 153049965367635
			 */
			id: string
			/**
			 * @description Business Manager name
			 * @example Acme Marketing
			 */
			name: string
		}
		FacebookCampaignDTO: {
			/**
			 * @description Created at
			 * @example 2026-06-17T06:31:26.599Z
			 */
			createdAt: string
			/**
			 * @description Ad account the campaign belongs to
			 * @example act_357046700569338
			 */
			fbAdAccountId: string
			/**
			 * @description Facebook campaign id, set once published
			 * @example 120250378905720122
			 */
			fbCampaignId?: string
			/**
			 * @description Despite the name this is not always an error. Reads return `null` when there is nothing to report and the upsert returns `""`, but pausing an ad set or an ad overwrites it with an informational notice — `One or more adsets are paused` or `One or more ads are paused` — which the matching resume clears back to `null`. Treat it as a status line, not a failure signal.
			 * @example null
			 */
			fbError?: string | null
			/**
			 * @description Campaign identifier
			 * @example 6a323f3e4454921db1498ccf
			 */
			id: string
			/**
			 * @description Location identifier
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Ancillary campaign metadata
			 * @example {
			 *       "evaluate": "{\"opportunityScore\":25,\"band\":\"Low\",\"categories\":[],\"fixItems\":[],\"sacCompliance\":{\"applicable\":false}}"
			 *     }
			 */
			meta?: components['schemas']['FacebookCampaignMetaDTO']
			/**
			 * @description Campaign name
			 * @example Spring promotion
			 */
			name: string
			/**
			 * @description Campaign objective
			 * @example OUTCOME_LEADS
			 */
			objective: string
			/**
			 * @description Publishing status of the campaign itself. Independent of its children — pausing one ad set leaves the campaign `PUBLISHED`.
			 * @example DRAFT
			 * @enum {string}
			 */
			publishingStatus:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHING'
				| 'PUBLISHED'
				| 'PAUSED'
				| 'IN_REVIEW'
				| 'WITH_ISSUES'
				| 'REJECTED'
				| 'ARCHIVED'
				| 'FAILED'
			/**
			 * @description Where the campaign was created from
			 * @example AD_MANAGER
			 */
			source: string
			/**
			 * @description Special ad categories declared for the campaign
			 * @example [
			 *       "NONE"
			 *     ]
			 */
			specialAdCategories: string[]
			/**
			 * @description Whether the campaign has edits not yet published
			 * @example false
			 */
			unpublishedChanges?: boolean
			/**
			 * @description Updated at
			 * @example 2026-08-19T11:45:39.340Z
			 */
			updatedAt: string
		}
		FacebookCampaignMetaDTO: {
			/**
			 * @description Opportunity-score result, stored as a JSON **string** rather than an object — parse before use. On Facebook it additionally carries `sacCompliance`, which is absent on Google and LinkedIn.
			 * @example {"opportunityScore":25,"band":"Low","categories":[],"fixItems":[],"sacCompliance":{"applicable":false}}
			 */
			evaluate?: string
		}
		FacebookCampaignReportingDTO: {
			/**
			 * @description Campaign id in this service. Note `_id`, not `id`.
			 * @example 6890a65597bae1febe1581d1
			 */
			_id: string
			/**
			 * @description Meta campaign id, repeated from the insights row
			 * @example 120229485769880122
			 */
			campaignId?: string
			/**
			 * @description Clicks
			 * @example 32
			 */
			clicks?: string
			/**
			 * @description Lead actions Meta recorded. A string here, unlike the account-level report where the same figure is a number.
			 * @example 5
			 */
			conversions?: string
			/**
			 * @description Spend divided by lead actions
			 * @example 0.232
			 */
			costPerConversion?: string
			/**
			 * @description Spend divided by the double-counted `results` total, so usually far smaller than the real cost per lead
			 * @example 0.01
			 */
			costPerResult?: string
			/**
			 * @description Cost per action, per action type, at four decimals
			 * @example {
			 *       "lead": "0.2320",
			 *       "linkClick": "0.0527"
			 *     }
			 */
			costPerResultBreakdown?: {
				[key: string]: string
			}
			/**
			 * @description Cost per click
			 * @example 0.03625
			 */
			cpc?: string
			/**
			 * @description Cost per thousand impressions
			 * @example 0.522287
			 */
			cpm?: string
			/**
			 * @description Click-through rate as a percentage
			 * @example 1.440792
			 */
			ctr?: string
			/**
			 * @description First day of the reported window
			 * @example 2025-08-01
			 */
			dateStart?: string
			/**
			 * @description Last day of the reported window
			 * @example 2026-08-19
			 */
			dateStop?: string
			/**
			 * @description Meta campaign id. Required — an unpublished campaign is rejected.
			 * @example 120229485769880122
			 */
			fbCampaignId: string
			/**
			 * @description Average impressions per person reached
			 * @example 1.003162
			 */
			frequency?: string
			/**
			 * @description Impressions
			 * @example 2221
			 */
			impressions?: string
			/**
			 * @description Contacts the CDP attributed to this campaign. A different measurement from `results.lead`, which counts Meta lead actions — expect the two to differ.
			 * @example 4
			 */
			leads?: string
			/**
			 * @description Campaign name
			 * @example Do not touch - Lead Form Campaign
			 */
			name: string
			/**
			 * @description Campaign objective
			 * @example OUTCOME_LEADS
			 */
			objective: string
			/**
			 * @description Local publishing status
			 * @example PAUSED
			 */
			publishingStatus: string
			/**
			 * @description Unique people reached
			 * @example 2214
			 */
			reach?: string
			/**
			 * @description Counts per Meta action type. Values are strings, and the types overlap so summing them double-counts.
			 * @example {
			 *       "lead": "5",
			 *       "linkClick": "22"
			 *     }
			 */
			results?: {
				[key: string]: string
			}
			/**
			 * @description Spend
			 * @example 1.16
			 */
			spend?: string
			/**
			 * @description When the campaign started, in Meta timestamp format with a numeric offset rather than UTC
			 * @example 2025-08-04T05:24:01-0700
			 */
			startTime?: string
			/**
			 * @description When the campaign is scheduled to stop. Absent on open-ended campaigns.
			 * @example 2026-09-01T00:00:00-0700
			 */
			stopTime?: string
		}
		FacebookCampaignWithEntitiesDTO: {
			/**
			 * @description Ad sets with their ads
			 * @example [
			 *       {
			 *         "id": "6a323f3f4454921db1498cd8",
			 *         "name": "Ad set 1",
			 *         "campaignId": "6a323f3e4454921db1498ccf",
			 *         "fbAdSetId": "120250378906150122",
			 *         "publishingStatus": "PUBLISHED",
			 *         "fbError": null,
			 *         "pageId": "196684453527082",
			 *         "instagramActorId": null,
			 *         "messagingPlatforms": [
			 *           "MESSENGER",
			 *           "INSTAGRAM_DIRECT"
			 *         ],
			 *         "conversionLocation": "on_ad",
			 *         "budget": {
			 *           "budgetType": "DAILY",
			 *           "amount": 1,
			 *           "actualAmount": 1
			 *         },
			 *         "audience": {
			 *           "genders": [
			 *             0
			 *           ],
			 *           "geoLocations": [
			 *             {
			 *               "key": "IN",
			 *               "name": "India",
			 *               "type": "country",
			 *               "selectionType": "include",
			 *               "radius": 17,
			 *               "radiusUnit": "km",
			 *               "geometry": {
			 *                 "location": {
			 *                   "lat": 20.593684,
			 *                   "lng": 78.96288
			 *                 },
			 *                 "locationType": "APPROXIMATE"
			 *               }
			 *             }
			 *           ],
			 *           "ageMin": 18,
			 *           "ageMax": 65,
			 *           "interests": [
			 *             {
			 *               "id": "6016286626383",
			 *               "name": "Facebook access (mobile): tablets",
			 *               "type": "behaviors"
			 *             }
			 *           ],
			 *           "placements": {
			 *             "facebook": [
			 *               "feed",
			 *               "story"
			 *             ],
			 *             "instagram": [
			 *               "reels"
			 *             ],
			 *             "messenger": [
			 *               "messenger_home"
			 *             ]
			 *           },
			 *           "placementType": "manual"
			 *         },
			 *         "unpublishedChanges": false,
			 *         "createdAt": "2026-06-17T06:31:27.129Z",
			 *         "updatedAt": "2026-08-19T11:42:35.835Z",
			 *         "ads": [
			 *           {
			 *             "id": "6a323f3f4454921db1498ce1",
			 *             "name": "Ad 1",
			 *             "campaignId": "6a323f3e4454921db1498ccf",
			 *             "adsetId": "6a323f3f4454921db1498cd8",
			 *             "fbAdId": "120250378908850122",
			 *             "publishingStatus": "PUBLISHED",
			 *             "fbError": null,
			 *             "mediaType": "SINGLE",
			 *             "cta": "GET_OFFER",
			 *             "multiAdvertiserAds": true,
			 *             "primaryTexts": [
			 *               {
			 *                 "text": "Book a free demo",
			 *                 "_id": "6a3245204454921db1499735"
			 *               }
			 *             ],
			 *             "headlines": [
			 *               {
			 *                 "text": "Book a free demo",
			 *                 "_id": "6a3245204454921db1499735"
			 *               }
			 *             ],
			 *             "descriptions": [
			 *               {
			 *                 "text": "Book a free demo",
			 *                 "_id": "6a3245204454921db1499735"
			 *               }
			 *             ],
			 *             "primaryText": "Get an instant estimate",
			 *             "headline": "Free home valuation",
			 *             "description": "Fast and hassle-free",
			 *             "media": [
			 *               {
			 *                 "type": "image",
			 *                 "src": "https://staging.files.leadconnectorhq.com/file/abc/def.jpeg",
			 *                 "name": "creative.jpeg",
			 *                 "_id": "6a859661867e604d24f4d73d"
			 *               }
			 *             ],
			 *             "destinationFormId": "36267736432839880",
			 *             "destinationLink": null,
			 *             "unpublishedChanges": false,
			 *             "createdAt": "2026-06-17T06:31:27.661Z",
			 *             "updatedAt": "2026-08-19T11:45:39.340Z"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			adsets: components['schemas']['FacebookAdsetWithAdsDTO'][]
			/**
			 * @description Created at
			 * @example 2026-06-17T06:31:26.599Z
			 */
			createdAt: string
			/**
			 * @description Ad account the campaign belongs to
			 * @example act_357046700569338
			 */
			fbAdAccountId: string
			/**
			 * @description Facebook campaign id, set once published
			 * @example 120250378905720122
			 */
			fbCampaignId?: string
			/**
			 * @description Despite the name this is not always an error. Reads return `null` when there is nothing to report and the upsert returns `""`, but pausing an ad set or an ad overwrites it with an informational notice — `One or more adsets are paused` or `One or more ads are paused` — which the matching resume clears back to `null`. Treat it as a status line, not a failure signal.
			 * @example null
			 */
			fbError?: string | null
			/**
			 * @description Campaign identifier
			 * @example 6a323f3e4454921db1498ccf
			 */
			id: string
			/**
			 * @description Location identifier
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Ancillary campaign metadata
			 * @example {
			 *       "evaluate": "{\"opportunityScore\":25,\"band\":\"Low\",\"categories\":[],\"fixItems\":[],\"sacCompliance\":{\"applicable\":false}}"
			 *     }
			 */
			meta?: components['schemas']['FacebookCampaignMetaDTO']
			/**
			 * @description Campaign name
			 * @example Spring promotion
			 */
			name: string
			/**
			 * @description Campaign objective
			 * @example OUTCOME_LEADS
			 */
			objective: string
			/**
			 * @description Publishing status of the campaign itself. Independent of its children — pausing one ad set leaves the campaign `PUBLISHED`.
			 * @example DRAFT
			 * @enum {string}
			 */
			publishingStatus:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHING'
				| 'PUBLISHED'
				| 'PAUSED'
				| 'IN_REVIEW'
				| 'WITH_ISSUES'
				| 'REJECTED'
				| 'ARCHIVED'
				| 'FAILED'
			/**
			 * @description Where the campaign was created from
			 * @example AD_MANAGER
			 */
			source: string
			/**
			 * @description Special ad categories declared for the campaign
			 * @example [
			 *       "NONE"
			 *     ]
			 */
			specialAdCategories: string[]
			/**
			 * @description Whether the campaign has edits not yet published
			 * @example false
			 */
			unpublishedChanges?: boolean
			/**
			 * @description Updated at
			 * @example 2026-08-19T11:45:39.340Z
			 */
			updatedAt: string
		}
		FacebookConversationFormDTO: {
			/**
			 * @description Creation time, ISO-8601
			 * @example 2026-08-17T14:50:24.444Z
			 */
			createdAt: string
			/**
			 * @description Conversation form id
			 * @example 6a831fb01aa9a84ff992aefc
			 */
			id: string
			/**
			 * @description Owning location
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Form name
			 * @example Untitled form 17 Aug 26, 08:20 PM
			 */
			name: string
			/**
			 * @description Prompt and canned-reply pairs
			 * @example [
			 *       {
			 *         "question": "Your question",
			 *         "response": "Click the link below to view the product page.",
			 *         "_id": "6a831fb01aa9a84ff992aefd"
			 *       }
			 *     ]
			 */
			questions: components['schemas']['FacebookConversationFormQuestionDTO'][]
			/**
			 * @description Opening message shown when the conversation starts
			 * @example Hi there! Please let us know how we can help you.
			 */
			text: string
			/**
			 * @description Last modification time, ISO-8601
			 * @example 2026-08-17T14:50:24.444Z
			 */
			updatedAt: string
		}
		FacebookConversationFormQuestionDTO: {
			/**
			 * @description Mongo subdocument id. Internal — do not depend on it.
			 * @example 6a831fb01aa9a84ff992aefd
			 */
			_id?: string
			/**
			 * @description Prompt offered to the user as a tappable reply
			 * @example Your question
			 */
			question: string
			/**
			 * @description Canned answer sent when the prompt is chosen. Omitted entirely on some records and an empty string on others, so treat missing and blank as the same thing.
			 * @example Click the link below to view the product page.
			 */
			response?: string
		}
		FacebookConversionPixelDTO: {
			/**
			 * @description Creation time in the Facebook timestamp format, not ISO-8601
			 * @example 2024-03-21T05:29:10+0000
			 */
			createdAt?: string
			/**
			 * @description Whether this pixel is wired to CRM lead events. `type` is derived from this flag alone, so the two fields never disagree — they are the same signal in two spellings.
			 * @example true
			 */
			fbIsCrmPixel?: boolean
			/**
			 * @description Ready-to-embed Meta base-code snippet, returned as a raw HTML string containing `<script>` and `<noscript>` tags. It is generated by Meta for embedding as-is; do not render it as page content.
			 * @example <!-- Facebook Pixel Code -->
			 *     <script>...fbq('init', '2107520276278738');...</script>
			 *     <!-- End Facebook Pixel Code -->
			 */
			fbPixelCode?: string
			/**
			 * @description Meta pixel id
			 * @example 2107520276278738
			 */
			fbPixelId?: string
			/**
			 * @description Pixel (dataset) name as set in Meta
			 * @example AdPublishing - Staging's Pixel
			 */
			name?: string
			/**
			 * @description Derived from `fbIsCrmPixel`: `LEAD_EVENT` when true, `FUNNEL_EVENT` when false.
			 * @example LEAD_EVENT
			 * @enum {string}
			 */
			type?: 'LEAD_EVENT' | 'FUNNEL_EVENT'
		}
		FacebookConversionPixelListDTO: {
			/**
			 * @description Every pixel on the ad account
			 * @example [
			 *       {
			 *         "name": "AdPublishing - Staging's Pixel",
			 *         "fbPixelId": "2107520276278738",
			 *         "fbIsCrmPixel": true,
			 *         "type": "LEAD_EVENT",
			 *         "fbPixelCode": "<!-- Facebook Pixel Code -->\n<script>...fbq('init', '2107520276278738');...</script>\n<!-- End Facebook Pixel Code -->",
			 *         "createdAt": "2024-03-21T05:29:10+0000"
			 *       }
			 *     ]
			 */
			items: components['schemas']['FacebookConversionPixelDTO'][]
			/**
			 * @description Number of entries in `items`
			 * @example 48
			 */
			total: number
		}
		FacebookCreatedConversationFormDTO: {
			/**
			 * @description Mongo document version key, leaked by this branch only. Not part of the contract.
			 * @example 0
			 */
			__v?: number
			/**
			 * @description Conversation form id. Note `_id`, not the `id` the listing endpoint returns for the same record.
			 * @example 6a8666ec867e604d24f5a49b
			 */
			_id: string
			/**
			 * @description Creation time, ISO-8601
			 * @example 2026-08-20T02:31:08.055Z
			 */
			createdAt: string
			/**
			 * @description Owning location
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Form name
			 * @example Untitled form 20 Aug 26, 08:00 AM
			 */
			name: string
			/**
			 * @description Prompt and canned-reply pairs as stored
			 * @example [
			 *       {
			 *         "question": "Your question",
			 *         "response": "Click the link below to view the product page.",
			 *         "_id": "6a831fb01aa9a84ff992aefd"
			 *       }
			 *     ]
			 */
			questions: components['schemas']['FacebookConversationFormQuestionDTO'][]
			/**
			 * @description Opening message
			 * @example Hi there! Please let us know how we can help you.
			 */
			text: string
			/**
			 * @description Last modification time, ISO-8601
			 * @example 2026-08-20T02:31:08.055Z
			 */
			updatedAt: string
		}
		FacebookCreatedDraftLeadFormDTO: {
			/**
			 * @description Creation time, ISO-8601
			 * @example 2026-08-20T02:28:49.477Z
			 */
			createdAt: string
			/**
			 * @description Custom disclaimer block
			 * @example {
			 *       "title": "Terms and conditions",
			 *       "body": "By submitting you agree to our terms.",
			 *       "checkboxes": [
			 *         {
			 *           "key": "consent_marketing",
			 *           "text": "I agree to receive marketing emails",
			 *           "isRequired": true
			 *         }
			 *       ]
			 *     }
			 */
			customDisclaimer?: components['schemas']['FacebookDraftLeadFormDisclaimerDTO']
			/**
			 * @description Intro card
			 * @example {
			 *       "title": "Hi there, good to see you here!",
			 *       "style": "LIST_STYLE",
			 *       "content": [
			 *         "Ready to learn more? Just a few quick details in the form below."
			 *       ],
			 *       "_id": "6a7d9fa9d4e1daea36a9585f"
			 *     }
			 */
			greetingCard?: components['schemas']['FacebookDraftLeadFormGreetingCardDTO']
			/**
			 * @description Draft id, unprefixed. The listing endpoint reports this same draft as `draft_<id>`.
			 * @example 6a866661867e604d24f5a21c
			 */
			id: string
			/**
			 * @description Always true on this branch
			 * @example true
			 */
			isDraft: boolean
			/**
			 * @description Form locale, upper-cased as stored
			 * @example EN_US
			 */
			locale: string
			/**
			 * @description Owning location
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Form name
			 * @example Untitled form 20 Aug 26, 07:57 AM
			 */
			name: string
			/**
			 * @description Page the draft will publish to
			 * @example 196684453527082
			 */
			pageId: string
			/**
			 * @description Privacy policy URL
			 * @example https://www.privacypolicy.com
			 */
			privacyPolicyLink?: string
			/**
			 * @description Privacy policy link text
			 * @example Link text
			 */
			privacyPolicyText?: string
			/**
			 * @description Headline above the questions
			 * @example We'll use your information to send you our weekly newsletters.
			 */
			questionPageHeadline?: string
			/**
			 * @description Questions as stored. Each carries a Mongo `_id`, and so does every entry in its `options`.
			 * @example [
			 *       {
			 *         "key": "full_name",
			 *         "type": "FULL_NAME",
			 *         "label": "What is your name?",
			 *         "options": [
			 *           {
			 *             "key": "Option 1",
			 *             "value": "Option 1"
			 *           }
			 *         ],
			 *         "_id": "6a7d9fa9d4e1daea36a95860"
			 *       }
			 *     ]
			 */
			questions?: components['schemas']['FacebookDraftLeadFormQuestionDTO'][]
			/**
			 * @description Confirmation screen
			 * @example {
			 *       "title": "Thank you, you are all set!",
			 *       "body": "You can visit our website or call us.",
			 *       "buttonText": "View website",
			 *       "buttonType": "VIEW_WEBSITE",
			 *       "buttonLink": "",
			 *       "businessPhone": "5551234567",
			 *       "countryCode": "+1"
			 *     }
			 */
			thankYouPage?: components['schemas']['FacebookDraftLeadFormThankYouPageDTO']
			/**
			 * @description Lead form objective
			 * @example MORE_VOLUME
			 * @enum {string}
			 */
			type?: 'MORE_VOLUME' | 'HIGHER_INTENT'
			/**
			 * @description Last modification time, ISO-8601. Equal to `createdAt` on a fresh draft.
			 * @example 2026-08-20T02:28:49.477Z
			 */
			updatedAt: string
		}
		FacebookCreatedLeadFormDTO: {
			/**
			 * @description Creation time in the Facebook timestamp format, not the ISO-8601 a draft returns
			 * @example 2026-08-20T02:29:14+0000
			 */
			createdTime: string
			/**
			 * @description Facebook lead form id
			 * @example 1058780283190888
			 */
			id: string
			/**
			 * @description Locale, lower-cased by Meta. The draft stored it upper-cased.
			 * @example en_US
			 */
			locale: string
			/**
			 * @description Form name
			 * @example Untitled form 20 Aug 26, 07:57 AM
			 */
			name: string
			/**
			 * @description Questions as Meta stored them, each with a Facebook question id and a resolved label
			 * @example [
			 *       {
			 *         "id": "1751700749315902",
			 *         "key": "full_name",
			 *         "label": "What is your name?",
			 *         "type": "CUSTOM",
			 *         "options": [
			 *           {
			 *             "key": "Option 1",
			 *             "value": "Option 1"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			questions: components['schemas']['FacebookPublishedLeadFormQuestionDTO'][]
			/**
			 * @description Form status on creation
			 * @example ACTIVE
			 */
			status: string
		}
		FacebookCreateIntegrationResponseDTO: {
			/**
			 * @description Created at
			 * @example 2025-09-02T12:55:51.522Z
			 */
			createdAt: string
			/**
			 * @description Connected ad account id
			 * @example act_357046700569338
			 */
			fbAdAccountId?: string
			/**
			 * @description Page used by default when publishing
			 * @example 1180808591782587
			 */
			fbDefaultPageId?: string
			/**
			 * @description Integration identifier
			 * @example 68b6e9577058423e35c3c358
			 */
			id: string
			/**
			 * @description Location identifier
			 * @example g8EFf47NY6PxodNBEHzP
			 */
			locationId: string
			/**
			 * @description Pages linked to the integration, each with its access token
			 * @example [
			 *       {
			 *         "id": "196684453527082",
			 *         "name": "Acme Restaurant",
			 *         "accessToken": "<page-access-token>",
			 *         "createdOn": "2026-08-14T07:54:16.206Z",
			 *         "_id": "6a82addf630fffe07b9bedd7"
			 *       }
			 *     ]
			 */
			pages: components['schemas']['FacebookIntegrationPageDTO'][]
			/**
			 * @description How the location pays for ads
			 * @example connect_your_bm
			 * @enum {string}
			 */
			pricingModel: 'done_for_you' | 'connect_your_bm'
			/**
			 * @description Connection state
			 * @example connected
			 * @enum {string}
			 */
			status: 'connected' | 'expired' | 'disconnected'
			/**
			 * @description Reasons the location previously unsubscribed. Empty array when none.
			 * @example []
			 */
			unSubscriptionReasons: string[]
			/**
			 * @description Updated at
			 * @example 2026-08-19T12:03:39.896Z
			 */
			updatedAt: string
			/**
			 * @description Live user access token for the connected Facebook user. Treat as a credential.
			 * @example <user-access-token>
			 */
			userAccessToken: string
		}
		FacebookCustomAudienceDetailDTO: {
			/**
			 * @description Lower bound of the audience size. Facebook floors small audiences — `1000` and `20` are placeholders, not counts.
			 * @example 19900000
			 */
			approximateCountLowerBound?: number
			/**
			 * @description Upper bound of the audience size
			 * @example 23400000
			 */
			approximateCountUpperBound?: number
			/**
			 * @description How the member list was supplied. Present on customer-list audiences.
			 * @example USER_PROVIDED_ONLY
			 */
			customerFileSource?: string
			/**
			 * @description Where the audience gets its members from
			 * @example {
			 *       "type": "EVENT_BASED",
			 *       "subType": "WEB_PIXEL_HITS",
			 *       "creationParams": "[]"
			 *     }
			 */
			dataSource?: components['schemas']['FacebookAudienceDataSourceDTO']
			/**
			 * @description Whether the audience can be used in a campaign right now
			 * @example {
			 *       "code": 200,
			 *       "description": "This audience is ready for use."
			 *     }
			 */
			deliveryStatus?: components['schemas']['FacebookAudienceStatusDTO']
			/**
			 * @description Audience description. Empty string when not set.
			 * @example
			 */
			description?: string
			/**
			 * @description Local sourcing metadata. Added by this service only for user-provided customer lists that have a matching local record; absent otherwise.
			 * @example {
			 *       "_id": "6a8668d9867e604d24f5a628",
			 *       "locationId": "fRMewNQIxSyZ5R4nQyit",
			 *       "audienceId": "120250393519390122",
			 *       "type": "SMARTLIST",
			 *       "dynamic": true,
			 *       "sourceName": "contacts.csv",
			 *       "smartLists": [
			 *         {
			 *           "id": "Rd2L2sxaVc1hCQMDKfNm",
			 *           "name": "3 months ago"
			 *         }
			 *       ],
			 *       "createdAt": "2026-08-20T02:39:21.290Z",
			 *       "updatedAt": "2026-08-20T02:39:21.290Z",
			 *       "__v": 0
			 *     }
			 */
			extras?: components['schemas']['FacebookCustomAudienceExtrasDTO']
			/**
			 * @description Audience id
			 * @example 120250373909070122
			 */
			id?: string
			/**
			 * @description Ids of lookalikes derived from this audience
			 * @example [
			 *       "120250373909070122",
			 *       "120250393519390122"
			 *     ]
			 */
			lookalikeAudienceIds?: string[]
			/**
			 * @description Seed and ratio settings for a lookalike audience, passed through from Meta
			 * @example {
			 *       "type": "similarity",
			 *       "ratio": 0.01,
			 *       "country": "US",
			 *       "origin": [
			 *         {
			 *           "id": "120250373909070122",
			 *           "name": "Website visitors"
			 *         }
			 *       ]
			 *     }
			 */
			lookalikeSpec?: {
				[key: string]: unknown
			}
			/**
			 * @description Audience name
			 * @example Website Visitors - Last 30 Days
			 */
			name?: string
			/**
			 * @description Whether Facebook is still building or refreshing the audience
			 * @example {
			 *       "code": 200,
			 *       "description": "This audience is ready for use."
			 *     }
			 */
			operationStatus?: components['schemas']['FacebookAudienceStatusDTO']
			/**
			 * @description Pixel backing a website audience
			 * @example 2107520276278738
			 */
			pixelId?: string
			/**
			 * @description How long a member stays in the audience. `0` means members never expire.
			 * @example 0
			 */
			retentionDays?: number
			/**
			 * @description Matching rule for a website audience, as Meta returns it. Structure varies with the rule and is passed through unchanged.
			 * @example {
			 *       "inclusions": {
			 *         "operator": "or",
			 *         "rules": [
			 *           {
			 *             "event_sources": [
			 *               {
			 *                 "type": "pixel",
			 *                 "id": "2107520276278738"
			 *               }
			 *             ],
			 *             "retention_seconds": 2592000,
			 *             "filter": {
			 *               "operator": "and",
			 *               "filters": [
			 *                 {
			 *                   "field": "url",
			 *                   "operator": "i_contains",
			 *                   "value": "/pricing"
			 *                 }
			 *               ]
			 *             }
			 *           }
			 *         ]
			 *       }
			 *     }
			 */
			rule?: {
				[key: string]: unknown
			}
			/**
			 * @description How the audience was built. `LOOKALIKE` for lookalikes; `CUSTOM`, `ENGAGEMENT`, `WEBSITE`, and `LEAD` for the rest.
			 * @example ENGAGEMENT
			 */
			subtype?: string
			/**
			 * @description Creation time as a Unix timestamp in seconds, not milliseconds and not ISO-8601.
			 * @example 1787123977
			 */
			timeCreated?: number
			/**
			 * @description Last update time as a Unix timestamp in seconds. Equals `timeCreated` when never edited.
			 * @example 1787123977
			 */
			timeUpdated?: number
		}
		FacebookCustomAudienceDTO: {
			/**
			 * @description Lower bound of the audience size. Facebook floors small audiences — `1000` and `20` are placeholders, not counts.
			 * @example 19900000
			 */
			approximateCountLowerBound?: number
			/**
			 * @description Upper bound of the audience size
			 * @example 23400000
			 */
			approximateCountUpperBound?: number
			/**
			 * @description Where the audience gets its members from
			 * @example {
			 *       "type": "EVENT_BASED",
			 *       "subType": "WEB_PIXEL_HITS",
			 *       "creationParams": "[]"
			 *     }
			 */
			dataSource?: components['schemas']['FacebookAudienceDataSourceDTO']
			/**
			 * @description Whether the audience can be used in a campaign right now
			 * @example {
			 *       "code": 200,
			 *       "description": "This audience is ready for use."
			 *     }
			 */
			deliveryStatus?: components['schemas']['FacebookAudienceStatusDTO']
			/**
			 * @description Audience description. Empty string when not set.
			 * @example
			 */
			description?: string
			/**
			 * @description Audience id
			 * @example 120250373909070122
			 */
			id?: string
			/**
			 * @description Audience name
			 * @example Website Visitors - Last 30 Days
			 */
			name?: string
			/**
			 * @description Whether Facebook is still building or refreshing the audience
			 * @example {
			 *       "code": 200,
			 *       "description": "This audience is ready for use."
			 *     }
			 */
			operationStatus?: components['schemas']['FacebookAudienceStatusDTO']
			/**
			 * @description How the audience was built. `LOOKALIKE` for lookalikes; `CUSTOM`, `ENGAGEMENT`, `WEBSITE`, and `LEAD` for the rest.
			 * @example ENGAGEMENT
			 */
			subtype?: string
			/**
			 * @description Creation time as a Unix timestamp in seconds, not milliseconds and not ISO-8601.
			 * @example 1787123977
			 */
			timeCreated?: number
			/**
			 * @description Last update time as a Unix timestamp in seconds. Equals `timeCreated` when never edited.
			 * @example 1787123977
			 */
			timeUpdated?: number
		}
		FacebookCustomAudienceExtrasDTO: {
			/**
			 * @description Mongo version key. Internal — not part of the contract.
			 * @example 0
			 */
			__v?: number
			/**
			 * @description Mongo id of the local record. Internal.
			 * @example 6a8668d9867e604d24f5a628
			 */
			_id: string
			/**
			 * @description Meta audience id this record describes
			 * @example 120250393519390122
			 */
			audienceId: string
			/**
			 * @description Creation time, ISO-8601
			 * @example 2026-08-20T02:39:21.290Z
			 */
			createdAt?: string
			/**
			 * @description Whether membership re-syncs as the smart list changes, rather than being a one-off snapshot
			 * @example true
			 */
			dynamic?: boolean
			/**
			 * @description Owning location
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Smart lists feeding the audience. Present for `SMARTLIST` sources.
			 * @example [
			 *       {
			 *         "id": "Rd2L2sxaVc1hCQMDKfNm",
			 *         "name": "3 months ago"
			 *       }
			 *     ]
			 */
			smartLists?: components['schemas']['FacebookAudienceSmartListDTO'][]
			/**
			 * @description Display name of the source, used for CSV uploads
			 * @example contacts.csv
			 */
			sourceName?: string
			/**
			 * @description Where the membership came from
			 * @example SMARTLIST
			 * @enum {string}
			 */
			type: 'CSV' | 'SMARTLIST'
			/**
			 * @description Last modification time, ISO-8601
			 * @example 2026-08-20T02:39:21.290Z
			 */
			updatedAt?: string
		}
		FacebookDraftLeadFormDetailDTO: {
			/**
			 * @description Mongo document version key. Internal — not part of the contract.
			 * @example 0
			 */
			__v?: number
			/**
			 * @description Draft id, unprefixed and under `_id`. The listing endpoint reports the same draft as `id: draft_<id>`.
			 * @example 6a7d9fa9d4e1daea36a9585e
			 */
			_id: string
			/**
			 * @description Creation time, ISO-8601
			 * @example 2026-08-13T10:42:49.397Z
			 */
			createdAt?: string
			/**
			 * @description Custom disclaimer block
			 * @example {
			 *       "title": "Terms and conditions",
			 *       "body": "By submitting you agree to our terms.",
			 *       "checkboxes": [
			 *         {
			 *           "key": "consent_marketing",
			 *           "text": "I agree to receive marketing emails",
			 *           "isRequired": true
			 *         }
			 *       ]
			 *     }
			 */
			customDisclaimer?: components['schemas']['FacebookDraftLeadFormDisclaimerDTO']
			/**
			 * @description Intro card
			 * @example {
			 *       "title": "Hi there, good to see you here!",
			 *       "style": "LIST_STYLE",
			 *       "content": [
			 *         "Ready to learn more? Just a few quick details in the form below."
			 *       ],
			 *       "_id": "6a7d9fa9d4e1daea36a9585f"
			 *     }
			 */
			greetingCard?: components['schemas']['FacebookDraftLeadFormGreetingCardDTO']
			/**
			 * @description Form locale, upper-cased as stored
			 * @example EN_US
			 */
			locale?: string
			/**
			 * @description Owning location
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Form name
			 * @example Public API test draft
			 */
			name: string
			/**
			 * @description Page the draft will publish to
			 * @example 196684453527082
			 */
			pageId: string
			/**
			 * @description Privacy policy URL
			 * @example
			 */
			privacyPolicyLink?: string
			/**
			 * @description Privacy policy link text
			 * @example
			 */
			privacyPolicyText?: string
			/**
			 * @description Headline above the questions
			 * @example We'll use your information to send you our weekly newsletters.
			 */
			questionPageHeadline?: string
			/**
			 * @description Questions as stored
			 * @example [
			 *       {
			 *         "key": "full_name",
			 *         "type": "FULL_NAME",
			 *         "label": "What is your name?",
			 *         "options": [
			 *           {
			 *             "key": "Option 1",
			 *             "value": "Option 1"
			 *           }
			 *         ],
			 *         "_id": "6a7d9fa9d4e1daea36a95860"
			 *       }
			 *     ]
			 */
			questions?: components['schemas']['FacebookDraftLeadFormQuestionDTO'][]
			/**
			 * @description Confirmation screen as stored locally
			 * @example {
			 *       "title": "Thank you, you are all set!",
			 *       "body": "You can visit our website or call us.",
			 *       "buttonText": "View website",
			 *       "buttonType": "VIEW_WEBSITE",
			 *       "buttonLink": "",
			 *       "businessPhone": "5551234567",
			 *       "countryCode": "+1"
			 *     }
			 */
			thankYouPage?: components['schemas']['FacebookDraftLeadFormThankYouPageDTO']
			/**
			 * @description Lead form objective
			 * @example MORE_VOLUME
			 * @enum {string}
			 */
			type?: 'MORE_VOLUME' | 'HIGHER_INTENT'
			/**
			 * @description Last modification time, ISO-8601
			 * @example 2026-08-13T10:42:49.397Z
			 */
			updatedAt?: string
		}
		FacebookDraftLeadFormDisclaimerCheckboxDTO: {
			/**
			 * @description Whether the user must tick this box to submit
			 * @example true
			 */
			isRequired: boolean
			/**
			 * @description Checkbox key
			 * @example consent_marketing
			 */
			key: string
			/**
			 * @description Checkbox text
			 * @example I agree to receive marketing emails
			 */
			text: string
		}
		FacebookDraftLeadFormDisclaimerDTO: {
			/**
			 * @description Disclaimer body copy
			 * @example By submitting you agree to our terms.
			 */
			body: string
			/**
			 * @description Consent checkboxes shown under the disclaimer
			 * @example [
			 *       {
			 *         "key": "consent_marketing",
			 *         "text": "I agree to receive marketing emails",
			 *         "isRequired": true
			 *       }
			 *     ]
			 */
			checkboxes?: components['schemas']['FacebookDraftLeadFormDisclaimerCheckboxDTO'][]
			/**
			 * @description Disclaimer heading
			 * @example Terms and conditions
			 */
			title: string
		}
		FacebookDraftLeadFormDTO: {
			/**
			 * @description Creation time in ISO-8601 with milliseconds. Published forms use the Facebook timestamp format.
			 * @example 2026-08-13T10:42:49.397Z
			 */
			createdTime?: string
			/**
			 * @description Optional custom disclaimer block
			 * @example {
			 *       "title": "Terms and conditions",
			 *       "body": "By submitting you agree to our terms.",
			 *       "checkboxes": [
			 *         {
			 *           "key": "consent_marketing",
			 *           "text": "I agree to receive marketing emails",
			 *           "isRequired": true
			 *         }
			 *       ]
			 *     }
			 */
			customDisclaimer?: components['schemas']['FacebookDraftLeadFormDisclaimerDTO']
			/**
			 * @description Intro card shown before the questions
			 * @example {
			 *       "title": "Hi there, good to see you here!",
			 *       "style": "LIST_STYLE",
			 *       "content": [
			 *         "Ready to learn more? Just a few quick details in the form below."
			 *       ],
			 *       "_id": "6a7d9fa9d4e1daea36a9585f"
			 *     }
			 */
			greetingCard?: components['schemas']['FacebookDraftLeadFormGreetingCardDTO']
			/**
			 * @description Draft id, always prefixed to distinguish it from a Facebook form id
			 * @example draft_6a7d9fa9d4e1daea36a9585e
			 */
			id?: string
			/**
			 * @description Always true — this is what marks the entry as an unpublished draft
			 * @example true
			 */
			isDraft?: boolean
			/**
			 * @description Form locale, upper-cased. Published forms report the same value lower-cased (`en_US`).
			 * @example EN_US
			 */
			locale?: string
			/**
			 * @description Location the draft belongs to
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId?: string
			/**
			 * @description Form name
			 * @example Public API test draft
			 */
			name?: string
			/**
			 * @description Page the draft will be published to
			 * @example 196684453527082
			 */
			pageId?: string
			/**
			 * @description Privacy policy URL. Empty string when not set.
			 * @example
			 */
			privacyPolicyLink?: string
			/**
			 * @description Privacy policy link text. Empty string when not set.
			 * @example
			 */
			privacyPolicyText?: string
			/**
			 * @description Headline above the questions
			 * @example We'll use your information to send you our weekly newsletters.
			 */
			questionPageHeadline?: string
			/**
			 * @description Questions on the form
			 * @example [
			 *       {
			 *         "key": "full_name",
			 *         "type": "FULL_NAME",
			 *         "label": "What is your name?",
			 *         "options": [
			 *           {
			 *             "key": "Option 1",
			 *             "value": "Option 1"
			 *           }
			 *         ],
			 *         "_id": "6a7d9fa9d4e1daea36a95860"
			 *       }
			 *     ]
			 */
			questions?: components['schemas']['FacebookDraftLeadFormQuestionDTO'][]
			/**
			 * @description Confirmation screen shown after submit
			 * @example {
			 *       "title": "Thank you, you are all set!",
			 *       "body": "You can visit our website or call us.",
			 *       "buttonText": "View website",
			 *       "buttonType": "VIEW_WEBSITE",
			 *       "buttonLink": "",
			 *       "businessPhone": "5551234567",
			 *       "countryCode": "+1"
			 *     }
			 */
			thankYouPage?: components['schemas']['FacebookDraftLeadFormThankYouPageDTO']
			/**
			 * @description Lead form objective
			 * @example MORE_VOLUME
			 * @enum {string}
			 */
			type?: 'MORE_VOLUME' | 'HIGHER_INTENT'
		}
		FacebookDraftLeadFormGreetingCardDTO: {
			/**
			 * @description Mongo subdocument id. Internal — do not depend on it.
			 * @example 6a7d9fa9d4e1daea36a9585f
			 */
			_id?: string
			/**
			 * @description Body lines. Rendered as a paragraph or as bullets depending on `style`.
			 * @example [
			 *       "Ready to learn more? Just a few quick details in the form below."
			 *     ]
			 */
			content: string[]
			/**
			 * @description Layout of the greeting body
			 * @example LIST_STYLE
			 * @enum {string}
			 */
			style: 'LIST_STYLE' | 'PARAGRAPH_STYLE'
			/**
			 * @description Greeting headline
			 * @example Hi there, good to see you here!
			 */
			title: string
		}
		FacebookDraftLeadFormQuestionDTO: {
			/**
			 * @description Mongo subdocument id. Internal — do not depend on it.
			 * @example 6a7d9fa9d4e1daea36a95860
			 */
			_id?: string
			/**
			 * @description Field key the answer will be delivered under
			 * @example full_name
			 */
			key: string
			/**
			 * @description Question text. Absent on prefilled questions that have not been given a custom label.
			 * @example What is your name?
			 */
			label?: string
			/**
			 * @description Choices. Always present on a draft, empty for anything that is not multiple choice.
			 * @example [
			 *       {
			 *         "key": "Option 1",
			 *         "value": "Option 1"
			 *       }
			 *     ]
			 */
			options: components['schemas']['FacebookLeadFormQuestionOptionDTO'][]
			/**
			 * @description Question type
			 * @example FULL_NAME
			 */
			type: string
		}
		FacebookDraftLeadFormThankYouPageDTO: {
			/**
			 * @description Thank-you body copy
			 * @example You can visit our website or call us.
			 */
			body: string
			/**
			 * @description Phone number dialled by a CALL_BUSINESS button
			 * @example 5551234567
			 */
			businessPhone?: string
			/**
			 * @description Destination URL. Empty string when the button does not link out.
			 * @example
			 */
			buttonLink?: string
			/**
			 * @description Call-to-action button label
			 * @example View website
			 */
			buttonText: string
			/**
			 * @description Button action. `VIEW_WEBSITE` and `DOWNLOAD` use `buttonLink`; `CALL_BUSINESS` uses the phone number.
			 * @example VIEW_WEBSITE
			 * @enum {string}
			 */
			buttonType: 'VIEW_WEBSITE' | 'CALL_BUSINESS' | 'DOWNLOAD'
			/**
			 * @description Country code for `businessPhone`
			 * @example +1
			 */
			countryCode?: string
			/**
			 * @description Thank-you headline
			 * @example Thank you, you are all set!
			 */
			title: string
		}
		FacebookEntityAdDTO: {
			/**
			 * @description Ad account the ad belongs to
			 * @example act_357046700569338
			 */
			adAccountId: string
			/**
			 * @description Meta ad id. Note the key is `adId`, not `id`.
			 * @example 120222443178700122
			 */
			adId: string
			/**
			 * @description Location the lookup was scoped to
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Ad name
			 * @example Jenni prod ad  5 ad
			 */
			name: string
			/**
			 * @description Configured status on the ad. Delivery state is not reported here — no `effectiveStatus` is fetched for ads.
			 * @example PAUSED
			 */
			status: string
		}
		FacebookEntityAdsetDTO: {
			/**
			 * @description Ad account the ad set belongs to
			 * @example act_357046700569338
			 */
			adAccountId: string
			/**
			 * @description Meta ad set id. Note the key is `adSetId`, not `id`.
			 * @example 120222443174530122
			 */
			adSetId: string
			/**
			 * @description Status Meta delivers under, including inheritance. `CAMPAIGN_PAUSED` means the parent campaign is paused rather than this ad set.
			 * @example CAMPAIGN_PAUSED
			 */
			effectiveStatus: string
			/**
			 * @description Location the lookup was scoped to
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Ad set name
			 * @example Jenni prod ad  5 adset
			 */
			name: string
		}
		FacebookEntityAdsetsResponseDTO: {
			/**
			 * @description Ad sets under the requested campaign
			 * @example [
			 *       {
			 *         "adSetId": "120222443174530122",
			 *         "name": "Jenni prod ad  5 adset",
			 *         "effectiveStatus": "CAMPAIGN_PAUSED",
			 *         "adAccountId": "act_357046700569338",
			 *         "locationId": "fRMewNQIxSyZ5R4nQyit"
			 *       }
			 *     ]
			 */
			data: components['schemas']['FacebookEntityAdsetDTO'][]
		}
		FacebookEntityAdsResponseDTO: {
			/**
			 * @description Ads under the requested ad set or campaign
			 * @example [
			 *       {
			 *         "adId": "120222443178700122",
			 *         "name": "Jenni prod ad  5 ad",
			 *         "status": "PAUSED",
			 *         "adAccountId": "act_357046700569338",
			 *         "locationId": "fRMewNQIxSyZ5R4nQyit"
			 *       }
			 *     ]
			 */
			data: components['schemas']['FacebookEntityAdDTO'][]
			/**
			 * @description Cursor for the next page. Present only when paging by `campaignId`; absent when `adSetId` was given.
			 * @example QVFIUlpB...
			 */
			next?: string
		}
		FacebookEntityCampaignDTO: {
			/**
			 * @description Ad account the campaign belongs to
			 * @example act_357046700569338
			 */
			adAccountId: string
			/**
			 * @description Meta campaign id. Note the key is `campaignId`, not `id`.
			 * @example 120250392416560122
			 */
			campaignId: string
			/**
			 * @description Status Meta actually delivers under. Equals `status` at campaign level, since a campaign has no parent to inherit from.
			 * @example ACTIVE
			 */
			effectiveStatus: string
			/**
			 * @description Location the lookup was scoped to
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Campaign name
			 * @example AutomationTest718084
			 */
			name: string
			/**
			 * @description Configured status on the campaign
			 * @example ACTIVE
			 */
			status: string
		}
		FacebookEntityCampaignsResponseDTO: {
			/**
			 * @description Campaigns, shaped by the requested `type`
			 * @example [
			 *       {
			 *         "campaignId": "120250392416560122",
			 *         "name": "AutomationTest718084",
			 *         "status": "ACTIVE",
			 *         "effectiveStatus": "ACTIVE",
			 *         "adAccountId": "act_357046700569338",
			 *         "locationId": "fRMewNQIxSyZ5R4nQyit"
			 *       }
			 *     ]
			 */
			data: (
				| components['schemas']['FacebookEntityCampaignDTO']
				| components['schemas']['FacebookAdManagerEntityCampaignDTO']
			)[]
			/**
			 * @description Cursor for the next page, to be passed back as `next`. Present only on the `INTEGRATION` branch, and absent once the last page is reached.
			 * @example QVFIVFdHQTJVV1Vod3hVZAlRDLUpSM19HVjVScGNDMXozTU5RVkk1NWt6MnNISmZAtMVpMcVU5dVYwRU00R0xfVTh5c3AZD
			 */
			next?: string
		}
		FacebookGeoLocationDTO: {
			/**
			 * @description Geocoded coordinates, stored for address-based targeting and echoed back on reads
			 * @example {
			 *       "location": {
			 *         "lat": 20.593684,
			 *         "lng": 78.96288
			 *       },
			 *       "locationType": "APPROXIMATE"
			 *     }
			 */
			geometry?: components['schemas']['FacebookGeoLocationGeometryDTO']
			/**
			 * @description Facebook location key
			 * @example IN
			 */
			key: string
			/**
			 * @description Location display name
			 * @example India
			 */
			name: string
			/**
			 * @description Targeting radius. `-1` means no radius, used for country-level targeting.
			 * @example 17
			 */
			radius?: number
			/**
			 * @description Unit for the radius
			 * @example km
			 * @enum {string}
			 */
			radiusUnit?: 'km' | 'mi'
			/**
			 * @description Whether the location is targeted or excluded
			 * @example include
			 * @enum {string}
			 */
			selectionType: 'include' | 'exclude'
			/**
			 * @description Location granularity
			 * @example country
			 */
			type: string
		}
		FacebookGeoLocationGeometryDTO: {
			/**
			 * @description Geocoded centre point of the location
			 * @example {
			 *       "lat": 20.593684,
			 *       "lng": 78.96288
			 *     }
			 */
			location: Record<string, never>
			/**
			 * @description Precision of the geocoding result
			 * @example APPROXIMATE
			 */
			locationType: string
		}
		FacebookGeoTargetingSearchResultDTO: {
			/**
			 * @description ISO country code
			 * @example IN
			 */
			country_code?: string
			/**
			 * @description Country name
			 * @example India
			 */
			country_name?: string
			/**
			 * @description Position in the geo hierarchy. Absent on plain cities.
			 * @example NEIGHBORHOOD
			 */
			geo_hierarchy_level?: string
			/**
			 * @description Hierarchy label. Can differ from `geo_hierarchy_level` — a SUBCITY reports CITY here.
			 * @example CITY
			 */
			geo_hierarchy_name?: string
			/**
			 * @description Facebook geo key, used as the targeting id
			 * @example 1045272
			 */
			key: string
			/**
			 * @description Location name
			 * @example Thane
			 */
			name: string
			/**
			 * @description Region or state name
			 * @example Maharashtra
			 */
			region?: string
			/**
			 * @description Numeric region id
			 * @example 1735
			 */
			region_id?: number
			/**
			 * @description Whether city-level targeting is available here
			 * @example true
			 */
			supports_city?: boolean
			/**
			 * @description Whether region-level targeting is available here
			 * @example true
			 */
			supports_region?: boolean
			/**
			 * @description Location granularity
			 * @example city
			 * @enum {string}
			 */
			type:
				| 'country'
				| 'region'
				| 'city'
				| 'subcity'
				| 'neighborhood'
				| 'zip'
				| 'geo_market'
				| 'electoral_district'
		}
		FacebookInstagramAccountDTO: {
			/**
			 * @description Instagram account id
			 * @example 17841471697713882
			 */
			id: string
			/**
			 * @description Instagram handle. Absent on page-backed accounts, which Meta exposes by id only.
			 * @example ad_manager_primary_insta
			 */
			name?: string
			/**
			 * @description Profile picture URL. Only populated for Business Manager accounts — page-connected entries omit it and page-backed entries never have one.
			 * @example https://scontent.xx.fbcdn.net/v/t51.2885-15/...
			 */
			picture?: string
			/**
			 * @description Which source the account was resolved from, and therefore which other fields to expect
			 * @example Page Connected Instagram Account
			 * @enum {string}
			 */
			typeOfAccount:
				| 'Business Manager Instagram Account'
				| 'Page Connected Instagram Account'
				| 'Page Backed Instagram Account'
		}
		FacebookInstagramDatasetDTO: {
			/**
			 * @description Instagram dataset id
			 * @example 1101151398601016
			 */
			id: string
		}
		FacebookIntegrationDTO: {
			/**
			 * @description Connected ad account id, prefixed with `act_`
			 * @example act_357046700569338
			 */
			fbAdAccountId?: string
			/**
			 * @description Business Manager id. Absent on connect-your-BM integrations that have no business linked.
			 * @example 153049965367635
			 */
			fbBusinessId?: string
			/**
			 * @description Page used by default when publishing
			 * @example 1180808591782587
			 */
			fbDefaultPageId?: string
			/**
			 * @description Location identifier
			 * @example g8EFf47NY6PxodNBEHzP
			 */
			locationId: string
			/**
			 * @description Pages linked to the integration, each with its access token
			 * @example [
			 *       {
			 *         "id": "196684453527082",
			 *         "name": "Acme Restaurant",
			 *         "accessToken": "<page-access-token>",
			 *         "createdOn": "2026-08-14T07:54:16.206Z",
			 *         "_id": "6a82addf630fffe07b9bedd7"
			 *       }
			 *     ]
			 */
			pages: components['schemas']['FacebookIntegrationPageDTO'][]
			/**
			 * @description How the location pays for ads
			 * @example connect_your_bm
			 * @enum {string}
			 */
			pricingModel: 'done_for_you' | 'connect_your_bm'
			/**
			 * @description Connection state
			 * @example connected
			 * @enum {string}
			 */
			status: 'connected' | 'expired' | 'disconnected'
		}
		FacebookIntegrationPageDTO: {
			/**
			 * @description Mongo subdocument id. Note `_id`, not `id` — the transform applies to the top-level document only.
			 * @example 6a82addf630fffe07b9bedd7
			 */
			_id?: string
			/**
			 * @description Live page access token for this page. Treat as a credential.
			 * @example <page-access-token>
			 */
			accessToken: string
			/**
			 * @description When the page was linked to the integration
			 * @example 2026-08-14T07:54:16.206Z
			 */
			createdOn: string
			/**
			 * @description Facebook page id
			 * @example 196684453527082
			 */
			id: string
			/**
			 * @description Page name
			 * @example Acme Restaurant
			 */
			name: string
		}
		FacebookInterestTargetingSearchResultDTO: {
			/**
			 * @description Lower bound of the estimated reach
			 * @example 512619285
			 */
			audience_size_lower_bound?: number
			/**
			 * @description Upper bound of the estimated reach
			 * @example 602840280
			 */
			audience_size_upper_bound?: number
			/**
			 * @description Explanation of who the entry matches. Empty string or null when Facebook has no copy for it.
			 * @example People who primarily access Facebook using a tablet
			 */
			description: string | null
			/**
			 * @description Qualifier Facebook adds when the name alone is ambiguous
			 * @example Computers (Brand)
			 */
			disambiguation_category?: string
			/**
			 * @description Facebook targeting id
			 * @example 6003195226065
			 */
			id: string
			/**
			 * @description Display name
			 * @example Tabletop game
			 */
			name: string
			/**
			 * @description Taxonomy breadcrumb from the root to this entry
			 * @example [
			 *       "Interests",
			 *       "Technology",
			 *       "Computers",
			 *       "Tablet computers"
			 *     ]
			 */
			path: string[]
			/**
			 * @description Facebook internal clustering flag, on behaviour entries only
			 * @example false
			 */
			real_time_cluster?: boolean
			/**
			 * @description Category label for grouping in a picker. `interests` for the interest taxonomy, otherwise the source class.
			 * @example interests
			 * @enum {string}
			 */
			subText: 'interests' | 'behaviors' | 'demographics'
			/**
			 * @description Broad topic the interest sits under
			 * @example Technology
			 */
			topic?: string
			/**
			 * @description Targeting field this entry must be sent under when building an ad set audience
			 * @example interests
			 * @enum {string}
			 */
			type:
				| 'interests'
				| 'behaviors'
				| 'demographics'
				| 'education_majors'
				| 'education_schools'
				| 'work_employers'
				| 'work_positions'
		}
		FacebookLanguageTargetingSearchResultDTO: {
			/**
			 * @description Facebook locale id, used as the targeting value
			 * @example 1004
			 */
			key: number
			/**
			 * @description Language name
			 * @example Chinese (All)
			 */
			name: string
		}
		FacebookLeadFormContextCardDTO: {
			/**
			 * @description Body lines, rendered as a paragraph or bullets depending on `style`
			 * @example [
			 *       "Automation test lead form"
			 *     ]
			 */
			content: string[]
			/**
			 * @description Meta id for the card
			 * @example 1320904143101881
			 */
			id: string
			/**
			 * @description Layout of the body
			 * @example PARAGRAPH_STYLE
			 * @enum {string}
			 */
			style: 'LIST_STYLE' | 'PARAGRAPH_STYLE'
			/**
			 * @description Card headline
			 * @example Test Lead Form
			 */
			title: string
		}
		FacebookLeadFormCustomDisclaimerDTO: {
			/**
			 * @description Disclaimer copy, wrapped in an object by Meta rather than returned as a plain string
			 * @example {
			 *       "text": "By submitting..."
			 *     }
			 */
			body: {
				[key: string]: string
			}
			/**
			 * @description Consent checkboxes shown under the disclaimer
			 * @example [
			 *       {
			 *         "id": "851816397792714",
			 *         "key": "terms_and_conditions",
			 *         "text": "I agree to the terms & conditions",
			 *         "isRequired": false,
			 *         "isCheckedByDefault": false
			 *       }
			 *     ]
			 */
			checkboxes?: components['schemas']['FacebookLeadFormDisclaimerCheckboxDTO'][]
			/**
			 * @description Disclaimer heading
			 * @example Terms & Conditions
			 */
			title: string
		}
		FacebookLeadFormDetailDTO: {
			/**
			 * @description Intro card shown before the questions. The draft representation calls this `greetingCard`.
			 * @example {
			 *       "id": "1320904143101881",
			 *       "title": "Test Lead Form",
			 *       "content": [
			 *         "Automation test lead form"
			 *       ],
			 *       "style": "PARAGRAPH_STYLE"
			 *     }
			 */
			contextCard?: components['schemas']['FacebookLeadFormContextCardDTO']
			/**
			 * @description Label for the follow-up action. Omitted by Meta when unset.
			 * @example Visit us
			 */
			followUpActionText?: string
			/**
			 * @description URL the follow-up action opens
			 * @example https://example.com/
			 */
			followUpActionUrl?: string
			/**
			 * @description Facebook lead form id
			 * @example 1731762131493784
			 */
			id: string
			/**
			 * @description Whether the form uses the higher-intent flow, which adds a review step. Set when the form was created with `type: HIGHER_INTENT`.
			 * @example false
			 */
			isOptimizedForQuality?: boolean
			/**
			 * @description Privacy policy and disclaimer
			 * @example {
			 *       "id": "1975017193204256",
			 *       "privacyPolicy": {
			 *         "url": "https://example.com/privacy",
			 *         "linkText": "We respect your privacy"
			 *       },
			 *       "customDisclaimer": {
			 *         "title": "Terms & Conditions",
			 *         "body": {
			 *           "text": "By submitting..."
			 *         },
			 *         "checkboxes": [
			 *           {
			 *             "id": "851816397792714",
			 *             "key": "terms_and_conditions",
			 *             "text": "I agree to the terms & conditions",
			 *             "isRequired": false,
			 *             "isCheckedByDefault": false
			 *           }
			 *         ]
			 *       }
			 *     }
			 */
			legalContent?: components['schemas']['FacebookLeadFormLegalContentDTO']
			/**
			 * @description Form locale, lower-cased by Meta
			 * @example en_US
			 */
			locale: string
			/**
			 * @description Form name
			 * @example Automation Lead Form 2026-07-16 00:22:40
			 */
			name: string
			/**
			 * @description Privacy policy URL, repeated from `legalContent.privacyPolicy.url`
			 * @example https://example.com/privacy
			 */
			privacyPolicyUrl?: string
			/**
			 * @description Headline above the questions. The draft representation calls this `questionPageHeadline`.
			 * @example Test Lead Form - Headline
			 */
			questionPageCustomHeadline?: string
			/**
			 * @description Questions on the form
			 * @example [
			 *       {
			 *         "id": "1751700749315902",
			 *         "key": "full_name",
			 *         "label": "What is your name?",
			 *         "type": "CUSTOM",
			 *         "options": [
			 *           {
			 *             "key": "Option 1",
			 *             "value": "Option 1"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			questions: components['schemas']['FacebookPublishedLeadFormQuestionDTO'][]
			/**
			 * @description Confirmation screen
			 * @example {
			 *       "id": "1778746963315596",
			 *       "title": "Thank You",
			 *       "body": "We will contact you shortly.",
			 *       "buttonText": "View website",
			 *       "buttonType": "VIEW_WEBSITE",
			 *       "websiteUrl": "https://example.com/",
			 *       "enableMessenger": false
			 *     }
			 */
			thankYouPage?: components['schemas']['FacebookLeadFormThankYouPageDTO']
		}
		FacebookLeadFormDisclaimerCheckboxDTO: {
			/**
			 * @description Meta id for the checkbox
			 * @example 851816397792714
			 */
			id: string
			/**
			 * @description Whether the box starts ticked
			 * @example false
			 */
			isCheckedByDefault: boolean
			/**
			 * @description Whether the user must tick this to submit
			 * @example false
			 */
			isRequired: boolean
			/**
			 * @description Field key the answer is delivered under
			 * @example terms_and_conditions
			 */
			key: string
			/**
			 * @description Checkbox label
			 * @example I agree to the terms & conditions
			 */
			text: string
		}
		FacebookLeadFormLegalContentDTO: {
			/**
			 * @description Custom disclaimer block
			 * @example {
			 *       "title": "Terms & Conditions",
			 *       "body": {
			 *         "text": "By submitting..."
			 *       },
			 *       "checkboxes": [
			 *         {
			 *           "id": "851816397792714",
			 *           "key": "terms_and_conditions",
			 *           "text": "I agree to the terms & conditions",
			 *           "isRequired": false,
			 *           "isCheckedByDefault": false
			 *         }
			 *       ]
			 *     }
			 */
			customDisclaimer?: components['schemas']['FacebookLeadFormCustomDisclaimerDTO']
			/**
			 * @description Meta id for the legal block
			 * @example 1975017193204256
			 */
			id: string
			/**
			 * @description Privacy policy link
			 * @example {
			 *       "url": "https://example.com/privacy",
			 *       "linkText": "We respect your privacy"
			 *     }
			 */
			privacyPolicy?: components['schemas']['FacebookLeadFormPrivacyPolicyDTO']
		}
		FacebookLeadFormPageRefDTO: {
			/**
			 * @description Page id
			 * @example 196684453527082
			 */
			id: string
			/**
			 * @description Page name
			 * @example Ad Manager primary
			 */
			name: string
		}
		FacebookLeadFormPrivacyPolicyDTO: {
			/**
			 * @description Link text shown to the user
			 * @example We respect your privacy
			 */
			linkText: string
			/**
			 * @description Privacy policy URL
			 * @example https://example.com/privacy
			 */
			url: string
		}
		FacebookLeadFormQuestionOptionDTO: {
			/**
			 * @description Option key
			 * @example Option 1
			 */
			key: string
			/**
			 * @description Option display value
			 * @example Option 1
			 */
			value: string
		}
		FacebookLeadFormThankYouPageDTO: {
			/**
			 * @description Body copy
			 * @example We will contact you shortly.
			 */
			body: string
			/**
			 * @description Call-to-action button label
			 * @example View website
			 */
			buttonText: string
			/**
			 * @description Button action
			 * @example VIEW_WEBSITE
			 * @enum {string}
			 */
			buttonType: 'VIEW_WEBSITE' | 'CALL_BUSINESS' | 'DOWNLOAD'
			/**
			 * @description Whether a Messenger hand-off is offered after submit
			 * @example false
			 */
			enableMessenger?: boolean
			/**
			 * @description Meta id for the page
			 * @example 1778746963315596
			 */
			id: string
			/**
			 * @description Headline
			 * @example Thank You
			 */
			title: string
			/**
			 * @description Destination URL. The draft representation calls this same value `buttonLink`.
			 * @example https://example.com/
			 */
			websiteUrl?: string
		}
		FacebookPageDTO: {
			/**
			 * @description Page category
			 * @example Marketing Agency
			 */
			category?: string
			/**
			 * @description When the page was connected to the location
			 * @example 2026-01-15T10:00:00.000Z
			 */
			createdOn?: string
			/**
			 * @description Facebook Page ID
			 * @example 1234567890
			 */
			id: string
			/**
			 * @description Whether the page is already connected to the location
			 * @example false
			 */
			isConnected: boolean
			/**
			 * @description Whether this is the default connected page (only present when fetchExisting is false)
			 * @example false
			 */
			isDefault?: boolean
			/**
			 * @description Page name
			 * @example Acme Marketing
			 */
			name: string
			/**
			 * @description Page profile picture URL
			 * @example https://scontent.xx.fbcdn.net/...
			 */
			picture?: string
			/**
			 * @description Whether the Facebook Lead Ads TOS is accepted for the page
			 * @example true
			 */
			tosAccepted?: boolean
		}
		FacebookPagesPagingDTO: {
			/**
			 * @description Cursor for the next page of results, or null when there are no more pages
			 * @example QVFIU...
			 */
			next: string | null
		}
		FacebookPagingDTO: {
			/**
			 * @description Cursor for the next page of results, or null when there are no more pages
			 * @example QVFIU...
			 */
			next: string | null
		}
		FacebookProfilePictureDataDTO: {
			/**
			 * @description Image height in pixels
			 * @example 50
			 */
			height: number
			/**
			 * @description True when the photo is the default silhouette rather than a real picture
			 * @example false
			 */
			isSilhouette: boolean
			/**
			 * @description Profile photo URL. Facebook CDN links are time-limited and expire.
			 * @example https://platform-lookaside.fbsbx.com/platform/profilepic/?asid=...&height=50&width=50
			 */
			url: string
			/**
			 * @description Image width in pixels
			 * @example 50
			 */
			width: number
		}
		FacebookProfilePictureDTO: {
			/**
			 * @description Picture payload, nested under `data` as Facebook returns it
			 * @example {
			 *       "url": "https://platform-lookaside.fbsbx.com/platform/profilepic/?asid=...&height=50&width=50",
			 *       "width": 50,
			 *       "height": 50,
			 *       "isSilhouette": false
			 *     }
			 */
			data: components['schemas']['FacebookProfilePictureDataDTO']
		}
		FacebookPublishedLeadFormDTO: {
			/**
			 * @description Creation time in the Facebook timestamp format (`+0000` offset, no sub-second precision). Drafts use ISO-8601 with milliseconds instead, so a client parsing this field must accept both.
			 * @example 2026-08-19T00:32:57+0000
			 */
			createdTime?: string
			/**
			 * @description Facebook lead form id
			 * @example 925225066711682
			 */
			id?: string
			/**
			 * @description Form locale, lower-cased by Facebook. Note drafts report the same locale upper-cased.
			 * @example en_US
			 */
			locale?: string
			/**
			 * @description Form name
			 * @example Automation Lead Form 2026-08-19 00:32:49
			 */
			name?: string
			/**
			 * @description Page the form belongs to
			 * @example {
			 *       "name": "Ad Manager primary",
			 *       "id": "196684453527082"
			 *     }
			 */
			page?: components['schemas']['FacebookLeadFormPageRefDTO']
			/**
			 * @description Page id, repeated from `page.id`
			 * @example 196684453527082
			 */
			pageId?: string
			/**
			 * @description Questions on the form
			 * @example [
			 *       {
			 *         "id": "1751700749315902",
			 *         "key": "full_name",
			 *         "label": "What is your name?",
			 *         "type": "CUSTOM",
			 *         "options": [
			 *           {
			 *             "key": "Option 1",
			 *             "value": "Option 1"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			questions?: components['schemas']['FacebookPublishedLeadFormQuestionDTO'][]
			/**
			 * @description Form status. Always `ACTIVE` in this list — the upstream query filters the others out.
			 * @example ACTIVE
			 */
			status?: string
		}
		FacebookPublishedLeadFormQuestionDTO: {
			/**
			 * @description Facebook question id
			 * @example 1751700749315902
			 */
			id: string
			/**
			 * @description Field key the answer is delivered under. Prefilled question types use a fixed key (`full_name`, `email`, `phone`); `CUSTOM` questions get a key derived from the label.
			 * @example full_name
			 */
			key: string
			/**
			 * @description Question text shown to the user
			 * @example What is your name?
			 */
			label: string
			/**
			 * @description Choices, present only on multiple-choice questions
			 * @example [
			 *       {
			 *         "key": "Option 1",
			 *         "value": "Option 1"
			 *       }
			 *     ]
			 */
			options?: components['schemas']['FacebookLeadFormQuestionOptionDTO'][]
			/**
			 * @description Question type. `CUSTOM` is a free-text or multiple-choice question authored on the form; every other value is a Facebook prefilled field.
			 * @example CUSTOM
			 */
			type: string
		}
		FacebookReportingGroupedRowDTO: {
			/**
			 * @description Ad account the insights came from
			 * @example act_357046700569338
			 */
			accountId?: string
			/**
			 * @description Clicks, as a string from Meta
			 * @example 2304
			 */
			clicks?: string
			/**
			 * @description Lead actions only, summed. A number here, unlike the string metrics above.
			 * @example 61
			 */
			conversions?: number
			/**
			 * @description Cost per lead action for the period
			 * @example 0.679836
			 */
			costPerConversion?: number
			/**
			 * @description Cost per action, per action type, for the period
			 * @example {
			 *       "lead": 0.679836,
			 *       "linkClick": 0.021376
			 *     }
			 */
			costPerResultBreakdown?: {
				[key: string]: number
			}
			/**
			 * @description Cost per click. Absent when the period had no clicks rather than reported as zero.
			 * @example 0.017999
			 */
			cpc?: string
			/**
			 * @description Cost per thousand impressions
			 * @example 0.415227
			 */
			cpm?: string
			/**
			 * @description Click-through rate as a percentage, not a fraction
			 * @example 2.413273
			 */
			ctr?: string
			/**
			 * @description First day of the period, inclusive
			 * @example 2026-03-01
			 */
			dateStart?: string
			/**
			 * @description Last day of the period, inclusive. Clamped to the requested `endDate` on the final period.
			 * @example 2026-03-31
			 */
			dateStop?: string
			/**
			 * @description Average impressions per person reached
			 * @example 1.02
			 */
			frequency?: string
			/**
			 * @description Impressions, as a string from Meta
			 * @example 99873
			 */
			impressions?: string
			/**
			 * @description Location the report was run for
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId?: string
			/**
			 * @description Unique people reached
			 * @example 650
			 */
			reach?: string
			/**
			 * @description Counts per Meta action type, keys camelCased from Meta except where the type itself contains a dot (`onsiteConversion.leadGrouped`). These action types overlap by design — `pageEngagement` already contains `postEngagement`, which contains `linkClick` — so summing the values double-counts.
			 * @example {
			 *       "lead": 61,
			 *       "linkClick": 1940,
			 *       "onsiteConversion.leadGrouped": 61
			 *     }
			 */
			results?: {
				[key: string]: number
			}
			/**
			 * @description Spend in account currency, as a string from Meta
			 * @example 41.47
			 */
			spend?: string
		}
		FacebookReportingListAdDTO: {
			/**
			 * @description Ad account
			 * @example act_357046700569338
			 */
			adAccountId: string
			/**
			 * @description Meta ad id
			 * @example 120229486180110122
			 */
			adId: string
			/**
			 * @description Parent ad set id
			 * @example 120229485770350122
			 */
			adsetId?: string
			/**
			 * @description Parent ad set name
			 * @example Do not touch - Lead form Adset
			 */
			adsetName?: string
			/**
			 * @description Revenue per opportunity, or `"0.00"` when there are none
			 * @example 0.00
			 */
			averageRevenue: string
			/**
			 * @description Parent campaign id
			 * @example 120229485769880122
			 */
			campaignId?: string
			/**
			 * @description Clicks
			 * @example 32
			 */
			clicks?: string
			/**
			 * @description Cost per click
			 * @example 0.03625
			 */
			cpc?: string
			/**
			 * @description Click-through rate as a percentage
			 * @example 1.440792
			 */
			ctr?: string
			/**
			 * @description First day of the reported window
			 * @example 2025-08-01
			 */
			dateStart?: string
			/**
			 * @description Last day of the reported window
			 * @example 2026-08-19
			 */
			dateStop?: string
			/**
			 * @description Average impressions per person reached
			 * @example 1.003162
			 */
			frequency?: string
			/**
			 * @description Impressions
			 * @example 2221
			 */
			impressions?: string
			/**
			 * @description Attributed contacts
			 * @example 4
			 */
			leads: string
			/**
			 * @description Owning location
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Ad name. Also the key used to match CDP attribution.
			 * @example Do not touch - Lead form Ad
			 */
			name: string
			/**
			 * @description Objective copied from the parent campaign
			 * @example OUTCOME_LEADS
			 */
			objective?: string
			/**
			 * @description What the parent ad set promotes, carried down onto the ad row
			 * @example {
			 *       "pageId": "196684453527082",
			 *       "smartPseEnabled": false
			 *     }
			 */
			promotedObject?: {
				[key: string]: unknown
			}
			/**
			 * @description Unique people reached
			 * @example 2214
			 */
			reach?: string
			/**
			 * @description Counts per Meta action type, as strings
			 * @example {
			 *       "lead": "5",
			 *       "linkClick": "22"
			 *     }
			 */
			results?: {
				[key: string]: string
			}
			/**
			 * @description Attributed revenue from the CDP, matched to this ad by NAME rather than id. Two ads sharing a name within a campaign cannot be told apart.
			 * @example 0.00
			 */
			revenue: string
			/**
			 * @description Attributed opportunities
			 * @example 0
			 */
			sales: string
			/**
			 * @description Spend
			 * @example 1.16
			 */
			spend?: string
		}
		FacebookReportingListAdsetDTO: {
			/**
			 * @description Ad account
			 * @example act_357046700569338
			 */
			adAccountId: string
			/**
			 * @description Meta ad set id
			 * @example 120229485770350122
			 */
			adSetId: string
			/**
			 * @description Revenue per opportunity, or `"0.00"` when there are none
			 * @example 0.00
			 */
			averageRevenue: string
			/**
			 * @description Parent campaign, as a nested object. Its `objective` is copied to the top-level `objective`.
			 * @example {
			 *       "id": "120229485769880122",
			 *       "objective": "OUTCOME_LEADS"
			 *     }
			 */
			campaign?: {
				[key: string]: unknown
			}
			/**
			 * @description Parent campaign id, repeated flat
			 * @example 120229485769880122
			 */
			campaignId?: string
			/**
			 * @description Clicks
			 * @example 32
			 */
			clicks?: string
			/**
			 * @description Cost per click
			 * @example 0.03625
			 */
			cpc?: string
			/**
			 * @description Click-through rate as a percentage
			 * @example 1.440792
			 */
			ctr?: string
			/**
			 * @description First day of the reported window
			 * @example 2025-08-01
			 */
			dateStart?: string
			/**
			 * @description Last day of the reported window
			 * @example 2026-08-19
			 */
			dateStop?: string
			/**
			 * @description Average impressions per person reached
			 * @example 1.003162
			 */
			frequency?: string
			/**
			 * @description Impressions
			 * @example 2221
			 */
			impressions?: string
			/**
			 * @description Attributed contacts. Because attribution is resolved separately per level, this does not necessarily agree with the same figure on the parent campaign or child ads.
			 * @example 0
			 */
			leads: string
			/**
			 * @description Owning location
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Ad set name
			 * @example Do not touch - Lead form Adset
			 */
			name: string
			/**
			 * @description Objective copied from the parent campaign
			 * @example OUTCOME_LEADS
			 */
			objective?: string
			/**
			 * @description What the ad set promotes. Presence of `pixelId` is what the service uses to infer a website conversion location.
			 * @example {
			 *       "pageId": "196684453527082",
			 *       "smartPseEnabled": false
			 *     }
			 */
			promotedObject?: {
				[key: string]: unknown
			}
			/**
			 * @description Unique people reached
			 * @example 2214
			 */
			reach?: string
			/**
			 * @description Counts per Meta action type, as strings
			 * @example {
			 *       "lead": "5",
			 *       "linkClick": "22"
			 *     }
			 */
			results?: {
				[key: string]: string
			}
			/**
			 * @description Attributed revenue from the CDP, matched to this ad set by NAME rather than id. An ad set renamed since the activity occurred will not match and falls back to zeros.
			 * @example 0.00
			 */
			revenue: string
			/**
			 * @description Attributed opportunities
			 * @example 0
			 */
			sales: string
			/**
			 * @description Spend
			 * @example 1.16
			 */
			spend?: string
		}
		FacebookReportingListCampaignDTO: {
			/**
			 * @description Campaign id in this service. Note `_id`, not `id`.
			 * @example 6888ebcd08b53700119d3c18
			 */
			_id: string
			/**
			 * @description Revenue per opportunity, or `"0.00"` when there are none
			 * @example 0.00
			 */
			averageRevenue: string
			/**
			 * @description Meta campaign id, repeated. Present only when Meta returned insights.
			 * @example 120216900088000122
			 */
			campaignId?: string
			/**
			 * @description Campaign name as Meta holds it, which can differ from `name`. Insight rows only.
			 * @example sales-messaging
			 */
			campaignName?: string
			/**
			 * @description Clicks
			 * @example 16
			 */
			clicks: string
			/**
			 * @description Cost per click
			 * @example 0.03125
			 */
			cpc: string
			/**
			 * @description Click-through rate as a percentage
			 * @example 2.413273
			 */
			ctr: string
			/**
			 * @description Start of the reported window. Insight rows only.
			 * @example 2025-09-01
			 */
			dateStart?: string
			/**
			 * @description End of the reported window. Insight rows only.
			 * @example 2026-08-19
			 */
			dateStop?: string
			/**
			 * @description Meta campaign id. Campaigns without one are excluded.
			 * @example 120209705920280122
			 */
			fbCampaignId: string
			/**
			 * @description Average impressions per person. Insight rows only.
			 * @example 1.02
			 */
			frequency?: string
			/**
			 * @description Impressions
			 * @example 663
			 */
			impressions: string
			/**
			 * @description Attributed contacts
			 * @example 0
			 */
			leads: string
			/**
			 * @description Campaign name
			 * @example Spring Promo
			 */
			name: string
			/**
			 * @description Campaign objective
			 * @example OUTCOME_LEADS
			 */
			objective: string
			/**
			 * @description Publishing status. Archived campaigns are excluded from this list.
			 * @example PAUSED
			 */
			publishingStatus: string
			/**
			 * @description Unique people reached. Insight rows only.
			 * @example 650
			 */
			reach?: string
			/**
			 * @description Counts per action type as strings. Padded rows carry only `{ lead: "0", linkClick: "0" }` regardless of which actions the campaign could produce.
			 * @example {
			 *       "linkClick": "10",
			 *       "postEngagement": "12"
			 *     }
			 */
			results: {
				[key: string]: string
			}
			/**
			 * @description Attributed revenue from the CDP service. `"0"` on padded rows, `"0.00"` when genuinely zero.
			 * @example 0.00
			 */
			revenue: string
			/**
			 * @description Attributed opportunities
			 * @example 0
			 */
			sales: string
			/**
			 * @description Spend
			 * @example 0.5
			 */
			spend: string
		}
		FacebookReportingResponseDTO: {
			/**
			 * @description One row per period when `groupBy` is given, otherwise a single row covering the whole range.
			 * @example [
			 *       {
			 *         "dateStart": "2026-03-01",
			 *         "dateStop": "2026-03-31",
			 *         "locationId": "fRMewNQIxSyZ5R4nQyit",
			 *         "accountId": "act_357046700569338",
			 *         "impressions": "99873",
			 *         "clicks": "2304",
			 *         "spend": "41.47",
			 *         "cpc": "0.017999",
			 *         "cpm": "0.415227",
			 *         "ctr": "2.413273",
			 *         "reach": "650",
			 *         "frequency": "1.02",
			 *         "conversions": 61,
			 *         "results": {
			 *           "lead": 61,
			 *           "linkClick": 1940,
			 *           "onsiteConversion.leadGrouped": 61
			 *         },
			 *         "costPerConversion": 0.679836,
			 *         "costPerResultBreakdown": {
			 *           "lead": 0.679836,
			 *           "linkClick": 0.021376
			 *         }
			 *       }
			 *     ]
			 */
			grouped: components['schemas']['FacebookReportingGroupedRowDTO'][]
			/**
			 * @description Aggregates across every row in `grouped`
			 * @example {
			 *       "impressions": "298574.00",
			 *       "clicks": "5150.00",
			 *       "spend": "115.94",
			 *       "cpc": "0.02",
			 *       "cpm": "96.04",
			 *       "ctr": "4.21",
			 *       "reach": "650.00",
			 *       "frequency": "1.02",
			 *       "conversions": "255.00",
			 *       "cost_per_conversion": 0,
			 *       "costPerConversion": "0.45",
			 *       "results": "34315.00",
			 *       "resultsBreakdown": {
			 *         "lead": "255",
			 *         "linkClick": "4236"
			 *       },
			 *       "cost_per_result": 0,
			 *       "costPerResult": "0.00",
			 *       "costPerResultBreakdown": {
			 *         "lead": "0.4391",
			 *         "linkClick": "0.0273"
			 *       }
			 *     }
			 */
			totals: components['schemas']['FacebookReportingTotalsDTO']
		}
		FacebookReportingTotalsDTO: {
			/**
			 * @description Summed clicks
			 * @example 5150.00
			 */
			clicks?: string
			/**
			 * @description Summed lead actions
			 * @example 255.00
			 */
			conversions?: number | string
			/**
			 * @description Always the number `0`, never the real value. The field is seeded to zero and the computed figure is written to `costPerConversion` instead, so this key is a placeholder — read `costPerConversion`.
			 * @example 0
			 */
			cost_per_conversion?: number
			/**
			 * @description Always the number `0`, never the real value. Read `costPerResult` instead — same placeholder behaviour as `cost_per_conversion`.
			 * @example 0
			 */
			cost_per_result?: number
			/**
			 * @description The real cost per lead: total spend divided by total lead actions.
			 * @example 0.45
			 */
			costPerConversion?: string
			/**
			 * @description Total spend divided by the double-counted `results` total, rounded to two decimals. Because the denominator is inflated this is usually a very small number that rounds to `"0.00"` — the per-action figures in `costPerResultBreakdown` are the usable ones.
			 * @example 0.00
			 */
			costPerResult?: string
			/**
			 * @description Cost per action, per action type, aggregated as total spend over total count rather than by averaging the per-period ratios. Carries four decimals where the scalar totals carry two.
			 * @example {
			 *       "lead": "0.4391",
			 *       "linkClick": "0.0273"
			 *     }
			 */
			costPerResultBreakdown?: {
				[key: string]: string
			}
			/**
			 * @description Recomputed correctly as total spend divided by total clicks
			 * @example 0.02
			 */
			cpc?: string
			/**
			 * @description Sum of the per-period CPM values, NOT a spend-weighted average. A period with a single impression contributes its whole inflated CPM, so this total can exceed every individual period. Compute `spend / impressions * 1000` yourself if you need the real figure.
			 * @example 96.04
			 */
			cpm?: string
			/**
			 * @description Sum of the per-period CTR percentages, not a weighted average. Same caveat as `cpm`.
			 * @example 4.21
			 */
			ctr?: string
			/**
			 * @description Sum of the per-period frequency values, not a weighted average.
			 * @example 1.02
			 */
			frequency?: string
			/**
			 * @description Summed impressions
			 * @example 298574.00
			 */
			impressions?: string
			/**
			 * @description Summed reach. Counts a person once per period, so repeats across periods.
			 * @example 650.00
			 */
			reach?: string
			/**
			 * @description Sum of every value in `resultsBreakdown`. Because Meta action types nest inside one another this double-counts heavily and is not a meaningful count of anything.
			 * @example 34315.00
			 */
			results?: string
			/**
			 * @description Counts per action type summed across periods. String values here, unlike the numbers in `grouped`.
			 * @example {
			 *       "lead": "255",
			 *       "linkClick": "4236"
			 *     }
			 */
			resultsBreakdown?: {
				[key: string]: string
			}
			/**
			 * @description Summed spend
			 * @example 115.94
			 */
			spend?: string
		}
		FacebookSuccessResponseDTO: {
			/**
			 * @description True when the operation succeeded
			 * @example true
			 */
			success: boolean
		}
		FacebookUpsertPixelCreatedDTO: {
			/**
			 * @description Id of the pixel or dataset that was created
			 * @example 1712619223343735
			 */
			id: string
		}
		FacebookUpsertPixelUpdatedDTO: {
			/**
			 * @description True when the rename was applied
			 * @example true
			 */
			success: boolean
		}
		FacebookUserInfoDTO: {
			/**
			 * @description Facebook user id
			 * @example 122106171518726316
			 */
			id: string
			/**
			 * @description Display name on the connected Facebook account
			 * @example Jane Doe
			 */
			name: string
			/**
			 * @description Profile photo, kept in Facebook’s `{ data: { … } }` envelope
			 * @example {
			 *       "data": {
			 *         "url": "https://platform-lookaside.fbsbx.com/platform/profilepic/?asid=...&height=50&width=50",
			 *         "width": 50,
			 *         "height": 50,
			 *         "isSilhouette": false
			 *       }
			 *     }
			 */
			picture: components['schemas']['FacebookProfilePictureDTO']
		}
		FbSetDefaultPageBodyDTO: {
			/**
			 * @description Facebook page identifier
			 * @example 103456789012345
			 */
			pageId: string
		}
		FbUpdateAudienceBodyDTO: {
			/**
			 * @description Audience description
			 * @example Lookalike audience from website visitors
			 */
			description?: string
			/**
			 * @description Location identifier
			 * @example HChooFuiyPpVYzeJ4HMe
			 */
			locationId: string
			/**
			 * @description Audience name
			 * @example My Custom Audience
			 */
			name: string
		}
		FlexibleRuleUserListDTO: {
			/**
			 * @description Exclusive rule operands
			 * @example [
			 *       {
			 *         "lookbackWindowDays": 30,
			 *         "rule": {
			 *           "ruleItemGroups": [
			 *             {
			 *               "ruleItems": [
			 *                 {
			 *                   "name": "url__",
			 *                   "stringRuleItem": {
			 *                     "operator": "CONTAINS",
			 *                     "value": "/products"
			 *                   }
			 *                 }
			 *               ]
			 *             }
			 *           ]
			 *         }
			 *       }
			 *     ]
			 */
			exclusiveOperands: components['schemas']['RuleOperandDTO'][]
			/**
			 * @description Inclusive rule operands
			 * @example [
			 *       {
			 *         "lookbackWindowDays": 30,
			 *         "rule": {
			 *           "ruleItemGroups": [
			 *             {
			 *               "ruleItems": [
			 *                 {
			 *                   "name": "url__",
			 *                   "stringRuleItem": {
			 *                     "operator": "CONTAINS",
			 *                     "value": "/products"
			 *                   }
			 *                 }
			 *               ]
			 *             }
			 *           ]
			 *         }
			 *       }
			 *     ]
			 */
			inclusiveOperands: components['schemas']['RuleOperandDTO'][]
			/**
			 * @description Operator for combining inclusive operands
			 * @example AND
			 */
			inclusiveRuleOperator?: string
		}
		FormQuestion: {
			/**
			 * @description Question key
			 * @example name
			 */
			key: string
			/**
			 * @description Question label text shown to the user
			 * @example What is your name?
			 */
			label?: string
			/**
			 * @description Answer options for multiple-choice questions (only applies to CUSTOM type)
			 * @example [
			 *       {
			 *         "value": "Yes"
			 *       },
			 *       {
			 *         "value": "No"
			 *       }
			 *     ]
			 */
			options?: components['schemas']['FormQuestionOption'][]
			/**
			 * @description Question input type — use a prefilled type for standard fields or CUSTOM for freeform questions
			 * @example CUSTOM
			 * @enum {string}
			 */
			type:
				| 'CUSTOM'
				| 'CITY'
				| 'COMPANY_NAME'
				| 'COUNTRY'
				| 'DOB'
				| 'EMAIL'
				| 'GENDER'
				| 'FIRST_NAME'
				| 'FULL_NAME'
				| 'JOB_TITLE'
				| 'LAST_NAME'
				| 'MARITIAL_STATUS'
				| 'WHATSAPP_NUMBER'
				| 'EDUCATION_LEVEL'
				| 'WEBSITE'
				| 'PHONE'
				| 'PHONE_OTP'
				| 'POST_CODE'
				| 'PROVINCE'
				| 'RELATIONSHIP_STATUS'
				| 'STATE'
				| 'STREET_ADDRESS'
				| 'ZIP'
				| 'WORK_EMAIL'
				| 'MILITARY_STATUS'
				| 'WORK_PHONE_NUMBER'
				| 'LOCAL_DEALER'
				| 'SLIDER'
				| 'STORE_LOOKUP'
				| 'STORE_LOOKUP_WITH_TYPEAHEAD'
				| 'DATE_TIME'
				| 'ID_CPF'
				| 'ID_AR_DNI'
				| 'ID_CL_RUT'
				| 'ID_CO_CC'
				| 'ID_EC_CI'
				| 'ID_PE_DNI'
				| 'ID_MX_RFC'
				| 'JOIN_CODE'
				| 'USER_PROVIDED_PHONE_NUMBER'
				| 'FACEBOOK_LEAD_ID'
				| 'EMAIL_ALIAS'
				| 'MESSENGER'
				| 'VIN'
				| 'LICENSE_PLATE'
				| 'THREAD_LINK'
				| 'ADDRESS_LINE_TWO'
				| 'SHORT_ANSWER'
		}
		FormQuestionOption: {
			/**
			 * @description Option key
			 * @example option 1
			 */
			key: string
			/**
			 * @description Option value
			 * @example Option 1
			 */
			value: string
		}
		GeoAddressComponentDTO: {
			/**
			 * @description Full name of the address component
			 * @example New York
			 */
			longName?: string
			/**
			 * @description Abbreviated name of the address component
			 * @example NY
			 */
			shortName?: string
			/**
			 * @description Address component types
			 * @example [
			 *       "locality",
			 *       "political"
			 *     ]
			 */
			types?: string[]
		}
		GeoGeometryDTO: {
			/**
			 * @description Location coordinates
			 * @example {
			 *       "lat": 40.7128,
			 *       "lng": -74.006
			 *     }
			 */
			location?: components['schemas']['GeoLatLngDTO']
			/**
			 * @description Location type (e.g. APPROXIMATE)
			 * @example APPROXIMATE
			 */
			locationType?: string
			/**
			 * @description Viewport bounding box
			 * @example {
			 *       "northeast": {
			 *         "lat": 40.8,
			 *         "lng": -73.9
			 *       },
			 *       "southwest": {
			 *         "lat": 40.6,
			 *         "lng": -74.1
			 *       }
			 *     }
			 */
			viewport?: components['schemas']['GeoViewportDTO']
		}
		GeoLatLngDTO: {
			/**
			 * @description Latitude
			 * @example 40.7128
			 */
			lat?: number
			/**
			 * @description Longitude
			 * @example -74.006
			 */
			lng?: number
		}
		GeoLocationDTO: {
			/**
			 * @description Facet URN
			 * @example urn:li:adTargetingFacet:locations
			 */
			facetUrn: string
			/**
			 * @description Location display name
			 * @example India
			 */
			name: string
			/**
			 * @description Selection type
			 * @example include
			 * @enum {string}
			 */
			selectionType: 'include' | 'exclude'
			/**
			 * @description Location URN
			 * @example urn:li:geo:12321321
			 */
			urn: string
		}
		GeoViewportDTO: {
			/**
			 * @description Northeast corner of the viewport
			 * @example {
			 *       "lat": 40.8,
			 *       "lng": -73.9
			 *     }
			 */
			northeast?: components['schemas']['GeoLatLngDTO']
			/**
			 * @description Southwest corner of the viewport
			 * @example {
			 *       "lat": 40.6,
			 *       "lng": -74.1
			 *     }
			 */
			southwest?: components['schemas']['GeoLatLngDTO']
		}
		GoogleAdAccountDetailDTO: {
			/**
			 * @description Account billing currency, ISO 4217
			 * @example USD
			 */
			currencyCode?: string
			/**
			 * @description Account display name
			 * @example Acme Test Account
			 */
			descriptiveName?: string
			/**
			 * @description Email of a user with access to the account. Absent when Google returns no customer_user_access row, which is common for MCC-managed child accounts.
			 * @example ads-owner@example.com
			 */
			email?: string
			/**
			 * @description Google Ads customer id
			 * @example 6776452901
			 */
			id?: string
			/**
			 * @description Billing setup status, resolved by preferring APPROVED over APPROVED_HELD, PENDING then CANCELLED. `NO_PAYMENT_METHOD` means no billing setup was found.
			 * @example APPROVED
			 * @enum {string}
			 */
			paymentStatus:
				| 'APPROVED'
				| 'APPROVED_HELD'
				| 'PENDING'
				| 'CANCELLED'
				| 'NO_PAYMENT_METHOD'
			/**
			 * @description Google Ads resource name
			 * @example customers/6776452901
			 */
			resourceName?: string
			/**
			 * @description Google Ads account status
			 * @example ENABLED
			 */
			status?: string
		}
		GoogleAdAccountDTO: {
			/**
			 * @description Google Ads customer id of the account
			 * @example 6776452901
			 */
			accId: string
			/**
			 * @description Email of a user with access to the account. Absent when Google returns no customer_user_access row, which is common for MCC-managed child accounts.
			 * @example ads-owner@example.com
			 */
			email?: string
			/**
			 * @description True when this account is the one currently connected to the location
			 * @example true
			 */
			integrationConnected: boolean
			/**
			 * @description Customer id of the manager (MCC) account above it
			 * @example 6776452901
			 */
			mccId: string
			/**
			 * @description Account display name
			 * @example Acme Test Account
			 */
			name: string
			/**
			 * @description Billing setup status, resolved by preferring APPROVED over APPROVED_HELD, PENDING then CANCELLED. `NO_PAYMENT_METHOD` means no billing setup was found.
			 * @example APPROVED
			 * @enum {string}
			 */
			paymentStatus:
				| 'APPROVED'
				| 'APPROVED_HELD'
				| 'PENDING'
				| 'CANCELLED'
				| 'NO_PAYMENT_METHOD'
			/**
			 * @description Google Ads account status
			 * @example ENABLED
			 */
			status?: string
		}
		GoogleAdContentDTO: {
			/**
			 * @description Ad campaign identifier
			 * @example camp_abc123
			 */
			adCampaignId?: string
			/**
			 * @description Ad-level error message from Google
			 * @example Landing page URL is invalid
			 */
			adError?: string
			/**
			 * @description Ad group identifier
			 * @example ag_abc123
			 */
			adGroupId?: string
			/**
			 * @description Internal ad identifier
			 * @example ad_internal_abc
			 */
			adId?: string
			/**
			 * @description Business name
			 * @example Acme Corp
			 */
			businessName?: string
			/**
			 * @description Call to action label
			 * @example LEARN_MORE
			 * @enum {string}
			 */
			callToActionLabel?:
				| 'AUTOMATED'
				| 'LEARN_MORE'
				| 'GET_QUOTE'
				| 'APPLY_NOW'
				| 'SIGN_UP'
				| 'CONTACT_US'
				| 'SUBSCRIBE'
				| 'DOWNLOAD'
				| 'BOOK_NOW'
				| 'SHOP_NOW'
				| 'BUY_NOW'
				| 'DONATE_NOW'
				| 'ORDER_NOW'
				| 'PLAY_NOW'
				| 'SEE_MORE'
			/**
			 * @description Carousel cards
			 * @example [
			 *       {
			 *         "headline": "Shop Now",
			 *         "finalUrl": "https://example.com",
			 *         "callToActionLabel": "LEARN_MORE"
			 *       }
			 *     ]
			 */
			carouselCards?: components['schemas']['GoogleCarouselCardDTO'][]
			/**
			 * @description Custom channels flag
			 * @example false
			 */
			customChannels?: boolean
			/**
			 * @description Ad descriptions
			 * @example [
			 *       "Great products"
			 *     ]
			 */
			descriptions?: string[]
			/**
			 * @description Final URL
			 * @example https://example.com
			 */
			finalUrl?: string
			/**
			 * @description Google Ads ad resource ID
			 * @example customers/123/ads/456
			 */
			googleAdId?: string
			/**
			 * @description Ad headlines
			 * @example [
			 *       "Buy Now",
			 *       "Best Deals"
			 *     ]
			 */
			headlines?: string[]
			/**
			 * @description Ad identifier
			 * @example ad_abc123
			 */
			id?: string
			/**
			 * @description Whether the ad is soft-deleted
			 * @example false
			 */
			isDeleted?: boolean
			/**
			 * @description Long headlines
			 * @example [
			 *       "Discover Great Deals Today"
			 *     ]
			 */
			longHeadlines?: string[]
			/**
			 * @description Ad media items
			 * @example [
			 *       {
			 *         "type": "IMAGE",
			 *         "src": "https://example.com/ad.jpg"
			 *       }
			 *     ]
			 */
			media?: components['schemas']['GoogleMediaDTO'][]
			/**
			 * @description Media type
			 * @example IMAGE
			 * @enum {string}
			 */
			mediaType?: 'IMAGE' | 'VIDEO' | 'CAROUSEL'
			/**
			 * @description Ad name
			 * @example Summer Sale Ad
			 */
			name?: string
			/**
			 * @description Display path 1
			 * @example products
			 */
			path1?: string
			/**
			 * @description Display path 2
			 * @example deals
			 */
			path2?: string
			/**
			 * @description Channel placements
			 * @example [
			 *       "YOUTUBE_IN_STREAM"
			 *     ]
			 */
			placements?: (
				| 'GMAIL'
				| 'YOUTUBE_IN_STREAM'
				| 'YOUTUBE_SHORTS'
				| 'YOUTUBE_IN_FEED'
				| 'DISCOVER'
				| 'DISPLAY'
			)[]
			/**
			 * @description Ad publishing status
			 * @example PUBLISHED
			 * @enum {string}
			 */
			publishingStatus?:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHED'
				| 'PUBLISHING'
				| 'FAILED'
				| 'IN_REVIEW'
				| 'PAUSED'
				| 'ARCHIVED'
				| 'WITH_ISSUES'
				| 'REJECTED'
			/**
			 * @description YouTube video links
			 * @example [
			 *       {
			 *         "youtubeVideoId": "dQw4w9WgXcQ"
			 *       }
			 *     ]
			 */
			youtubeVideoLinks?: components['schemas']['GoogleYouTubeVideoLinkDTO'][]
		}
		GoogleAdGroupAudienceDTO: {
			/**
			 * @description Geo-location targeting
			 * @example [
			 *       {
			 *         "key": "geoTargetConstants/2840",
			 *         "name": "United States",
			 *         "type": "country"
			 *       }
			 *     ]
			 */
			geoLocations?: components['schemas']['GoogleGeoLocationDTO'][]
			/**
			 * @description Language/locale targeting
			 * @example [
			 *       {
			 *         "name": "English",
			 *         "key": "1000"
			 *       }
			 *     ]
			 */
			locales?: components['schemas']['GoogleLocaleDTO'][]
		}
		GoogleAdGroupDTO: {
			/**
			 * @description Ad campaign identifier
			 * @example camp_abc123
			 */
			adCampaignId?: string
			/**
			 * @description Ad content items
			 * @example [
			 *       {
			 *         "id": "ad_1",
			 *         "name": "Summer Sale Ad",
			 *         "mediaType": "IMAGE"
			 *       }
			 *     ]
			 */
			adContent?: components['schemas']['GoogleAdContentDTO'][]
			/**
			 * @description Ad group-level error from Google
			 * @example Keyword policy violation
			 */
			adGroupError?: string
			/**
			 * @description Google ad group identifier
			 * @example customers/123/adGroups/456
			 */
			adGroupId?: string
			/**
			 * @description Ad group audience targeting
			 * @example {
			 *       "geoLocations": [
			 *         {
			 *           "key": "geoTargetConstants/2840",
			 *           "name": "United States"
			 *         }
			 *       ],
			 *       "locales": [
			 *         {
			 *           "key": "languageConstants/1000",
			 *           "name": "English"
			 *         }
			 *       ]
			 *     }
			 */
			audience?: components['schemas']['GoogleAdGroupAudienceDTO']
			/**
			 * @description Custom channels flag
			 * @example false
			 */
			customChannels?: boolean
			/**
			 * @description Google Ads ad group resource ID
			 * @example customers/123/adGroups/456
			 */
			googleAdGroupId?: string
			/**
			 * @description Google audience resource ID
			 * @example customers/123/audiences/789
			 */
			googleAudienceId?: string
			/**
			 * @description Ad group identifier
			 * @example ag_abc123
			 */
			id?: string
			/**
			 * @description Keyword targeting
			 * @example {
			 *       "positives": [
			 *         {
			 *           "keyword": "digital marketing",
			 *           "matchType": "BROAD"
			 *         }
			 *       ],
			 *       "negatives": [
			 *         {
			 *           "keyword": "free digital marketing",
			 *           "matchType": "BROAD"
			 *         }
			 *       ]
			 *     }
			 */
			keywords?: components['schemas']['GoogleKeywordsDTO']
			/**
			 * @description Ad group name
			 * @example Ad Group 1
			 */
			name?: string
			/**
			 * @description Ad group publishing status
			 * @example PUBLISHED
			 * @enum {string}
			 */
			publishingStatus?:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHED'
				| 'PUBLISHING'
				| 'FAILED'
				| 'IN_REVIEW'
				| 'PAUSED'
				| 'ARCHIVED'
				| 'WITH_ISSUES'
				| 'REJECTED'
			/**
			 * @description Selected channel placements
			 * @example [
			 *       "YOUTUBE_IN_STREAM"
			 *     ]
			 */
			selectedChannels?: (
				| 'GMAIL'
				| 'YOUTUBE_IN_STREAM'
				| 'YOUTUBE_SHORTS'
				| 'YOUTUBE_IN_FEED'
				| 'DISCOVER'
				| 'DISPLAY'
			)[]
		}
		GoogleAdGroupResponseDTO: {
			/**
			 * @description Parent campaign id
			 * @example 6a846b1eb112242a53b21cb0
			 */
			adCampaignId: string
			/**
			 * @description Ads in this group
			 * @example [
			 *       {
			 *         "id": "6a846b2db112242a53b21d03",
			 *         "name": "Ad 1",
			 *         "mediaType": "IMAGE",
			 *         "headlines": [
			 *           "Buy Now",
			 *           "Best Deals"
			 *         ],
			 *         "longHeadlines": [
			 *           "Discover Great Deals Today"
			 *         ],
			 *         "descriptions": [
			 *           "Great products"
			 *         ],
			 *         "finalUrl": "https://example.com",
			 *         "path1": "",
			 *         "path2": "",
			 *         "isDeleted": false,
			 *         "adError": "",
			 *         "publishingStatus": "DRAFT",
			 *         "adId": "ad_internal_abc",
			 *         "adCampaignId": "6a846b1eb112242a53b21cb0",
			 *         "adGroupId": "6a846b2db112242a53b21d01",
			 *         "googleAdId": "",
			 *         "media": [
			 *           {
			 *             "type": "IMAGE",
			 *             "url": "https://storage.googleapis.com/ad-assets/spring-promo.jpg"
			 *           }
			 *         ],
			 *         "callToActionLabel": "LEARN_MORE",
			 *         "businessName": "",
			 *         "youtubeVideoLinks": [
			 *           "https://www.youtube.com/watch?v=M7lc1UVf-VE"
			 *         ],
			 *         "carouselCards": [
			 *           {
			 *             "headline": "Buy Now",
			 *             "description": "Great products",
			 *             "imageUrl": "https://storage.googleapis.com/ad-assets/card-1.jpg"
			 *           }
			 *         ],
			 *         "placements": [
			 *           "YOUTUBE_IN_STREAM"
			 *         ],
			 *         "customChannels": false
			 *       }
			 *     ]
			 */
			adContent: components['schemas']['GoogleAdContentDTO'][]
			/**
			 * @description Publish error, empty when none
			 * @example
			 */
			adGroupError: string
			/**
			 * @description Ad group level targeting
			 * @example {
			 *       "locales": [
			 *         {
			 *           "name": "English",
			 *           "key": "1000",
			 *           "id": "1000",
			 *           "resourceName": "languageConstants/1000"
			 *         }
			 *       ],
			 *       "geoLocations": [
			 *         {
			 *           "key": "geoTargetConstants/2840",
			 *           "id": "ChIJOwg_06VPwokRYv534QaPC8g",
			 *           "name": "New York",
			 *           "countryName": "United States",
			 *           "type": "city",
			 *           "radius": 25,
			 *           "radiusUnit": "mi",
			 *           "selectionType": "include",
			 *           "resourceName": "customers/123/geoTargetConstants/2840",
			 *           "placeId": "ChIJOwg_06VPwokRYv534QaPC8g",
			 *           "formattedAddress": "New York, NY, USA",
			 *           "geometry": {
			 *             "location": {
			 *               "lat": 40.7128,
			 *               "lng": -74.006
			 *             },
			 *             "locationType": "APPROXIMATE"
			 *           },
			 *           "addressComponents": [
			 *             {
			 *               "longName": "New York",
			 *               "shortName": "NY",
			 *               "types": [
			 *                 "locality",
			 *                 "political"
			 *               ]
			 *             }
			 *           ]
			 *         }
			 *       ],
			 *       "gender": [
			 *         {
			 *           "enum": "MALE",
			 *           "negative": false
			 *         }
			 *       ],
			 *       "ageRange": [
			 *         {
			 *           "enum": "AGE_RANGE_25_34",
			 *           "negative": false
			 *         }
			 *       ],
			 *       "segments": [
			 *         "customers/6776452901/userLists/9215680180"
			 *       ],
			 *       "targetInterests": {
			 *         "affinity": [
			 *           "customers/6776452901/userInterests/80351"
			 *         ],
			 *         "inMarket": [
			 *           "customers/6776452901/userInterests/80148"
			 *         ]
			 *       }
			 *     }
			 */
			audience: components['schemas']['GoogleCampaignAudienceDTO']
			/**
			 * @description Created at
			 * @example 2026-08-18T14:24:45.722Z
			 */
			createdAt: string
			/**
			 * @description Whether channel placements were chosen manually
			 * @example false
			 */
			customChannels: boolean
			/**
			 * @description Google Ads ad group id, empty until published
			 * @example
			 */
			googleAdGroupId: string
			/**
			 * @description Linked Google audience id, empty when none
			 * @example
			 */
			googleAudienceId: string
			/**
			 * @description Ad group identifier
			 * @example 6a846b2db112242a53b21d01
			 */
			id: string
			/**
			 * @description Keyword targeting, as positive and negative match objects
			 * @example {
			 *       "positives": [
			 *         "running shoes"
			 *       ],
			 *       "negatives": [
			 *         "free running shoes"
			 *       ]
			 *     }
			 */
			keywords: {
				[key: string]: unknown
			}
			/**
			 * @description Ad group name
			 * @example Ad Group 1
			 */
			name: string
			/**
			 * @description Publishing status
			 * @example DRAFT
			 * @enum {string}
			 */
			publishingStatus:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHED'
				| 'PUBLISHING'
				| 'FAILED'
				| 'IN_REVIEW'
				| 'PAUSED'
				| 'ARCHIVED'
				| 'WITH_ISSUES'
				| 'REJECTED'
			/**
			 * @description Channel placements, Demand Gen only
			 * @example [
			 *       "GMAIL",
			 *       "YOUTUBE_IN_STREAM"
			 *     ]
			 */
			selectedChannels: (
				| 'GMAIL'
				| 'YOUTUBE_IN_STREAM'
				| 'YOUTUBE_SHORTS'
				| 'YOUTUBE_IN_FEED'
				| 'DISCOVER'
				| 'DISPLAY'
			)[]
			/**
			 * @description Updated at
			 * @example 2026-08-18T14:36:29.400Z
			 */
			updatedAt: string
		}
		GoogleAdScheduleDTO: {
			/**
			 * @description Day of week
			 * @example MONDAY
			 * @enum {string}
			 */
			dayOfWeek:
				| 'FRIDAY'
				| 'MONDAY'
				| 'SATURDAY'
				| 'SUNDAY'
				| 'THURSDAY'
				| 'TUESDAY'
				| 'UNKNOWN'
				| 'UNSPECIFIED'
				| 'WEDNESDAY'
				| 'ALL_DAYS'
				| 'MONDAY_TO_FRIDAY'
				| 'SATURDAY_AND_SUNDAY'
			/**
			 * @description Start time (HH:MM)
			 * @example 09:00
			 */
			from: string
			/**
			 * @description End time (HH:MM)
			 * @example 17:00
			 */
			to: string
		}
		GoogleAdScheduleEntryDTO: {
			/**
			 * @description Mongo subdocument id. Note this is `_id`, not `id` — the id transform applies to the top-level document only.
			 * @example 6a855ca9867e604d24f4b8fa
			 */
			_id?: string
			/**
			 * @description Day or day-group the window applies to
			 * @example ALL_DAYS
			 * @enum {string}
			 */
			dayOfWeek:
				| 'FRIDAY'
				| 'MONDAY'
				| 'SATURDAY'
				| 'SUNDAY'
				| 'THURSDAY'
				| 'TUESDAY'
				| 'UNKNOWN'
				| 'UNSPECIFIED'
				| 'WEDNESDAY'
				| 'ALL_DAYS'
				| 'MONDAY_TO_FRIDAY'
				| 'SATURDAY_AND_SUNDAY'
			/**
			 * @description Window start as `HH_MM` with an underscore separator, not a colon
			 * @example 09_00
			 */
			from: string
			/**
			 * @description Window end as `HH_MM` with an underscore separator
			 * @example 17_30
			 */
			to: string
		}
		GoogleAdwordsConversionDTO: {
			/**
			 * @description Google Ads conversion action id
			 * @example 7086809727
			 */
			conversion_action_id: string
			/**
			 * @description Conversion action name
			 * @example Offline purchase
			 */
			conversion_name: string
			/**
			 * @description Always `UPLOAD` on this branch
			 * @example UPLOAD
			 */
			conversion_source: string
		}
		GoogleAgeRangeTargetDTO: {
			/**
			 * @description Age bucket to target
			 * @example AGE_RANGE_25_34
			 * @enum {string}
			 */
			enum:
				| 'AGE_RANGE_18_24'
				| 'AGE_RANGE_25_34'
				| 'AGE_RANGE_35_44'
				| 'AGE_RANGE_45_54'
				| 'AGE_RANGE_55_64'
				| 'AGE_RANGE_65_UP'
				| 'AGE_RANGE_UNDETERMINED'
			/**
			 * @description Whether this is a negative target
			 * @example false
			 */
			negative: boolean
		}
		GoogleAssetImageDTO: {
			/**
			 * @description Error message if asset upload failed
			 * @example Image too large
			 */
			error?: string
			/**
			 * @description Asset name
			 * @example Logo
			 */
			name?: string
			/**
			 * @description Google Ads resource name
			 * @example customers/123/assets/456
			 */
			resourceName?: string
			/**
			 * @description Image URL
			 * @example https://example.com/logo.png
			 */
			url: string
		}
		GoogleAssetsDTO: {
			/**
			 * @description Business logo asset
			 * @example {
			 *       "url": "https://example.com/logo.png",
			 *       "name": "Business Logo"
			 *     }
			 */
			businessLogo?: components['schemas']['GoogleAssetImageDTO']
			/**
			 * @description Call extension asset resource names
			 * @example [
			 *       "customers/123/assets/456"
			 *     ]
			 */
			calls?: string[]
			/**
			 * @description Image assets
			 * @example [
			 *       {
			 *         "url": "https://example.com/logo.png",
			 *         "name": "Logo"
			 *       }
			 *     ]
			 */
			images?: components['schemas']['GoogleAssetImageDTO'][]
			/**
			 * @description Lead form asset resource name
			 * @example customers/123/assets/321
			 */
			leadForm?: string
			/**
			 * @description Sitelink asset resource names
			 * @example [
			 *       "customers/123/assets/789"
			 *     ]
			 */
			sitelinks?: string[]
		}
		GoogleAssetsPagingDTO: {
			/**
			 * @description Cursor for the next page of results, or null when there are no more pages
			 * @example 100
			 */
			next: string | null
		}
		GoogleAudienceAgeRangeDTO: {
			/**
			 * @description Upper bound of the range, inclusive. Absent for the open-ended 65+ range.
			 * @example 64
			 */
			maxAge?: number
			/**
			 * @description Lower bound of the range, inclusive
			 * @example 18
			 */
			minAge: number
		}
		GoogleAudienceDimensionsDTO: {
			/**
			 * @description Targeted age ranges. Returned as spans, which may cover several Google buckets.
			 * @example [
			 *       {
			 *         "minAge": 18,
			 *         "maxAge": 64
			 *       }
			 *     ]
			 */
			ageRanges: components['schemas']['GoogleAudienceAgeRangeDTO'][]
			/**
			 * @description Segment targeting
			 * @example {
			 *       "customAudiences": [
			 *         "customers/6776452901/customAudiences/901256299"
			 *       ],
			 *       "userLists": [
			 *         "customers/6776452901/userLists/9144367872"
			 *       ],
			 *       "userInterests": [
			 *         "customers/6776452901/userInterests/80276"
			 *       ]
			 *     }
			 */
			audienceSegments: components['schemas']['GoogleAudienceSegmentsDTO']
			/**
			 * @description Targeted genders
			 * @example [
			 *       "MALE"
			 *     ]
			 */
			genders: ('MALE' | 'FEMALE' | 'UNDETERMINED')[]
			/**
			 * @description Targeted household income bands, in Google `INCOME_RANGE_*` form
			 * @example [
			 *       "INCOME_RANGE_0_50"
			 *     ]
			 */
			incomeRanges: string[]
			/**
			 * @description Whether users of unknown age are included. Omitted when not set.
			 * @example true
			 */
			isAgeUnknown?: boolean
			/**
			 * @description Whether users of unknown household income are included. Omitted when not set.
			 * @example true
			 */
			isHouseHoldIncomeUnknown?: boolean
			/**
			 * @description Targeted parental statuses
			 * @example [
			 *       "PARENT"
			 *     ]
			 */
			parentalStatuses: ('PARENT' | 'NOT_A_PARENT' | 'UNDETERMINED')[]
		}
		GoogleAudienceDTO: {
			/**
			 * @description Inclusion targeting
			 * @example {
			 *       "ageRanges": [
			 *         {
			 *           "minAge": 18,
			 *           "maxAge": 64
			 *         }
			 *       ],
			 *       "genders": [
			 *         "MALE"
			 *       ],
			 *       "incomeRanges": [
			 *         "INCOME_RANGE_0_50"
			 *       ],
			 *       "parentalStatuses": [
			 *         "PARENT"
			 *       ],
			 *       "audienceSegments": {
			 *         "customAudiences": [
			 *           "customers/6776452901/customAudiences/901256299"
			 *         ],
			 *         "userLists": [
			 *           "customers/6776452901/userLists/9144367872"
			 *         ],
			 *         "userInterests": [
			 *           "customers/6776452901/userInterests/80276"
			 *         ]
			 *       },
			 *       "isAgeUnknown": true,
			 *       "isHouseHoldIncomeUnknown": true
			 *     }
			 */
			dimensions: components['schemas']['GoogleAudienceDimensionsDTO']
			/**
			 * @description Exclusion targeting
			 * @example {
			 *       "userLists": [
			 *         "customers/6776452901/userLists/8999046675"
			 *       ]
			 *     }
			 */
			exclusionDimension: components['schemas']['GoogleAudienceExclusionDimensionDTO']
			/**
			 * @description Audience id
			 * @example 330214962
			 */
			id: string
			/**
			 * @description Audience name
			 * @example Returning customers
			 */
			name: string
			/**
			 * @description Google Ads resource name
			 * @example customers/6776452901/audiences/330214962
			 */
			resourceName: string
			/**
			 * @description Scope the audience is defined at
			 * @example CUSTOMER
			 */
			scope: string
			/**
			 * @description Audience status
			 * @example ENABLED
			 */
			status: string
		}
		GoogleAudienceExclusionDimensionDTO: {
			/**
			 * @description User list resource names excluded from the audience
			 * @example [
			 *       "customers/6776452901/userLists/8999046675"
			 *     ]
			 */
			userLists: string[]
		}
		GoogleAudienceSegmentsDTO: {
			/**
			 * @description Custom audience resource names
			 * @example [
			 *       "customers/6776452901/customAudiences/901256299"
			 *     ]
			 */
			customAudiences: string[]
			/**
			 * @description User interest resource names. Omitted entirely when the audience targets none.
			 * @example [
			 *       "customers/6776452901/userInterests/80276"
			 *     ]
			 */
			userInterests?: string[]
			/**
			 * @description User list resource names
			 * @example [
			 *       "customers/6776452901/userLists/9144367872"
			 *     ]
			 */
			userLists: string[]
		}
		GoogleAudiencesPagingDTO: {
			/**
			 * @description Cursor for the next page of results, or null when there are no more pages
			 * @example 100
			 */
			next: string | null
		}
		GoogleBiddingStrategyDTO: {
			/**
			 * @description Bidding strategy type
			 * @example MAXIMIZE_CONVERSIONS
			 */
			type?: string
			/**
			 * @description Bid value in micros
			 * @example 1000000
			 */
			value?: number
		}
		GoogleBiddingStrategyResponseDTO: {
			/**
			 * @description Bidding strategy
			 * @example MAXIMIZE_CONVERSIONS
			 */
			type: string
			/**
			 * @description Target value for the strategy, 0 when unset
			 * @example 0
			 */
			value: number
		}
		GoogleBudgetDTO: {
			/**
			 * @description Budget amount in micros
			 * @example 5000
			 */
			amount?: number
			/**
			 * @description Budget type
			 * @example DAILY
			 * @enum {string}
			 */
			budgetType?: 'DAILY' | 'LIFETIME'
			/**
			 * @description Schedule end date
			 * @example 2024-12-31
			 */
			scheduleEndDate?: string
			/**
			 * @description Schedule start date
			 * @example 2024-01-01
			 */
			scheduleStartDate?: string
		}
		GoogleCampaignAudienceDTO: {
			/**
			 * @description Age range targeting
			 * @example [
			 *       {
			 *         "enum": "AGE_RANGE_25_34",
			 *         "negative": false
			 *       }
			 *     ]
			 */
			ageRange?: components['schemas']['GoogleAgeRangeTargetDTO'][]
			/**
			 * @description Gender targeting
			 * @example [
			 *       {
			 *         "enum": "MALE",
			 *         "negative": false
			 *       }
			 *     ]
			 */
			gender?: components['schemas']['GoogleGenderTargetDTO'][]
			/**
			 * @description Geographic targeting
			 * @example [
			 *       {
			 *         "key": "geoTargetConstants/2840",
			 *         "id": "ChIJOwg_06VPwokRYv534QaPC8g",
			 *         "name": "New York",
			 *         "countryName": "United States",
			 *         "type": "city",
			 *         "radius": 25,
			 *         "radiusUnit": "mi",
			 *         "selectionType": "include",
			 *         "resourceName": "customers/123/geoTargetConstants/2840",
			 *         "placeId": "ChIJOwg_06VPwokRYv534QaPC8g",
			 *         "formattedAddress": "New York, NY, USA",
			 *         "geometry": {
			 *           "location": {
			 *             "lat": 40.7128,
			 *             "lng": -74.006
			 *           },
			 *           "locationType": "APPROXIMATE"
			 *         },
			 *         "addressComponents": [
			 *           {
			 *             "longName": "New York",
			 *             "shortName": "NY",
			 *             "types": [
			 *               "locality",
			 *               "political"
			 *             ]
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			geoLocations: components['schemas']['GoogleGeoLocationDTO'][]
			/**
			 * @description Language targeting
			 * @example [
			 *       {
			 *         "name": "English",
			 *         "key": "1000",
			 *         "id": "1000",
			 *         "resourceName": "languageConstants/1000"
			 *       }
			 *     ]
			 */
			locales: components['schemas']['GoogleLocaleDTO'][]
			/**
			 * @description Audience segment resource names
			 * @example [
			 *       "customers/6776452901/userLists/9215680180"
			 *     ]
			 */
			segments?: string[]
			/**
			 * @description Affinity and in-market interests
			 * @example {
			 *       "affinity": [
			 *         "customers/6776452901/userInterests/80351"
			 *       ],
			 *       "inMarket": [
			 *         "customers/6776452901/userInterests/80148"
			 *       ]
			 *     }
			 */
			targetInterests?: components['schemas']['GoogleTargetInterestsDTO']
		}
		GoogleCampaignBudgetDTO: {
			/**
			 * @description Budget amount in account currency
			 * @example 50
			 */
			amount: number
			/**
			 * @description Budget cadence
			 * @example DAILY
			 */
			budgetType: string
			/**
			 * @description Schedule end
			 * @example 2026-09-18T00:00:00.000Z
			 */
			scheduleEndDate?: string
			/**
			 * @description Schedule start
			 * @example 2026-08-18T00:00:00.000Z
			 */
			scheduleStartDate?: string
		}
		GoogleCampaignGoalDTO: {
			/**
			 * @description Whether this is a custom conversion goal
			 * @example false
			 */
			isCustomConversionGoal?: boolean
			/**
			 * @description Campaign goal type
			 * @example CLICK
			 * @enum {string}
			 */
			type: 'CONVERSIONS' | 'CLICK' | 'YOUTUBE_ENGAGEMENT'
			/**
			 * @description Goal value (e.g. conversion action resource name)
			 * @example customers/123/conversionActions/456
			 */
			value?: string
		}
		GoogleCampaignGoalResponseDTO: {
			/**
			 * @description Whether the goal is a custom conversion goal
			 * @example false
			 */
			isCustomConversionGoal?: boolean
			/**
			 * @description Goal type
			 * @example CONVERSIONS
			 * @enum {string}
			 */
			type: 'CONVERSIONS' | 'CLICK' | 'YOUTUBE_ENGAGEMENT'
			/**
			 * @description Goal value — a conversion category, or a conversion action resource name for custom goals
			 * @example ADD_TO_CART
			 */
			value?: string
		}
		GoogleCampaignMetaDTO: {
			/**
			 * @description Opportunity-score result, stored as a JSON **string** rather than an object — parse before use. Present only after the campaign has been evaluated.
			 * @example {"opportunityScore":18,"confidence":"High","band":"Low","categories":[],"fixItems":[]}
			 */
			evaluate?: string
		}
		GoogleCampaignReportingResponseDTO: {
			/**
			 * @description Google Ads campaign id
			 * @example 22209847663
			 */
			campaignId: string
			/**
			 * @description Per-day metric rows
			 * @example [
			 *       {
			 *         "campaign": {
			 *           "resourceName": "customers/6776452901/campaigns/22209847663",
			 *           "startDate": "2025-02-06",
			 *           "endDate": "2037-12-30"
			 *         },
			 *         "metrics": {
			 *           "impressions": 6041,
			 *           "clicks": 180,
			 *           "costMicros": 5421341,
			 *           "averageCpc": 864547.05,
			 *           "conversions": 0,
			 *           "averageCpm": 25877259.57,
			 *           "costPerConversion": 0,
			 *           "ctr": 0.115
			 *         },
			 *         "segments": {
			 *           "date": "2025-02-07"
			 *         }
			 *       }
			 *     ]
			 */
			grouped: components['schemas']['GoogleCampaignReportingRowDTO'][]
			/**
			 * @description Attributed leads count, as a string
			 * @example 0
			 */
			leads: string
			/**
			 * @description Campaign name
			 * @example Spring promotion
			 */
			name: string
			/**
			 * @description Advertising channel the campaign runs on
			 * @example SEARCH
			 */
			objective: string
			/**
			 * @description Publishing status held by this product
			 * @example PAUSED
			 */
			publishingStatus: string
			/**
			 * @description When the campaign started serving
			 * @example 2025-02-07T07:05:03.891Z
			 */
			startTime: string
			/**
			 * @description When the campaign stopped serving
			 * @example 2025-02-10T07:05:03.000Z
			 */
			stopTime: string
		}
		GoogleCampaignReportingRowDTO: {
			/**
			 * @description Campaign the row belongs to
			 * @example {
			 *       "resourceName": "customers/6776452901/campaigns/22209847663",
			 *       "startDate": "2025-02-06",
			 *       "endDate": "2037-12-30"
			 *     }
			 */
			campaign: components['schemas']['GoogleCampaignReportingWindowDTO']
			/**
			 * @description Metrics for the day
			 * @example {
			 *       "impressions": 6041,
			 *       "clicks": 180,
			 *       "costMicros": 5421341,
			 *       "averageCpc": 864547.05,
			 *       "conversions": 0,
			 *       "averageCpm": 25877259.57,
			 *       "costPerConversion": 0,
			 *       "ctr": 0.115
			 *     }
			 */
			metrics: components['schemas']['GoogleReportingMetricsDTO']
			/**
			 * @description The day this row covers. Absent on the synthetic row returned when Google reports no activity for the window — that row carries only `campaign` and an empty `metrics`.
			 * @example {
			 *       "date": "2025-02-07"
			 *     }
			 */
			segments?: {
				[key: string]: string
			}
		}
		GoogleCampaignReportingWindowDTO: {
			/**
			 * @description Campaign end date. Google uses a far-future date such as 2037-12-30 for open-ended campaigns.
			 * @example 2037-12-30
			 */
			endDate: string
			/**
			 * @description Google Ads resource name
			 * @example customers/6776452901/campaigns/22209847663
			 */
			resourceName: string
			/**
			 * @description Campaign start date
			 * @example 2025-02-06
			 */
			startDate: string
		}
		GoogleCampaignResponseDTO: {
			/**
			 * @description Ad groups with their ads
			 * @example [
			 *       {
			 *         "id": "6a846b2db112242a53b21d01",
			 *         "name": "Ad Group 1",
			 *         "adCampaignId": "6a846b1eb112242a53b21cb0",
			 *         "googleAdGroupId": "",
			 *         "publishingStatus": "DRAFT",
			 *         "adGroupError": "",
			 *         "keywords": {
			 *           "positives": [
			 *             "running shoes"
			 *           ],
			 *           "negatives": [
			 *             "free running shoes"
			 *           ]
			 *         },
			 *         "customChannels": false,
			 *         "selectedChannels": [
			 *           "GMAIL",
			 *           "YOUTUBE_IN_STREAM"
			 *         ],
			 *         "audience": {
			 *           "locales": [
			 *             {
			 *               "name": "English",
			 *               "key": "1000",
			 *               "id": "1000",
			 *               "resourceName": "languageConstants/1000"
			 *             }
			 *           ],
			 *           "geoLocations": [
			 *             {
			 *               "key": "geoTargetConstants/2840",
			 *               "id": "ChIJOwg_06VPwokRYv534QaPC8g",
			 *               "name": "New York",
			 *               "countryName": "United States",
			 *               "type": "city",
			 *               "radius": 25,
			 *               "radiusUnit": "mi",
			 *               "selectionType": "include",
			 *               "resourceName": "customers/123/geoTargetConstants/2840",
			 *               "placeId": "ChIJOwg_06VPwokRYv534QaPC8g",
			 *               "formattedAddress": "New York, NY, USA",
			 *               "geometry": {
			 *                 "location": {
			 *                   "lat": 40.7128,
			 *                   "lng": -74.006
			 *                 },
			 *                 "locationType": "APPROXIMATE"
			 *               },
			 *               "addressComponents": [
			 *                 {
			 *                   "longName": "New York",
			 *                   "shortName": "NY",
			 *                   "types": [
			 *                     "locality",
			 *                     "political"
			 *                   ]
			 *                 }
			 *               ]
			 *             }
			 *           ],
			 *           "gender": [
			 *             {
			 *               "enum": "MALE",
			 *               "negative": false
			 *             }
			 *           ],
			 *           "ageRange": [
			 *             {
			 *               "enum": "AGE_RANGE_25_34",
			 *               "negative": false
			 *             }
			 *           ],
			 *           "segments": [
			 *             "customers/6776452901/userLists/9215680180"
			 *           ],
			 *           "targetInterests": {
			 *             "affinity": [
			 *               "customers/6776452901/userInterests/80351"
			 *             ],
			 *             "inMarket": [
			 *               "customers/6776452901/userInterests/80148"
			 *             ]
			 *           }
			 *         },
			 *         "googleAudienceId": "",
			 *         "adContent": [
			 *           {
			 *             "id": "6a846b2db112242a53b21d03",
			 *             "name": "Ad 1",
			 *             "mediaType": "IMAGE",
			 *             "headlines": [
			 *               "Buy Now",
			 *               "Best Deals"
			 *             ],
			 *             "longHeadlines": [
			 *               "Discover Great Deals Today"
			 *             ],
			 *             "descriptions": [
			 *               "Great products"
			 *             ],
			 *             "finalUrl": "https://example.com",
			 *             "path1": "",
			 *             "path2": "",
			 *             "isDeleted": false,
			 *             "adError": "",
			 *             "publishingStatus": "DRAFT",
			 *             "adId": "ad_internal_abc",
			 *             "adCampaignId": "6a846b1eb112242a53b21cb0",
			 *             "adGroupId": "6a846b2db112242a53b21d01",
			 *             "googleAdId": "",
			 *             "media": [
			 *               {
			 *                 "type": "IMAGE",
			 *                 "url": "https://storage.googleapis.com/ad-assets/spring-promo.jpg"
			 *               }
			 *             ],
			 *             "callToActionLabel": "LEARN_MORE",
			 *             "businessName": "",
			 *             "youtubeVideoLinks": [
			 *               "https://www.youtube.com/watch?v=M7lc1UVf-VE"
			 *             ],
			 *             "carouselCards": [
			 *               {
			 *                 "headline": "Buy Now",
			 *                 "description": "Great products",
			 *                 "imageUrl": "https://storage.googleapis.com/ad-assets/card-1.jpg"
			 *               }
			 *             ],
			 *             "placements": [
			 *               "YOUTUBE_IN_STREAM"
			 *             ],
			 *             "customChannels": false
			 *           }
			 *         ],
			 *         "createdAt": "2026-08-18T14:24:45.722Z",
			 *         "updatedAt": "2026-08-18T14:36:29.400Z"
			 *       }
			 *     ]
			 */
			adGroups: components['schemas']['GoogleAdGroupResponseDTO'][]
			/**
			 * @description Ad scheduling windows, empty when the campaign runs continuously
			 * @example [
			 *       {
			 *         "dayOfWeek": "ALL_DAYS",
			 *         "from": "09_00",
			 *         "to": "17_30",
			 *         "_id": "6a855ca9867e604d24f4b8fa"
			 *       }
			 *     ]
			 */
			adSchedule: components['schemas']['GoogleAdScheduleEntryDTO'][]
			/**
			 * @description Advertising channel
			 * @example DEMAND_GEN
			 * @enum {string}
			 */
			advertisingChannelType: 'SEARCH' | 'DEMAND_GEN'
			/**
			 * @description Attached assets by kind
			 * @example {
			 *       "calls": [
			 *         "customers/6776452901/assets/112233445"
			 *       ],
			 *       "sitelinks": [
			 *         "customers/6776452901/assets/112233446"
			 *       ],
			 *       "leadForm": "customers/6776452901/assets/112233447",
			 *       "images": [
			 *         "customers/6776452901/assets/112233448"
			 *       ]
			 *     }
			 */
			assets: {
				[key: string]: unknown
			}
			/**
			 * @description Campaign level targeting
			 * @example {
			 *       "locales": [
			 *         {
			 *           "name": "English",
			 *           "key": "1000",
			 *           "id": "1000",
			 *           "resourceName": "languageConstants/1000"
			 *         }
			 *       ],
			 *       "geoLocations": [
			 *         {
			 *           "key": "geoTargetConstants/2840",
			 *           "id": "ChIJOwg_06VPwokRYv534QaPC8g",
			 *           "name": "New York",
			 *           "countryName": "United States",
			 *           "type": "city",
			 *           "radius": 25,
			 *           "radiusUnit": "mi",
			 *           "selectionType": "include",
			 *           "resourceName": "customers/123/geoTargetConstants/2840",
			 *           "placeId": "ChIJOwg_06VPwokRYv534QaPC8g",
			 *           "formattedAddress": "New York, NY, USA",
			 *           "geometry": {
			 *             "location": {
			 *               "lat": 40.7128,
			 *               "lng": -74.006
			 *             },
			 *             "locationType": "APPROXIMATE"
			 *           },
			 *           "addressComponents": [
			 *             {
			 *               "longName": "New York",
			 *               "shortName": "NY",
			 *               "types": [
			 *                 "locality",
			 *                 "political"
			 *               ]
			 *             }
			 *           ]
			 *         }
			 *       ],
			 *       "gender": [
			 *         {
			 *           "enum": "MALE",
			 *           "negative": false
			 *         }
			 *       ],
			 *       "ageRange": [
			 *         {
			 *           "enum": "AGE_RANGE_25_34",
			 *           "negative": false
			 *         }
			 *       ],
			 *       "segments": [
			 *         "customers/6776452901/userLists/9215680180"
			 *       ],
			 *       "targetInterests": {
			 *         "affinity": [
			 *           "customers/6776452901/userInterests/80351"
			 *         ],
			 *         "inMarket": [
			 *           "customers/6776452901/userInterests/80148"
			 *         ]
			 *       }
			 *     }
			 */
			audience: components['schemas']['GoogleCampaignAudienceDTO']
			/**
			 * @description Bidding configuration
			 * @example {
			 *       "type": "MAXIMIZE_CONVERSIONS",
			 *       "value": 0
			 *     }
			 */
			biddingStrategy: components['schemas']['GoogleBiddingStrategyResponseDTO']
			/**
			 * @description Budget configuration
			 * @example {
			 *       "budgetType": "DAILY",
			 *       "amount": 50,
			 *       "scheduleStartDate": "2026-08-18T00:00:00.000Z",
			 *       "scheduleEndDate": "2026-09-18T00:00:00.000Z"
			 *     }
			 */
			budget: components['schemas']['GoogleCampaignBudgetDTO']
			/**
			 * @description Campaign goal
			 * @example {
			 *       "type": "CONVERSIONS",
			 *       "value": "ADD_TO_CART",
			 *       "isCustomConversionGoal": false
			 *     }
			 */
			campaignGoal: components['schemas']['GoogleCampaignGoalResponseDTO']
			/**
			 * @description Created at
			 * @example 2026-08-18T14:24:30.868Z
			 */
			createdAt: string
			/**
			 * @description User who created the campaign
			 * @example hzN33mfYO5c1LHqsExRC
			 */
			createdBy: string
			/**
			 * @description Google Ads customer id the campaign belongs to
			 * @example 6776452901
			 */
			googleAdAccountId: string
			/**
			 * @description Campaign identifier
			 * @example 6a846b1eb112242a53b21cb0
			 */
			id: string
			/**
			 * @description Whether the campaign is declared as EU political advertising
			 * @example false
			 */
			isEuPoliticalAds: boolean
			/**
			 * @description Location identifier
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Ancillary campaign metadata
			 * @example {
			 *       "evaluate": "{\"opportunityScore\":18,\"confidence\":\"High\",\"band\":\"Low\",\"categories\":[],\"fixItems\":[]}"
			 *     }
			 */
			meta?: components['schemas']['GoogleCampaignMetaDTO']
			/**
			 * @description Campaign name
			 * @example Spring promotion
			 */
			name: string
			/**
			 * @description Network placement settings
			 * @example {
			 *       "targetSearchNetwork": true,
			 *       "targetContentNetwork": false
			 *     }
			 */
			networkSettings: components['schemas']['GoogleNetworkSettingsDTO']
			/**
			 * @description Publishing status
			 * @example DRAFT
			 * @enum {string}
			 */
			publishingStatus:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHED'
				| 'PUBLISHING'
				| 'FAILED'
				| 'IN_REVIEW'
				| 'PAUSED'
				| 'ARCHIVED'
				| 'WITH_ISSUES'
				| 'REJECTED'
			/**
			 * @description Where the campaign was created from
			 * @example AD_MANAGER
			 */
			source: string
			/**
			 * @description Whether the campaign has edits not yet published
			 * @example false
			 */
			unpublishedChanges: boolean
			/**
			 * @description Updated at
			 * @example 2026-08-18T14:36:29.195Z
			 */
			updatedAt: string
			/**
			 * @description User who last updated the campaign
			 * @example hzN33mfYO5c1LHqsExRC
			 */
			updatedBy: string
		}
		GoogleCarouselCardDTO: {
			/**
			 * @description Call to action label
			 * @example LEARN_MORE
			 */
			callToActionLabel?: string
			/**
			 * @description Card final URL
			 * @example https://example.com
			 */
			finalUrl?: string
			/**
			 * @description Card headline
			 * @example Shop Now
			 */
			headline?: string
			/**
			 * @description Card media items
			 * @example [
			 *       {
			 *         "type": "IMAGE",
			 *         "src": "https://example.com/card.jpg"
			 *       }
			 *     ]
			 */
			media?: components['schemas']['GoogleMediaDTO'][]
		}
		GoogleConversionActionDTO: {
			/**
			 * @description All-conversions count for the requested window
			 * @example 0
			 */
			allConversions: number
			/**
			 * @description All-conversions value for the requested window
			 * @example 0
			 */
			allConversionsValue: number
			/**
			 * @description Conversion action category
			 * @example CONVERTED_LEAD
			 * @enum {string}
			 */
			category:
				| 'DEFAULT'
				| 'PAGE_VIEW'
				| 'PURCHASE'
				| 'SIGNUP'
				| 'LEAD'
				| 'DOWNLOAD'
				| 'ADD_TO_CART'
				| 'BEGIN_CHECKOUT'
				| 'SUBSCRIBE_PAID'
				| 'PHONE_CALL_LEAD'
				| 'IMPORTED_LEAD'
				| 'SUBMIT_LEAD_FORM'
				| 'BOOK_APPOINTMENT'
				| 'REQUEST_QUOTE'
				| 'GET_DIRECTIONS'
				| 'OUTBOUND_CLICK'
				| 'CONTACT'
				| 'ENGAGEMENT'
				| 'STORE_VISIT'
				| 'STORE_SALE'
				| 'QUALIFIED_LEAD'
				| 'CONVERTED_LEAD'
			/**
			 * @description How conversions are counted per click
			 * @example ONE_PER_CLICK
			 * @enum {string}
			 */
			countingType: 'ONE_PER_CLICK' | 'MANY_PER_CLICK'
			/**
			 * @description ISO currency for the default value. `XXX` is the ISO code for "no currency" and appears when unset.
			 * @example USD
			 */
			defaultCurrencyCode: string
			/**
			 * @description Default conversion value, 0 when unset
			 * @example 5
			 */
			defaultValue: number
			/**
			 * @description Google Ads conversion action id
			 * @example 7618389481
			 */
			id: string
			/**
			 * @description Whether this action feeds the Conversions reporting metric
			 * @example true
			 */
			includeInConversionsMetric: boolean
			/**
			 * @description Conversion action name
			 * @example Offline purchase
			 */
			name: string
			/**
			 * @description Whether the action is primary for its conversion goal
			 * @example true
			 */
			primaryForGoal: boolean
			/**
			 * @description Google Ads resource name
			 * @example customers/6776452901/conversionActions/7618389481
			 */
			resourceName: string
			/**
			 * @description Conversion action status
			 * @example ENABLED
			 */
			status: string
			/**
			 * @description Conversion action type
			 * @example UPLOAD_CLICKS
			 * @enum {string}
			 */
			type:
				| 'UPLOAD_CLICKS'
				| 'UPLOAD_CALLS'
				| 'WEBPAGE'
				| 'LEAD_FORM_SUBMIT'
				| 'AD_CALL'
		}
		GoogleConversionAttributionSettingsDTO: {
			/**
			 * @description Attribution model applied to this conversion action
			 * @example GOOGLE_SEARCH_ATTRIBUTION_DATA_DRIVEN
			 * @enum {string}
			 */
			attributionModel:
				| 'GOOGLE_SEARCH_ATTRIBUTION_DATA_DRIVEN'
				| 'GOOGLE_ADS_LAST_CLICK'
		}
		GoogleConversionDetailDTO: {
			/**
			 * @description Attribution configuration
			 * @example {
			 *       "attributionModel": "GOOGLE_SEARCH_ATTRIBUTION_DATA_DRIVEN"
			 *     }
			 */
			attributionModelSettings: components['schemas']['GoogleConversionAttributionSettingsDTO']
			/**
			 * @description Conversion action category
			 * @example PURCHASE
			 * @enum {string}
			 */
			category:
				| 'DEFAULT'
				| 'PAGE_VIEW'
				| 'PURCHASE'
				| 'SIGNUP'
				| 'LEAD'
				| 'DOWNLOAD'
				| 'ADD_TO_CART'
				| 'BEGIN_CHECKOUT'
				| 'SUBSCRIBE_PAID'
				| 'PHONE_CALL_LEAD'
				| 'IMPORTED_LEAD'
				| 'SUBMIT_LEAD_FORM'
				| 'BOOK_APPOINTMENT'
				| 'REQUEST_QUOTE'
				| 'GET_DIRECTIONS'
				| 'OUTBOUND_CLICK'
				| 'CONTACT'
				| 'ENGAGEMENT'
				| 'STORE_VISIT'
				| 'STORE_SALE'
				| 'QUALIFIED_LEAD'
				| 'CONVERTED_LEAD'
			/**
			 * @description Click-through lookback window in days, returned as a string
			 * @example 90
			 */
			clickThroughLookbackWindowDays: string
			/**
			 * @description How conversions are counted per click
			 * @example MANY_PER_CLICK
			 * @enum {string}
			 */
			countingType: 'ONE_PER_CLICK' | 'MANY_PER_CLICK'
			/**
			 * @description Google Ads conversion action id
			 * @example 7142742902
			 */
			id: string
			/**
			 * @description Whether this action feeds the Conversions reporting metric
			 * @example true
			 */
			includeInConversionsMetric: boolean
			/**
			 * @description Conversion action name
			 * @example Offline purchase
			 */
			name: string
			/**
			 * @description Google Ads resource name
			 * @example customers/6776452901/conversionActions/7142742902
			 */
			resourceName: string
			/**
			 * @description Conversion action status. `REMOVED` actions are still readable by id.
			 * @example ENABLED
			 */
			status: string
			/**
			 * @description Conversion action type
			 * @example UPLOAD_CLICKS
			 * @enum {string}
			 */
			type:
				| 'UPLOAD_CLICKS'
				| 'UPLOAD_CALLS'
				| 'WEBPAGE'
				| 'LEAD_FORM_SUBMIT'
				| 'AD_CALL'
			/**
			 * @description Value configuration
			 * @example {
			 *       "defaultValue": 0,
			 *       "defaultCurrencyCode": "XXX",
			 *       "alwaysUseDefaultValue": true
			 *     }
			 */
			valueSettings: components['schemas']['GoogleConversionValueSettingsDTO']
			/**
			 * @description View-through lookback window in days, returned as a string
			 * @example 1
			 */
			viewThroughLookbackWindowDays: string
		}
		GoogleConversionGoalsPagingDTO: {
			/**
			 * @description Cursor for the next page of results, or null when there are no more pages
			 * @example 100
			 */
			next: string | null
		}
		GoogleConversionsPagingDTO: {
			/**
			 * @description Offset cursor for the next page, or null when there are no more pages
			 * @example 40
			 */
			next: string | null
		}
		GoogleConversionValueSettingsDTO: {
			/**
			 * @description Whether the default value overrides any value sent with the conversion
			 * @example true
			 */
			alwaysUseDefaultValue: boolean
			/**
			 * @description ISO currency for the default value. `XXX` is the ISO code for "no currency" and appears when unset.
			 * @example XXX
			 */
			defaultCurrencyCode: string
			/**
			 * @description Default conversion value, 0 when unset
			 * @example 0
			 */
			defaultValue: number
		}
		GoogleCreateIntegrationResponseDTO: {
			/**
			 * @description Mongoose internal version key
			 * @example 0
			 */
			__v: number
			/**
			 * @description Integration identifier, as `_id` rather than `id`
			 * @example 677ebaed998e79ec25fc612b
			 */
			_id: string
			/**
			 * @description Connected Google Ads customer id
			 * @example 6776452901
			 */
			adAccountId: string
			/**
			 * @description Identifier of the OAuth connection backing this integration
			 * @example gZddldBd8SWA7C
			 */
			connectionId: string
			/**
			 * @description Created at
			 * @example 2025-01-08T17:50:37.952Z
			 */
			createdAt: string
			/**
			 * @description Location identifier
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Manager (MCC) customer id above the account
			 * @example 6776452901
			 */
			mccId: string
			/**
			 * @description Connection state
			 * @example connected
			 * @enum {string}
			 */
			status: 'connected' | 'expired' | 'disconnected'
			/**
			 * @description Updated at
			 * @example 2026-08-19T08:12:05.304Z
			 */
			updatedAt: string
			/**
			 * @description Google People API resource name of the connected user
			 * @example people/1154723318699
			 */
			userId: string
		}
		GoogleCustomSegmentSummaryDTO: {
			/**
			 * @description Segment description
			 * @example Visitors interested in running shoes
			 */
			description?: string
			/**
			 * @description Segment id
			 * @example 874396901
			 */
			id: string
			/**
			 * @description Google's own custom-audience type, moved here because `type` is reused as the discriminator.
			 * @example AUTO
			 * @enum {string}
			 */
			interestType?:
				| 'AUTO'
				| 'INTEREST'
				| 'PURCHASE_INTENT'
				| 'SEARCH'
				| 'UNKNOWN'
				| 'UNSPECIFIED'
			/**
			 * @description Segment name
			 * @example Running shoe shoppers
			 */
			name: string
			/**
			 * @description Google Ads resource name
			 * @example customers/6776452901/customAudiences/874396901
			 */
			resourceName: string
			/**
			 * @description Segment status
			 * @example ENABLED
			 */
			status: string
			/**
			 * @description Always the literal `CUSTOM_SEGMENTS`. The service overwrites Google's own type with this constant so the value can be used as the discriminator that tells custom-audience entries apart from user-list entries in the merged `ALL` listing.
			 * @example CUSTOM_SEGMENTS
			 * @enum {string}
			 */
			type: 'CUSTOM_SEGMENTS'
		}
		GoogleDataSegmentDetailDTO: {
			/**
			 * @description Whether the account owns the list or it was shared in
			 * @example OWNED
			 * @enum {string}
			 */
			accessReason?: 'OWNED' | 'SHARED'
			/**
			 * @description Tag actions backing a basic list. Present for basic user lists only.
			 * @example {
			 *       "actions": [
			 *         {
			 *           "conversionAction": "customers/6776452901/conversionActions/7618389481"
			 *         }
			 *       ]
			 *     }
			 */
			basicUserList?: {
				[key: string]: unknown
			}
			/**
			 * @description Source app for a CRM-based list. Present for CRM_BASED lists only.
			 * @example {
			 *       "uploadKeyType": "CONTACT_INFO",
			 *       "dataSourceType": "FIRST_PARTY"
			 *     }
			 */
			crmBasedUserList?: {
				[key: string]: unknown
			}
			/**
			 * @description User list description
			 * @example Visitors in the last 30 days
			 */
			description?: string
			/**
			 * @description This product's own record of the list, merged in when one exists locally. Absent for lists this service did not create.
			 * @example {
			 *       "locationId": "ve9EPM428h8vShlRW1KT",
			 *       "segmentId": "9215680180",
			 *       "source": "smartList"
			 *     }
			 */
			extras?: {
				[key: string]: unknown
			}
			/**
			 * @description User list id
			 * @example 9215680180
			 */
			id: string
			/**
			 * @description Combination rules. Present for LOGICAL lists only.
			 * @example {
			 *       "rules": [
			 *         {
			 *           "operator": "ALL",
			 *           "ruleOperands": [
			 *             {
			 *               "userList": "customers/6776452901/userLists/9215680180"
			 *             }
			 *           ]
			 *         }
			 *       ]
			 *     }
			 */
			logicalUserList?: {
				[key: string]: unknown
			}
			/**
			 * @description Seed lists, country codes, and expansion level. Present for LOOKALIKE lists only.
			 * @example {
			 *       "seedUserListIds": [
			 *         "9215680180"
			 *       ],
			 *       "countryCodes": [
			 *         "US"
			 *       ],
			 *       "expansionLevel": "BALANCED"
			 *     }
			 */
			lookalikeUserList?: {
				[key: string]: unknown
			}
			/**
			 * @description User list name
			 * @example Website visitors
			 */
			name: string
			/**
			 * @description Whether the list can be edited through the API
			 * @example false
			 */
			readOnly?: boolean
			/**
			 * @description Google Ads resource name
			 * @example customers/6776452901/userLists/9215680180
			 */
			resourceName: string
			/**
			 * @description Rule definition and pre-population status. Present for rule-based lists, and carries the flexible-rule operands when the list uses them.
			 * @example {
			 *       "prepopulationStatus": "FINISHED"
			 *     }
			 */
			ruleBasedUserList?: {
				[key: string]: unknown
			}
			/**
			 * @description Display-network size, returned as a string rather than a number
			 * @example 0
			 */
			sizeForDisplay?: string
			/**
			 * @description Search-network size, returned as a string rather than a number
			 * @example 0
			 */
			sizeForSearch?: string
			/**
			 * @description How the list is populated. Unlike the listing endpoint, this value is not remapped.
			 * @example RULE_BASED
			 * @enum {string}
			 */
			type:
				| 'CRM_BASED'
				| 'RULE_BASED'
				| 'LOOKALIKE'
				| 'LOGICAL'
				| 'EXTERNAL_REMARKETING'
				| 'SIMILAR'
		}
		GoogleDataSegmentDTO: {
			/**
			 * @description Whether the account owns the list or it was shared in
			 * @example OWNED
			 * @enum {string}
			 */
			accessReason: 'OWNED' | 'SHARED'
			/**
			 * @description Status of the list within this account
			 * @example ENABLED
			 */
			accountUserListStatus: string
			/**
			 * @description User list id
			 * @example 9215680180
			 */
			id: string
			/**
			 * @description Combination metadata. Present only for LOGICAL lists, and returned empty.
			 * @example {}
			 */
			logicalUserList?: {
				[key: string]: unknown
			}
			/**
			 * @description Whether the list is open to new members
			 * @example OPEN
			 */
			membershipStatus: string
			/**
			 * @description User list name
			 * @example Website visitors
			 */
			name: string
			/**
			 * @description Whether the list can be edited through the API
			 * @example false
			 */
			readOnly: boolean
			/**
			 * @description Google Ads resource name
			 * @example customers/6776452901/userLists/9215680180
			 */
			resourceName: string
			/**
			 * @description Rule metadata. Present only for rule-based lists such as WEBSITE_VISITOR and YOUTUBE.
			 * @example {
			 *       "prepopulationStatus": "FINISHED"
			 *     }
			 */
			ruleBasedUserList?: components['schemas']['GoogleRuleBasedUserListInfoDTO']
			/**
			 * @description Display-network size, returned as a string rather than a number
			 * @example 0
			 */
			sizeForDisplay: string
			/**
			 * @description Search-network size, returned as a string rather than a number
			 * @example 0
			 */
			sizeForSearch: string
			/**
			 * @description User list status
			 * @example ENABLED
			 */
			status: string
			/**
			 * @description How the list is populated
			 * @example WEBSITE_VISITOR
			 * @enum {string}
			 */
			type:
				| 'CRM_BASED'
				| 'WEBSITE_VISITOR'
				| 'LOOKALIKE'
				| 'LOGICAL'
				| 'YOUTUBE'
		}
		GoogleEntityAdDTO: {
			/**
			 * @description Ad id
			 * @example 730847006298
			 */
			id: string
			/**
			 * @description Display name, derived from the ad headline where available and falling back to `Ad - {id}`
			 * @example Ad - 730847006298
			 */
			name: string
			/**
			 * @description Google Ads resource name
			 * @example customers/6776452901/ads/730847006298
			 */
			resourceName: string
			/**
			 * @description Google Ads ad type
			 * @example RESPONSIVE_SEARCH_AD
			 */
			type: string
		}
		GoogleEntityAdGroupDTO: {
			/**
			 * @description Ad group id
			 * @example 175603784313
			 */
			id: string
			/**
			 * @description Ad group name
			 * @example Ad Group 1
			 */
			name: string
			/**
			 * @description Google Ads resource name
			 * @example customers/6776452901/adGroups/175603784313
			 */
			resourceName: string
			/**
			 * @description Ad group status
			 * @example ENABLED
			 */
			status: string
		}
		GoogleEntityCampaignDTO: {
			/**
			 * @description Campaign id
			 * @example 22173400513
			 */
			id: string
			/**
			 * @description Campaign name
			 * @example Spring promotion
			 */
			name: string
			/**
			 * @description Google Ads resource name
			 * @example customers/6776452901/campaigns/22173400513
			 */
			resourceName: string
			/**
			 * @description Campaign status
			 * @example PAUSED
			 */
			status: string
		}
		GoogleGenderTargetDTO: {
			/**
			 * @description Gender to target
			 * @example MALE
			 * @enum {string}
			 */
			enum: 'MALE' | 'FEMALE' | 'UNDETERMINED'
			/**
			 * @description Whether this is a negative target
			 * @example false
			 */
			negative: boolean
		}
		GoogleGeoLocationDTO: {
			/**
			 * @description Address components from Google Geocoding API
			 * @example [
			 *       {
			 *         "longName": "New York",
			 *         "shortName": "NY",
			 *         "types": [
			 *           "locality",
			 *           "political"
			 *         ]
			 *       }
			 *     ]
			 */
			addressComponents?: components['schemas']['GeoAddressComponentDTO'][]
			/**
			 * @description Country name
			 * @example United States
			 */
			countryName?: string
			/**
			 * @description Full formatted address string
			 * @example New York, NY, USA
			 */
			formattedAddress?: string
			/**
			 * @description Geometry data from Google Geocoding API
			 * @example {
			 *       "location": {
			 *         "lat": 40.7128,
			 *         "lng": -74.006
			 *       },
			 *       "locationType": "APPROXIMATE"
			 *     }
			 */
			geometry?: components['schemas']['GeoGeometryDTO']
			/**
			 * @description Location identifier (place_id)
			 * @example ChIJOwg_06VPwokRYv534QaPC8g
			 */
			id?: string
			/**
			 * @description Geo target constant resource name
			 * @example geoTargetConstants/2840
			 */
			key?: string
			/**
			 * @description Location display name
			 * @example New York
			 */
			name?: string
			/**
			 * @description Google place ID
			 * @example ChIJOwg_06VPwokRYv534QaPC8g
			 */
			placeId?: string
			/**
			 * @description Radius for proximity targeting
			 * @example 25
			 */
			radius?: number
			/**
			 * @description Radius unit
			 * @example mi
			 * @enum {string}
			 */
			radiusUnit?: 'km' | 'mi'
			/**
			 * @description Google Ads resource name
			 * @example customers/123/geoTargetConstants/2840
			 */
			resourceName?: string
			/**
			 * @description Include or exclude this location
			 * @example include
			 * @enum {string}
			 */
			selectionType?: 'include' | 'exclude'
			/**
			 * @description Location type (city, region, country, address, etc.)
			 * @example city
			 */
			type?: string
		}
		GoogleGeoTargetDTO: {
			/**
			 * @description Fully qualified name, comma separated from most to least specific
			 * @example Thane,Thane,Maharashtra,India
			 */
			canonicalName: string
			/**
			 * @description Two-letter ISO country code
			 * @example IN
			 */
			countryCode: string
			/**
			 * @description Geo target constant id
			 * @example 9040245
			 */
			id: string
			/**
			 * @description Location name
			 * @example Thane
			 */
			name: string
			/**
			 * @description Approximate addressable population, returned as a string rather than a number
			 * @example 3000000
			 */
			reach: string
			/**
			 * @description Google Ads resource name
			 * @example geoTargetConstants/9040245
			 */
			resourceName: string
			/**
			 * @description Target status
			 * @example ENABLED
			 */
			status: string
			/**
			 * @description Granularity of the target, e.g. Country, State, City, District, Postal Code
			 * @example City
			 */
			targetType: string
		}
		GoogleIntegrationDTO: {
			/**
			 * @description Connected Google Ads customer id, empty string when disconnected
			 * @example 6776452901
			 */
			adAccountId: string
			/**
			 * @description When the integration was created
			 * @example 2025-01-08T17:50:37.952Z
			 */
			createdAt: string
			/**
			 * @description Location identifier
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Connection state. Set to `disconnected` automatically if the selected account is no longer active.
			 * @example connected
			 * @enum {string}
			 */
			status: 'connected' | 'expired' | 'disconnected'
			/**
			 * @description When the integration was last updated
			 * @example 2026-08-11T11:57:25.917Z
			 */
			updatedAt: string
		}
		GoogleKeywordIdeaDTO: {
			/**
			 * @description Average monthly search volume, returned as a string rather than a number
			 * @example 450000
			 */
			avgMonthlySearches: string
			/**
			 * @description Suggested keyword
			 * @example crm software
			 */
			text: string
		}
		GoogleKeywordItemDTO: {
			/**
			 * @description Keyword text
			 * @example digital marketing
			 */
			keyword: string
			/**
			 * @description Match type (BROAD, PHRASE, EXACT)
			 * @example BROAD
			 */
			matchType: string
		}
		GoogleKeywordsDTO: {
			/**
			 * @description Negative keywords
			 * @example [
			 *       {
			 *         "keyword": "free",
			 *         "matchType": "EXACT"
			 *       }
			 *     ]
			 */
			negatives?: components['schemas']['GoogleKeywordItemDTO'][]
			/**
			 * @description Positive keywords
			 * @example [
			 *       {
			 *         "keyword": "digital marketing",
			 *         "matchType": "BROAD"
			 *       }
			 *     ]
			 */
			positives?: components['schemas']['GoogleKeywordItemDTO'][]
		}
		GoogleLanguageTargetDTO: {
			/**
			 * @description ISO language code
			 * @example en
			 */
			code: string
			/**
			 * @description Language constant id
			 * @example 1000
			 */
			id: string
			/**
			 * @description Language display name
			 * @example English
			 */
			name: string
			/**
			 * @description Google Ads resource name
			 * @example languageConstants/1000
			 */
			resourceName: string
		}
		GoogleLocaleDTO: {
			/**
			 * @description Language identifier
			 * @example 1000
			 */
			id?: string
			/**
			 * @description Language key
			 * @example 1000
			 */
			key?: string
			/**
			 * @description Language display name
			 * @example English
			 */
			name?: string
			/**
			 * @description Language resource name
			 * @example languageConstants/1000
			 */
			resourceName?: string
		}
		GoogleManagedAccountDTO: {
			/**
			 * @description Google Ads customer id of the account
			 * @example 6776452901
			 */
			accId: string
			/**
			 * @description Customer id of the manager (MCC) account above it
			 * @example 6776452901
			 */
			mccId: string
		}
		GoogleMediaDTO: {
			/**
			 * @description Error message if media failed
			 * @example Invalid format
			 */
			error?: string
			/**
			 * @description Image type classification
			 * @example SQUARE
			 */
			imageType?: string
			/**
			 * @description Is logo flag
			 * @example false
			 */
			isLogo?: boolean
			/**
			 * @description Media source URL
			 * @example https://example.com/image.jpg
			 */
			src?: string
			/**
			 * @description Media type
			 * @example IMAGE
			 * @enum {string}
			 */
			type?: 'IMAGE'
			/**
			 * @description Public URL of the media
			 * @example https://example.com/image.jpg
			 */
			url?: string
		}
		GoogleMutateResultDTO: {
			/**
			 * @description Resource name of the affected record, as returned by the Google Ads mutate call
			 * @example customers/6776452901/conversionActions/7086809727
			 */
			resourceName: string
		}
		GoogleNetworkSettingsDTO: {
			/**
			 * @description Serve on the Display/content network
			 * @example false
			 */
			targetContentNetwork: boolean
			/**
			 * @description Serve on the Search network
			 * @example true
			 */
			targetSearchNetwork: boolean
		}
		GooglePublishCampaignResponseDTO: {
			/**
			 * @description Mongoose internal version key
			 * @example 6
			 */
			__v: number
			/**
			 * @description Campaign identifier, as `_id` rather than `id`
			 * @example 6a8438b2b112242a53b1ea6a
			 */
			_id: string
			/**
			 * @description Ad scheduling windows
			 * @example [
			 *       {
			 *         "dayOfWeek": "ALL_DAYS",
			 *         "from": "09_00",
			 *         "to": "17_30",
			 *         "_id": "6a855ca9867e604d24f4b8fa"
			 *       }
			 *     ]
			 */
			adSchedule: components['schemas']['GoogleAdScheduleEntryDTO'][]
			/**
			 * @description Advertising channel
			 * @example SEARCH
			 * @enum {string}
			 */
			advertisingChannelType: 'SEARCH' | 'DEMAND_GEN'
			/**
			 * @description Attached assets by kind
			 * @example {
			 *       "calls": [
			 *         "customers/6776452901/assets/112233445"
			 *       ],
			 *       "sitelinks": [
			 *         "customers/6776452901/assets/112233446"
			 *       ],
			 *       "leadForm": "customers/6776452901/assets/112233447",
			 *       "images": [
			 *         "customers/6776452901/assets/112233448"
			 *       ]
			 *     }
			 */
			assets: {
				[key: string]: unknown
			}
			/**
			 * @description Campaign level targeting
			 * @example {
			 *       "locales": [
			 *         {
			 *           "name": "English",
			 *           "key": "1000",
			 *           "id": "1000",
			 *           "resourceName": "languageConstants/1000"
			 *         }
			 *       ],
			 *       "geoLocations": [
			 *         {
			 *           "key": "geoTargetConstants/2840",
			 *           "id": "ChIJOwg_06VPwokRYv534QaPC8g",
			 *           "name": "New York",
			 *           "countryName": "United States",
			 *           "type": "city",
			 *           "radius": 25,
			 *           "radiusUnit": "mi",
			 *           "selectionType": "include",
			 *           "resourceName": "customers/123/geoTargetConstants/2840",
			 *           "placeId": "ChIJOwg_06VPwokRYv534QaPC8g",
			 *           "formattedAddress": "New York, NY, USA",
			 *           "geometry": {
			 *             "location": {
			 *               "lat": 40.7128,
			 *               "lng": -74.006
			 *             },
			 *             "locationType": "APPROXIMATE"
			 *           },
			 *           "addressComponents": [
			 *             {
			 *               "longName": "New York",
			 *               "shortName": "NY",
			 *               "types": [
			 *                 "locality",
			 *                 "political"
			 *               ]
			 *             }
			 *           ]
			 *         }
			 *       ],
			 *       "gender": [
			 *         {
			 *           "enum": "MALE",
			 *           "negative": false
			 *         }
			 *       ],
			 *       "ageRange": [
			 *         {
			 *           "enum": "AGE_RANGE_25_34",
			 *           "negative": false
			 *         }
			 *       ],
			 *       "segments": [
			 *         "customers/6776452901/userLists/9215680180"
			 *       ],
			 *       "targetInterests": {
			 *         "affinity": [
			 *           "customers/6776452901/userInterests/80351"
			 *         ],
			 *         "inMarket": [
			 *           "customers/6776452901/userInterests/80148"
			 *         ]
			 *       }
			 *     }
			 */
			audience: components['schemas']['GoogleCampaignAudienceDTO']
			/**
			 * @description Bidding configuration. `value` is omitted for strategies that do not take a target.
			 * @example {
			 *       "type": "MAXIMIZE_CONVERSIONS",
			 *       "value": 0
			 *     }
			 */
			biddingStrategy: components['schemas']['GoogleBiddingStrategyResponseDTO']
			/**
			 * @description Budget configuration
			 * @example {
			 *       "budgetType": "DAILY",
			 *       "amount": 50,
			 *       "scheduleStartDate": "2026-08-18T00:00:00.000Z",
			 *       "scheduleEndDate": "2026-09-18T00:00:00.000Z"
			 *     }
			 */
			budget: components['schemas']['GoogleCampaignBudgetDTO']
			/**
			 * @description Created at
			 * @example 2026-08-18T10:49:22.412Z
			 */
			createdAt: string
			/**
			 * @description User who created the campaign
			 * @example uPy3hdVIuuNlbWOpBYGw
			 */
			createdBy: string
			/**
			 * @description Google Ads customer id
			 * @example 6776452901
			 */
			googleAdAccountId: string
			/**
			 * @description Publish error from Google, null when the request was accepted
			 * @example null
			 */
			googleError?: string | null
			/**
			 * @description Whether the campaign is declared as EU political advertising
			 * @example false
			 */
			isEuPoliticalAds: boolean
			/**
			 * @description Location identifier
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Ancillary campaign metadata
			 * @example {
			 *       "evaluate": "{\"opportunityScore\":18,\"confidence\":\"High\",\"band\":\"Low\",\"categories\":[],\"fixItems\":[]}"
			 *     }
			 */
			meta?: components['schemas']['GoogleCampaignMetaDTO']
			/**
			 * @description Campaign name
			 * @example Spring promotion
			 */
			name: string
			/**
			 * @description Network placement settings
			 * @example {
			 *       "targetSearchNetwork": true,
			 *       "targetContentNetwork": false
			 *     }
			 */
			networkSettings: components['schemas']['GoogleNetworkSettingsDTO']
			/**
			 * @description Status after the publish request, normally `PUBLISHING`
			 * @example PUBLISHING
			 * @enum {string}
			 */
			publishingStatus:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHED'
				| 'PUBLISHING'
				| 'FAILED'
				| 'IN_REVIEW'
				| 'PAUSED'
				| 'ARCHIVED'
				| 'WITH_ISSUES'
				| 'REJECTED'
			/**
			 * @description Where the campaign was created from
			 * @example AD_MANAGER
			 */
			source: string
			/**
			 * @description Updated at
			 * @example 2026-08-19T08:10:33.333Z
			 */
			updatedAt: string
			/**
			 * @description User who last updated the campaign
			 * @example hzN33mfYO5c1LHqsExRC
			 */
			updatedBy: string
		}
		GooglePublishingProgressDTO: {
			/**
			 * @description Campaign being published
			 * @example 6a8438b2b112242a53b1ea6a
			 */
			campaignId: string
			/**
			 * @description Whether any step failed
			 * @example false
			 */
			hasFailed: boolean
			/**
			 * @description Whether every step has finished
			 * @example false
			 */
			isComplete: boolean
			/**
			 * @description Steps completed so far
			 * @example 0
			 */
			processed: number
			/**
			 * @description Current publishing status
			 * @example PUBLISHING
			 * @enum {string}
			 */
			publishingStatus:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHED'
				| 'PUBLISHING'
				| 'FAILED'
				| 'IN_REVIEW'
				| 'PAUSED'
				| 'ARCHIVED'
				| 'WITH_ISSUES'
				| 'REJECTED'
			/**
			 * @description Total steps to process — the campaign plus its ad groups and ads
			 * @example 3
			 */
			total: number
		}
		GoogleReportingGroupDTO: {
			/**
			 * @description Metrics for the bucket
			 * @example {
			 *       "impressions": 6041,
			 *       "clicks": 180,
			 *       "costMicros": 5421341,
			 *       "averageCpc": 864547.05,
			 *       "conversions": 0,
			 *       "averageCpm": 25877259.57,
			 *       "costPerConversion": 0,
			 *       "ctr": 0.115
			 *     }
			 */
			metrics: components['schemas']['GoogleReportingMetricsDTO']
			/**
			 * @description The bucket this row covers. The key follows `groupBy` — `date`, `week` or `month` — and the value is the first day of the bucket.
			 * @example {
			 *       "week": "2026-08-03"
			 *     }
			 */
			segments: {
				[key: string]: string
			}
		}
		GoogleReportingListCampaignRowDTO: {
			/**
			 * @description Average revenue per sale. `type=AD_MANAGER` only.
			 * @example 0.00
			 */
			averageRevenue?: string
			/**
			 * @description Campaign fields, nested as Google returns them rather than flattened onto the row
			 * @example {
			 *       "resourceName": "customers/6776452901/campaigns/22209847663",
			 *       "id": "22209847663",
			 *       "name": "Spring promotion",
			 *       "status": "PAUSED"
			 *     }
			 */
			campaign: {
				[key: string]: unknown
			}
			/**
			 * @description Attributed leads count. `type=AD_MANAGER` only.
			 * @example 0
			 */
			leads?: string
			/**
			 * @description Google Ads metrics for the period
			 * @example {
			 *       "impressions": 6041,
			 *       "clicks": 180,
			 *       "costMicros": 5421341,
			 *       "averageCpc": 864547.05,
			 *       "conversions": 0,
			 *       "averageCpm": 25877259.57,
			 *       "costPerConversion": 0,
			 *       "ctr": 0.115
			 *     }
			 */
			metrics: components['schemas']['GoogleReportingMetricsDTO']
			/**
			 * @description Attributed revenue. Present only for `type=AD_MANAGER`.
			 * @example 0.00
			 */
			revenue?: string
			/**
			 * @description Attributed sales count. `type=AD_MANAGER` only.
			 * @example 0
			 */
			sales?: string
		}
		GoogleReportingListItemDTO: {
			/**
			 * @description Parent ad group id. Ad rows only.
			 * @example 177462089489
			 */
			adGroupId?: string
			/**
			 * @description Parent ad group name. Ad rows only.
			 * @example Ad Group 1
			 */
			adGroupName?: string
			/**
			 * @description Average revenue per sale, as a string
			 * @example 0
			 */
			averageRevenue: string
			/**
			 * @description Entity id
			 * @example 177462089489
			 */
			id: string
			/**
			 * @description Attributed leads count, as a string
			 * @example 0
			 */
			leads: string
			/**
			 * @description Google Ads metrics for the period
			 * @example {
			 *       "impressions": 6041,
			 *       "clicks": 180,
			 *       "costMicros": 5421341,
			 *       "averageCpc": 864547.05,
			 *       "conversions": 0,
			 *       "averageCpm": 25877259.57,
			 *       "costPerConversion": 0,
			 *       "ctr": 0.115
			 *     }
			 */
			metrics: components['schemas']['GoogleReportingMetricsDTO']
			/**
			 * @description Entity name. Ad rows drop the ad name during flattening, so it is not always present.
			 * @example Ad Group 1
			 */
			name?: string
			/**
			 * @description Google Ads resource name
			 * @example customers/6776452901/adGroups/177462089489
			 */
			resourceName?: string
			/**
			 * @description Attributed revenue, as a string
			 * @example 0
			 */
			revenue: string
			/**
			 * @description Attributed sales count, as a string
			 * @example 0
			 */
			sales: string
			/**
			 * @description Entity status
			 * @example ENABLED
			 */
			status?: string
		}
		GoogleReportingListKeywordRowDTO: {
			/**
			 * @description Google's raw ad group object, passed through alongside the flattened fields
			 * @example {
			 *       "resourceName": "customers/6776452901/adGroups/175603784313",
			 *       "id": "175603784313",
			 *       "name": "Ad Group 1"
			 *     }
			 */
			adGroup?: {
				[key: string]: unknown
			}
			/**
			 * @description Google's raw criterion object, passed through alongside the flattened fields
			 * @example {
			 *       "resourceName": "customers/6776452901/adGroupCriteria/175603784313~303338616",
			 *       "criterionId": "303338616",
			 *       "keyword": {
			 *         "text": "running shoes",
			 *         "matchType": "BROAD"
			 *       }
			 *     }
			 */
			adGroupCriterion?: {
				[key: string]: unknown
			}
			/**
			 * @description Name of the ad group the keyword belongs to
			 * @example Ad Group 1
			 */
			adGroupName: string
			/**
			 * @description Criterion id, flattened from `adGroupCriterion.criterionId`
			 * @example 303338616
			 */
			id: string
			/**
			 * @description Google's keyword view resource, passed through
			 * @example {
			 *       "resourceName": "customers/6776452901/keywordViews/175603784313~303338616"
			 *     }
			 */
			keywordView?: {
				[key: string]: unknown
			}
			/**
			 * @description Google Ads metrics for the period
			 * @example {
			 *       "impressions": 6041,
			 *       "clicks": 180,
			 *       "costMicros": 5421341,
			 *       "averageCpc": 864547.05,
			 *       "conversions": 0,
			 *       "averageCpm": 25877259.57,
			 *       "costPerConversion": 0,
			 *       "ctr": 0.115
			 *     }
			 */
			metrics: components['schemas']['GoogleReportingMetricsDTO']
			/**
			 * @description Keyword text, flattened from `adGroupCriterion.keyword.text`
			 * @example running shoes
			 */
			name: string
		}
		GoogleReportingMetricsDTO: {
			/**
			 * @description Average cost per click, in micros
			 * @example 864547.05
			 */
			averageCpc?: number
			/**
			 * @description Average cost per thousand impressions, in micros
			 * @example 25877259.57
			 */
			averageCpm?: number
			/**
			 * @description Clicks
			 * @example 180
			 */
			clicks?: number | string
			/**
			 * @description Conversions
			 * @example 0
			 */
			conversions?: number
			/**
			 * @description Spend in micros — divide by 1,000,000 for account currency
			 * @example 5421341
			 */
			costMicros?: number | string
			/**
			 * @description Cost per conversion, in micros
			 * @example 0
			 */
			costPerConversion?: number
			/**
			 * @description Click-through rate as a fraction, not a percentage
			 * @example 0.115
			 */
			ctr?: number
			/**
			 * @description Impressions
			 * @example 6041
			 */
			impressions?: number | string
		}
		GoogleReportingResponseDTO: {
			/**
			 * @description One entry per time bucket
			 * @example [
			 *       {
			 *         "segments": {
			 *           "week": "2026-08-03"
			 *         },
			 *         "metrics": {
			 *           "impressions": 6041,
			 *           "clicks": 180,
			 *           "costMicros": 5421341,
			 *           "averageCpc": 864547.05,
			 *           "conversions": 0,
			 *           "averageCpm": 25877259.57,
			 *           "costPerConversion": 0,
			 *           "ctr": 0.115
			 *         }
			 *       }
			 *     ]
			 */
			grouped: components['schemas']['GoogleReportingGroupDTO'][]
			/**
			 * @description Metrics summed across every bucket
			 * @example {
			 *       "impressions": 6041,
			 *       "clicks": 180,
			 *       "costMicros": 5421341,
			 *       "averageCpc": 864547.05,
			 *       "conversions": 0,
			 *       "averageCpm": 25877259.57,
			 *       "costPerConversion": 0,
			 *       "ctr": 0.115
			 *     }
			 */
			totals: components['schemas']['GoogleReportingMetricsDTO']
		}
		GoogleResourceNameDTO: {
			/**
			 * @description Resource name of the created or updated record
			 * @example customers/6776452901/conversionActions/7142718149
			 */
			resourceName: string
		}
		GoogleRuleBasedUserListInfoDTO: {
			/**
			 * @description Whether Google has finished pre-populating the list from historical traffic
			 * @example FINISHED
			 */
			prepopulationStatus: string
		}
		GoogleSegmentDetailDTO: {
			/**
			 * @description Segment id
			 * @example 874396901
			 */
			id: string
			/**
			 * @description Keywords, URLs and apps that define the segment
			 * @example [
			 *       {
			 *         "memberType": "KEYWORD",
			 *         "keyword": "running shoes",
			 *         "url": "www.example.com",
			 *         "app": "app.example.com"
			 *       }
			 *     ]
			 */
			members: components['schemas']['GoogleSegmentMemberDTO'][]
			/**
			 * @description Segment name
			 * @example Running shoe shoppers
			 */
			name: string
			/**
			 * @description Google Ads resource name
			 * @example customers/6776452901/customAudiences/874396901
			 */
			resourceName: string
			/**
			 * @description Segment status
			 * @example ENABLED
			 */
			status: string
			/**
			 * @description Google custom-audience type. `AUTO` is the default applied when none is supplied on create.
			 * @example AUTO
			 */
			type: string
		}
		GoogleSegmentMemberDTO: {
			/**
			 * @description App identifier, present when memberType is APP
			 * @example app.example.com
			 */
			app?: string
			/**
			 * @description Keyword, present when memberType is KEYWORD
			 * @example running shoes
			 */
			keyword?: string
			/**
			 * @description Which member field is populated on this entry
			 * @example KEYWORD
			 * @enum {string}
			 */
			memberType: 'KEYWORD' | 'URL' | 'APP'
			/**
			 * @description URL, present when memberType is URL
			 * @example www.example.com
			 */
			url?: string
		}
		GoogleSegmentsPagingDTO: {
			/**
			 * @description Cursor for the next page of results, or null when there are no more pages
			 * @example 100
			 */
			next: string | null
		}
		GoogleSuccessResponseDTO: {
			/**
			 * @description True when the operation succeeded
			 * @example true
			 */
			success: boolean
		}
		GoogleTargetInterestsDTO: {
			/**
			 * @description Affinity audience resource names
			 * @example [
			 *       "customers/6776452901/userInterests/80351"
			 *     ]
			 */
			affinity: string[]
			/**
			 * @description In-market audience resource names
			 * @example [
			 *       "customers/6776452901/userInterests/80148"
			 *     ]
			 */
			inMarket: string[]
		}
		GoogleTargetInterestsPagingDTO: {
			/**
			 * @description Cursor for the next page of results, or null when there are no more pages
			 * @example 100
			 */
			next: string | null
		}
		GoogleUserInfoDTO: {
			/**
			 * @description Display name on the connected Google account
			 * @example Jane Doe
			 */
			name: string
			/**
			 * @description Profile photo as a base64 data URI, truncated here for brevity
			 * @example data:image/jpeg;base64,iVBORw0KGgoAAAANSUhEUgAAAGQ...
			 */
			picture: string
		}
		GoogleYouTubeVideoLinkDTO: {
			/**
			 * @description YouTube video ID
			 * @example dQw4w9WgXcQ
			 */
			youtubeVideoId: string
		}
		GreetingCard: {
			/**
			 * @description Greeting card content
			 * @example [
			 *       "Learn more about our services"
			 *     ]
			 */
			content: string[]
			/**
			 * @description Greeting card style
			 * @example LIST_STYLE
			 * @enum {string}
			 */
			style: 'LIST_STYLE' | 'PARAGRAPH_STYLE'
			/**
			 * @description Greeting card title
			 * @example Welcome!
			 */
			title: string
		}
		HiddenFieldDTO: {
			/**
			 * @description Field name
			 * @example utm_source
			 */
			name: string
			/**
			 * @description Field value
			 * @example linkedin
			 */
			value: string
		}
		InternalServerErrorDTO: {
			/**
			 * @description Error message describing the server failure
			 * @example Internal Server Error
			 */
			message?: string
			/**
			 * @description HTTP status code for an unexpected server error
			 * @example 500
			 */
			statusCode?: number
		}
		KeywordSuggestionDTO: {
			/**
			 * @description Seed keywords
			 * @example [
			 *       "marketing"
			 *     ]
			 */
			keywords?: string[]
			/**
			 * @description Language code
			 * @example en
			 */
			languageCode?: string
			/**
			 * @description Target locations
			 * @example [
			 *       "US",
			 *       "CA"
			 *     ]
			 */
			locations?: string[]
			/**
			 * @description Target URL
			 * @example https://example.com
			 */
			url: string
		}
		LeadFormContentDTO: {
			/**
			 * @description Form description
			 * @example {
			 *       "localized": {
			 *         "en_US": "Fill out this quick form"
			 *       }
			 *     }
			 */
			description?: components['schemas']['LocalizedStringDTO']
			/**
			 * @description Form headline
			 * @example {
			 *       "localized": {
			 *         "en_US": "Get in touch"
			 *       }
			 *     }
			 */
			headline: components['schemas']['LocalizedStringDTO']
			/**
			 * @description Legal information
			 * @example {
			 *       "consents": [
			 *         {
			 *           "checkRequired": true,
			 *           "id": 1,
			 *           "consent": {
			 *             "localized": {
			 *               "en_US": "I agree"
			 *             }
			 *           }
			 *         }
			 *       ],
			 *       "privacyPolicyUrl": "https://example.com/privacy"
			 *     }
			 */
			legalInfo: components['schemas']['LegalInfoDTO']
			/**
			 * @description Post-submission info
			 * @example {
			 *       "message": {
			 *         "localized": {
			 *           "en_US": "Thank you!"
			 *         }
			 *       },
			 *       "callToAction": {
			 *         "callToActionTarget": {
			 *           "landingPageUrl": "https://example.com/thank-you"
			 *         },
			 *         "callToActionLabel": "LEARN_MORE"
			 *       }
			 *     }
			 */
			postSubmissionInfo: components['schemas']['PostSubmissionInfoDTO']
			/**
			 * @description Form questions
			 * @example [
			 *       {
			 *         "question": {
			 *           "localized": {
			 *             "en_US": "First name"
			 *           }
			 *         },
			 *         "name": "firstName",
			 *         "questionDetails": {
			 *           "textQuestionDetails": {}
			 *         }
			 *       }
			 *     ]
			 */
			questions: components['schemas']['LeadFormQuestionDTO'][]
		}
		LeadFormQuestionDTO: {
			/**
			 * @description Question field name
			 * @example firstName
			 */
			name: string
			/**
			 * @description Predefined field identifier
			 * @example FIRST_NAME
			 */
			predefinedField?: string
			/**
			 * @description Question text
			 * @example {
			 *       "localized": {
			 *         "en_US": "What is your first name?"
			 *       }
			 *     }
			 */
			question: components['schemas']['LocalizedStringDTO']
			/**
			 * @description Question type details
			 * @example {
			 *       "textQuestionDetails": {}
			 *     }
			 */
			questionDetails: components['schemas']['QuestionDetailsDTO']
		}
		LegalInfoDTO: {
			/**
			 * @description Consent entries
			 * @example [
			 *       {
			 *         "checkRequired": true,
			 *         "id": 1,
			 *         "consent": {
			 *           "localized": {
			 *             "en_US": "I agree to terms"
			 *           }
			 *         }
			 *       }
			 *     ]
			 */
			consents: components['schemas']['ConsentDTO'][]
			/**
			 * @description Legal disclaimer text
			 * @example {
			 *       "localized": {
			 *         "en_US": "By submitting, you accept our Privacy Policy"
			 *       }
			 *     }
			 */
			legalDisclaimer?: components['schemas']['LocalizedStringDTO']
			/**
			 * @description Privacy policy URL
			 * @example https://example.com/privacy
			 */
			privacyPolicyUrl: string
		}
		LinkedInAdAccountDetailDTO: {
			/**
			 * @description Account billing currency, ISO 4217
			 * @example USD
			 */
			currency: string
			/**
			 * @description LinkedIn ad account id. Returned as a number, unlike most ids in this API.
			 * @example 556129919
			 */
			id: number
			/**
			 * @description Account name
			 * @example Acme Test Account
			 */
			name: string
			/**
			 * @description Organization URN that owns the account, from LinkedIn `reference`
			 * @example urn:li:organization:2414183
			 */
			organizationId: string
			/**
			 * @description Organization logo URL. LinkedIn media URLs are time-limited and expire.
			 * @example https://media.licdn.com/dms/image/v2/.../company-logo_400_400?e=1788998400&v=beta&t=xc-DB8
			 */
			organizationLogo?: string
			/**
			 * @description Why the account can or cannot serve ads
			 * @example [
			 *       "RUNNABLE"
			 *     ]
			 */
			servingStatuses: string[]
			/**
			 * @description Account status
			 * @example ACTIVE
			 */
			status: string
		}
		LinkedInAdAccountDTO: {
			/**
			 * @description Account billing currency, ISO 4217
			 * @example USD
			 */
			currency: string
			/**
			 * @description LinkedIn ad account id. Returned as a number, unlike most ids in this API.
			 * @example 556129919
			 */
			id: number
			/**
			 * @description Account name
			 * @example Acme Test Account
			 */
			name: string
			/**
			 * @description Organization URN that owns the account, from LinkedIn `reference`
			 * @example urn:li:organization:2414183
			 */
			organizationId: string
			/**
			 * @description Why the account can or cannot serve ads
			 * @example [
			 *       "RUNNABLE"
			 *     ]
			 */
			servingStatuses: string[]
			/**
			 * @description Account status
			 * @example ACTIVE
			 */
			status: string
		}
		LinkedInAdCampaignDTO: {
			/**
			 * @description Parent campaign group id
			 * @example 6a840c5a1c2e6acf77b1d258
			 */
			adCampaignGroupId: string
			/**
			 * @description LinkedIn campaign id, set once published
			 * @example 869320926
			 */
			adCampaignId?: string
			/**
			 * @description Ads in this campaign
			 * @example [
			 *       {
			 *         "id": "6a840c7b1c2e6acf77b1d2a8",
			 *         "name": "Ad 1",
			 *         "adCampaignId": "6a840c7b1c2e6acf77b1d2a5",
			 *         "adCampaignGroupId": "6a840c5a1c2e6acf77b1d258",
			 *         "adId": "1554451156",
			 *         "publishingStatus": "FAILED",
			 *         "linkedInError": "",
			 *         "introductoryText": "Grow your pipeline this quarter",
			 *         "description": "",
			 *         "destinationUrl": "https://example.com",
			 *         "destinationFormId": "",
			 *         "callToActionLabel": "APPLY",
			 *         "contentReferenceString": "urn:li:share:7495384246371512320",
			 *         "media": [
			 *           {
			 *             "type": "image",
			 *             "src": "https://staging.files.leadconnectorhq.com/file/abc/def.png",
			 *             "name": "creative.png",
			 *             "headline": "Try it free",
			 *             "destinationUrl": "example.com",
			 *             "fileSizeBytes": 1066210,
			 *             "urn": "urn:li:image:D5610AQEjSUtmzK0rjw",
			 *             "_id": "6a840c881c2e6acf77b1d3c9"
			 *           }
			 *         ],
			 *         "createdAt": "2026-08-18T07:40:43.385Z",
			 *         "updatedAt": "2026-08-18T07:45:04.624Z"
			 *       }
			 *     ]
			 */
			ads: components['schemas']['LinkedInAdDTO'][]
			/**
			 * @description Targeting
			 * @example {
			 *       "geoLocations": [
			 *         {
			 *           "name": "Mumbai, Maharashtra, India",
			 *           "urn": "urn:li:geo:106164952",
			 *           "facetUrn": "urn:li:adTargetingFacet:locations",
			 *           "selectionType": "include"
			 *         }
			 *       ],
			 *       "targetAudience": {
			 *         "include": [
			 *           {
			 *             "facet": "urn:li:adTargetingFacet:locations",
			 *             "values": [
			 *               "urn:li:geo:106164952"
			 *             ]
			 *           }
			 *         ],
			 *         "exclude": [
			 *           {
			 *             "facet": "urn:li:adTargetingFacet:staffCountRanges",
			 *             "values": [
			 *               "urn:li:staffCountRange:SIZE_1"
			 *             ]
			 *           }
			 *         ]
			 *       }
			 *     }
			 */
			audience: components['schemas']['LinkedInCampaignAudienceDTO']
			/**
			 * @description Campaign type
			 * @example SPONSORED_UPDATES
			 * @enum {string}
			 */
			campaignType: 'SPONSORED_UPDATES'
			/**
			 * @description Created at
			 * @example 2026-08-18T07:40:43.369Z
			 */
			createdAt: string
			/**
			 * @description Ad campaign identifier
			 * @example 6a840c7b1c2e6acf77b1d2a5
			 */
			id: string
			/**
			 * @description Publish error from LinkedIn. Empty string when there is none.
			 * @example
			 */
			linkedInError: string
			/**
			 * @description Campaign locale
			 * @example {
			 *       "country": "US",
			 *       "language": "en"
			 *     }
			 */
			locale: components['schemas']['LinkedInLocaleDTO']
			/**
			 * @description Creative format
			 * @example STANDARD_UPDATE
			 * @enum {string}
			 */
			mediaType: 'STANDARD_UPDATE' | 'CAROUSEL' | 'SINGLE_VIDEO'
			/**
			 * @description Ad campaign name
			 * @example Ad set 1
			 */
			name: string
			/**
			 * @description Publishing status
			 * @example PAUSED
			 */
			publishingStatus: string
			/**
			 * @description Bid configuration
			 * @example {
			 *       "amount": 1
			 *     }
			 */
			unitCost?: components['schemas']['LinkedInUnitCostDTO']
			/**
			 * @description Updated at
			 * @example 2026-08-18T07:45:04.746Z
			 */
			updatedAt: string
		}
		LinkedInAdDTO: {
			/**
			 * @description Parent campaign group id
			 * @example 6a840c5a1c2e6acf77b1d258
			 */
			adCampaignGroupId: string
			/**
			 * @description Parent ad campaign id
			 * @example 6a840c7b1c2e6acf77b1d2a5
			 */
			adCampaignId: string
			/**
			 * @description LinkedIn ad id, set once published
			 * @example 1554451156
			 */
			adId?: string
			/**
			 * @description Call-to-action button label
			 * @example APPLY
			 */
			callToActionLabel: string
			/**
			 * @description URN of the underlying LinkedIn share, set once published
			 * @example urn:li:share:7495384246371512320
			 */
			contentReferenceString?: string
			/**
			 * @description Created at
			 * @example 2026-08-18T07:40:43.385Z
			 */
			createdAt: string
			/**
			 * @description Ad description
			 * @example
			 */
			description: string
			/**
			 * @description Lead form id when the ad routes to a form instead of a URL
			 * @example
			 */
			destinationFormId: string
			/**
			 * @description Click destination
			 * @example https://example.com
			 */
			destinationUrl: string
			/**
			 * @description Ad identifier
			 * @example 6a840c7b1c2e6acf77b1d2a8
			 */
			id: string
			/**
			 * @description Body copy above the creative
			 * @example Grow your pipeline this quarter
			 */
			introductoryText: string
			/**
			 * @description Rejection or publish error from LinkedIn. Empty string when there is none.
			 * @example
			 */
			linkedInError: string
			/**
			 * @description Creative media
			 * @example [
			 *       {
			 *         "type": "image",
			 *         "src": "https://staging.files.leadconnectorhq.com/file/abc/def.png",
			 *         "name": "creative.png",
			 *         "headline": "Try it free",
			 *         "destinationUrl": "example.com",
			 *         "fileSizeBytes": 1066210,
			 *         "urn": "urn:li:image:D5610AQEjSUtmzK0rjw",
			 *         "_id": "6a840c881c2e6acf77b1d3c9"
			 *       }
			 *     ]
			 */
			media: components['schemas']['LinkedInAdMediaDTO'][]
			/**
			 * @description Ad name
			 * @example Ad 1
			 */
			name: string
			/**
			 * @description Publishing status
			 * @example FAILED
			 */
			publishingStatus: string
			/**
			 * @description Updated at
			 * @example 2026-08-18T07:45:04.624Z
			 */
			updatedAt: string
		}
		LinkedInAdMediaDTO: {
			/**
			 * @description Mongo subdocument id. Note `_id`, not `id` — the transform applies to the top-level document only.
			 * @example 6a840c881c2e6acf77b1d3c9
			 */
			_id?: string
			/**
			 * @description Click destination for this media
			 * @example example.com
			 */
			destinationUrl?: string
			/**
			 * @description File size in bytes
			 * @example 1066210
			 */
			fileSizeBytes?: number
			/**
			 * @description Headline shown with this media
			 * @example Try it free
			 */
			headline?: string
			/**
			 * @description Original file name
			 * @example creative.png
			 */
			name: string
			/**
			 * @description Source URL of the uploaded file
			 * @example https://staging.files.leadconnectorhq.com/file/abc/def.png
			 */
			src: string
			/**
			 * @description Media kind
			 * @example image
			 */
			type: string
			/**
			 * @description LinkedIn media URN, set once the asset has been uploaded. Observed present on reads but absent from the upsert response, which also returns a new `_id` for the same media — the subdocument appears to be replaced on save.
			 * @example urn:li:image:D5610AQEjSUtmzK0rjw
			 */
			urn?: string
		}
		LinkedInBudgetDTO: {
			/**
			 * @description Budget amount in the account currency
			 * @example 30
			 */
			amount: number
			/**
			 * @description Budget cadence
			 * @example DAILY
			 * @enum {string}
			 */
			budgetType: 'DAILY' | 'LIFETIME'
			/**
			 * @description Schedule end
			 * @example 2026-09-17T07:40:10.110Z
			 */
			scheduleEndDate?: string
			/**
			 * @description Schedule start
			 * @example 2026-08-18T07:40:10.110Z
			 */
			scheduleStartDate?: string
		}
		LinkedInCampaignAudienceDTO: {
			/**
			 * @description Geographic targeting
			 * @example [
			 *       {
			 *         "name": "Mumbai, Maharashtra, India",
			 *         "urn": "urn:li:geo:106164952",
			 *         "facetUrn": "urn:li:adTargetingFacet:locations",
			 *         "selectionType": "include"
			 *       }
			 *     ]
			 */
			geoLocations: components['schemas']['LinkedInGeoLocationDTO'][]
			/**
			 * @description Attribute targeting, as nested include/exclude arrays
			 * @example {
			 *       "include": [
			 *         {
			 *           "facet": "urn:li:adTargetingFacet:locations",
			 *           "values": [
			 *             "urn:li:geo:106164952"
			 *           ]
			 *         }
			 *       ],
			 *       "exclude": [
			 *         {
			 *           "facet": "urn:li:adTargetingFacet:staffCountRanges",
			 *           "values": [
			 *             "urn:li:staffCountRange:SIZE_1"
			 *           ]
			 *         }
			 *       ]
			 *     }
			 */
			targetAudience?: {
				[key: string]: unknown
			}
		}
		LinkedInCampaignGroupDTO: {
			/**
			 * @description Budget optimisation mode
			 * @example MAXIMUM_DELIVERY
			 * @enum {string}
			 */
			adBudgetOptimization?: 'MAXIMUM_DELIVERY' | 'COST_CAP'
			/**
			 * @description LinkedIn campaign group id, set once published
			 * @example 1192521246
			 */
			adCampaignGroupId?: string
			/**
			 * @description Ad campaigns with their ads
			 * @example [
			 *       {
			 *         "id": "6a840c7b1c2e6acf77b1d2a5",
			 *         "name": "Ad set 1",
			 *         "adCampaignGroupId": "6a840c5a1c2e6acf77b1d258",
			 *         "adCampaignId": "869320926",
			 *         "publishingStatus": "PAUSED",
			 *         "linkedInError": "",
			 *         "campaignType": "SPONSORED_UPDATES",
			 *         "mediaType": "STANDARD_UPDATE",
			 *         "locale": {
			 *           "country": "US",
			 *           "language": "en"
			 *         },
			 *         "unitCost": {
			 *           "amount": 1
			 *         },
			 *         "audience": {
			 *           "geoLocations": [
			 *             {
			 *               "name": "Mumbai, Maharashtra, India",
			 *               "urn": "urn:li:geo:106164952",
			 *               "facetUrn": "urn:li:adTargetingFacet:locations",
			 *               "selectionType": "include"
			 *             }
			 *           ],
			 *           "targetAudience": {
			 *             "include": [
			 *               {
			 *                 "facet": "urn:li:adTargetingFacet:locations",
			 *                 "values": [
			 *                   "urn:li:geo:106164952"
			 *                 ]
			 *               }
			 *             ],
			 *             "exclude": [
			 *               {
			 *                 "facet": "urn:li:adTargetingFacet:staffCountRanges",
			 *                 "values": [
			 *                   "urn:li:staffCountRange:SIZE_1"
			 *                 ]
			 *               }
			 *             ]
			 *           }
			 *         },
			 *         "ads": [
			 *           {
			 *             "id": "6a840c7b1c2e6acf77b1d2a8",
			 *             "name": "Ad 1",
			 *             "adCampaignId": "6a840c7b1c2e6acf77b1d2a5",
			 *             "adCampaignGroupId": "6a840c5a1c2e6acf77b1d258",
			 *             "adId": "1554451156",
			 *             "publishingStatus": "FAILED",
			 *             "linkedInError": "",
			 *             "introductoryText": "Grow your pipeline this quarter",
			 *             "description": "",
			 *             "destinationUrl": "https://example.com",
			 *             "destinationFormId": "",
			 *             "callToActionLabel": "APPLY",
			 *             "contentReferenceString": "urn:li:share:7495384246371512320",
			 *             "media": [
			 *               {
			 *                 "type": "image",
			 *                 "src": "https://staging.files.leadconnectorhq.com/file/abc/def.png",
			 *                 "name": "creative.png",
			 *                 "headline": "Try it free",
			 *                 "destinationUrl": "example.com",
			 *                 "fileSizeBytes": 1066210,
			 *                 "urn": "urn:li:image:D5610AQEjSUtmzK0rjw",
			 *                 "_id": "6a840c881c2e6acf77b1d3c9"
			 *               }
			 *             ],
			 *             "createdAt": "2026-08-18T07:40:43.385Z",
			 *             "updatedAt": "2026-08-18T07:45:04.624Z"
			 *           }
			 *         ],
			 *         "createdAt": "2026-08-18T07:40:43.369Z",
			 *         "updatedAt": "2026-08-18T07:45:04.746Z"
			 *       }
			 *     ]
			 */
			adCampaigns: components['schemas']['LinkedInAdCampaignDTO'][]
			/**
			 * @description Budget configuration
			 * @example {
			 *       "budgetType": "DAILY",
			 *       "amount": 30,
			 *       "scheduleStartDate": "2026-08-18T07:40:10.110Z",
			 *       "scheduleEndDate": "2026-09-17T07:40:10.110Z"
			 *     }
			 */
			budget: components['schemas']['LinkedInBudgetDTO']
			/**
			 * @description Created at
			 * @example 2026-08-18T07:40:10.354Z
			 */
			createdAt: string
			/**
			 * @description User who created the group
			 * @example uPy3hdVIuuNlbWOpBYGw
			 */
			createdBy: string
			/**
			 * @description Campaign group identifier
			 * @example 6a840c5a1c2e6acf77b1d258
			 */
			id: string
			/**
			 * @description LinkedIn ad account id the group belongs to
			 * @example 556129919
			 */
			linkedInAdAccountId: string
			/**
			 * @description Publish or review error from LinkedIn. Empty string when there is none.
			 * @example
			 */
			linkedInError: string
			/**
			 * @description Location identifier
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Ancillary metadata
			 * @example {
			 *       "evaluate": "{\"opportunityScore\":60,\"confidence\":\"High\",\"band\":\"Medium\",\"categories\":[],\"fixItems\":[]}"
			 *     }
			 */
			meta?: components['schemas']['LinkedInCampaignGroupMetaDTO']
			/**
			 * @description Campaign group name
			 * @example Q3 demand generation
			 */
			name: string
			/**
			 * @description Campaign objective
			 * @example WEBSITE_VISIT
			 * @enum {string}
			 */
			objectiveType: 'LEAD_GENERATION' | 'WEBSITE_VISIT'
			/**
			 * @description Publishing status
			 * @example PAUSED
			 */
			publishingStatus: string
			/**
			 * @description Whether the group has edits not yet published. Absent on reads that have never been edited; set by the upsert.
			 * @example true
			 */
			unpublishedChanges?: boolean
			/**
			 * @description Updated at
			 * @example 2026-08-18T07:45:04.812Z
			 */
			updatedAt: string
			/**
			 * @description User who last updated the group
			 * @example uPy3hdVIuuNlbWOpBYGw
			 */
			updatedBy: string
		}
		LinkedInCampaignGroupMetaDTO: {
			/**
			 * @description Opportunity-score result, stored as a JSON **string** rather than an object — parse before use. Present only after the campaign group has been evaluated.
			 * @example {"opportunityScore":60,"confidence":"High","band":"Medium","categories":[],"fixItems":[]}
			 */
			evaluate?: string
		}
		LinkedInCampaignGroupReportingDTO: {
			/**
			 * @description Mongoose internal version key
			 * @example 0
			 */
			__v: number
			/**
			 * @description Campaign group record id, as `_id` rather than `id`
			 * @example 693c9998ce9aa51d56fa2c7a
			 */
			_id: string
			/**
			 * @description Budget optimisation mode
			 * @example MAXIMUM_DELIVERY
			 * @enum {string}
			 */
			adBudgetOptimization?: 'MAXIMUM_DELIVERY' | 'COST_CAP'
			/**
			 * @description LinkedIn campaign group id, set once published
			 * @example 807183436
			 */
			adCampaignGroupId?: string
			/**
			 * @description Budget configuration
			 * @example {
			 *       "budgetType": "DAILY",
			 *       "amount": 30,
			 *       "scheduleStartDate": "2026-08-18T07:40:10.110Z",
			 *       "scheduleEndDate": "2026-09-17T07:40:10.110Z"
			 *     }
			 */
			budget: components['schemas']['LinkedInBudgetDTO']
			/**
			 * @description Clicks
			 * @example 214
			 */
			clicks?: number
			/**
			 * @description Conversion rate as a percentage. Null when it cannot be computed.
			 * @example 3.74
			 */
			conversionRate?: number | null
			/**
			 * @description Spend in the account currency. Returned as a **string** on grouped rows, unlike in `totals`, and at full source precision. Parse as a decimal rather than a float.
			 * @example 576.05000000000014868
			 */
			costInLocalCurrency?: string
			/**
			 * @description Spend in USD. Returned as a **string** on grouped rows, unlike in `totals`, and at full source precision — e.g. `899.99999999999988713`. Parse as a decimal rather than a float.
			 * @example 576.049999999999648674
			 */
			costInUsd?: string
			/**
			 * @description Cost per click in the account currency. Null when it cannot be computed.
			 * @example 0.66
			 */
			cpc?: number | null
			/**
			 * @description Cost per lead. Null when it cannot be computed.
			 * @example 17.79
			 */
			cpl?: number | null
			/**
			 * @description Cost per thousand impressions. Null when it cannot be computed.
			 * @example 9.35
			 */
			cpm?: number | null
			/**
			 * @description Created at
			 * @example 2025-12-12T22:39:20.263Z
			 */
			createdAt: string
			/**
			 * @description Click-through rate as a percentage, e.g. 1.40 means 1.40%. Null when it cannot be computed.
			 * @example 1.4
			 */
			ctr?: number | null
			/**
			 * @description Last day covered by the row
			 * @example 2026-07-31
			 */
			dateEnd: string
			/**
			 * @description First day covered by the row
			 * @example 2026-07-01
			 */
			dateStart: string
			/**
			 * @description Conversions recorded on an external site after a click
			 * @example 6
			 */
			externalWebsitePostClickConversions?: number
			/**
			 * @description Impressions
			 * @example 15230
			 */
			impressions?: number
			/**
			 * @description LinkedIn ad account id
			 * @example 509444880
			 */
			linkedInAdAccountId: string
			/**
			 * @description Publish or review error. Empty string when there is none.
			 * @example
			 */
			linkedInError: string
			/**
			 * @description Location identifier
			 * @example ASYI07d4Xt8ifUCwVZyT
			 */
			locationId: string
			/**
			 * @description Campaign group name
			 * @example Q3 demand generation
			 */
			name: string
			/**
			 * @description Campaign objective
			 * @example LEAD_GENERATION
			 * @enum {string}
			 */
			objectiveType: 'LEAD_GENERATION' | 'WEBSITE_VISIT'
			/**
			 * @description Leads captured through a one-click lead form
			 * @example 8
			 */
			oneClickLeads?: number
			/**
			 * @description URNs of the entity this row is pivoted on — a sponsored account, campaign group or creative depending on the request. This is not the time bucket; that is carried by `dateStart`/`dateEnd`.
			 * @example [
			 *       "urn:li:sponsoredAccount:509444880"
			 *     ]
			 */
			pivotValues: string[]
			/**
			 * @description Publishing status
			 * @example PAUSED
			 */
			publishingStatus: string
			/**
			 * @description Updated at
			 * @example 2026-01-12T15:13:52.592Z
			 */
			updatedAt: string
		}
		LinkedInCreateLeadFormBodyDTO: {
			/**
			 * @description Form content
			 * @example {
			 *       "questions": [
			 *         {
			 *           "name": "lastName",
			 *           "label": "Last name",
			 *           "responseRequired": true,
			 *           "predefinedField": "LAST_NAME"
			 *         }
			 *       ],
			 *       "headline": {
			 *         "localized": {
			 *           "en_US": "Get in touch"
			 *         }
			 *       },
			 *       "postSubmissionInfo": {},
			 *       "legalInfo": {}
			 *     }
			 */
			content: components['schemas']['LeadFormContentDTO']
			/**
			 * @description Creation locale
			 * @example {
			 *       "country": "US",
			 *       "language": "en"
			 *     }
			 */
			creationLocale: components['schemas']['CreationLocaleDTO']
			/**
			 * @description Hidden fields
			 * @example [
			 *       {
			 *         "name": "utm_source",
			 *         "value": "linkedin"
			 *       }
			 *     ]
			 */
			hiddenFields?: components['schemas']['HiddenFieldDTO'][]
			/**
			 * @description Form name
			 * @example Contact Us
			 */
			name: string
			/**
			 * @description Form owner
			 * @example {
			 *       "sponsoredAccount": "urn:li:sponsoredAccount:123456"
			 *     }
			 */
			owner: components['schemas']['SponsoredAccountOwnerDTO']
			/**
			 * @description Form state
			 * @example PUBLISHED
			 * @enum {string}
			 */
			state: 'PUBLISHED'
		}
		LinkedInFormCallToActionDTO: {
			/**
			 * @description Button label
			 * @example VISIT_COMPANY_WEBSITE
			 */
			callToActionLabel: string
			/**
			 * @description Button destination
			 * @example {
			 *       "landingPageUrl": "https://example.com"
			 *     }
			 */
			callToActionTarget: components['schemas']['LinkedInFormCallToActionTargetDTO']
		}
		LinkedInFormCallToActionTargetDTO: {
			/**
			 * @description Where the member is sent after submitting
			 * @example https://example.com
			 */
			landingPageUrl: string
		}
		LinkedInFormChoiceOptionDTO: {
			/**
			 * @description Zero-based option index
			 * @example 0
			 */
			id: number
			/**
			 * @description Option label
			 * @example Option 1
			 */
			label: string
			/**
			 * @description Localised option text
			 * @example {
			 *       "localized": {
			 *         "en_US": "Hi there, good to see you here!"
			 *       }
			 *     }
			 */
			text: components['schemas']['LinkedInLocalizedTextDTO']
		}
		LinkedInFormConsentDTO: {
			/**
			 * @description Whether the member must tick the box to submit
			 * @example true
			 */
			checkRequired: boolean
			/**
			 * @description Localised consent text
			 * @example {
			 *       "localized": {
			 *         "en_US": "Hi there, good to see you here!"
			 *       }
			 *     }
			 */
			consent: components['schemas']['LinkedInLocalizedTextDTO']
			/**
			 * @description Consent id within the form
			 * @example 1
			 */
			id: number
			/**
			 * @description Consent label
			 * @example I agree to be contacted
			 */
			label: string
		}
		LinkedInFormContentDTO: {
			/**
			 * @description Localised form description
			 * @example {
			 *       "localized": {
			 *         "en_US": "Hi there, good to see you here!"
			 *       }
			 *     }
			 */
			description?: components['schemas']['LinkedInLocalizedTextDTO']
			/**
			 * @description Localised form headline
			 * @example {
			 *       "localized": {
			 *         "en_US": "Hi there, good to see you here!"
			 *       }
			 *     }
			 */
			headline: components['schemas']['LinkedInLocalizedTextDTO']
			/**
			 * @description Privacy policy and consent configuration
			 * @example {
			 *       "legalInfoId": 2873998916,
			 *       "privacyPolicyUrl": "https://example.com/privacy",
			 *       "consents": [
			 *         {
			 *           "id": 1,
			 *           "label": "I agree to be contacted",
			 *           "checkRequired": true,
			 *           "consent": {
			 *             "localized": {
			 *               "en_US": "Hi there, good to see you here!"
			 *             }
			 *           }
			 *         }
			 *       ],
			 *       "legalDisclaimer": {
			 *         "localized": {
			 *           "en_US": "Hi there, good to see you here!"
			 *         }
			 *       }
			 *     }
			 */
			legalInfo: components['schemas']['LinkedInFormLegalInfoDTO']
			/**
			 * @description What happens after submission
			 * @example {
			 *       "message": {
			 *         "localized": {
			 *           "en_US": "Hi there, good to see you here!"
			 *         }
			 *       },
			 *       "callToAction": {
			 *         "callToActionLabel": "VISIT_COMPANY_WEBSITE",
			 *         "callToActionTarget": {
			 *           "landingPageUrl": "https://example.com"
			 *         }
			 *       }
			 *     }
			 */
			postSubmissionInfo: components['schemas']['LinkedInFormPostSubmissionInfoDTO']
			/**
			 * @description Form questions in display order
			 * @example [
			 *       {
			 *         "questionId": 20711780444,
			 *         "question": {
			 *           "localized": {
			 *             "en_US": "Hi there, good to see you here!"
			 *           }
			 *         },
			 *         "name": "lastName",
			 *         "label": "Last name",
			 *         "responseRequired": true,
			 *         "responseEditable": true,
			 *         "predefinedField": "LAST_NAME",
			 *         "questionDetails": {
			 *           "textQuestionDetails": {
			 *             "maxResponseLength": 300
			 *           },
			 *           "multipleChoiceQuestionDetails": {
			 *             "options": [
			 *               {
			 *                 "id": 0,
			 *                 "label": "Option 1",
			 *                 "text": {
			 *                   "localized": {
			 *                     "en_US": "Hi there, good to see you here!"
			 *                   }
			 *                 }
			 *               }
			 *             ]
			 *           }
			 *         }
			 *       }
			 *     ]
			 */
			questions: components['schemas']['LinkedInFormQuestionDTO'][]
		}
		LinkedInFormHiddenFieldDTO: {
			/**
			 * @description Field name
			 * @example utm_source
			 */
			name: string
			/**
			 * @description Field value submitted with the lead
			 * @example linkedin
			 */
			value: string
		}
		LinkedInFormLegalInfoDTO: {
			/**
			 * @description Custom consent checkboxes. Empty array when none.
			 * @example [
			 *       {
			 *         "id": 1,
			 *         "label": "I agree to be contacted",
			 *         "checkRequired": true,
			 *         "consent": {
			 *           "localized": {
			 *             "en_US": "Hi there, good to see you here!"
			 *           }
			 *         }
			 *       }
			 *     ]
			 */
			consents: components['schemas']['LinkedInFormConsentDTO'][]
			/**
			 * @description Optional legal disclaimer text
			 * @example {
			 *       "localized": {
			 *         "en_US": "Hi there, good to see you here!"
			 *       }
			 *     }
			 */
			legalDisclaimer?: components['schemas']['LinkedInLocalizedTextDTO']
			/**
			 * @description LinkedIn legal info id
			 * @example 2873998916
			 */
			legalInfoId: number
			/**
			 * @description Privacy policy URL shown on the form
			 * @example https://example.com/privacy
			 */
			privacyPolicyUrl: string
		}
		LinkedInFormMultipleChoiceDetailsDTO: {
			/**
			 * @description Selectable options
			 * @example [
			 *       {
			 *         "id": 0,
			 *         "label": "Option 1",
			 *         "text": {
			 *           "localized": {
			 *             "en_US": "Hi there, good to see you here!"
			 *           }
			 *         }
			 *       }
			 *     ]
			 */
			options: components['schemas']['LinkedInFormChoiceOptionDTO'][]
		}
		LinkedInFormOwnerDTO: {
			/**
			 * @description Sponsored account URN that owns the form
			 * @example urn:li:sponsoredAccount:556129919
			 */
			sponsoredAccount: string
		}
		LinkedInFormPostSubmissionInfoDTO: {
			/**
			 * @description Follow-up action offered after submission
			 * @example {
			 *       "callToActionLabel": "VISIT_COMPANY_WEBSITE",
			 *       "callToActionTarget": {
			 *         "landingPageUrl": "https://example.com"
			 *       }
			 *     }
			 */
			callToAction: components['schemas']['LinkedInFormCallToActionDTO']
			/**
			 * @description Localised thank-you message
			 * @example {
			 *       "localized": {
			 *         "en_US": "Hi there, good to see you here!"
			 *       }
			 *     }
			 */
			message: components['schemas']['LinkedInLocalizedTextDTO']
		}
		LinkedInFormQuestionDetailsDTO: {
			/**
			 * @description Present for multiple-choice questions
			 * @example {
			 *       "options": [
			 *         {
			 *           "id": 0,
			 *           "label": "Option 1",
			 *           "text": {
			 *             "localized": {
			 *               "en_US": "Hi there, good to see you here!"
			 *             }
			 *           }
			 *         }
			 *       ]
			 *     }
			 */
			multipleChoiceQuestionDetails?: components['schemas']['LinkedInFormMultipleChoiceDetailsDTO']
			/**
			 * @description Present for free-text questions
			 * @example {
			 *       "maxResponseLength": 300
			 *     }
			 */
			textQuestionDetails?: components['schemas']['LinkedInFormTextQuestionDetailsDTO']
		}
		LinkedInFormQuestionDTO: {
			/**
			 * @description Label shown next to the field
			 * @example Last name
			 */
			label: string
			/**
			 * @description Machine name for the field
			 * @example lastName
			 */
			name: string
			/**
			 * @description LinkedIn profile field the answer is prefilled from, e.g. `EMAIL`, `JOB_TITLE`. Absent for custom questions.
			 * @example LAST_NAME
			 */
			predefinedField?: string
			/**
			 * @description Localised question text
			 * @example {
			 *       "localized": {
			 *         "en_US": "Hi there, good to see you here!"
			 *       }
			 *     }
			 */
			question: components['schemas']['LinkedInLocalizedTextDTO']
			/**
			 * @description Type-specific configuration
			 * @example {
			 *       "textQuestionDetails": {
			 *         "maxResponseLength": 300
			 *       },
			 *       "multipleChoiceQuestionDetails": {
			 *         "options": [
			 *           {
			 *             "id": 0,
			 *             "label": "Option 1",
			 *             "text": {
			 *               "localized": {
			 *                 "en_US": "Hi there, good to see you here!"
			 *               }
			 *             }
			 *           }
			 *         ]
			 *       }
			 *     }
			 */
			questionDetails: components['schemas']['LinkedInFormQuestionDetailsDTO']
			/**
			 * @description LinkedIn question id
			 * @example 20711780444
			 */
			questionId: number
			/**
			 * @description Whether the member can edit a prefilled answer
			 * @example true
			 */
			responseEditable: boolean
			/**
			 * @description Whether the member must answer
			 * @example true
			 */
			responseRequired: boolean
		}
		LinkedInFormReviewInfoDTO: {
			/**
			 * @description When the review last changed, epoch milliseconds
			 * @example 1787057842315
			 */
			lastUpdated: number
			/**
			 * @description Why the form was rejected. Empty array when it was not.
			 * @example [
			 *       "MISSING_PRIVACY_POLICY",
			 *       "NONFUNCTIONAL_SITE"
			 *     ]
			 */
			rejectionReasons: string[]
			/**
			 * @description Review outcome
			 * @example REJECTED
			 * @enum {string}
			 */
			reviewStatus:
				| 'AUTO_APPROVED'
				| 'NEEDS_REVIEW'
				| 'REJECTED'
				| 'APPROVED'
		}
		LinkedInFormTextQuestionDetailsDTO: {
			/**
			 * @description Maximum characters accepted
			 * @example 300
			 */
			maxResponseLength: number
		}
		LinkedInGeoLocationDTO: {
			/**
			 * @description Facet the entity belongs to
			 * @example urn:li:adTargetingFacet:locations
			 */
			facetUrn: string
			/**
			 * @description Display name
			 * @example Mumbai, Maharashtra, India
			 */
			name: string
			/**
			 * @description Whether the location is targeted or excluded
			 * @example include
			 * @enum {string}
			 */
			selectionType: 'include' | 'exclude'
			/**
			 * @description Entity URN. The scheme depends on the facet being searched.
			 * @example urn:li:geo:106164952
			 */
			urn: string
		}
		LinkedInIntegrationDTO: {
			/**
			 * @description Connected LinkedIn ad account id
			 * @example 556129919
			 */
			adAccountId?: string
			/**
			 * @description Created at
			 * @example 2025-01-08T17:50:37.952Z
			 */
			createdAt: string
			/**
			 * @description Account billing currency, ISO 4217
			 * @example USD
			 */
			currencyCode?: string
			/**
			 * @description Location identifier
			 * @example fRMewNQIxSyZ5R4nQyit
			 */
			locationId: string
			/**
			 * @description Organization URN the ad account belongs to
			 * @example urn:li:organization:2414183
			 */
			organizationId?: string
			/**
			 * @description Connection state
			 * @example connected
			 * @enum {string}
			 */
			status: 'connected' | 'expired' | 'disconnected'
			/**
			 * @description Updated at
			 * @example 2026-08-19T08:12:05.304Z
			 */
			updatedAt: string
		}
		LinkedInLeadFormDTO: {
			/**
			 * @description Form definition
			 * @example {
			 *       "headline": {
			 *         "localized": {
			 *           "en_US": "Hi there, good to see you here!"
			 *         }
			 *       },
			 *       "description": {
			 *         "localized": {
			 *           "en_US": "Hi there, good to see you here!"
			 *         }
			 *       },
			 *       "questions": [
			 *         {
			 *           "questionId": 20711780444,
			 *           "question": {
			 *             "localized": {
			 *               "en_US": "Hi there, good to see you here!"
			 *             }
			 *           },
			 *           "name": "lastName",
			 *           "label": "Last name",
			 *           "responseRequired": true,
			 *           "responseEditable": true,
			 *           "predefinedField": "LAST_NAME",
			 *           "questionDetails": {
			 *             "textQuestionDetails": {
			 *               "maxResponseLength": 300
			 *             },
			 *             "multipleChoiceQuestionDetails": {
			 *               "options": [
			 *                 {
			 *                   "id": 0,
			 *                   "label": "Option 1",
			 *                   "text": {
			 *                     "localized": {
			 *                       "en_US": "Hi there, good to see you here!"
			 *                     }
			 *                   }
			 *                 }
			 *               ]
			 *             }
			 *           }
			 *         }
			 *       ],
			 *       "postSubmissionInfo": {
			 *         "message": {
			 *           "localized": {
			 *             "en_US": "Hi there, good to see you here!"
			 *           }
			 *         },
			 *         "callToAction": {
			 *           "callToActionLabel": "VISIT_COMPANY_WEBSITE",
			 *           "callToActionTarget": {
			 *             "landingPageUrl": "https://example.com"
			 *           }
			 *         }
			 *       },
			 *       "legalInfo": {
			 *         "legalInfoId": 2873998916,
			 *         "privacyPolicyUrl": "https://example.com/privacy",
			 *         "consents": [
			 *           {
			 *             "id": 1,
			 *             "label": "I agree to be contacted",
			 *             "checkRequired": true,
			 *             "consent": {
			 *               "localized": {
			 *                 "en_US": "Hi there, good to see you here!"
			 *               }
			 *             }
			 *           }
			 *         ],
			 *         "legalDisclaimer": {
			 *           "localized": {
			 *             "en_US": "Hi there, good to see you here!"
			 *           }
			 *         }
			 *       }
			 *     }
			 */
			content?: components['schemas']['LinkedInFormContentDTO']
			/**
			 * @description When the form was created, epoch milliseconds
			 * @example 1787056838757
			 */
			created?: number
			/**
			 * @description Locale the form was authored in
			 * @example {
			 *       "country": "US",
			 *       "language": "en"
			 *     }
			 */
			creationLocale?: components['schemas']['LinkedInLocaleDTO']
			/**
			 * @description Hidden fields submitted alongside the lead. Empty array when none.
			 * @example [
			 *       {
			 *         "name": "utm_source",
			 *         "value": "linkedin"
			 *       }
			 *     ]
			 */
			hiddenFields?: components['schemas']['LinkedInFormHiddenFieldDTO'][]
			/**
			 * @description Form id. Returned as a number.
			 * @example 1025914010
			 */
			id?: number
			/**
			 * @description When the form was last modified, epoch milliseconds
			 * @example 1787057842322
			 */
			lastModified?: number
			/**
			 * @description Form name
			 * @example Q3 demand generation form
			 */
			name?: string
			/**
			 * @description Account that owns the form
			 * @example {
			 *       "sponsoredAccount": "urn:li:sponsoredAccount:556129919"
			 *     }
			 */
			owner?: components['schemas']['LinkedInFormOwnerDTO']
			/**
			 * @description LinkedIn review outcome. Absent on a form that has just been created and not yet reviewed; present on reads.
			 * @example {
			 *       "reviewStatus": "REJECTED",
			 *       "rejectionReasons": [
			 *         "MISSING_PRIVACY_POLICY",
			 *         "NONFUNCTIONAL_SITE"
			 *       ],
			 *       "lastUpdated": 1787057842315
			 *     }
			 */
			reviewInfo?: components['schemas']['LinkedInFormReviewInfoDTO']
			/**
			 * @description Form lifecycle state
			 * @example PUBLISHED
			 */
			state?: string
			/**
			 * @description Version of the form definition
			 * @example 1
			 */
			versionId?: number
		}
		LinkedInLeadFormsPagingDTO: {
			/**
			 * @description Cursor for the next page of results, or null when there are no more pages
			 * @example 100
			 */
			next: string | null
		}
		LinkedInLocaleDTO: {
			/**
			 * @description Two-letter country code
			 * @example US
			 */
			country: string
			/**
			 * @description Two-letter language code
			 * @example en
			 */
			language: string
		}
		LinkedInLocalizedTextDTO: {
			/**
			 * @description Text keyed by locale, e.g. `en_US`. Keys depend on the form locale.
			 * @example {
			 *       "en_US": "Hi there, good to see you here!"
			 *     }
			 */
			localized: {
				[key: string]: string
			}
		}
		LinkedInReportingGroupDTO: {
			/**
			 * @description Clicks
			 * @example 214
			 */
			clicks?: number
			/**
			 * @description Conversion rate as a percentage. Null when it cannot be computed.
			 * @example 3.74
			 */
			conversionRate?: number | null
			/**
			 * @description Spend in the account currency. Returned as a **string** on grouped rows, unlike in `totals`, and at full source precision. Parse as a decimal rather than a float.
			 * @example 576.05000000000014868
			 */
			costInLocalCurrency?: string
			/**
			 * @description Spend in USD. Returned as a **string** on grouped rows, unlike in `totals`, and at full source precision — e.g. `899.99999999999988713`. Parse as a decimal rather than a float.
			 * @example 576.049999999999648674
			 */
			costInUsd?: string
			/**
			 * @description Cost per click in the account currency. Null when it cannot be computed.
			 * @example 0.66
			 */
			cpc?: number | null
			/**
			 * @description Cost per lead. Null when it cannot be computed.
			 * @example 17.79
			 */
			cpl?: number | null
			/**
			 * @description Cost per thousand impressions. Null when it cannot be computed.
			 * @example 9.35
			 */
			cpm?: number | null
			/**
			 * @description Click-through rate as a percentage, e.g. 1.40 means 1.40%. Null when it cannot be computed.
			 * @example 1.4
			 */
			ctr?: number | null
			/**
			 * @description Last day covered by the row
			 * @example 2026-07-31
			 */
			dateEnd: string
			/**
			 * @description First day covered by the row
			 * @example 2026-07-01
			 */
			dateStart: string
			/**
			 * @description Conversions recorded on an external site after a click
			 * @example 6
			 */
			externalWebsitePostClickConversions?: number
			/**
			 * @description Impressions
			 * @example 15230
			 */
			impressions?: number
			/**
			 * @description Leads captured through a one-click lead form
			 * @example 8
			 */
			oneClickLeads?: number
			/**
			 * @description URNs of the entity this row is pivoted on — a sponsored account, campaign group or creative depending on the request. This is not the time bucket; that is carried by `dateStart`/`dateEnd`.
			 * @example [
			 *       "urn:li:sponsoredAccount:509444880"
			 *     ]
			 */
			pivotValues: string[]
		}
		LinkedInReportingListItemDTO: {
			/**
			 * @description Stored record id, as `_id` rather than `id`
			 * @example 693c9998ce9aa51d56fa2c7a
			 */
			_id: string
			/**
			 * @description LinkedIn campaign group id. Present when `listType` is `campaignGroups`.
			 * @example 807183436
			 */
			adCampaignGroupId?: string
			/**
			 * @description Parent ad campaign record id. Present when `listType` is `ads`.
			 * @example 693c99a8682f9414fbd27580
			 */
			adCampaignId?: string
			/**
			 * @description LinkedIn creative id. Present when `listType` is `ads`.
			 * @example 994458886
			 */
			adId?: string
			/**
			 * @description Name of the parent campaign. Present when `listType` is `ads`.
			 * @example 48 hours leads
			 */
			campaignName?: string
			/**
			 * @description Clicks
			 * @example 214
			 */
			clicks?: number
			/**
			 * @description Conversion rate as a percentage. Null when it cannot be computed.
			 * @example 3.74
			 */
			conversionRate?: number | null
			/**
			 * @description Spend in the account currency. Returned as a **string** on grouped rows, unlike in `totals`, and at full source precision. Parse as a decimal rather than a float.
			 * @example 576.05000000000014868
			 */
			costInLocalCurrency?: string
			/**
			 * @description Spend in USD. Returned as a **string** on grouped rows, unlike in `totals`, and at full source precision — e.g. `899.99999999999988713`. Parse as a decimal rather than a float.
			 * @example 576.049999999999648674
			 */
			costInUsd?: string
			/**
			 * @description Cost per click in the account currency. Null when it cannot be computed.
			 * @example 0.66
			 */
			cpc?: number | null
			/**
			 * @description Cost per lead. Null when it cannot be computed.
			 * @example 17.79
			 */
			cpl?: number | null
			/**
			 * @description Cost per thousand impressions. Null when it cannot be computed.
			 * @example 9.35
			 */
			cpm?: number | null
			/**
			 * @description Click-through rate as a percentage, e.g. 1.40 means 1.40%. Null when it cannot be computed.
			 * @example 1.4
			 */
			ctr?: number | null
			/**
			 * @description Last day covered by the row
			 * @example 2026-07-31
			 */
			dateEnd: string
			/**
			 * @description First day covered by the row
			 * @example 2026-07-01
			 */
			dateStart: string
			/**
			 * @description Conversions recorded on an external site after a click
			 * @example 6
			 */
			externalWebsitePostClickConversions?: number
			/**
			 * @description Impressions
			 * @example 15230
			 */
			impressions?: number
			/**
			 * @description Entity name
			 * @example Q3 demand generation
			 */
			name: string
			/**
			 * @description Leads captured through a one-click lead form
			 * @example 8
			 */
			oneClickLeads?: number
			/**
			 * @description URNs of the entity this row is pivoted on — a sponsored account, campaign group or creative depending on the request. This is not the time bucket; that is carried by `dateStart`/`dateEnd`.
			 * @example [
			 *       "urn:li:sponsoredAccount:509444880"
			 *     ]
			 */
			pivotValues: string[]
			/**
			 * @description Publishing status
			 * @example PAUSED
			 */
			publishingStatus: string
		}
		LinkedInReportingResponseDTO: {
			/**
			 * @description One entry per pivot bucket
			 * @example [
			 *       {
			 *         "impressions": 15230,
			 *         "clicks": 214,
			 *         "oneClickLeads": 8,
			 *         "externalWebsitePostClickConversions": 6,
			 *         "ctr": 1.4,
			 *         "cpc": 0.66,
			 *         "cpm": 9.35,
			 *         "cpl": 17.79,
			 *         "conversionRate": 3.74,
			 *         "pivotValues": [
			 *           "urn:li:sponsoredAccount:509444880"
			 *         ],
			 *         "dateStart": "2026-07-01",
			 *         "dateEnd": "2026-07-31",
			 *         "costInUsd": "576.049999999999648674",
			 *         "costInLocalCurrency": "576.05000000000014868"
			 *       }
			 *     ]
			 */
			grouped: components['schemas']['LinkedInReportingGroupDTO'][]
			/**
			 * @description Metrics summed across every bucket
			 * @example {
			 *       "impressions": 15230,
			 *       "clicks": 214,
			 *       "oneClickLeads": 8,
			 *       "externalWebsitePostClickConversions": 6,
			 *       "ctr": 1.4,
			 *       "cpc": 0.66,
			 *       "cpm": 9.35,
			 *       "cpl": 17.79,
			 *       "conversionRate": 3.74,
			 *       "costInUsd": 240.45,
			 *       "costInLocalCurrency": 240.45
			 *     }
			 */
			totals: components['schemas']['LinkedInReportingTotalsDTO']
		}
		LinkedInReportingTotalsDTO: {
			/**
			 * @description Clicks
			 * @example 214
			 */
			clicks?: number
			/**
			 * @description Conversion rate as a percentage. Null when it cannot be computed.
			 * @example 3.74
			 */
			conversionRate?: number | null
			/**
			 * @description Total spend in the account currency. Returned as a **number** here, unlike on grouped rows.
			 * @example 240.45
			 */
			costInLocalCurrency?: number
			/**
			 * @description Total spend in USD. Returned as a **number** here, unlike on grouped rows.
			 * @example 240.45
			 */
			costInUsd?: number
			/**
			 * @description Cost per click in the account currency. Null when it cannot be computed.
			 * @example 0.66
			 */
			cpc?: number | null
			/**
			 * @description Cost per lead. Null when it cannot be computed.
			 * @example 17.79
			 */
			cpl?: number | null
			/**
			 * @description Cost per thousand impressions. Null when it cannot be computed.
			 * @example 9.35
			 */
			cpm?: number | null
			/**
			 * @description Click-through rate as a percentage, e.g. 1.40 means 1.40%. Null when it cannot be computed.
			 * @example 1.4
			 */
			ctr?: number | null
			/**
			 * @description Conversions recorded on an external site after a click
			 * @example 6
			 */
			externalWebsitePostClickConversions?: number
			/**
			 * @description Impressions
			 * @example 15230
			 */
			impressions?: number
			/**
			 * @description Leads captured through a one-click lead form
			 * @example 8
			 */
			oneClickLeads?: number
		}
		LinkedInSuccessResponseDTO: {
			/**
			 * @description True when the operation succeeded
			 * @example true
			 */
			success: boolean
		}
		LinkedInTargetingEntityDTO: {
			/**
			 * @description Facet the entity belongs to
			 * @example urn:li:adTargetingFacet:locations
			 */
			facetUrn: string
			/**
			 * @description Display name
			 * @example Mumbai, Maharashtra, India
			 */
			name: string
			/**
			 * @description Entity URN. The scheme depends on the facet being searched.
			 * @example urn:li:geo:106164952
			 */
			urn: string
		}
		LinkedInUnitCostDTO: {
			/**
			 * @description Bid amount in the account currency
			 * @example 1
			 */
			amount: number
		}
		LinkedInUpdateAdStatusBodyDTO: {
			/**
			 * @description Update operation
			 * @example PAUSED
			 * @enum {string}
			 */
			operationType: 'PAUSED' | 'ARCHIVED' | 'RESUME'
			/**
			 * @description Ad object type
			 * @example adCampaign
			 * @enum {string}
			 */
			type: 'adGroup' | 'adCampaign' | 'ad'
		}
		LinkedInUserInfoDTO: {
			/**
			 * @description LinkedIn member id
			 * @example AbC1dEfGh2
			 */
			id: string
			/**
			 * @description Display name, joined from the profile first and last name
			 * @example Jane Doe
			 */
			name: string
			/**
			 * @description Profile photo URL, taken from the largest display image LinkedIn returns
			 * @example https://media.licdn.com/dms/image/v2/.../profile-displayphoto
			 */
			profilePicture?: string
		}
		LocaleDTO: {
			/**
			 * @description Country code
			 * @example US
			 */
			country: string
			/**
			 * @description Language code
			 * @example en
			 */
			language: string
		}
		LocalizedStringDTO: {
			/**
			 * @description Locale-keyed string map
			 * @example {
			 *       "en_US": "Hello"
			 *     }
			 */
			localized: Record<string, never>
		}
		LocationIdBodyDTO: {
			/**
			 * @description Location identifier
			 * @example HChooFuiyPpVYzeJ4HMe
			 */
			locationId: string
		}
		MediaDTO: {
			/**
			 * @description Media description
			 * @example Click to learn more
			 */
			description?: string
			/**
			 * @description Media headline
			 * @example Great Offer
			 */
			headline?: string
			/**
			 * @description Media destination link
			 * @example https://example.com
			 */
			link?: string
			/**
			 * @description Media file name
			 * @example ad_image.jpg
			 */
			name?: string
			/**
			 * @description Selected poster index (required when type is video)
			 * @example 0
			 */
			selectedPoster?: number
			/**
			 * @description Media source URL
			 * @example https://example.com/image.jpg
			 */
			src: string
			/**
			 * @description Thumbnail URL (required when type is video)
			 * @example https://example.com/thumb.jpg
			 */
			thumbnailUrl?: string
			/**
			 * @description Media content type
			 * @example image
			 * @enum {string}
			 */
			type: 'image' | 'video'
		}
		MemberDTO: {
			/**
			 * @description App identifier
			 * @example com.example.app
			 */
			app?: string
			/**
			 * @description Keyword value
			 * @example marketing
			 */
			keyword?: string
			/**
			 * @description Member type
			 * @example KEYWORD
			 * @enum {string}
			 */
			memberType: 'KEYWORD' | 'URL' | 'APP'
			/**
			 * @description URL value
			 * @example https://example.com
			 */
			url?: string
		}
		MultipleChoiceOptionDTO: {
			/**
			 * @description Option ID
			 * @example 1
			 */
			id: number
			/**
			 * @description Option text
			 * @example {
			 *       "localized": {
			 *         "en_US": "Yes"
			 *       }
			 *     }
			 */
			text: components['schemas']['LocalizedStringDTO']
		}
		MultipleChoiceQuestionDetailsDTO: {
			/**
			 * @description Choice options
			 * @example [
			 *       {
			 *         "id": 1,
			 *         "text": {
			 *           "localized": {
			 *             "en_US": "Yes"
			 *           }
			 *         }
			 *       }
			 *     ]
			 */
			options: components['schemas']['MultipleChoiceOptionDTO'][]
		}
		PaginatedFacebookConversationFormsDTO: {
			/**
			 * @description Page of Facebook conversation forms, newest first
			 * @example [
			 *       {
			 *         "id": "6a831fb01aa9a84ff992aefc",
			 *         "name": "Untitled form 17 Aug 26, 08:20 PM",
			 *         "text": "Hi there! Please let us know how we can help you.",
			 *         "locationId": "fRMewNQIxSyZ5R4nQyit",
			 *         "questions": [
			 *           {
			 *             "question": "Your question",
			 *             "response": "Click the link below to view the product page.",
			 *             "_id": "6a831fb01aa9a84ff992aefd"
			 *           }
			 *         ],
			 *         "createdAt": "2026-08-17T14:50:24.444Z",
			 *         "updatedAt": "2026-08-17T14:50:24.444Z"
			 *       }
			 *     ]
			 */
			conversationForms: components['schemas']['FacebookConversationFormDTO'][]
			/**
			 * @description Pagination cursor
			 * @example {
			 *       "next": "QVFIU..."
			 *     }
			 */
			paging: components['schemas']['FacebookPagingDTO']
		}
		PaginatedFacebookCustomAudiencesDTO: {
			/**
			 * @description Page of Facebook custom audiences
			 * @example [
			 *       {
			 *         "id": "23851234567890",
			 *         "name": "Website Visitors - Last 30 Days",
			 *         "subtype": "WEBSITE"
			 *       }
			 *     ]
			 */
			customAudiences: {
				[key: string]: unknown
			}[]
			/**
			 * @description Pagination cursor
			 * @example {
			 *       "next": "QVFIU..."
			 *     }
			 */
			paging: components['schemas']['FacebookPagingDTO']
		}
		PaginatedFacebookLeadFormsDTO: {
			/**
			 * @description Page of Facebook lead forms (sorted by createdTime, newest first). Published forms carry `status`; unsaved drafts carry `isDraft: true` instead, and their `id` is prefixed to distinguish it from a Facebook form id.
			 * @example [
			 *       {
			 *         "id": "123456789012345",
			 *         "name": "Spring Promo Lead Form",
			 *         "status": "ACTIVE",
			 *         "createdTime": "2024-03-18T10:24:00+0000"
			 *       },
			 *       {
			 *         "id": "draft_65f1a2b3c4d5e6f7a8b9c0d1",
			 *         "name": "Untitled form",
			 *         "isDraft": true,
			 *         "createdTime": "2024-03-19T08:10:00+0000"
			 *       }
			 *     ]
			 */
			forms: {
				[key: string]: unknown
			}[]
			/**
			 * @description Pagination cursor
			 * @example {
			 *       "next": "QVFIU..."
			 *     }
			 */
			paging: components['schemas']['FacebookPagingDTO']
		}
		PaginatedFacebookPagesDTO: {
			/**
			 * @description Page of Facebook Pages
			 * @example [
			 *       {
			 *         "id": "1234567890",
			 *         "name": "Acme Marketing",
			 *         "category": "Marketing Agency",
			 *         "picture": "https://scontent.xx.fbcdn.net/...",
			 *         "createdOn": "2026-01-15T10:00:00.000Z",
			 *         "isConnected": false,
			 *         "tosAccepted": true,
			 *         "isDefault": false
			 *       }
			 *     ]
			 */
			pages: components['schemas']['FacebookPageDTO'][]
			/**
			 * @description Pagination cursor
			 * @example {
			 *       "next": "QVFIU..."
			 *     }
			 */
			paging: components['schemas']['FacebookPagesPagingDTO']
		}
		PaginatedFacebookPixelsDTO: {
			/**
			 * @description Page of Facebook conversion pixels. Unlike the unpaginated branch this envelope has no `total` — walk `paging.next` to reach the rest.
			 * @example [
			 *       {
			 *         "name": "AdPublishing - Staging's Pixel",
			 *         "fbPixelId": "2107520276278738",
			 *         "fbIsCrmPixel": true,
			 *         "type": "LEAD_EVENT",
			 *         "fbPixelCode": "<!-- Facebook Pixel Code -->\n<script>...fbq('init', '2107520276278738');...</script>\n<!-- End Facebook Pixel Code -->",
			 *         "createdAt": "2024-03-21T05:29:10+0000"
			 *       }
			 *     ]
			 */
			items: components['schemas']['FacebookConversionPixelDTO'][]
			/**
			 * @description Pagination cursor
			 * @example {
			 *       "next": "QVFIU..."
			 *     }
			 */
			paging: components['schemas']['FacebookPagingDTO']
		}
		PaginatedGoogleAssetsDTO: {
			/**
			 * @description Page of Google Ads assets (shape varies by asset type)
			 * @example [
			 *       {
			 *         "resourceName": "customers/6776452901/assets/183948277",
			 *         "type": "SITELINK",
			 *         "linkText": "Book a demo",
			 *         "description1": "Free 30-minute session",
			 *         "description2": "No card required",
			 *         "finalUrls": "https://example.com/demo",
			 *         "source": "ADVERTISER",
			 *         "reviewStatus": "REVIEWED",
			 *         "approvalStatus": "APPROVED",
			 *         "policyTopics": []
			 *       },
			 *       {
			 *         "resourceName": "customers/6776452901/assets/183948299",
			 *         "type": "CALL",
			 *         "phoneNumber": "+14155550132",
			 *         "countryCode": "US",
			 *         "callConversionAction": "customers/6776452901/conversionActions/874396901",
			 *         "source": "ADVERTISER",
			 *         "reviewStatus": "REVIEWED",
			 *         "approvalStatus": "APPROVED",
			 *         "policyTopics": []
			 *       }
			 *     ]
			 */
			assets: {
				[key: string]: unknown
			}[]
			/**
			 * @description Pagination cursor
			 * @example {
			 *       "next": "100"
			 *     }
			 */
			paging: components['schemas']['GoogleAssetsPagingDTO']
		}
		PaginatedGoogleAudiencesDTO: {
			/**
			 * @description Page of Google Ads combined audiences
			 * @example [
			 *       {
			 *         "resourceName": "customers/6776452901/audiences/330214962",
			 *         "id": "330214962",
			 *         "status": "ENABLED",
			 *         "name": "Returning customers",
			 *         "scope": "CUSTOMER",
			 *         "dimensions": {
			 *           "ageRanges": [
			 *             {
			 *               "minAge": 18,
			 *               "maxAge": 64
			 *             }
			 *           ],
			 *           "genders": [
			 *             "MALE"
			 *           ],
			 *           "incomeRanges": [
			 *             "INCOME_RANGE_0_50"
			 *           ],
			 *           "parentalStatuses": [
			 *             "PARENT"
			 *           ],
			 *           "audienceSegments": {
			 *             "customAudiences": [
			 *               "customers/6776452901/customAudiences/901256299"
			 *             ],
			 *             "userLists": [
			 *               "customers/6776452901/userLists/9144367872"
			 *             ],
			 *             "userInterests": [
			 *               "customers/6776452901/userInterests/80276"
			 *             ]
			 *           },
			 *           "isAgeUnknown": true,
			 *           "isHouseHoldIncomeUnknown": true
			 *         },
			 *         "exclusionDimension": {
			 *           "userLists": [
			 *             "customers/6776452901/userLists/8999046675"
			 *           ]
			 *         }
			 *       }
			 *     ]
			 */
			audiences: components['schemas']['GoogleAudienceDTO'][]
			/**
			 * @description Pagination cursor
			 * @example {
			 *       "next": "100"
			 *     }
			 */
			paging: components['schemas']['GoogleAudiencesPagingDTO']
		}
		PaginatedGoogleConversionGoalsDTO: {
			/**
			 * @description Page of Google Ads conversion goals
			 * @example [
			 *       {
			 *         "category": "PURCHASE",
			 *         "isCustomConversionGoal": false,
			 *         "verificationStatus": "VERIFIED",
			 *         "issueCount": 0
			 *       },
			 *       {
			 *         "category": "SUBMIT_LEAD_FORM",
			 *         "isCustomConversionGoal": false,
			 *         "verificationStatus": "UNVERIFIED",
			 *         "issueCount": 2
			 *       },
			 *       {
			 *         "category": "Demo booked",
			 *         "isCustomConversionGoal": true,
			 *         "verificationStatus": "PENDING",
			 *         "issueCount": 0
			 *       }
			 *     ]
			 */
			conversionGoals: {
				[key: string]: unknown
			}[]
			/**
			 * @description Pagination cursor
			 * @example {
			 *       "next": "100"
			 *     }
			 */
			paging: components['schemas']['GoogleConversionGoalsPagingDTO']
		}
		PaginatedGoogleConversionsDTO: {
			/**
			 * @description Page of conversion actions
			 * @example [
			 *       {
			 *         "id": "7618389481",
			 *         "resourceName": "customers/6776452901/conversionActions/7618389481",
			 *         "name": "Offline purchase",
			 *         "status": "ENABLED",
			 *         "type": "UPLOAD_CLICKS",
			 *         "countingType": "ONE_PER_CLICK",
			 *         "defaultValue": 5,
			 *         "defaultCurrencyCode": "USD",
			 *         "includeInConversionsMetric": true,
			 *         "allConversions": 0,
			 *         "allConversionsValue": 0,
			 *         "category": "CONVERTED_LEAD",
			 *         "primaryForGoal": true
			 *       }
			 *     ]
			 */
			conversions: components['schemas']['GoogleConversionActionDTO'][]
			/**
			 * @description Pagination cursor
			 * @example {
			 *       "next": "40"
			 *     }
			 */
			paging: components['schemas']['GoogleConversionsPagingDTO']
		}
		PaginatedGoogleSegmentsDTO: {
			/**
			 * @description Pagination cursor
			 * @example {
			 *       "next": "100"
			 *     }
			 */
			paging: components['schemas']['GoogleSegmentsPagingDTO']
			/**
			 * @description Page of audience segments. Entries are custom audiences or user lists depending on the requested `type`; `ALL` returns both shapes in one array.
			 * @example [
			 *       {
			 *         "resourceName": "customers/6776452901/customAudiences/874396901",
			 *         "id": "874396901",
			 *         "name": "Running shoe shoppers",
			 *         "status": "ENABLED",
			 *         "type": "CUSTOM_SEGMENTS",
			 *         "interestType": "AUTO",
			 *         "description": "Visitors interested in running shoes"
			 *       }
			 *     ]
			 */
			segments: (
				| components['schemas']['GoogleCustomSegmentSummaryDTO']
				| components['schemas']['GoogleDataSegmentDTO']
			)[]
		}
		PaginatedGoogleTargetInterestsDTO: {
			/**
			 * @description Pagination cursor
			 * @example {
			 *       "next": "100"
			 *     }
			 */
			paging: components['schemas']['GoogleTargetInterestsPagingDTO']
			/**
			 * @description Page of root Google Ads target interests, each with a nested children tree
			 * @example [
			 *       {
			 *         "resourceName": "customers/6776452901/userInterests/80546",
			 *         "userInterestId": "80546",
			 *         "name": "Sports & Fitness",
			 *         "taxonomyType": "AFFINITY",
			 *         "children": [
			 *           {
			 *             "resourceName": "customers/6776452901/userInterests/92948",
			 *             "userInterestId": "92948",
			 *             "name": "Fitness Buffs",
			 *             "taxonomyType": "AFFINITY",
			 *             "userInterestParent": "customers/6776452901/userInterests/80546",
			 *             "children": []
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			targetInterests: {
				[key: string]: unknown
			}[]
		}
		PaginatedLinkedInLeadFormsDTO: {
			/**
			 * @description Page of LinkedIn lead gen forms
			 * @example [
			 *       {
			 *         "id": 1025914010,
			 *         "name": "Q3 demand generation form",
			 *         "state": "PUBLISHED",
			 *         "versionId": 1,
			 *         "created": 1787056838757,
			 *         "lastModified": 1787057842322,
			 *         "creationLocale": {
			 *           "country": "US",
			 *           "language": "en"
			 *         },
			 *         "owner": {
			 *           "sponsoredAccount": "urn:li:sponsoredAccount:556129919"
			 *         },
			 *         "reviewInfo": {
			 *           "reviewStatus": "REJECTED",
			 *           "rejectionReasons": [
			 *             "MISSING_PRIVACY_POLICY",
			 *             "NONFUNCTIONAL_SITE"
			 *           ],
			 *           "lastUpdated": 1787057842315
			 *         },
			 *         "hiddenFields": [
			 *           {
			 *             "name": "utm_source",
			 *             "value": "linkedin"
			 *           }
			 *         ],
			 *         "content": {
			 *           "headline": {
			 *             "localized": {
			 *               "en_US": "Hi there, good to see you here!"
			 *             }
			 *           },
			 *           "description": {
			 *             "localized": {
			 *               "en_US": "Hi there, good to see you here!"
			 *             }
			 *           },
			 *           "questions": [
			 *             {
			 *               "questionId": 20711780444,
			 *               "question": {
			 *                 "localized": {
			 *                   "en_US": "Hi there, good to see you here!"
			 *                 }
			 *               },
			 *               "name": "lastName",
			 *               "label": "Last name",
			 *               "responseRequired": true,
			 *               "responseEditable": true,
			 *               "predefinedField": "LAST_NAME",
			 *               "questionDetails": {
			 *                 "textQuestionDetails": {
			 *                   "maxResponseLength": 300
			 *                 },
			 *                 "multipleChoiceQuestionDetails": {
			 *                   "options": [
			 *                     {
			 *                       "id": 0,
			 *                       "label": "Option 1",
			 *                       "text": {
			 *                         "localized": {
			 *                           "en_US": "Hi there, good to see you here!"
			 *                         }
			 *                       }
			 *                     }
			 *                   ]
			 *                 }
			 *               }
			 *             }
			 *           ],
			 *           "postSubmissionInfo": {
			 *             "message": {
			 *               "localized": {
			 *                 "en_US": "Hi there, good to see you here!"
			 *               }
			 *             },
			 *             "callToAction": {
			 *               "callToActionLabel": "VISIT_COMPANY_WEBSITE",
			 *               "callToActionTarget": {
			 *                 "landingPageUrl": "https://example.com"
			 *               }
			 *             }
			 *           },
			 *           "legalInfo": {
			 *             "legalInfoId": 2873998916,
			 *             "privacyPolicyUrl": "https://example.com/privacy",
			 *             "consents": [
			 *               {
			 *                 "id": 1,
			 *                 "label": "I agree to be contacted",
			 *                 "checkRequired": true,
			 *                 "consent": {
			 *                   "localized": {
			 *                     "en_US": "Hi there, good to see you here!"
			 *                   }
			 *                 }
			 *               }
			 *             ],
			 *             "legalDisclaimer": {
			 *               "localized": {
			 *                 "en_US": "Hi there, good to see you here!"
			 *               }
			 *             }
			 *           }
			 *         }
			 *       }
			 *     ]
			 */
			leadForms: components['schemas']['LinkedInLeadFormDTO'][]
			/**
			 * @description Pagination cursor
			 * @example {
			 *       "next": "100"
			 *     }
			 */
			paging: components['schemas']['LinkedInLeadFormsPagingDTO']
		}
		PostSubmissionCallToActionDTO: {
			/**
			 * @description Call to action label
			 * @example LEARN_MORE
			 * @enum {string}
			 */
			callToActionLabel:
				| 'VISIT_COMPANY_WEBSITE'
				| 'DOWNLOAD_NOW'
				| 'TRY_NOW'
				| 'VIEW_NOW'
				| 'LEARN_MORE'
			/**
			 * @description Call to action target
			 * @example {
			 *       "landingPageUrl": "https://example.com/thank-you"
			 *     }
			 */
			callToActionTarget: components['schemas']['PostSubmissionCallToActionTargetDTO']
		}
		PostSubmissionCallToActionTargetDTO: {
			/**
			 * @description Landing page URL
			 * @example https://example.com/thank-you
			 */
			landingPageUrl: string
		}
		PostSubmissionInfoDTO: {
			/**
			 * @description Post-submission call to action
			 * @example {
			 *       "callToActionTarget": {
			 *         "landingPageUrl": "https://example.com/thank-you"
			 *       },
			 *       "callToActionLabel": "LEARN_MORE"
			 *     }
			 */
			callToAction: components['schemas']['PostSubmissionCallToActionDTO']
			/**
			 * @description Thank-you message
			 * @example {
			 *       "localized": {
			 *         "en_US": "Thank you!"
			 *       }
			 *     }
			 */
			message: components['schemas']['LocalizedStringDTO']
		}
		PublishAdDTO: {
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
		}
		PublishingProgressResponseDTO: {
			/**
			 * @description Campaign identifier
			 * @example 507f1f77bcf86cd799439011
			 */
			campaignId: string
			/**
			 * @description Whether publishing failed (Redis failed status or campaign FAILED)
			 * @example false
			 */
			hasFailed: boolean
			/**
			 * @description Whether publishing is finished (Redis complete/failed, processed >= total, or status is no longer PUBLISHING)
			 * @example false
			 */
			isComplete: boolean
			/**
			 * @description Number of publish steps completed so far
			 * @example 2
			 */
			processed: number
			/**
			 * @description Current campaign publishing status in ad-publishing
			 * @example PUBLISHING
			 * @enum {string}
			 */
			publishingStatus:
				| 'DRAFT'
				| 'SCHEDULED'
				| 'PUBLISHED'
				| 'PUBLISHING'
				| 'FAILED'
				| 'IN_REVIEW'
				| 'PAUSED'
				| 'ARCHIVED'
				| 'WITH_ISSUES'
				| 'REJECTED'
			/**
			 * @description Total publish steps tracked in Redis (campaign + ad sets + ads)
			 * @example 5
			 */
			total: number
		}
		QuestionDetailsDTO: {
			/**
			 * @description Multiple choice question details
			 * @example {
			 *       "options": [
			 *         {
			 *           "id": 1,
			 *           "text": {
			 *             "localized": {
			 *               "en_US": "Yes"
			 *             }
			 *           }
			 *         }
			 *       ]
			 *     }
			 */
			multipleChoiceQuestionDetails?: components['schemas']['MultipleChoiceQuestionDetailsDTO']
			/**
			 * @description Text question details (empty object for text questions)
			 * @example {}
			 */
			textQuestionDetails?: Record<string, never>
		}
		RuleBasedUserListDTO: {
			/**
			 * @description Flexible rule user list configuration
			 * @example {
			 *       "inclusiveRuleOperator": "AND",
			 *       "inclusiveOperands": [
			 *         {
			 *           "lookbackWindowDays": 30,
			 *           "rule": {
			 *             "ruleItemGroups": [
			 *               {
			 *                 "ruleItems": [
			 *                   {
			 *                     "name": "url__",
			 *                     "stringRuleItem": {
			 *                       "operator": "CONTAINS",
			 *                       "value": "/products"
			 *                     }
			 *                   }
			 *                 ]
			 *               }
			 *             ]
			 *           }
			 *         }
			 *       ],
			 *       "exclusiveOperands": [
			 *         {
			 *           "lookbackWindowDays": 30,
			 *           "rule": {
			 *             "ruleItemGroups": [
			 *               {
			 *                 "ruleItems": [
			 *                   {
			 *                     "name": "url__",
			 *                     "stringRuleItem": {
			 *                       "operator": "CONTAINS",
			 *                       "value": "/products"
			 *                     }
			 *                   }
			 *                 ]
			 *               }
			 *             ]
			 *           }
			 *         }
			 *       ]
			 *     }
			 */
			flexibleRuleUserList: components['schemas']['FlexibleRuleUserListDTO']
			/**
			 * @description Prepopulation status
			 * @example REQUESTED
			 * @enum {string}
			 */
			prepopulationStatus?: 'REQUESTED'
		}
		RuleDTO: {
			/**
			 * @description List of rule item groups
			 * @example [
			 *       {
			 *         "ruleItems": [
			 *           {
			 *             "name": "url__",
			 *             "stringRuleItem": {
			 *               "operator": "CONTAINS",
			 *               "value": "/products"
			 *             }
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			ruleItemGroups: components['schemas']['RuleItemGroupDTO'][]
		}
		RuleItemDTO: {
			/**
			 * @description Rule item name
			 * @example url__
			 * @enum {string}
			 */
			name: 'url__' | 'referrer__'
			/**
			 * @description String rule item condition
			 * @example {
			 *       "operator": "CONTAINS",
			 *       "value": "/products"
			 *     }
			 */
			stringRuleItem: components['schemas']['StringRuleItemDTO']
		}
		RuleItemGroupDTO: {
			/**
			 * @description List of rule items
			 * @example [
			 *       {
			 *         "name": "url__",
			 *         "stringRuleItem": {
			 *           "operator": "CONTAINS",
			 *           "value": "/products"
			 *         }
			 *       }
			 *     ]
			 */
			ruleItems: components['schemas']['RuleItemDTO'][]
		}
		RuleOperandDTO: {
			/**
			 * @description Lookback window in days
			 * @example 30
			 */
			lookbackWindowDays: number
			/**
			 * @description Rule definition
			 * @example {
			 *       "ruleItemGroups": [
			 *         {
			 *           "ruleItems": [
			 *             {
			 *               "name": "url__",
			 *               "stringRuleItem": {
			 *                 "operator": "CONTAINS",
			 *                 "value": "/products"
			 *               }
			 *             }
			 *           ]
			 *         }
			 *       ]
			 *     }
			 */
			rule: components['schemas']['RuleDTO']
		}
		SelectedAttributeDTO: {
			/**
			 * @description Category name
			 * @example Location
			 */
			categoryName: string
			/**
			 * @description Facet identifier
			 * @example urn:li:adTargetingFacet:locations
			 */
			facet: string
			/**
			 * @description Display name
			 * @example United States
			 */
			name: string
			/**
			 * @description Targeting attribute URN
			 * @example urn:li:geo:103644278
			 */
			urn: string
		}
		SitelinkAssetPayloadDTO: {
			/**
			 * @description Ad schedule targets restricting when the sitelink is shown
			 * @example [
			 *       {
			 *         "startMinute": "ZERO",
			 *         "endMinute": "ZERO",
			 *         "dayOfWeek": "MONDAY",
			 *         "startHour": 9,
			 *         "endHour": 17
			 *       }
			 *     ]
			 */
			adScheduleTargets?: components['schemas']['AdScheduleTargetDTO'][]
			/**
			 * @description First description line
			 * @example See our plans and pricing
			 */
			description1?: string
			/**
			 * @description Second description line
			 * @example Starting at $9/month
			 */
			description2?: string
			/**
			 * @description End date for the sitelink (YYYY-MM-DD)
			 * @example 2024-12-31
			 */
			endDate?: string
			/**
			 * @description Final landing page URL
			 * @example https://example.com/pricing
			 */
			finalUrls: string
			/**
			 * @description Sitelink display text
			 * @example Pricing
			 */
			linkText: string
			/**
			 * @description Google Ads resource name for an existing sitelink asset
			 * @example customers/123/assets/456
			 */
			resourceName?: string
			/**
			 * @description Start date for the sitelink (YYYY-MM-DD)
			 * @example 2024-01-01
			 */
			startDate?: string
		}
		SponsoredAccountOwnerDTO: {
			/**
			 * @description Sponsored account URN
			 * @example urn:li:sponsoredAccount:123456
			 */
			sponsoredAccount: string
		}
		StringRuleItemDTO: {
			/**
			 * @description Rule operator
			 * @example CONTAINS
			 */
			operator: string
			/**
			 * @description Rule value
			 * @example /products
			 */
			value: string
		}
		TargetAudienceDTO: {
			/**
			 * @description Excluded targeting attributes. Same nested-array shape as `include` — outer entries are AND-ed, inner entries are OR-ed. Omit or send an empty array when nothing is excluded.
			 * @example [
			 *       [
			 *         {
			 *           "urn": "urn:li:skill:1",
			 *           "name": "JavaScript",
			 *           "categoryName": "Skill",
			 *           "facet": "urn:li:adTargetingFacet:skills"
			 *         }
			 *       ]
			 *     ]
			 */
			exclude?: components['schemas']['SelectedAttributeDTO'][][]
			/**
			 * @description Included targeting attributes (groups of ANDed attributes, ORed together)
			 * @example [
			 *       [
			 *         {
			 *           "urn": "urn:li:geo:103644278",
			 *           "name": "United States",
			 *           "categoryName": "Location",
			 *           "facet": "urn:li:adTargetingFacet:locations"
			 *         }
			 *       ]
			 *     ]
			 */
			include?: components['schemas']['SelectedAttributeDTO'][][]
		}
		ThankYouPage: {
			/**
			 * @description Thank you page body
			 * @example We will contact you soon
			 */
			body: string
			/**
			 * @description Business phone number
			 * @example +1234567890
			 */
			businessPhone?: string
			/**
			 * @description Button destination link
			 * @example https://example.com
			 */
			buttonLink?: string
			/**
			 * @description Button text label
			 * @example Visit Website
			 */
			buttonText: string
			/**
			 * @description Thank-you-page button action. `VIEW_WEBSITE` and `DOWNLOAD` use `buttonLink`; `CALL_BUSINESS` uses the business phone number.
			 * @example VIEW_WEBSITE
			 * @enum {string}
			 */
			buttonType: 'VIEW_WEBSITE' | 'CALL_BUSINESS' | 'DOWNLOAD'
			/**
			 * @description Phone country code
			 * @example US
			 */
			countryCode?: string
			/**
			 * @description Thank you page title
			 * @example Thank You!
			 */
			title: string
		}
		UnauthorizedDTO: {
			/** @example Unauthorized */
			error?: string
			/** @example Invalid token: access token is invalid */
			message?: string
			/** @example 401 */
			statusCode?: number
		}
		UnitCostDTO: {
			/**
			 * @description Bid amount (major currency units)
			 * @example 5
			 */
			amount: number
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
		UpdateCustomAudienceBatchDTO: {
			/**
			 * @description CSV file path
			 * @example /uploads/audience.csv
			 */
			csvPath?: string
			/**
			 * @description Dynamic audience flag
			 * @example true
			 */
			dynamicAudience?: string
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description Batch operation type
			 * @example ADD
			 * @enum {string}
			 */
			operationType: 'ADD' | 'REMOVE' | 'REPLACE'
			/**
			 * @description Smartlist IDs array
			 * @example [
			 *       "list_1",
			 *       "list_2"
			 *     ]
			 */
			smartlistIds?: string[]
		}
		UpdateCustomAudienceDTO: {
			/**
			 * @description Contact identifier
			 * @example contact_123
			 */
			contactId: string
			/**
			 * @description Facebook ad account ID
			 * @example act_123456
			 */
			fbAdAccountId?: string
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
		}
		UpsertAdDTO: {
			/**
			 * @description Parent ad set ID
			 * @example adset_123
			 */
			adsetId: string
			/**
			 * @description Parent campaign ID
			 * @example camp_123
			 */
			campaignId: string
			/**
			 * @description Conversation form ID
			 * @example conv_123
			 */
			conversationFormId?: string
			/**
			 * @description Call-to-action button. Valid values depend on the parent campaign objective (and, for sales, the ad set `conversionLocation`) — OUTCOME_LEADS: `APPLY_NOW`, `DOWNLOAD`, `GET_OFFER`, `GET_QUOTE`, `LEARN_MORE`, `SIGN_UP`, `SUBSCRIBE`; OUTCOME_TRAFFIC: `APPLY_NOW`, `BOOK_TRAVEL`, `BUY_NOW`, `CONTACT_US`, `GET_OFFER`, `GET_PROMOTIONS`, `GET_QUOTE`, `LEARN_MORE`, `NO_BUTTON`, `ORDER_NOW`, `SHOP_NOW`, `SIGN_UP`, `SUBSCRIBE`; OUTCOME_ENGAGEMENT: `APPLY_NOW`, `BOOK_TRAVEL`, `CONTACT_US`, `GET_PROMOTIONS`, `GET_QUOTE`, `INQUIRE_NOW`, `LEARN_MORE`, `MESSAGE_PAGE`, `ORDER_NOW`, `SEND_UPDATES`, `SHOP_NOW`, `SIGN_UP`, `SUBSCRIBE`; OUTCOME_SALES with `conversionLocation: messaging`: `APPLY_NOW`, `BOOK_TRAVEL`, `CONTACT_US`, `GET_QUOTE`, `LEARN_MORE`, `MESSAGE_PAGE`, `ORDER_NOW`, `PLAY_GAME`, `SHOP_NOW`, `SIGN_UP`, `SUBSCRIBE`; OUTCOME_SALES with `conversionLocation: website`: `APPLY_NOW`, `BOOK_TRAVEL`, `BUY_TICKETS`, `CONTACT_US`, `GET_OFFER`, `GET_QUOTE`, `GET_SHOWTIMES`, `LEARN_MORE`, `LISTEN_NOW`, `ORDER_NOW`, `PLAY_GAME`, `SHOP_NOW`, `SIGN_UP`, `SUBSCRIBE`, `WATCH_MORE`. Note `BOOK_TRAVEL` is the "Book now" button. Not validated server-side, so values outside this set are forwarded to Facebook and may be rejected there.
			 * @example LEARN_MORE
			 */
			cta?: string
			/**
			 * @description Single ad description. SINGLE (image and video) ads take their description from the `descriptions` array, and carousel cards from `media[].description`.
			 * @example Limited time offer
			 */
			description?: string
			/**
			 * @description Description variants. Applies to SINGLE (image and video) ads only — carousel ads take their per-card description from `media[].description`. Supply more than one to run Facebook text variations.
			 * @example [
			 *       {
			 *         "text": "Automation Test Description"
			 *       }
			 *     ]
			 */
			descriptions?: {
				/**
				 * @description Description variant
				 * @example Automation Test Description
				 */
				text: string
			}[]
			/**
			 * @description Destination form ID
			 * @example form_123
			 */
			destinationFormId?: string
			/**
			 * @description Destination link URL
			 * @example https://example.com
			 */
			destinationLink?: string
			/**
			 * @description Ad-level headline for CAROUSEL ads — used for any card that does not set its own `media[].headline`. SINGLE (image and video) ads take their headline from the `headlines` array instead.
			 * @example Great Deal
			 */
			headline?: string
			/**
			 * @description Headline variants. Applies to SINGLE (image and video) ads only — carousel ads take their per-card headline from `media[].headline`, falling back to the singular `headline`. Supply more than one to run Facebook text variations.
			 * @example [
			 *       {
			 *         "text": "Automation Test Headline"
			 *       },
			 *       {
			 *         "text": "Automation Test Headline1"
			 *       }
			 *     ]
			 */
			headlines?: {
				/**
				 * @description Headline variant
				 * @example Automation Test Headline
				 */
				text: string
			}[]
			/**
			 * @description Ad identifier
			 * @example ad_123
			 */
			id?: string
			/**
			 * @description Ad image URL
			 * @example https://example.com/img.jpg
			 */
			imageUrl?: string
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description Media items (images or videos) attached to the ad creative
			 * @example [
			 *       {
			 *         "src": "https://example.com/image.jpg",
			 *         "thumbnailUrl": "https://example.com/thumb.jpg",
			 *         "selectedPoster": 0,
			 *         "type": "IMAGE",
			 *         "name": "ad_image.jpg"
			 *       }
			 *     ]
			 */
			media?: components['schemas']['MediaDTO'][]
			/**
			 * @description Ad media type
			 * @example SINGLE
			 * @enum {string}
			 */
			mediaType?: 'SINGLE' | 'CAROUSEL'
			/**
			 * @description Enable multi-advertiser ads
			 * @example false
			 */
			multiAdvertiserAds?: boolean
			/**
			 * @description Ad name
			 * @example My Ad Creative
			 */
			name?: string
			/**
			 * @description Single primary text. Normalised into `primaryTexts` when that array is empty, so send `primaryTexts` instead unless you have exactly one variant.
			 * @example Check out our offer!
			 */
			primaryText?: string
			/**
			 * @description Primary text variants. Used by every media type. Supply more than one to run Facebook text variations; with a single entry it becomes the ad message. Prefer this over the singular `primaryText`.
			 * @example [
			 *       {
			 *         "text": "Automation Test Primary Text"
			 *       }
			 *     ]
			 */
			primaryTexts?: {
				/**
				 * @description Primary text variant
				 * @example Automation Test Primary Text
				 */
				text: string
			}[]
		}
		UpsertAdsetDTO: {
			/**
			 * @description Targeting audience configuration including geo-locations, locales, placements, and custom audiences
			 * @example {
			 *       "geoLocations": [
			 *         {
			 *           "key": "US",
			 *           "name": "United States",
			 *           "type": "country",
			 *           "selectionType": "include"
			 *         }
			 *       ],
			 *       "ageMin": 18,
			 *       "ageMax": 65,
			 *       "genders": [
			 *         1,
			 *         2
			 *       ]
			 *     }
			 */
			audience?: components['schemas']['FacebookAudienceDTO']
			/**
			 * @description Bid cap or cost-per-result goal in account currency. Required when the campaign bid strategy is LOWEST_COST_WITH_BID_CAP or COST_CAP.
			 * @example 2.5
			 */
			bidAmount?: number
			/**
			 * @description Ad set budget config; schedule only under a campaign budget
			 * @example {
			 *       "budgetType": "DAILY",
			 *       "amount": 1000,
			 *       "scheduleStartDate": "2024-01-01",
			 *       "scheduleEndDate": "2024-01-31"
			 *     }
			 */
			budget?: components['schemas']['AdSetBudgetDTO']
			/**
			 * @description Parent campaign ID
			 * @example camp_123
			 */
			campaignId: string
			/**
			 * @description Where the conversion happens. Valid values depend on the parent campaign objective — OUTCOME_LEADS: `on_ad` (instant form), `website`, `website_and_lead_form`; OUTCOME_SALES: `website` (pixel), `messaging`. Not validated server-side, so values outside this set are forwarded to Facebook and may be rejected there.
			 * @example website
			 */
			conversionLocation?: string
			/**
			 * @description Facebook standard event optimised for. Only meaningful when `conversionLocation` is `website` (requires `pixelId`). Valid values depend on the parent campaign objective — OUTCOME_LEADS: `COMPLETE_REGISTRATION`, `CONTACT`, `CONTENT_VIEW`, `FIND_LOCATION`, `LEAD`, `SCHEDULE`, `SEARCH`, `START_TRIAL`, `SUBMIT_APPLICATION`, `SUBSCRIBE`; OUTCOME_SALES: `ADD_PAYMENT_INFO`, `ADD_TO_CART`, `ADD_TO_WISHLIST`, `COMPLETE_REGISTRATION`, `CONTENT_VIEW`, `DONATE`, `INITIATED_CHECKOUT`, `PURCHASE`, `SEARCH`, `START_TRIAL`, `SUBSCRIBE`. Not validated server-side, so values outside this set are forwarded to Facebook and may be rejected there.
			 * @example PURCHASE
			 */
			customEventType?: string
			/**
			 * @description Ad set identifier
			 * @example adset_123
			 */
			id?: string
			/**
			 * @description Instagram actor ID
			 * @example ig_123
			 */
			instagramActorId?: string
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description Messaging platforms
			 * @example [
			 *       "WHATSAPP"
			 *     ]
			 */
			messagingPlatforms?: (
				| 'WHATSAPP'
				| 'MESSENGER'
				| 'INSTAGRAM_DIRECT'
			)[]
			/**
			 * @description Ad set name
			 * @example Targeting Group A
			 */
			name?: string
			/**
			 * @description Facebook page ID
			 * @example 123456789
			 */
			pageId?: string
			/**
			 * @description Conversion pixel ID
			 * @example px_123
			 */
			pixelId?: string
			/**
			 * @description WhatsApp phone number
			 * @example +1234567890
			 */
			whatsappNumber?: string
		}
		UpsertAssetsDTO: {
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description Asset payload — shape depends on the type field: CallAssetPayload (CALL) or SitelinkAssetPayload (SITELINK)
			 * @example {
			 *       "phoneNumber": "+14155551234",
			 *       "countryCode": "US"
			 *     }
			 */
			payload:
				| components['schemas']['CallAssetPayloadDTO']
				| components['schemas']['SitelinkAssetPayloadDTO']
			/**
			 * @description Asset type to create or update
			 * @example CALL
			 * @enum {string}
			 */
			type: 'CALL' | 'SITELINK'
		}
		UpsertAudienceDTO: {
			/**
			 * @description Audience dimensions
			 * @example {
			 *       "isAgeUnknown": false,
			 *       "ageRanges": [
			 *         {
			 *           "minAge": 25,
			 *           "maxAge": 34
			 *         }
			 *       ],
			 *       "genders": [
			 *         "MALE",
			 *         "FEMALE"
			 *       ]
			 *     }
			 */
			dimensions?: components['schemas']['AudienceDimensionDTO']
			/**
			 * @description Exclusion dimensions
			 * @example {
			 *       "genders": [
			 *         "UNDETERMINED"
			 *       ]
			 *     }
			 */
			exclusionDimension?: components['schemas']['AudienceDimensionDTO']
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description Audience name
			 * @example My Audience
			 */
			name: string
			/**
			 * @description Audience resource name
			 * @example customers/123/audiences/456
			 */
			resourceName?: string
		}
		UpsertCampaignDTO: {
			/**
			 * @description Ad set budget sharing: Meta may move up to 20% of an ad set budget to sibling ad sets. Mutually exclusive with isCampaignBudget.
			 * @example false
			 */
			adsetBudgetSharing?: boolean
			/**
			 * @description Default bid cap / cost-per-result goal in account currency for every ad set; an ad set's own bidAmount wins. Only with isCampaignBudget or adsetBudgetSharing.
			 * @example 2.5
			 */
			bidAmount?: number
			/**
			 * @description Campaign-level bid strategy. Only with isCampaignBudget.
			 * @example LOWEST_COST_WITHOUT_CAP
			 * @enum {string}
			 */
			bidStrategy?:
				| 'LOWEST_COST_WITHOUT_CAP'
				| 'LOWEST_COST_WITH_BID_CAP'
				| 'COST_CAP'
			/**
			 * @description Campaign-level budget (Advantage campaign budget). Requires isCampaignBudget.
			 * @example {
			 *       "budgetType": "DAILY",
			 *       "amount": 1000
			 *     }
			 */
			budget?: components['schemas']['Budget']
			/**
			 * @description User-provided overrides for custom_values merge tags used in ad copy
			 * @example {
			 *       "{{ custom_values.pet_name }}": "Fluffy"
			 *     }
			 */
			customValueMappings?: Record<string, never>
			/**
			 * @description Campaign identifier
			 * @example camp_123
			 */
			id?: string
			/**
			 * @description Advantage campaign budget. When true the campaign carries `budget` and `bidStrategy`, and ad sets carry no budget of their own.
			 * @example false
			 */
			isCampaignBudget?: boolean
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description Campaign name
			 * @example Summer Campaign
			 */
			name?: string
			/**
			 * @description Campaign objective
			 * @example OUTCOME_LEADS
			 * @enum {string}
			 */
			objective?:
				| 'OUTCOME_LEADS'
				| 'OUTCOME_TRAFFIC'
				| 'OUTCOME_ENGAGEMENT'
				| 'OUTCOME_SALES'
			/**
			 * @description Campaign data source
			 * @example facebook
			 */
			source?: string
			/**
			 * @description Special ad categories
			 * @example [
			 *       "NONE"
			 *     ]
			 */
			specialAdCategories?: (
				| 'EMPLOYMENT'
				| 'CREDIT'
				| 'FINANCIAL_PRODUCTS_SERVICES'
				| 'HOUSING'
				| 'ISSUES_ELECTIONS_POLITICS'
				| 'ONLINE_GAMBLING_AND_GAMING'
				| 'NONE'
			)[]
		}
		UpsertConversionDTO: {
			/**
			 * @description Attribution model used to credit conversions
			 * @example GOOGLE_ADS_LAST_CLICK
			 * @enum {string}
			 */
			attributionModel:
				| 'GOOGLE_SEARCH_ATTRIBUTION_DATA_DRIVEN'
				| 'GOOGLE_ADS_LAST_CLICK'
			/**
			 * @description Conversion action category
			 * @example PURCHASE
			 * @enum {string}
			 */
			category:
				| 'DEFAULT'
				| 'PAGE_VIEW'
				| 'PURCHASE'
				| 'SIGNUP'
				| 'LEAD'
				| 'DOWNLOAD'
				| 'ADD_TO_CART'
				| 'BEGIN_CHECKOUT'
				| 'SUBSCRIBE_PAID'
				| 'PHONE_CALL_LEAD'
				| 'IMPORTED_LEAD'
				| 'SUBMIT_LEAD_FORM'
				| 'BOOK_APPOINTMENT'
				| 'REQUEST_QUOTE'
				| 'GET_DIRECTIONS'
				| 'OUTBOUND_CLICK'
				| 'CONTACT'
				| 'ENGAGEMENT'
				| 'STORE_VISIT'
				| 'STORE_SALE'
				| 'QUALIFIED_LEAD'
				| 'CONVERTED_LEAD'
			/**
			 * @description Click-through conversion window in days
			 * @example 30
			 */
			clickThroughWindow: number
			/**
			 * @description Conversion identifier
			 * @example conv_456
			 */
			conversionId?: string
			/**
			 * @description How conversions are counted per interaction
			 * @example ONE_PER_CLICK
			 * @enum {string}
			 */
			countingType: 'ONE_PER_CLICK' | 'MANY_PER_CLICK'
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description Conversion name
			 * @example Purchase Conversion
			 */
			name: string
			/**
			 * @description Conversion action type. Only `UPLOAD_CLICKS` is supported — the conversion list endpoint reads back UPLOAD_CLICKS actions only, so a conversion created with any other type would never be returned.
			 * @example UPLOAD_CLICKS
			 * @enum {string}
			 */
			type: 'UPLOAD_CLICKS'
			/**
			 * @description Value settings that control how monetary value is attributed to conversions
			 * @example {
			 *       "defaultValue": "10.00",
			 *       "defaultCurrencyCode": "USD",
			 *       "alwaysUseDefaultValue": false
			 *     }
			 */
			valueSettings: components['schemas']['ConversionValueSettings']
		}
		UpsertConversionPixelDTO: {
			/**
			 * @description Conversion pixel ID
			 * @example px_123
			 */
			conversionPixelId?: string
			/**
			 * @description Instagram user ID
			 * @example ig_user_123
			 */
			igUserId?: string
			/**
			 * @description Location identifier
			 * @example loc_abc123
			 */
			locationId: string
			/**
			 * @description Pixel name
			 * @example My Pixel
			 */
			name?: string
			/**
			 * @description Pixel event type
			 * @example LEAD_EVENT
			 * @enum {string}
			 */
			type: 'LEAD_EVENT' | 'FUNNEL_EVENT' | 'INSTAGRAM_DM'
		}
		UpsertSegmentDTO: {
			/**
			 * @description Country codes
			 * @example [
			 *       "US",
			 *       "CA"
			 *     ]
			 */
			countryCodes?: string[]
			/**
			 * @description Segment description
			 * @example Target audience segment
			 */
			description?: string
			/**
			 * @description Expansion level
			 * @example BALANCED
			 * @enum {string}
			 */
			expansionLevel?: 'BALANCED' | 'BROAD' | 'NARROW'
			/**
			 * @description Segment identifier
			 * @example seg_123
			 */
			id?: string
			/**
			 * @description Segment members — keywords, URLs, or apps that define the custom segment
			 * @example [
			 *       {
			 *         "memberType": "KEYWORD",
			 *         "keyword": "digital marketing"
			 *       },
			 *       {
			 *         "memberType": "URL",
			 *         "url": "https://example.com"
			 *       },
			 *       {
			 *         "memberType": "APP",
			 *         "app": "com.example.app"
			 *       }
			 *     ]
			 */
			members?: components['schemas']['MemberDTO'][]
			/**
			 * @description Membership life span
			 * @example 30
			 */
			membershipLifeSpan?: number
			/**
			 * @description Membership status
			 * @example OPEN
			 */
			membershipStatus?: string
			/**
			 * @description Segment name
			 * @example My Segment
			 */
			name: string
			/**
			 * @description Rule-based user list config
			 * @example {
			 *       "prepopulationStatus": "REQUESTED",
			 *       "flexibleRuleUserList": {
			 *         "inclusiveOperands": [
			 *           {
			 *             "lookbackWindowDays": 30,
			 *             "rule": {
			 *               "ruleItemGroups": [
			 *                 {
			 *                   "ruleItems": [
			 *                     {
			 *                       "name": "url__",
			 *                       "stringRuleItem": {
			 *                         "operator": "CONTAINS",
			 *                         "value": "/products"
			 *                       }
			 *                     }
			 *                   ]
			 *                 }
			 *               ]
			 *             }
			 *           }
			 *         ],
			 *         "exclusiveOperands": [
			 *           {
			 *             "lookbackWindowDays": 30,
			 *             "rule": {
			 *               "ruleItemGroups": [
			 *                 {
			 *                   "ruleItems": [
			 *                     {
			 *                       "name": "url__",
			 *                       "stringRuleItem": {
			 *                         "operator": "CONTAINS",
			 *                         "value": "/products"
			 *                       }
			 *                     }
			 *                   ]
			 *                 }
			 *               ]
			 *             }
			 *           }
			 *         ]
			 *       }
			 *     }
			 */
			ruleBasedUserList?: components['schemas']['RuleBasedUserListDTO']
			/**
			 * @description Seed user list IDs
			 * @example [
			 *       "list_1"
			 *     ]
			 */
			seedUserListIds?: string[]
			/**
			 * @description Segment status
			 * @example ENABLED
			 */
			status?: string
			/**
			 * @description Google custom-audience type, used only when the `type` query parameter is `CUSTOM_SEGMENTS`. Defaults to `AUTO` when omitted. This is NOT the same field as the `type` query parameter, which selects which kind of segment to upsert — settable values here are `AUTO`, `INTEREST`, `PURCHASE_INTENT` and `SEARCH`.
			 * @example AUTO
			 */
			type?: string
		}
		WelcomeMessageQuestion: {
			/**
			 * @description Question title text
			 * @example How can we help?
			 */
			question: string
			/**
			 * @description Auto-response message
			 * @example Thanks for reaching out
			 */
			response?: string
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
	'fb-get-ad-accounts': {
		parameters: {
			query: {
				/** @description Fetch all accounts */
				fetchAll?: string
				/** @description Results page limit */
				limit?: string
				/** @description Location identifier */
				locationId: string
				/** @description Pagination cursor */
				next?: string
				/** @description Account source type */
				type?: 'INTEGRATION' | 'AD_MANAGER'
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
			/** @description Ad accounts the connected user can access */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookAdAccountDTO'][]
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-ad-account': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad account identifier */
				adAccountId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Details for a single ad account */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookAdAccountDetailDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-delete-ad-account': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad account identifier */
				adAccountId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the ad account was disconnected */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-upsert-ad': {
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
				'application/json': components['schemas']['UpsertAdDTO']
			}
		}
		responses: {
			/** @description The saved ad */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookAdDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-delete-ad': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad identifier */
				adId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the ad was deleted */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-duplicate-ad': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad identifier */
				adId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description The duplicated ad, as a new draft */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookAdDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-pause-ad': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad identifier */
				adId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description The campaign with its ad sets and their ads */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookCampaignWithEntitiesDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-resume-ad': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad identifier */
				adId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description The campaign with its ad sets and their ads */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookCampaignWithEntitiesDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-upsert-adset': {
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
				'application/json': components['schemas']['UpsertAdsetDTO']
			}
		}
		responses: {
			/** @description The saved ad set */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookAdsetDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-delete-adset': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad set identifier */
				adSetId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the ad set was deleted */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-duplicate-adset': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad set identifier */
				adSetId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description The duplicated ad set as a new draft, with copies of its ads */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookAdsetWithAdsDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-pause-adset': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad set identifier */
				adSetId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description The campaign with its ad sets and their ads */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookCampaignWithEntitiesDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-resume-adset': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad set identifier */
				adSetId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description The campaign with its ad sets and their ads */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookCampaignWithEntitiesDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-campaign': {
		parameters: {
			query: {
				/** @description Comma-separated field names */
				fields?: string
				/** @description Location identifier */
				locationId: string
				/** @description Campaign data source */
				source?: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign identifier */
				campaignId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description The campaign with its ad sets and their ads */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookCampaignWithEntitiesDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-upsert-campaign': {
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
				'application/json': components['schemas']['UpsertCampaignDTO']
			}
		}
		responses: {
			/** @description The saved campaign, without its ad sets */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookCampaignDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-delete-campaign': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign identifier */
				campaignId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the campaign was deleted */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-duplicate-campaign': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign identifier */
				campaignId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description The campaign with its ad sets and their ads */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookCampaignWithEntitiesDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-pause-campaign': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign identifier */
				campaignId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the campaign was paused */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-publish-campaign': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign identifier */
				campaignId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['PublishAdDTO']
			}
		}
		responses: {
			/** @description The campaign with its ad sets and ads, as queued for publishing */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookCampaignWithEntitiesDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-campaign-publishing-progress': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign identifier */
				campaignId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Publishing progress for the campaign */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['PublishingProgressResponseDTO']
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
			/** @description Campaign not found */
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-resume-campaign': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign identifier */
				campaignId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the campaign was resumed */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-conversation-forms': {
		parameters: {
			query: {
				/** @description Opaque cursor for the next batch, taken from the previous response paging.next */
				after?: string
				/** @description Page size for a paginated fetch (max 100). When set, the response is a { conversationForms, paging } envelope instead of a plain array. */
				limit?: string
				/** @description Location identifier */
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
			/** @description A plain array of conversation forms (default), or a { conversationForms, paging } envelope when `limit` is provided. Sorted newest first in both cases. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['FacebookConversationFormDTO'][]
						| components['schemas']['PaginatedFacebookConversationFormsDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-create-conversation-form': {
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
				'application/json': components['schemas']['CreateConversationFormDTO']
			}
		}
		responses: {
			/** @description The stored conversation form */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookCreatedConversationFormDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-custom-audiences': {
		parameters: {
			query: {
				/** @description Ad account identifier */
				adAccountId: string
				/** @description Opaque cursor for the next batch, taken from the previous response paging.next */
				after?: string
				/** @description Page size for a paginated fetch (max 100). When set, the response is a { customAudiences, paging } envelope instead of a plain array. */
				limit?: string
				/** @description Location identifier */
				locationId: string
				/** @description Fields to return on each item, comma-separated (e.g. ?projection=id,name,dataSource.type). When set, only the requested fields are returned. Nested fields use dot-notation; naming a parent (e.g. dataSource) returns the whole nested object. Any value outside the known field set is rejected. Omit the param entirely to receive the full item as-is. */
				projection?: (
					| 'id'
					| 'name'
					| 'description'
					| 'approximateCountLowerBound'
					| 'approximateCountUpperBound'
					| 'subtype'
					| 'timeCreated'
					| 'timeUpdated'
					| 'dataSource'
					| 'dataSource.type'
					| 'dataSource.subType'
					| 'dataSource.creationParams'
					| 'deliveryStatus'
					| 'deliveryStatus.code'
					| 'deliveryStatus.description'
					| 'operationStatus'
					| 'operationStatus.code'
					| 'operationStatus.description'
				)[]
				/** @description Audience data source */
				source?: 'ad_manager' | 'integration'
				/** @description Audience list type */
				type: 'lookalike' | 'custom' | 'all'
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
			/** @description A plain array of custom audiences (default), or a { customAudiences, paging } envelope when `limit` is provided. Lookalike and custom audiences share one shape — `subtype` distinguishes them. Supplying `projection` narrows every entry to the requested fields only. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['FacebookCustomAudienceDTO'][]
						| components['schemas']['PaginatedFacebookCustomAudiencesDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-custom-audience-by-id': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Custom audience identifier */
				customAudienceId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description The audience with the fields relevant to its subtype */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookCustomAudienceDetailDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-update-custom-audience': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Custom audience identifier */
				customAudienceId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['FbUpdateAudienceBodyDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the audience was updated */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookAudienceWriteAckDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-delete-custom-audience': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Custom audience identifier */
				customAudienceId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Acknowledgement that the custom audience was deleted */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-add-custom-audience-member': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Custom audience identifier */
				customAudienceId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateCustomAudienceDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the contact was added, naming the audience in `msg` */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookAudienceWriteAckDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-remove-custom-audience-member': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Custom audience identifier */
				customAudienceId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateCustomAudienceDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the contact was removed, naming the audience in `msg` */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookAudienceWriteAckDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-batch-update-audience-members': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Custom audience identifier */
				customAudienceId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateCustomAudienceBatchDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the bulk update was queued */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-entity': {
		parameters: {
			query: {
				/** @description Ad set identifier */
				adSetId?: string
				/** @description Campaign identifier */
				campaignId?: string
				/** @description Entity type to fetch */
				entityType: 'CAMPAIGN' | 'ADSET' | 'AD'
				/** @description Fetch all entities */
				fetchAll?: string
				/** @description Location identifier */
				locationId: string
				/** @description Pagination cursor */
				next?: string
				/** @description Search identifier */
				searchId?: string
				/** @description Selected ad account ID */
				selectedAdAccountId?: string
				/** @description Integration source type */
				type: 'AD_MANAGER' | 'INTEGRATION'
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
			/** @description Campaigns, ad sets, or ads, matching the requested `entityType` */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['FacebookEntityCampaignsResponseDTO']
						| components['schemas']['FacebookEntityAdsetsResponseDTO']
						| components['schemas']['FacebookEntityAdsResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-integration': {
		parameters: {
			query: {
				/** @description Location identifier */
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
			/** @description Facebook integration for the location. Includes a live access token per linked page. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookIntegrationDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-create-integration': {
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
				'application/json': components['schemas']['CreateIntegrationDTO']
			}
		}
		responses: {
			/** @description The stored integration. Broader than the read — also returns the top-level `userAccessToken`. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookCreateIntegrationResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-delete-integration': {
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
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the integration was removed */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-lead-form': {
		parameters: {
			query: {
				/** @description Fetch the unpublished draft of this lead form instead of the published form */
				isDraft?: boolean
				/** @description Location identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Lead form identifier */
				leadFormId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description The published form from Meta, or the stored draft when `isDraft` is set */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['FacebookLeadFormDetailDTO']
						| components['schemas']['FacebookDraftLeadFormDetailDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-current-user': {
		parameters: {
			query: {
				/** @description Location identifier */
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
			/** @description Profile of the Facebook user connected to this location */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookUserInfoDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-delete-page': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
				/** @description Facebook page ID */
				pageId: string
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
			/** @description Acknowledgement that the page was disconnected */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-page-lead-forms': {
		parameters: {
			query: {
				/** @description Opaque cursor for the next batch, taken from the previous response paging.next */
				after?: string
				/** @description Page size for a paginated fetch (max 100). When set, the response is a { forms, paging } envelope instead of a plain array. */
				limit?: string
				/** @description Location identifier */
				locationId: string
				/** @description Fields to return on each lead form, comma-separated (e.g. ?projection=name,id,pageId,status,isDraft,createdTime). When set, only the requested fields are returned; any other value is rejected. Omit to receive the full form (including questions) as-is. */
				projection?: (
					| 'id'
					| 'name'
					| 'pageId'
					| 'status'
					| 'isDraft'
					| 'createdTime'
					| 'locale'
					| 'page'
					| 'questions'
				)[]
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Facebook page identifier */
				pageId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description A plain array of lead forms (default), or a { forms, paging } envelope when `limit` is provided. Each entry is either a form published to Facebook or an unpublished local draft — the two shapes differ, and `isDraft` tells them apart. Supplying `projection` narrows every entry to the requested fields only. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| (
								| components['schemas']['FacebookPublishedLeadFormDTO']
								| components['schemas']['FacebookDraftLeadFormDTO']
						  )[]
						| components['schemas']['PaginatedFacebookLeadFormsDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-create-page-lead-form': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Facebook page identifier */
				pageId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateLeadFormDTO']
			}
		}
		responses: {
			/** @description The stored draft when `isDraft` is set, otherwise the form as published to Facebook */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['FacebookCreatedDraftLeadFormDTO']
						| components['schemas']['FacebookCreatedLeadFormDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-instagram-accounts': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
				/** @description Integration type */
				type?: 'INTEGRATION' | 'AD_MANAGER'
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Facebook page identifier */
				pageId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Instagram accounts available as the ad identity for this page, merged from the Business Manager, the page-connected account, and the page-backed fallback. Check `typeOfAccount` before reading `name` or `picture` — they are not present on every entry. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookInstagramAccountDTO'][]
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-set-default-page': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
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
				'application/json': components['schemas']['FbSetDefaultPageBodyDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the default page was set */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-pages': {
		parameters: {
			query: {
				/** @description Opaque cursor for the next batch, taken from the previous response paging.next */
				after?: string
				/** @description Fetch existing pages flag */
				fetchExisting?: string
				/** @description Page size for a paginated fetch (fetchExisting only, max 50). When set, the response is a { pages, paging } envelope instead of an array. */
				limit?: string
				/** @description Location identifier */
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
			/** @description An array of pages (default; will soon be deprecated — use `limit` to get the paginated { pages, paging } response), or a { pages, paging } envelope when `limit` is provided */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['FacebookPageDTO'][]
						| components['schemas']['PaginatedFacebookPagesDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-pixels': {
		parameters: {
			query: {
				/** @description Opaque cursor for the next batch, taken from the previous response paging.next */
				after?: string
				/** @description Channel type */
				channel?: 'IG' | 'FACEBOOK'
				/** @description Instagram user ID */
				igUserId?: string
				/** @description Page size for a paginated fetch (max 100, FACEBOOK channel only). When set, the response is a { items, paging } envelope instead of { items, total }. */
				limit?: string
				/** @description Location identifier */
				locationId: string
				/** @description Facebook page ID */
				pageId?: string
				/** @description Fields to return on each item, comma-separated (e.g. ?projection=name,fbPixelId). When set, only the requested fields are returned. Selectable fields: createdAt, fbIsCrmPixel, fbPixelCode, fbPixelId, name, type — any other value is rejected. Omit the param entirely to receive the full item as-is. */
				projection?: (
					| 'createdAt'
					| 'fbIsCrmPixel'
					| 'fbPixelCode'
					| 'fbPixelId'
					| 'name'
					| 'type'
				)[]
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
			/** @description For channel FACEBOOK, an { items, total } object or an { items, paging } envelope when `limit` is given. For channel IG, a bare array of Instagram datasets, empty when no connected Instagram account matched. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['FacebookConversionPixelListDTO']
						| components['schemas']['PaginatedFacebookPixelsDTO']
						| components['schemas']['FacebookInstagramDatasetDTO'][]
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-upsert-pixel': {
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
				'application/json': components['schemas']['UpsertConversionPixelDTO']
			}
		}
		responses: {
			/** @description The new id when a pixel was created, or a success flag when an existing pixel was renamed */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['FacebookUpsertPixelCreatedDTO']
						| components['schemas']['FacebookUpsertPixelUpdatedDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-reporting': {
		parameters: {
			query: {
				/** @description Report end date (YYYY-MM-DD) */
				endDate: string
				/** @description Reporting fields. Pass as comma-separated values on the wire (e.g. ?fields=impressions,clicks). */
				fields: (
					| 'impressions'
					| 'clicks'
					| 'spend'
					| 'cpc'
					| 'cost_per_conversion'
					| 'conversions'
					| 'results'
					| 'cost_per_result'
					| 'cpm'
					| 'reach'
					| 'frequency'
					| 'ctr'
				)[]
				/** @description Time grouping interval */
				groupBy?: 'day' | 'week' | 'month'
				/** @description Location identifier */
				locationId: string
				/** @description Report start date (YYYY-MM-DD) */
				startDate: string
				/** @description Integration source type */
				type: 'AD_MANAGER' | 'INTEGRATION'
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
			/** @description Per-period rows and their aggregate totals */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookReportingResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-campaign-reporting': {
		parameters: {
			query: {
				/** @description Report end date (YYYY-MM-DD) */
				endDate: string
				/** @description Location identifier */
				locationId: string
				/** @description Report start date (YYYY-MM-DD) */
				startDate: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign identifier */
				campaignId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Campaign metadata, Meta insights, and attributed contacts for the window */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['FacebookCampaignReportingDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-get-reporting-list': {
		parameters: {
			query: {
				/** @description Campaign identifier (required when listType is adsets or ads) */
				campaignId?: string
				/** @description Report end date (YYYY-MM-DD) */
				endDate: string
				/** @description Reporting list type */
				listType: 'ads' | 'adsets' | 'campaigns' | 'none'
				/** @description Location identifier */
				locationId: string
				/** @description Report start date (YYYY-MM-DD) */
				startDate: string
				/** @description Integration source type */
				type: 'AD_MANAGER' | 'INTEGRATION'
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
			/** @description The entities and their metrics. The item shape follows `listType`: campaigns are keyed by `_id` and carry `publishingStatus`, ad sets by `adSetId` with a nested `campaign`, and ads by `adId` with `adsetId` and `adsetName`. Only the campaigns branch includes locally stored fields; all three append CDP revenue and contact figures. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': (
						| components['schemas']['FacebookReportingListCampaignDTO']
						| components['schemas']['FacebookReportingListAdsetDTO']
						| components['schemas']['FacebookReportingListAdDTO']
					)[]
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'fb-search-targeting': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId?: string
				/** @description Search query string */
				query: string
				/** @description Specific search subtype */
				searchType?: string
				/** @description Targeting search type */
				type: 'geolocation' | 'interest' | 'language'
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
			/** @description Matching targeting options. The item shape follows the requested `type`: geo results for `geolocation`, interest/behaviour/demographic results for `interest` (sorted by estimated reach, largest first), and locales for `language`. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': (
						| components['schemas']['FacebookGeoTargetingSearchResultDTO']
						| components['schemas']['FacebookInterestTargetingSearchResultDTO']
						| components['schemas']['FacebookLanguageTargetingSearchResultDTO']
					)[]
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-ad-accounts': {
		parameters: {
			query: {
				/** @description Google account email to match a connection against. Required when `type=EMAIL`. */
				email?: string
				/** @description Location identifier */
				locationId: string
				/** @description Account source to read. `INTEGRATION` walks the connected user's MCC tree, `AD_MANAGER` returns the stored ad-manager integrations, `EMAIL` resolves the Google connection matching `email`. Defaults to `INTEGRATION`. */
				type?: 'INTEGRATION' | 'AD_MANAGER' | 'EMAIL'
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
			/** @description Ad accounts, shaped by `type`. `INTEGRATION` resolves each account from Google and returns its billing status, name, and connection flag; `AD_MANAGER` reads the location's stored integrations and returns only `accId` and `mccId`. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': (
						| components['schemas']['GoogleAdAccountDTO']
						| components['schemas']['GoogleManagedAccountDTO']
					)[]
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-ad-account-details': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad account identifier */
				adAccountId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Details for a single Google Ads account */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleAdAccountDetailDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-delete-ad-account': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad account identifier */
				adAccountId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the ad account was disconnected */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-upsert-campaign': {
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
				'application/json': components['schemas']['CampaignDTO']
			}
		}
		responses: {
			/** @description The saved campaign document, same shape as GET /ads/{adId} */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleCampaignResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-campaign-by-id': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad identifier */
				adId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description The full campaign document, including its ad groups and their ad content */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleCampaignResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-publish-ad': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad identifier */
				adId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description The campaign moved to PUBLISHING. Returns the raw document, so the id is `_id` and `adGroups` are not populated. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GooglePublishCampaignResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-publishing-progress': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad identifier */
				adId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Publish progress counters for the campaign */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GooglePublishingProgressDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-assets': {
		parameters: {
			query: {
				/** @description Advertiser only flag */
				advertiserOnly?: string
				/** @description Asset identifier */
				id?: string
				/** @description Page size for a paginated fetch (max 100, defaults to 100). When set, the response is a { assets, paging } envelope instead of a plain array. */
				limit?: string
				/** @description Location identifier */
				locationId: string
				/** @description Opaque cursor for the next batch, taken from the previous response paging.next */
				pageToken?: string
				/** @description Asset type to retrieve */
				type: 'CALL' | 'SITELINK'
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
			/** @description A plain array of assets (default), or a { assets, paging } envelope when `limit` is provided */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| {
								[key: string]: unknown
						  }[]
						| components['schemas']['PaginatedGoogleAssetsDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-upsert-assets': {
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
				'application/json': components['schemas']['UpsertAssetsDTO']
			}
		}
		responses: {
			/** @description Resource name of the created or updated asset */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleResourceNameDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-audiences': {
		parameters: {
			query: {
				/** @description Page size for a paginated fetch (max 100, defaults to 100). When set, the response is a { audiences, paging } envelope instead of a plain array. */
				limit?: string
				/** @description Location identifier */
				locationId: string
				/** @description Opaque cursor for the next batch, taken from the previous response paging.next */
				pageToken?: string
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
			/** @description A plain array of audiences (default), or a { audiences, paging } envelope when `limit` is provided */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['GoogleAudienceDTO'][]
						| components['schemas']['PaginatedGoogleAudiencesDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-upsert-audience': {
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
				'application/json': components['schemas']['UpsertAudienceDTO']
			}
		}
		responses: {
			/** @description Google Ads mutate results for the created or updated audience — an array, not the audience itself */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleMutateResultDTO'][]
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-audience-by-id': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Audience identifier */
				audienceId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description The combined audience */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleAudienceDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-conversion-goals': {
		parameters: {
			query: {
				/** @description Page size for a paginated fetch (max 100, defaults to 100). When set, the response is a { conversionGoals, paging } envelope instead of a plain array. */
				limit?: string
				/** @description Location identifier */
				locationId: string
				/** @description Opaque cursor for the next batch, taken from the previous response paging.next */
				pageToken?: string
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
			/** @description A plain array of conversion goals (default), or a { conversionGoals, paging } envelope when `limit` is provided */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| {
								[key: string]: unknown
						  }[]
						| components['schemas']['PaginatedGoogleConversionGoalsDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-conversions': {
		parameters: {
			query: {
				/** @description Conversion action category to filter by */
				category?:
					| 'DEFAULT'
					| 'PAGE_VIEW'
					| 'PURCHASE'
					| 'SIGNUP'
					| 'LEAD'
					| 'DOWNLOAD'
					| 'ADD_TO_CART'
					| 'BEGIN_CHECKOUT'
					| 'SUBSCRIBE_PAID'
					| 'PHONE_CALL_LEAD'
					| 'IMPORTED_LEAD'
					| 'SUBMIT_LEAD_FORM'
					| 'BOOK_APPOINTMENT'
					| 'REQUEST_QUOTE'
					| 'GET_DIRECTIONS'
					| 'OUTBOUND_CLICK'
					| 'CONTACT'
					| 'ENGAGEMENT'
					| 'STORE_VISIT'
					| 'STORE_SALE'
					| 'QUALIFIED_LEAD'
					| 'CONVERTED_LEAD'
				/** @description Conversion action type to filter by */
				conversionType?:
					| 'UPLOAD_CLICKS'
					| 'UPLOAD_CALLS'
					| 'WEBPAGE'
					| 'LEAD_FORM_SUBMIT'
					| 'AD_CALL'
				/** @description Filter end date */
				endDate?: string
				/** @description Page size for a paginated fetch (max 100, defaults to 100). When set, the response is a { conversions, paging } envelope instead of a plain array. Applies to AD_MANAGER type only. */
				limit?: string
				/** @description Location identifier */
				locationId: string
				/** @description Opaque cursor for the next batch, taken from the previous response paging.next */
				pageToken?: string
				/** @description Filter start date */
				startDate?: string
				/** @description Integration type */
				type?: 'AD_MANAGER' | 'AD_WORDS'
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
			/** @description Minimal array when type is omitted/AD_WORDS, a full array for AD_MANAGER, or a { conversions, paging } envelope for AD_MANAGER with limit */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['GoogleAdwordsConversionDTO'][]
						| components['schemas']['GoogleConversionActionDTO'][]
						| components['schemas']['PaginatedGoogleConversionsDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-upsert-conversion': {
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
				'application/json': components['schemas']['UpsertConversionDTO']
			}
		}
		responses: {
			/** @description Resource name of the created or updated conversion action */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleResourceNameDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-conversion-by-id': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Conversion identifier */
				conversionId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description The conversion action, including removed ones */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleConversionDetailDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-delete-conversion': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Conversion identifier */
				conversionId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Google Ads mutate results for the removed conversion action — an array, unlike the segment delete */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleMutateResultDTO'][]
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-entity': {
		parameters: {
			query: {
				/** @description Ad group identifier */
				adGroupId?: string
				/** @description Campaign identifier */
				campaignId?: string
				/** @description Filter end date */
				endDate?: string
				/** @description Entity type */
				entityType: 'CAMPAIGN' | 'ADGROUP' | 'AD'
				/** @description Location identifier */
				locationId: string
				/** @description Comma-separated Google Ads IDs to filter by */
				searchId?: string
				/** @description Selected ad account ID */
				selectedAdAccountId?: string
				/** @description Filter start date */
				startDate?: string
				/** @description Integration type */
				type: 'AD_MANAGER' | 'INTEGRATION'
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
			/** @description A { data } envelope whose items follow entityType — campaigns, ad groups, or ads */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': {
						/**
						 * @description Campaigns, ad groups, or ads, shaped by the requested `entityType`
						 * @example [
						 *       {
						 *         "resourceName": "customers/6776452901/campaigns/22173400513",
						 *         "id": "22173400513",
						 *         "name": "Spring promotion",
						 *         "status": "PAUSED"
						 *       }
						 *     ]
						 */
						data?: (
							| components['schemas']['GoogleEntityCampaignDTO']
							| components['schemas']['GoogleEntityAdGroupDTO']
							| components['schemas']['GoogleEntityAdDTO']
						)[]
					}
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-integration': {
		parameters: {
			query: {
				/** @description Location identifier */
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
			/** @description Google Ads integration metadata for the location */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleIntegrationDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-create-integration': {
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
				'application/json': components['schemas']['CreateGoogleIntegrationDTO']
			}
		}
		responses: {
			/** @description The stored integration. Returns the raw document, so the id is `_id`. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleCreateIntegrationResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-keyword-ideas': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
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
				'application/json': components['schemas']['KeywordSuggestionDTO']
			}
		}
		responses: {
			/** @description Keyword suggestions ordered by search volume, highest first */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleKeywordIdeaDTO'][]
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-current-user': {
		parameters: {
			query: {
				/** @description Location identifier */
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
			/** @description Profile of the Google account connected to this location */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleUserInfoDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-reporting': {
		parameters: {
			query: {
				/** @description Report end date */
				endDate: string
				/** @description Reporting fields. Pass as comma-separated values on the wire (e.g. ?fields=impressions,clicks). */
				fields: (
					| 'impressions'
					| 'clicks'
					| 'cost_micros'
					| 'average_cpc'
					| 'conversions'
					| 'average_cpm'
					| 'cost_per_conversion'
					| 'ctr'
				)[]
				/** @description Group by period */
				groupBy?: 'date' | 'week' | 'month'
				/** @description Location identifier */
				locationId: string
				/** @description Report start date */
				startDate: string
				/** @description Integration type */
				type: 'AD_MANAGER' | 'INTEGRATION'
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
			/** @description Metrics grouped by the requested interval, plus totals. Only the requested `fields` appear. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleReportingResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-campaign-reporting': {
		parameters: {
			query: {
				/** @description Report end date */
				endDate: string
				/** @description Location identifier */
				locationId: string
				/** @description Report start date */
				startDate: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign identifier */
				campaignId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Per-day metric rows for the campaign, plus its identity and serving window */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleCampaignReportingResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-reporting-list': {
		parameters: {
			query: {
				/** @description Campaign identifier (required when listType is adGroups, ads, or keywords) */
				campaignId?: string
				/** @description Report end date */
				endDate: string
				/** @description Report list type */
				listType: 'campaigns' | 'ads' | 'adGroups' | 'keywords'
				/** @description Location identifier */
				locationId: string
				/** @description Report start date */
				startDate: string
				/** @description Integration type */
				type: 'AD_MANAGER' | 'INTEGRATION'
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
			/** @description One entry per entity, shaped by `listType`. `campaigns` keeps Google's nested `{ campaign, metrics }` row and only adds the attributed revenue block when `type=AD_MANAGER`; `adGroups` and `ads` flatten the entity onto the row and always carry revenue; `keywords` flattens `name` and `id` from the criterion and carries no revenue at all. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': (
						| components['schemas']['GoogleReportingListCampaignRowDTO']
						| components['schemas']['GoogleReportingListItemDTO']
						| components['schemas']['GoogleReportingListKeywordRowDTO']
					)[]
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-segments': {
		parameters: {
			query: {
				/** @description Page size for a paginated fetch (max 100, defaults to 100). When set, the response is a { segments, paging } envelope instead of a plain array. */
				limit?: string
				/** @description Location identifier */
				locationId: string
				/** @description Opaque cursor for the next batch, taken from the previous response paging.next */
				pageToken?: string
				/** @description Segment type */
				type?: 'CUSTOM_SEGMENTS' | 'DATA_SEGMENTS' | 'ALL'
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
			/** @description A plain array of segments (default), or a { segments, paging } envelope when `limit` is provided */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| (
								| components['schemas']['GoogleCustomSegmentSummaryDTO']
								| components['schemas']['GoogleDataSegmentDTO']
						  )[]
						| components['schemas']['PaginatedGoogleSegmentsDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-upsert-segment': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
				/** @description Segment type */
				type:
					| 'CUSTOM_SEGMENTS'
					| 'WEBSITE_VISITOR'
					| 'CUSTOMER_MATCH'
					| 'LOOKALIKE'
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
				'application/json': components['schemas']['UpsertSegmentDTO']
			}
		}
		responses: {
			/** @description The saved segment, shaped by the requested `type`: a custom audience for `CUSTOM_SEGMENTS`, or a Google user list for `DATA_SEGMENTS`. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['GoogleSegmentDetailDTO']
						| components['schemas']['GoogleDataSegmentDetailDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-segment-by-id': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
				/** @description Segment type */
				type: 'CUSTOM_SEGMENTS' | 'DATA_SEGMENTS'
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Segment identifier */
				segmentId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description The segment, shaped by the requested `type`. `CUSTOM_SEGMENTS` returns a custom audience with `status` and `members`; `DATA_SEGMENTS` returns a Google user list with rules, sizes, access metadata, and an optional `extras` block holding this product's own record. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['GoogleSegmentDetailDTO']
						| components['schemas']['GoogleDataSegmentDetailDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-delete-segment': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
				/** @description Segment type */
				type: 'CUSTOM_SEGMENTS' | 'DATA_SEGMENTS'
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Segment identifier */
				segmentId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Acknowledgement that the segment was removed */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-create-offline-user-list-job': {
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
				'application/json': components['schemas']['CreateOfflineUserListJobDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the offline job was queued */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GoogleSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-get-target-interests': {
		parameters: {
			query: {
				/** @description Channel type */
				advertisingChannelType: string
				/** @description Page size for a paginated fetch (max 100). When set, the response is a { targetInterests, paging } envelope instead of a plain array. Counts root interests — each root includes its full children tree. */
				limit?: string
				/** @description Location identifier */
				locationId: string
				/** @description Opaque cursor for the next batch, taken from the previous response paging.next */
				pageToken?: string
				/** @description Fields to return on each interest node, comma-separated (e.g. ?projection=name,userInterestId,children). When set, only the requested fields are returned. Selecting `children` prunes the whole tree recursively with the same selection; `availabilities` returns the whole array. Any value outside the known field set is rejected. Omit the param entirely to receive the full node as-is. */
				projection?: (
					| 'resourceName'
					| 'taxonomyType'
					| 'userInterestId'
					| 'name'
					| 'userInterestParent'
					| 'availabilities'
					| 'children'
				)[]
				/** @description Interest type */
				type: 'AFFINITY' | 'IN_MARKET'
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
			/** @description A plain array of root interests (default), or a { targetInterests, paging } envelope when `limit` is provided */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| {
								[key: string]: unknown
						  }[]
						| components['schemas']['PaginatedGoogleTargetInterestsDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'google-search-targeting': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
				/** @description Search query */
				query?: string
				/** @description Search type */
				type: 'geolocation' | 'language'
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
			/** @description Geo targets when type=geolocation, or language constants when type=language */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['GoogleGeoTargetDTO'][]
						| components['schemas']['GoogleLanguageTargetDTO'][]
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-create-lead-form': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Account identifier */
				accountId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LinkedInCreateLeadFormBodyDTO']
			}
		}
		responses: {
			/** @description The created lead form. Same shape as a list entry, minus `reviewInfo` until LinkedIn reviews it. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInLeadFormDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-get-lead-forms': {
		parameters: {
			query: {
				/** @description Page size for a paginated fetch (max 100). When set, the response is a { leadForms, paging } envelope instead of a plain array. */
				limit?: string
				/** @description Location identifier */
				locationId: string
				/** @description Opaque cursor for the next batch, taken from the previous response paging.next */
				pageToken?: string
				/** @description Fields to return on each lead form, comma-separated (e.g. ?projection=id,name,state,created,reviewInfo.reviewStatus). When set, only the requested fields are returned; any value outside the known field set is rejected. Nested fields use dot-notation (naming a parent like `reviewInfo` returns the whole object). Omit to receive the full form (including content.questions) as-is. */
				projection?: (
					| 'id'
					| 'name'
					| 'state'
					| 'created'
					| 'lastModified'
					| 'versionId'
					| 'creationLocale'
					| 'owner'
					| 'reviewInfo'
					| 'reviewInfo.reviewStatus'
					| 'reviewInfo.rejectionReasons'
					| 'content'
					| 'content.headline'
					| 'content.questions'
					| 'content.legalInfo'
					| 'hiddenFields'
				)[]
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Account identifier */
				accountId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description A plain array of lead forms (default), or a { leadForms, paging } envelope when `limit` is provided */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['LinkedInLeadFormDTO'][]
						| components['schemas']['PaginatedLinkedInLeadFormsDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-update-ad-status': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad identifier */
				adId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LinkedInUpdateAdStatusBodyDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that the status change was applied */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-get-ad-account-details': {
		parameters: {
			query: {
				/** @description Ad account identifier */
				adAccountId: string
				/** @description Location identifier */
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
			/** @description Details for a single ad account, including the organization logo */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInAdAccountDetailDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-delete-ad-account': {
		parameters: {
			query: {
				/** @description Ad account identifier */
				adAccountId: string
				/** @description Location identifier */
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
			/** @description Acknowledgement that the ad account was disconnected */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-get-ad-accounts': {
		parameters: {
			query: {
				/** @description Location identifier */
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
			/** @description Ad accounts the connected user can access */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInAdAccountDTO'][]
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-upsert-campaign-group': {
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
				'application/json': components['schemas']['AdCampaignGroupDataDTO']
			}
		}
		responses: {
			/** @description The saved campaign group, same shape as GET /linkedin/ads/{adId} */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInCampaignGroupDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-get-campaign-group': {
		parameters: {
			query: {
				/** @description Location identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad identifier */
				adId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description The campaign group with its ad campaigns and their ads */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInCampaignGroupDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-publish-campaign-group': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Ad identifier */
				adId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['LocationIdBodyDTO']
			}
		}
		responses: {
			/** @description Acknowledgement that publishing was queued. Unlike Google, this does not return the campaign document. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInSuccessResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-get-integration': {
		parameters: {
			query: {
				/** @description Location identifier */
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
			/** @description LinkedIn integration metadata for the location */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInIntegrationDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-create-integration': {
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
				'application/json': components['schemas']['CreateLinkedinIntegrationDTO']
			}
		}
		responses: {
			/** @description The stored integration, same sanitised projection as GET /linkedin/integration */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInIntegrationDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-get-current-user': {
		parameters: {
			query: {
				/** @description Location identifier */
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
			/** @description Profile of the LinkedIn member connected to this location */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInUserInfoDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-get-ad-analytics': {
		parameters: {
			query: {
				/** @description End date in yyyy-mm-dd format */
				endDate: string
				/** @description Comma-separated list of entity URNs */
				entityUrns?: string
				/** @description Reporting fields. Pass as comma-separated values on the wire (e.g. ?fields=impressions,clicks). */
				fields?: (
					| 'clicks'
					| 'oneClickLeads'
					| 'costInLocalCurrency'
					| 'impressions'
					| 'costInUsd'
					| 'ctr'
					| 'cpc'
					| 'cpm'
					| 'cpl'
					| 'externalWebsitePostClickConversions'
					| 'conversionRate'
				)[]
				/** @description Time granularity for analytics */
				groupBy?: 'day' | 'month' | 'year'
				/** @description Location ID */
				locationId: string
				/** @description Analytics pivot type */
				pivot?: 'ACCOUNT' | 'CAMPAIGN' | 'CAMPAIGN_GROUP' | 'CREATIVE'
				/** @description Start date in yyyy-mm-dd format */
				startDate: string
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
			/** @description Metrics grouped by the requested pivot, plus totals. Only the requested `fields` appear. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInReportingResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-get-campaign-group-reporting': {
		parameters: {
			query: {
				/** @description Campaign group ID */
				campaignGroupId?: string
				/** @description End date in yyyy-mm-dd format */
				endDate: string
				/** @description Reporting fields. Pass as comma-separated values on the wire (e.g. ?fields=impressions,clicks). */
				fields?: (
					| 'clicks'
					| 'oneClickLeads'
					| 'costInLocalCurrency'
					| 'impressions'
					| 'costInUsd'
					| 'ctr'
					| 'cpc'
					| 'cpm'
					| 'cpl'
					| 'externalWebsitePostClickConversions'
					| 'conversionRate'
				)[]
				/** @description Location ID */
				locationId: string
				/** @description Start date in yyyy-mm-dd format */
				startDate: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign group identifier */
				campaignGroupId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Metrics for the campaign group over the period, merged with the stored campaign group */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInCampaignGroupReportingDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-get-reporting-list': {
		parameters: {
			query: {
				/** @description Campaign group ID */
				campaignGroupId: string
				/** @description Campaign ID */
				campaignId: string
				/** @description End date in yyyy-mm-dd format */
				endDate: string
				/** @description Reporting fields. Pass as comma-separated values on the wire (e.g. ?fields=impressions,clicks). */
				fields?: (
					| 'clicks'
					| 'oneClickLeads'
					| 'costInLocalCurrency'
					| 'impressions'
					| 'costInUsd'
					| 'ctr'
					| 'cpc'
					| 'cpm'
					| 'cpl'
					| 'externalWebsitePostClickConversions'
					| 'conversionRate'
				)[]
				/** @description List type */
				listType: 'campaignGroups' | 'campaigns' | 'ads'
				/** @description Location ID */
				locationId: string
				/** @description Start date in yyyy-mm-dd format */
				startDate: string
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
			/** @description Metrics per entity for the period. Identity fields vary with `listType`. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInReportingListItemDTO'][]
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	'li-search-targeting': {
		parameters: {
			query: {
				/** @description Targeting facet */
				facet: string
				/** @description Location identifier */
				locationId: string
				/** @description Query parameter */
				q?: string
				/** @description Search query */
				query?: string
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
			/** @description Matching targeting entities for the requested facet */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['LinkedInTargetingEntityDTO'][]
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
}
