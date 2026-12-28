export interface paths {
	'/users/': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get User by Location
		 * @deprecated
		 * @description Deprecated. Use `GET /users/search` instead. Pass `locationId` as a query parameter to filter results by location, along with the required `companyId` and other search filters as needed.
		 */
		get: operations['get-user-by-location']
		put?: never
		/**
		 * Create User
		 * @description Create User
		 */
		post: operations['create-user']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/users/{userId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get User
		 * @description Get User
		 */
		get: operations['get-user']
		/**
		 * Update User
		 * @description Update User
		 */
		put: operations['update-user']
		post?: never
		/**
		 * Delete User
		 * @description Delete User
		 */
		delete: operations['delete-user']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/users/search': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Search Users
		 * @description Search Users
		 */
		get: operations['search-users']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/users/search/filter-by-email': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Filter Users by Email
		 * @description Filter users by company ID, deleted status, and email array
		 */
		post: operations['filter-users-by-email']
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
		CreateUserDto: {
			/**
			 * @description Company/Agency ID to associate the user with
			 * @example ve9EPM428h8vShlRW1KT
			 */
			companyId: string
			/**
			 * @description Email address of the user (used for login)
			 * @example john@deo.com
			 */
			email: string
			/**
			 * @description First name of the user
			 * @example John
			 */
			firstName: string
			/**
			 * @description Last name of the user
			 * @example Deo
			 */
			lastName: string
			/**
			 * @description List of location IDs to assign to the user
			 * @example [
			 *       "C2QujeCh8ZnC7al2InWR"
			 *     ]
			 */
			locationIds: string[]
			/**
			 * @description Password for the user account. All passwords will be required to meet the following criteria:
			 *
			 *     - Minimum 12 characters
			 *     - At least one uppercase letter (A–Z)
			 *     - At least one lowercase letter (a–z)
			 *     - At least one number (0–9)
			 *     - At least one special character (e.g., !, @, #, $)
			 * @example ************
			 */
			password: string
			/**
			 * @description User permissions controlling access to various features
			 * @example {
			 *       "campaignsEnabled": true,
			 *       "campaignsReadOnly": false,
			 *       "contactsEnabled": true,
			 *       "workflowsEnabled": true
			 *     }
			 */
			permissions?: components['schemas']['PermissionsDto']
			/**
			 * @description Phone number of the user in E.164 format
			 * @example +18832327657
			 */
			phone?: string
			/**
			 * @description Platform language preference for the user
			 * @example en_US
			 * @enum {string}
			 */
			platformLanguage?:
				| 'en_US'
				| 'es'
				| 'fr_CA'
				| 'fr_FR'
				| 'nl'
				| 'de'
				| 'pt_PT'
				| 'pt_BR'
				| 'it'
				| 'sv'
				| 'da'
				| 'fi'
				| 'no'
			/**
			 * @description URL of the user profile photo
			 * @example https://img.png
			 */
			profilePhoto?: string
			/**
			 * @description User role within the account (admin or user)
			 * @example admin
			 */
			role: string
			/**
			 * @description Scopes allowed for users. Only scopes that have been passed will be enabled. Note:- If passed empty all the scopes will be get disabled
			 * @example [
			 *       "contacts.write",
			 *       "campaigns.readonly"
			 *     ]
			 */
			scopes?: (
				| 'campaigns.readonly'
				| 'campaigns.write'
				| 'calendars.readonly'
				| 'calendars/events.write'
				| 'calendars/groups.write'
				| 'calendars.write'
				| 'contacts.write'
				| 'contacts/bulkActions.write'
				| 'workflows.readonly'
				| 'workflows.write'
				| 'triggers.write'
				| 'funnels.write'
				| 'forms.write'
				| 'surveys.write'
				| 'quizzes.write'
				| 'websites.write'
				| 'medias.write'
				| 'medias.readonly'
				| 'opportunities.write'
				| 'opportunities/leadValue.readonly'
				| 'opportunities/bulkActions.write'
				| 'pipelines.create'
				| 'reporting/phone.readonly'
				| 'reporting/adwords.readonly'
				| 'reporting/facebookAds.readonly'
				| 'reporting/attributions.readonly'
				| 'prospecting/auditReport.write'
				| 'reporting/reports.readonly'
				| 'reporting/agent.readonly'
				| 'reporting/reports.write'
				| 'reporting/stats.export'
				| 'payments.write'
				| 'payments/records.write'
				| 'payments/orders.readonly'
				| 'payments/orders.export'
				| 'payments/orders.import'
				| 'payments/orders.collectPayment'
				| 'payments/subscriptions.readonly'
				| 'payments/subscriptions.write'
				| 'payments/subscriptions.update'
				| 'payments/subscriptions.export'
				| 'payments/subscriptions.pauseResumeCancel'
				| 'payments/subscriptions.sharePaymentMethod'
				| 'payments/transactions.readonly'
				| 'payments/transactions.export'
				| 'payments/transactions.import'
				| 'payments/transactions.refund'
				| 'payments/transactions.viewReceipts'
				| 'payments/taxesSettings.readonly'
				| 'payments/settings.readonly'
				| 'payments/taxesSettings.updateInclusiveExclusive'
				| 'payments/taxesSettings.manageRates'
				| 'payments/taxesSettings.configureAutomatic'
				| 'products.readonly'
				| 'products.write'
				| 'products.delete'
				| 'products.duplicate'
				| 'products.bulkActions'
				| 'payments/settings.write'
				| 'payments/settings.configureReceipt'
				| 'payments/settings.configureSubscription'
				| 'invoices.write'
				| 'invoices.readonly'
				| 'invoices/schedule.readonly'
				| 'invoices/schedule.write'
				| 'invoices/template.readonly'
				| 'invoices/template.write'
				| 'reputation/review.write'
				| 'reputation/listing.write'
				| 'reputation/reviewsAIAgents.write'
				| 'reputation/gbp.write'
				| 'conversations.write'
				| 'conversations.readonly'
				| 'conversations/message.readonly'
				| 'conversations/message.write'
				| 'contentAI.write'
				| 'ai-studio.readonly'
				| 'ai-studio.write'
				| 'dashboard/stats.readonly'
				| 'locations/tags.write'
				| 'locations/tags.readonly'
				| 'marketing.write'
				| 'eliza.write'
				| 'settings.write'
				| 'socialplanner/post.write'
				| 'socialplanner/account.readonly'
				| 'socialplanner/account.write'
				| 'socialplanner/category.readonly'
				| 'socialplanner/category.write'
				| 'socialplanner/csv.readonly'
				| 'socialplanner/csv.write'
				| 'socialplanner/group.write'
				| 'socialplanner/hashtag.readonly'
				| 'socialplanner/hashtag.write'
				| 'socialplanner/oauth.readonly'
				| 'socialplanner/oauth.write'
				| 'socialplanner/post.readonly'
				| 'socialplanner/recurring.readonly'
				| 'socialplanner/recurring.write'
				| 'socialplanner/review.readonly'
				| 'socialplanner/review.write'
				| 'socialplanner/rss.readonly'
				| 'socialplanner/rss.write'
				| 'socialplanner/search.readonly'
				| 'socialplanner/setting.readonly'
				| 'socialplanner/setting.write'
				| 'socialplanner/stat.readonly'
				| 'socialplanner/tag.readonly'
				| 'socialplanner/tag.write'
				| 'socialplanner/filters.readonly'
				| 'socialplanner/medias.readonly'
				| 'socialplanner/medias.write'
				| 'socialplanner/watermarks.readonly'
				| 'socialplanner/watermarks.write'
				| 'socialplanner/metatag.readonly'
				| 'socialplanner/facebook.readonly'
				| 'socialplanner/linkedin.readonly'
				| 'socialplanner/twitter.readonly'
				| 'socialplanner/notification.readonly'
				| 'socialplanner/notification.write'
				| 'socialplanner/snapshot.readonly'
				| 'socialplanner/snapshot.write'
				| 'marketing/affiliate.write'
				| 'blogs.write'
				| 'membership.write'
				| 'communities.write'
				| 'gokollab.write'
				| 'certificates.write'
				| 'certificates.readonly'
				| 'adPublishing.write'
				| 'adPublishing.readonly'
				| 'prospecting.write'
				| 'prospecting.readonly'
				| 'prospecting/reports.readonly'
				| 'private-integration-location.readonly'
				| 'private-integration-location.write'
				| 'private-integration-company.readonly'
				| 'private-integration-company.write'
				| 'native-integrations.readonly'
				| 'native-integrations.write'
				| 'wordpress.write'
				| 'wordpress.read'
				| 'custom-menu-link.write'
				| 'qrcodes.write'
				| 'users/team-management.write'
				| 'users/team-management.readonly'
				| 'loginas.write'
				| 'users-sso-login-management.write'
				| 'users-sso-login-management.readonly'
				| 'sso-config.write'
				| 'snapshots/api.readonly'
				| 'snapshots/api.create'
				| 'snapshots/api.edit'
				| 'snapshots/api.push'
				| 'snapshots/api.refresh'
				| 'snapshots/api.share'
				| 'snapshots/api.delete'
				| 'internaltools.location-transfer.write'
				| 'internaltools.location-transfer.readonly'
				| 'affiliateportal.write'
				| 'affiliateportal.readonly'
				| 'companies.write'
				| 'internaltools.billing.write'
				| 'internaltools.billing.readonly'
				| 'internaltools.billing-common.readonly'
				| 'internaltools.billing-common.write'
				| 'voice-ai-agents.write'
				| 'voice-ai-agents.readonly'
				| 'voice-ai-common.readonly'
				| 'voice-ai-common.write'
				| 'voice-ai-agent-goals.readonly'
				| 'voice-ai-agent-goals.write'
				| 'voice-ai-dashboard.readonly'
				| 'agency/launchpad.write'
				| 'agency/launchpad.readonly'
				| 'launchpad/location.write'
				| 'launchpad/location.readonly'
				| 'text-ai-agents.write'
				| 'text-ai-agent-goals.readonly'
				| 'text-ai-agent-goals.write'
				| 'text-ai-agent-training.write'
				| 'text-ai-agents-dashboard.readonly'
				| 'locations.create'
				| 'locations.delete'
				| 'askai.write'
				| 'copilot.readonly'
				| 'locations.export.list'
				| 'locations.features-limits.manage'
				| 'locations.pause-resume'
				| 'locations.agency-subaccounts.manage'
				| 'locations.billing.manage'
				| 'locations.details.manage'
				| 'audit-logs.readonly'
				| 'audit-logs.export'
			)[]
			/**
			 * @description Assigned Scopes allowed for users. Only scopes that have been passed will be enabled. If passed empty all the assigned scopes will be get disabled
			 * @example [
			 *       "contacts.write",
			 *       "campaigns.readonly"
			 *     ]
			 */
			scopesAssignedToOnly?: (
				| 'campaigns.readonly'
				| 'campaigns.write'
				| 'calendars.readonly'
				| 'calendars/events.write'
				| 'calendars/groups.write'
				| 'calendars.write'
				| 'contacts.write'
				| 'contacts/bulkActions.write'
				| 'workflows.readonly'
				| 'workflows.write'
				| 'triggers.write'
				| 'funnels.write'
				| 'forms.write'
				| 'surveys.write'
				| 'quizzes.write'
				| 'websites.write'
				| 'medias.write'
				| 'medias.readonly'
				| 'opportunities.write'
				| 'opportunities/leadValue.readonly'
				| 'opportunities/bulkActions.write'
				| 'pipelines.create'
				| 'reporting/phone.readonly'
				| 'reporting/adwords.readonly'
				| 'reporting/facebookAds.readonly'
				| 'reporting/attributions.readonly'
				| 'prospecting/auditReport.write'
				| 'reporting/reports.readonly'
				| 'reporting/agent.readonly'
				| 'reporting/reports.write'
				| 'reporting/stats.export'
				| 'payments.write'
				| 'payments/records.write'
				| 'payments/orders.readonly'
				| 'payments/orders.export'
				| 'payments/orders.import'
				| 'payments/orders.collectPayment'
				| 'payments/subscriptions.readonly'
				| 'payments/subscriptions.write'
				| 'payments/subscriptions.update'
				| 'payments/subscriptions.export'
				| 'payments/subscriptions.pauseResumeCancel'
				| 'payments/subscriptions.sharePaymentMethod'
				| 'payments/transactions.readonly'
				| 'payments/transactions.export'
				| 'payments/transactions.import'
				| 'payments/transactions.refund'
				| 'payments/transactions.viewReceipts'
				| 'payments/taxesSettings.readonly'
				| 'payments/settings.readonly'
				| 'payments/taxesSettings.updateInclusiveExclusive'
				| 'payments/taxesSettings.manageRates'
				| 'payments/taxesSettings.configureAutomatic'
				| 'products.readonly'
				| 'products.write'
				| 'products.delete'
				| 'products.duplicate'
				| 'products.bulkActions'
				| 'payments/settings.write'
				| 'payments/settings.configureReceipt'
				| 'payments/settings.configureSubscription'
				| 'invoices.write'
				| 'invoices.readonly'
				| 'invoices/schedule.readonly'
				| 'invoices/schedule.write'
				| 'invoices/template.readonly'
				| 'invoices/template.write'
				| 'reputation/review.write'
				| 'reputation/listing.write'
				| 'reputation/reviewsAIAgents.write'
				| 'reputation/gbp.write'
				| 'conversations.write'
				| 'conversations.readonly'
				| 'conversations/message.readonly'
				| 'conversations/message.write'
				| 'contentAI.write'
				| 'ai-studio.readonly'
				| 'ai-studio.write'
				| 'dashboard/stats.readonly'
				| 'locations/tags.write'
				| 'locations/tags.readonly'
				| 'marketing.write'
				| 'eliza.write'
				| 'settings.write'
				| 'socialplanner/post.write'
				| 'socialplanner/account.readonly'
				| 'socialplanner/account.write'
				| 'socialplanner/category.readonly'
				| 'socialplanner/category.write'
				| 'socialplanner/csv.readonly'
				| 'socialplanner/csv.write'
				| 'socialplanner/group.write'
				| 'socialplanner/hashtag.readonly'
				| 'socialplanner/hashtag.write'
				| 'socialplanner/oauth.readonly'
				| 'socialplanner/oauth.write'
				| 'socialplanner/post.readonly'
				| 'socialplanner/recurring.readonly'
				| 'socialplanner/recurring.write'
				| 'socialplanner/review.readonly'
				| 'socialplanner/review.write'
				| 'socialplanner/rss.readonly'
				| 'socialplanner/rss.write'
				| 'socialplanner/search.readonly'
				| 'socialplanner/setting.readonly'
				| 'socialplanner/setting.write'
				| 'socialplanner/stat.readonly'
				| 'socialplanner/tag.readonly'
				| 'socialplanner/tag.write'
				| 'socialplanner/filters.readonly'
				| 'socialplanner/medias.readonly'
				| 'socialplanner/medias.write'
				| 'socialplanner/watermarks.readonly'
				| 'socialplanner/watermarks.write'
				| 'socialplanner/metatag.readonly'
				| 'socialplanner/facebook.readonly'
				| 'socialplanner/linkedin.readonly'
				| 'socialplanner/twitter.readonly'
				| 'socialplanner/notification.readonly'
				| 'socialplanner/notification.write'
				| 'socialplanner/snapshot.readonly'
				| 'socialplanner/snapshot.write'
				| 'marketing/affiliate.write'
				| 'blogs.write'
				| 'membership.write'
				| 'communities.write'
				| 'gokollab.write'
				| 'certificates.write'
				| 'certificates.readonly'
				| 'adPublishing.write'
				| 'adPublishing.readonly'
				| 'prospecting.write'
				| 'prospecting.readonly'
				| 'prospecting/reports.readonly'
				| 'private-integration-location.readonly'
				| 'private-integration-location.write'
				| 'private-integration-company.readonly'
				| 'private-integration-company.write'
				| 'native-integrations.readonly'
				| 'native-integrations.write'
				| 'wordpress.write'
				| 'wordpress.read'
				| 'custom-menu-link.write'
				| 'qrcodes.write'
				| 'users/team-management.write'
				| 'users/team-management.readonly'
				| 'loginas.write'
				| 'users-sso-login-management.write'
				| 'users-sso-login-management.readonly'
				| 'sso-config.write'
				| 'snapshots/api.readonly'
				| 'snapshots/api.create'
				| 'snapshots/api.edit'
				| 'snapshots/api.push'
				| 'snapshots/api.refresh'
				| 'snapshots/api.share'
				| 'snapshots/api.delete'
				| 'internaltools.location-transfer.write'
				| 'internaltools.location-transfer.readonly'
				| 'affiliateportal.write'
				| 'affiliateportal.readonly'
				| 'companies.write'
				| 'internaltools.billing.write'
				| 'internaltools.billing.readonly'
				| 'internaltools.billing-common.readonly'
				| 'internaltools.billing-common.write'
				| 'voice-ai-agents.write'
				| 'voice-ai-agents.readonly'
				| 'voice-ai-common.readonly'
				| 'voice-ai-common.write'
				| 'voice-ai-agent-goals.readonly'
				| 'voice-ai-agent-goals.write'
				| 'voice-ai-dashboard.readonly'
				| 'agency/launchpad.write'
				| 'agency/launchpad.readonly'
				| 'launchpad/location.write'
				| 'launchpad/location.readonly'
				| 'text-ai-agents.write'
				| 'text-ai-agent-goals.readonly'
				| 'text-ai-agent-goals.write'
				| 'text-ai-agent-training.write'
				| 'text-ai-agents-dashboard.readonly'
				| 'locations.create'
				| 'locations.delete'
				| 'askai.write'
				| 'copilot.readonly'
				| 'locations.export.list'
				| 'locations.features-limits.manage'
				| 'locations.pause-resume'
				| 'locations.agency-subaccounts.manage'
				| 'locations.billing.manage'
				| 'locations.details.manage'
				| 'audit-logs.readonly'
				| 'audit-logs.export'
			)[]
			/**
			 * @description Per-location inbound Twilio number in E.164 format, keyed by location id (Call and Voicemail Inbound Number for direct Twilio, not LC Phone). Replacement semantics: if you send twilioPhone in the request body, the stored map is replaced entirely with this object (not merged). Any location id omitted from the object is removed from the saved map. Omit the twilioPhone property entirely to leave existing numbers unchanged. Send an empty object {} to clear all per-location numbers. To clear a single location only, set that location id to an empty string "".
			 * @example {
			 *       "C2QujeCh8ZnC7al2InWR": "+18832327657",
			 *       "M2QrtfVt8ZnC7cv2InDL": "+18832327657"
			 *     }
			 */
			twilioPhone?: {
				[key: string]: string
			}
			/**
			 * @description User account type (account for sub-account users, agency for agency-level users)
			 * @example account
			 */
			type: string
		}
		DeleteUserSuccessfulResponseDto: {
			/**
			 * @description Message describing the result of the deletion request
			 * @example Queued deleting user with e-mail john@deo.com and name John Deo. Will take effect in a few minutes.
			 */
			message?: string
			/**
			 * @deprecated
			 * @description Indicates whether the user deletion was queued successfully. Deprecated: use `succeeded` (v3+)
			 * @example true
			 */
			succeded?: boolean
		}
		FilterByEmailDto: {
			/**
			 * @description Company ID to filter users
			 * @example 5DP41231LkQsiKESj6rh
			 */
			companyId: string
			/**
			 * @description Filter deleted users
			 * @default false
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Comma-separated list of email addresses to filter users
			 * @example user1@example.com,user2@example.com
			 */
			emails: string
			/**
			 * @description No of results to be limited before returning the result
			 * @default 25
			 * @example 10
			 */
			limit: string
			/**
			 * @description Projection fields to return. Use "all" for all fields, or specify comma-separated field names. Default returns only id and email
			 * @example all
			 */
			projection?: string
			/**
			 * @description No of results to be skipped before returning the result
			 * @default 0
			 * @example 1
			 */
			skip: string
		}
		LocationSuccessfulResponseDto: {
			users?: components['schemas']['UserSchema'][]
		}
		PermissionsDto: {
			/**
			 * @description Whether AdWords reporting is enabled for this user
			 * @default false
			 * @example false
			 */
			adwordsReportingEnabled: boolean
			/**
			 * @description Whether the affiliate manager is enabled for this user
			 * @default true
			 * @example true
			 */
			affiliateManagerEnabled: boolean
			/**
			 * @description Whether agent reporting is enabled for this user
			 * @default true
			 * @example true
			 */
			agentReportingEnabled: boolean
			/**
			 * @description Whether appointments are enabled for this user
			 * @default true
			 * @example true
			 */
			appointmentsEnabled: boolean
			/**
			 * @description Whether the user can only access data assigned to them
			 * @default false
			 * @example false
			 */
			assignedDataOnly: boolean
			/**
			 * @description Whether attributions reporting is enabled for this user
			 * @default false
			 * @example false
			 */
			attributionsReportingEnabled: boolean
			/**
			 * @description Whether blogging is enabled for this user
			 * @default true
			 * @example true
			 */
			bloggingEnabled: boolean
			/**
			 * @description Whether the bot service is enabled for this user
			 * @default false
			 * @example false
			 */
			botService: boolean
			/**
			 * @description Whether bulk requests are enabled for this user
			 * @default true
			 * @example true
			 */
			bulkRequestsEnabled: boolean
			/**
			 * @description Whether campaigns are enabled for this user
			 * @default true
			 * @example true
			 */
			campaignsEnabled: boolean
			/**
			 * @description Whether campaigns are in read-only mode for this user
			 * @default false
			 * @example false
			 */
			campaignsReadOnly: boolean
			/**
			 * @description Whether cancelling subscriptions is enabled for this user
			 * @default true
			 * @example true
			 */
			cancelSubscriptionEnabled: boolean
			/**
			 * @description Whether communities are enabled for this user
			 * @default true
			 * @example true
			 */
			communitiesEnabled: boolean
			/**
			 * @description Whether contacts are enabled for this user
			 * @default true
			 * @example true
			 */
			contactsEnabled: boolean
			/**
			 * @description Whether Content AI is enabled for this user
			 * @default true
			 * @example true
			 */
			contentAiEnabled: boolean
			/**
			 * @description Whether conversations are enabled for this user
			 * @default true
			 * @example true
			 */
			conversationsEnabled: boolean
			/**
			 * @description Whether dashboard statistics are enabled for this user
			 * @default true
			 * @example true
			 */
			dashboardStatsEnabled: boolean
			/**
			 * @description Whether exporting payments is enabled for this user
			 * @default true
			 * @example true
			 */
			exportPaymentsEnabled: boolean
			/**
			 * @description Whether Facebook Ads reporting is enabled for this user
			 * @default false
			 * @example false
			 */
			facebookAdsReportingEnabled: boolean
			/**
			 * @description Whether funnels are enabled for this user
			 * @default true
			 * @example true
			 */
			funnelsEnabled: boolean
			/**
			 * @description Whether invoices are enabled for this user
			 * @default true
			 * @example true
			 */
			invoiceEnabled: boolean
			/**
			 * @description Whether lead value features are enabled for this user
			 * @default true
			 * @example true
			 */
			leadValueEnabled: boolean
			/**
			 * @description Whether marketing features are enabled for this user
			 * @default true
			 * @example true
			 */
			marketingEnabled: boolean
			/**
			 * @description Whether membership features are enabled for this user
			 * @default false
			 * @example false
			 */
			membershipEnabled: boolean
			/**
			 * @description Whether online listings are enabled for this user
			 * @default true
			 * @example true
			 */
			onlineListingsEnabled: boolean
			/**
			 * @description Whether opportunities are enabled for this user
			 * @default true
			 * @example true
			 */
			opportunitiesEnabled: boolean
			/**
			 * @description Whether payments are enabled for this user
			 * @default true
			 * @example true
			 */
			paymentsEnabled: boolean
			/**
			 * @description Whether phone calls are enabled for this user
			 * @default true
			 * @example true
			 */
			phoneCallEnabled: boolean
			/**
			 * @description Whether recording payments is enabled for this user
			 * @default true
			 * @example true
			 */
			recordPaymentEnabled: boolean
			/**
			 * @description Whether refunds are enabled for this user
			 * @default true
			 * @example true
			 */
			refundsEnabled: boolean
			/**
			 * @description Whether reviews are enabled for this user
			 * @default true
			 * @example true
			 */
			reviewsEnabled: boolean
			/**
			 * @description Whether settings are enabled for this user
			 * @default true
			 * @example true
			 */
			settingsEnabled: boolean
			/**
			 * @description Whether the social planner is enabled for this user
			 * @default true
			 * @example true
			 */
			socialPlanner: boolean
			/**
			 * @description Whether tags are enabled for this user
			 * @default true
			 * @example true
			 */
			tagsEnabled: boolean
			/**
			 * @description Whether triggers are enabled for this user
			 * @default true
			 * @example true
			 */
			triggersEnabled: boolean
			/**
			 * @description Whether websites are enabled for this user
			 * @default false
			 * @example false
			 */
			websitesEnabled: boolean
			/**
			 * @description Whether workflows are enabled for this user
			 * @default true
			 * @example true
			 */
			workflowsEnabled: boolean
			/**
			 * @description Whether workflows are in read-only mode for this user
			 * @default false
			 * @example true
			 */
			workflowsReadOnly: boolean
		}
		RoleSchema: {
			/**
			 * @description List of location IDs the user has access to
			 * @example [
			 *       "ve9EPM428h8vShlRW1KT"
			 *     ]
			 */
			locationIds?: string[]
			/**
			 * @description Whether the user is restricted to specific sub-accounts only
			 * @example true
			 */
			restrictSubAccount?: boolean
			/**
			 * @description User role within the account (admin or user)
			 * @example admin
			 */
			role?: string
			/**
			 * @description User account type (account for sub-account users, agency for agency-level users)
			 * @example account
			 */
			type?: string
		}
		SearchUserSuccessfulResponseDto: {
			/**
			 * @description Total number of users matching the search criteria
			 * @example 1231
			 */
			count?: number
			/**
			 * @description List of users matching the search criteria
			 * @example [
			 *       {
			 *         "id": "0IHuJvc2ofPAAA8GzTRi",
			 *         "firstName": "John",
			 *         "lastName": "Deo",
			 *         "email": "john@deo.com"
			 *       }
			 *     ]
			 */
			users?: components['schemas']['UserSchema'][]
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
		UpdateUserDto: {
			/**
			 * @description Company/Agency Id. Required for Agency Level access
			 * @example UAXssdawIWAWD
			 */
			companyId?: string
			/**
			 * @deprecated
			 * @description Email update is no longer supported due to security reasons.
			 * @example john@deo.com
			 */
			email?: string
			/**
			 * @description First name of the user
			 * @example John
			 */
			firstName?: string
			/**
			 * @description Last name of the user
			 * @example Deo
			 */
			lastName?: string
			/**
			 * @description List of sub-account location IDs the user should have access to
			 * @example [
			 *       "C2QujeCh8ZnC7al2InWR"
			 *     ]
			 */
			locationIds?: string[]
			/**
			 * @description New password for the user account. All passwords will be required to meet the following criteria:
			 *
			 *     - Minimum 12 characters
			 *     - At least one uppercase letter (A–Z)
			 *     - At least one lowercase letter (a–z)
			 *     - At least one number (0–9)
			 *     - At least one special character (e.g., !, @, #, $)
			 * @example ************
			 */
			password?: string
			/**
			 * @description User permissions controlling access to various features
			 * @example {
			 *       "campaignsEnabled": true,
			 *       "campaignsReadOnly": false,
			 *       "contactsEnabled": true,
			 *       "workflowsEnabled": true
			 *     }
			 */
			permissions?: components['schemas']['PermissionsDto']
			/**
			 * @description Phone number of the user in E.164 format
			 * @example +18832327657
			 */
			phone?: string
			/**
			 * @description Platform language preference for the user
			 * @example en_US
			 * @enum {string}
			 */
			platformLanguage?:
				| 'en_US'
				| 'es'
				| 'fr_CA'
				| 'fr_FR'
				| 'nl'
				| 'de'
				| 'pt_PT'
				| 'pt_BR'
				| 'it'
				| 'sv'
				| 'da'
				| 'fi'
				| 'no'
			/**
			 * @description URL of the user profile photo
			 * @example https://img.png
			 */
			profilePhoto?: string
			/**
			 * @description User role within the account (admin or user)
			 * @example admin
			 */
			role?: string
			/**
			 * @description Scopes allowed for users. Only scopes that have been passed will be enabled. If passed empty all the scopes will be get disabled
			 * @example [
			 *       "contacts.write",
			 *       "campaigns.readonly"
			 *     ]
			 */
			scopes?: (
				| 'campaigns.readonly'
				| 'campaigns.write'
				| 'calendars.readonly'
				| 'calendars/events.write'
				| 'calendars/groups.write'
				| 'calendars.write'
				| 'contacts.write'
				| 'contacts/bulkActions.write'
				| 'workflows.readonly'
				| 'workflows.write'
				| 'triggers.write'
				| 'funnels.write'
				| 'forms.write'
				| 'surveys.write'
				| 'quizzes.write'
				| 'websites.write'
				| 'medias.write'
				| 'medias.readonly'
				| 'opportunities.write'
				| 'opportunities/leadValue.readonly'
				| 'opportunities/bulkActions.write'
				| 'pipelines.create'
				| 'reporting/phone.readonly'
				| 'reporting/adwords.readonly'
				| 'reporting/facebookAds.readonly'
				| 'reporting/attributions.readonly'
				| 'prospecting/auditReport.write'
				| 'reporting/reports.readonly'
				| 'reporting/agent.readonly'
				| 'reporting/reports.write'
				| 'reporting/stats.export'
				| 'payments.write'
				| 'payments/records.write'
				| 'payments/orders.readonly'
				| 'payments/orders.export'
				| 'payments/orders.import'
				| 'payments/orders.collectPayment'
				| 'payments/subscriptions.readonly'
				| 'payments/subscriptions.write'
				| 'payments/subscriptions.update'
				| 'payments/subscriptions.export'
				| 'payments/subscriptions.pauseResumeCancel'
				| 'payments/subscriptions.sharePaymentMethod'
				| 'payments/transactions.readonly'
				| 'payments/transactions.export'
				| 'payments/transactions.import'
				| 'payments/transactions.refund'
				| 'payments/transactions.viewReceipts'
				| 'payments/taxesSettings.readonly'
				| 'payments/settings.readonly'
				| 'payments/taxesSettings.updateInclusiveExclusive'
				| 'payments/taxesSettings.manageRates'
				| 'payments/taxesSettings.configureAutomatic'
				| 'products.readonly'
				| 'products.write'
				| 'products.delete'
				| 'products.duplicate'
				| 'products.bulkActions'
				| 'payments/settings.write'
				| 'payments/settings.configureReceipt'
				| 'payments/settings.configureSubscription'
				| 'invoices.write'
				| 'invoices.readonly'
				| 'invoices/schedule.readonly'
				| 'invoices/schedule.write'
				| 'invoices/template.readonly'
				| 'invoices/template.write'
				| 'reputation/review.write'
				| 'reputation/listing.write'
				| 'reputation/reviewsAIAgents.write'
				| 'reputation/gbp.write'
				| 'conversations.write'
				| 'conversations.readonly'
				| 'conversations/message.readonly'
				| 'conversations/message.write'
				| 'contentAI.write'
				| 'ai-studio.readonly'
				| 'ai-studio.write'
				| 'dashboard/stats.readonly'
				| 'locations/tags.write'
				| 'locations/tags.readonly'
				| 'marketing.write'
				| 'eliza.write'
				| 'settings.write'
				| 'socialplanner/post.write'
				| 'socialplanner/account.readonly'
				| 'socialplanner/account.write'
				| 'socialplanner/category.readonly'
				| 'socialplanner/category.write'
				| 'socialplanner/csv.readonly'
				| 'socialplanner/csv.write'
				| 'socialplanner/group.write'
				| 'socialplanner/hashtag.readonly'
				| 'socialplanner/hashtag.write'
				| 'socialplanner/oauth.readonly'
				| 'socialplanner/oauth.write'
				| 'socialplanner/post.readonly'
				| 'socialplanner/recurring.readonly'
				| 'socialplanner/recurring.write'
				| 'socialplanner/review.readonly'
				| 'socialplanner/review.write'
				| 'socialplanner/rss.readonly'
				| 'socialplanner/rss.write'
				| 'socialplanner/search.readonly'
				| 'socialplanner/setting.readonly'
				| 'socialplanner/setting.write'
				| 'socialplanner/stat.readonly'
				| 'socialplanner/tag.readonly'
				| 'socialplanner/tag.write'
				| 'socialplanner/filters.readonly'
				| 'socialplanner/medias.readonly'
				| 'socialplanner/medias.write'
				| 'socialplanner/watermarks.readonly'
				| 'socialplanner/watermarks.write'
				| 'socialplanner/metatag.readonly'
				| 'socialplanner/facebook.readonly'
				| 'socialplanner/linkedin.readonly'
				| 'socialplanner/twitter.readonly'
				| 'socialplanner/notification.readonly'
				| 'socialplanner/notification.write'
				| 'socialplanner/snapshot.readonly'
				| 'socialplanner/snapshot.write'
				| 'marketing/affiliate.write'
				| 'blogs.write'
				| 'membership.write'
				| 'communities.write'
				| 'gokollab.write'
				| 'certificates.write'
				| 'certificates.readonly'
				| 'adPublishing.write'
				| 'adPublishing.readonly'
				| 'prospecting.write'
				| 'prospecting.readonly'
				| 'prospecting/reports.readonly'
				| 'private-integration-location.readonly'
				| 'private-integration-location.write'
				| 'private-integration-company.readonly'
				| 'private-integration-company.write'
				| 'native-integrations.readonly'
				| 'native-integrations.write'
				| 'wordpress.write'
				| 'wordpress.read'
				| 'custom-menu-link.write'
				| 'qrcodes.write'
				| 'users/team-management.write'
				| 'users/team-management.readonly'
				| 'loginas.write'
				| 'users-sso-login-management.write'
				| 'users-sso-login-management.readonly'
				| 'sso-config.write'
				| 'snapshots/api.readonly'
				| 'snapshots/api.create'
				| 'snapshots/api.edit'
				| 'snapshots/api.push'
				| 'snapshots/api.refresh'
				| 'snapshots/api.share'
				| 'snapshots/api.delete'
				| 'internaltools.location-transfer.write'
				| 'internaltools.location-transfer.readonly'
				| 'affiliateportal.write'
				| 'affiliateportal.readonly'
				| 'companies.write'
				| 'internaltools.billing.write'
				| 'internaltools.billing.readonly'
				| 'internaltools.billing-common.readonly'
				| 'internaltools.billing-common.write'
				| 'voice-ai-agents.write'
				| 'voice-ai-agents.readonly'
				| 'voice-ai-common.readonly'
				| 'voice-ai-common.write'
				| 'voice-ai-agent-goals.readonly'
				| 'voice-ai-agent-goals.write'
				| 'voice-ai-dashboard.readonly'
				| 'agency/launchpad.write'
				| 'agency/launchpad.readonly'
				| 'launchpad/location.write'
				| 'launchpad/location.readonly'
				| 'text-ai-agents.write'
				| 'text-ai-agent-goals.readonly'
				| 'text-ai-agent-goals.write'
				| 'text-ai-agent-training.write'
				| 'text-ai-agents-dashboard.readonly'
				| 'locations.create'
				| 'locations.delete'
				| 'askai.write'
				| 'copilot.readonly'
				| 'locations.export.list'
				| 'locations.features-limits.manage'
				| 'locations.pause-resume'
				| 'locations.agency-subaccounts.manage'
				| 'locations.billing.manage'
				| 'locations.details.manage'
				| 'audit-logs.readonly'
				| 'audit-logs.export'
			)[]
			/**
			 * @description Assigned Scopes allowed for users. Only scopes that have been passed will be enabled. If passed empty all the assigned scopes will be get disabled
			 * @example [
			 *       "contacts.write",
			 *       "campaigns.readonly"
			 *     ]
			 */
			scopesAssignedToOnly?: (
				| 'campaigns.readonly'
				| 'campaigns.write'
				| 'calendars.readonly'
				| 'calendars/events.write'
				| 'calendars/groups.write'
				| 'calendars.write'
				| 'contacts.write'
				| 'contacts/bulkActions.write'
				| 'workflows.readonly'
				| 'workflows.write'
				| 'triggers.write'
				| 'funnels.write'
				| 'forms.write'
				| 'surveys.write'
				| 'quizzes.write'
				| 'websites.write'
				| 'medias.write'
				| 'medias.readonly'
				| 'opportunities.write'
				| 'opportunities/leadValue.readonly'
				| 'opportunities/bulkActions.write'
				| 'pipelines.create'
				| 'reporting/phone.readonly'
				| 'reporting/adwords.readonly'
				| 'reporting/facebookAds.readonly'
				| 'reporting/attributions.readonly'
				| 'prospecting/auditReport.write'
				| 'reporting/reports.readonly'
				| 'reporting/agent.readonly'
				| 'reporting/reports.write'
				| 'reporting/stats.export'
				| 'payments.write'
				| 'payments/records.write'
				| 'payments/orders.readonly'
				| 'payments/orders.export'
				| 'payments/orders.import'
				| 'payments/orders.collectPayment'
				| 'payments/subscriptions.readonly'
				| 'payments/subscriptions.write'
				| 'payments/subscriptions.update'
				| 'payments/subscriptions.export'
				| 'payments/subscriptions.pauseResumeCancel'
				| 'payments/subscriptions.sharePaymentMethod'
				| 'payments/transactions.readonly'
				| 'payments/transactions.export'
				| 'payments/transactions.import'
				| 'payments/transactions.refund'
				| 'payments/transactions.viewReceipts'
				| 'payments/taxesSettings.readonly'
				| 'payments/settings.readonly'
				| 'payments/taxesSettings.updateInclusiveExclusive'
				| 'payments/taxesSettings.manageRates'
				| 'payments/taxesSettings.configureAutomatic'
				| 'products.readonly'
				| 'products.write'
				| 'products.delete'
				| 'products.duplicate'
				| 'products.bulkActions'
				| 'payments/settings.write'
				| 'payments/settings.configureReceipt'
				| 'payments/settings.configureSubscription'
				| 'invoices.write'
				| 'invoices.readonly'
				| 'invoices/schedule.readonly'
				| 'invoices/schedule.write'
				| 'invoices/template.readonly'
				| 'invoices/template.write'
				| 'reputation/review.write'
				| 'reputation/listing.write'
				| 'reputation/reviewsAIAgents.write'
				| 'reputation/gbp.write'
				| 'conversations.write'
				| 'conversations.readonly'
				| 'conversations/message.readonly'
				| 'conversations/message.write'
				| 'contentAI.write'
				| 'ai-studio.readonly'
				| 'ai-studio.write'
				| 'dashboard/stats.readonly'
				| 'locations/tags.write'
				| 'locations/tags.readonly'
				| 'marketing.write'
				| 'eliza.write'
				| 'settings.write'
				| 'socialplanner/post.write'
				| 'socialplanner/account.readonly'
				| 'socialplanner/account.write'
				| 'socialplanner/category.readonly'
				| 'socialplanner/category.write'
				| 'socialplanner/csv.readonly'
				| 'socialplanner/csv.write'
				| 'socialplanner/group.write'
				| 'socialplanner/hashtag.readonly'
				| 'socialplanner/hashtag.write'
				| 'socialplanner/oauth.readonly'
				| 'socialplanner/oauth.write'
				| 'socialplanner/post.readonly'
				| 'socialplanner/recurring.readonly'
				| 'socialplanner/recurring.write'
				| 'socialplanner/review.readonly'
				| 'socialplanner/review.write'
				| 'socialplanner/rss.readonly'
				| 'socialplanner/rss.write'
				| 'socialplanner/search.readonly'
				| 'socialplanner/setting.readonly'
				| 'socialplanner/setting.write'
				| 'socialplanner/stat.readonly'
				| 'socialplanner/tag.readonly'
				| 'socialplanner/tag.write'
				| 'socialplanner/filters.readonly'
				| 'socialplanner/medias.readonly'
				| 'socialplanner/medias.write'
				| 'socialplanner/watermarks.readonly'
				| 'socialplanner/watermarks.write'
				| 'socialplanner/metatag.readonly'
				| 'socialplanner/facebook.readonly'
				| 'socialplanner/linkedin.readonly'
				| 'socialplanner/twitter.readonly'
				| 'socialplanner/notification.readonly'
				| 'socialplanner/notification.write'
				| 'socialplanner/snapshot.readonly'
				| 'socialplanner/snapshot.write'
				| 'marketing/affiliate.write'
				| 'blogs.write'
				| 'membership.write'
				| 'communities.write'
				| 'gokollab.write'
				| 'certificates.write'
				| 'certificates.readonly'
				| 'adPublishing.write'
				| 'adPublishing.readonly'
				| 'prospecting.write'
				| 'prospecting.readonly'
				| 'prospecting/reports.readonly'
				| 'private-integration-location.readonly'
				| 'private-integration-location.write'
				| 'private-integration-company.readonly'
				| 'private-integration-company.write'
				| 'native-integrations.readonly'
				| 'native-integrations.write'
				| 'wordpress.write'
				| 'wordpress.read'
				| 'custom-menu-link.write'
				| 'qrcodes.write'
				| 'users/team-management.write'
				| 'users/team-management.readonly'
				| 'loginas.write'
				| 'users-sso-login-management.write'
				| 'users-sso-login-management.readonly'
				| 'sso-config.write'
				| 'snapshots/api.readonly'
				| 'snapshots/api.create'
				| 'snapshots/api.edit'
				| 'snapshots/api.push'
				| 'snapshots/api.refresh'
				| 'snapshots/api.share'
				| 'snapshots/api.delete'
				| 'internaltools.location-transfer.write'
				| 'internaltools.location-transfer.readonly'
				| 'affiliateportal.write'
				| 'affiliateportal.readonly'
				| 'companies.write'
				| 'internaltools.billing.write'
				| 'internaltools.billing.readonly'
				| 'internaltools.billing-common.readonly'
				| 'internaltools.billing-common.write'
				| 'voice-ai-agents.write'
				| 'voice-ai-agents.readonly'
				| 'voice-ai-common.readonly'
				| 'voice-ai-common.write'
				| 'voice-ai-agent-goals.readonly'
				| 'voice-ai-agent-goals.write'
				| 'voice-ai-dashboard.readonly'
				| 'agency/launchpad.write'
				| 'agency/launchpad.readonly'
				| 'launchpad/location.write'
				| 'launchpad/location.readonly'
				| 'text-ai-agents.write'
				| 'text-ai-agent-goals.readonly'
				| 'text-ai-agent-goals.write'
				| 'text-ai-agent-training.write'
				| 'text-ai-agents-dashboard.readonly'
				| 'locations.create'
				| 'locations.delete'
				| 'askai.write'
				| 'copilot.readonly'
				| 'locations.export.list'
				| 'locations.features-limits.manage'
				| 'locations.pause-resume'
				| 'locations.agency-subaccounts.manage'
				| 'locations.billing.manage'
				| 'locations.details.manage'
				| 'audit-logs.readonly'
				| 'audit-logs.export'
			)[]
			/**
			 * @description Per-location inbound Twilio number in E.164 format, keyed by location id (Call and Voicemail Inbound Number for direct Twilio, not LC Phone). Replacement semantics: if you send twilioPhone in the request body, the stored map is replaced entirely with this object (not merged). Any location id omitted from the object is removed from the saved map. Omit the twilioPhone property entirely to leave existing numbers unchanged. Send an empty object {} to clear all per-location numbers. To clear a single location only, set that location id to an empty string "".
			 * @example {
			 *       "C2QujeCh8ZnC7al2InWR": "+18832327657",
			 *       "M2QrtfVt8ZnC7cv2InDL": "+18832327657"
			 *     }
			 */
			twilioPhone?: {
				[key: string]: string
			}
			/**
			 * @description User account type (account for sub-account users, agency for agency-level users)
			 * @example account
			 */
			type?: string
		}
		UserSchema: {
			/**
			 * @description Whether the user has been deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Email address of the user
			 * @example john@deo.com
			 */
			email?: string
			/**
			 * @description Phone extension of the user
			 * @example
			 */
			extension?: string
			/**
			 * @description First name of the user
			 * @example John
			 */
			firstName?: string
			/**
			 * @description Unique identifier of the user
			 * @example 0IHuJvc2ofPAAA8GzTRi
			 */
			id?: string
			/**
			 * @description Last name of the user
			 * @example Deo
			 */
			lastName?: string
			/**
			 * @description LC Phone Inbound Phone Numbers
			 * @example {
			 *       "locationId": "+1234556677"
			 *     }
			 */
			lcPhone?: Record<string, never>
			/**
			 * @description Full name of the user
			 * @example John Deo
			 */
			name?: string
			/**
			 * @description User permissions controlling access to various features
			 * @example {
			 *       "campaignsEnabled": true,
			 *       "campaignsReadOnly": false,
			 *       "contactsEnabled": true,
			 *       "workflowsEnabled": true
			 *     }
			 */
			permissions?: components['schemas']['PermissionsDto']
			/**
			 * @description Phone number of the user
			 * @example +1 808-868-8888
			 */
			phone?: string
			/**
			 * @description Platform language preference for the user
			 * @example en_US
			 * @enum {string}
			 */
			platformLanguage?:
				| 'en_US'
				| 'es'
				| 'fr_CA'
				| 'fr_FR'
				| 'nl'
				| 'de'
				| 'pt_PT'
				| 'pt_BR'
				| 'it'
				| 'sv'
				| 'da'
				| 'fi'
				| 'no'
			/**
			 * @description Role and access configuration for the user
			 * @example {
			 *       "type": "account",
			 *       "role": "admin",
			 *       "locationIds": [
			 *         "ve9EPM428h8vShlRW1KT"
			 *       ]
			 *     }
			 */
			roles?: components['schemas']['RoleSchema']
			/**
			 * @description List of OAuth scopes granted to this user
			 * @example [
			 *       "contacts.write",
			 *       "campaigns.readonly"
			 *     ]
			 * @enum {string}
			 */
			scopes?:
				| 'campaigns.readonly'
				| 'campaigns.write'
				| 'calendars.readonly'
				| 'calendars/events.write'
				| 'calendars/groups.write'
				| 'calendars.write'
				| 'contacts.write'
				| 'contacts/bulkActions.write'
				| 'workflows.readonly'
				| 'workflows.write'
				| 'triggers.write'
				| 'funnels.write'
				| 'forms.write'
				| 'surveys.write'
				| 'quizzes.write'
				| 'websites.write'
				| 'medias.write'
				| 'medias.readonly'
				| 'opportunities.write'
				| 'opportunities/leadValue.readonly'
				| 'opportunities/bulkActions.write'
				| 'pipelines.create'
				| 'reporting/phone.readonly'
				| 'reporting/adwords.readonly'
				| 'reporting/facebookAds.readonly'
				| 'reporting/attributions.readonly'
				| 'prospecting/auditReport.write'
				| 'reporting/reports.readonly'
				| 'reporting/agent.readonly'
				| 'reporting/reports.write'
				| 'reporting/stats.export'
				| 'payments.write'
				| 'payments/records.write'
				| 'payments/orders.readonly'
				| 'payments/orders.export'
				| 'payments/orders.import'
				| 'payments/orders.collectPayment'
				| 'payments/subscriptions.readonly'
				| 'payments/subscriptions.write'
				| 'payments/subscriptions.update'
				| 'payments/subscriptions.export'
				| 'payments/subscriptions.pauseResumeCancel'
				| 'payments/subscriptions.sharePaymentMethod'
				| 'payments/transactions.readonly'
				| 'payments/transactions.export'
				| 'payments/transactions.import'
				| 'payments/transactions.refund'
				| 'payments/transactions.viewReceipts'
				| 'payments/taxesSettings.readonly'
				| 'payments/settings.readonly'
				| 'payments/taxesSettings.updateInclusiveExclusive'
				| 'payments/taxesSettings.manageRates'
				| 'payments/taxesSettings.configureAutomatic'
				| 'products.readonly'
				| 'products.write'
				| 'products.delete'
				| 'products.duplicate'
				| 'products.bulkActions'
				| 'payments/settings.write'
				| 'payments/settings.configureReceipt'
				| 'payments/settings.configureSubscription'
				| 'invoices.write'
				| 'invoices.readonly'
				| 'invoices/schedule.readonly'
				| 'invoices/schedule.write'
				| 'invoices/template.readonly'
				| 'invoices/template.write'
				| 'reputation/review.write'
				| 'reputation/listing.write'
				| 'reputation/reviewsAIAgents.write'
				| 'reputation/gbp.write'
				| 'conversations.write'
				| 'conversations.readonly'
				| 'conversations/message.readonly'
				| 'conversations/message.write'
				| 'contentAI.write'
				| 'ai-studio.readonly'
				| 'ai-studio.write'
				| 'dashboard/stats.readonly'
				| 'locations/tags.write'
				| 'locations/tags.readonly'
				| 'marketing.write'
				| 'eliza.write'
				| 'settings.write'
				| 'socialplanner/post.write'
				| 'socialplanner/account.readonly'
				| 'socialplanner/account.write'
				| 'socialplanner/category.readonly'
				| 'socialplanner/category.write'
				| 'socialplanner/csv.readonly'
				| 'socialplanner/csv.write'
				| 'socialplanner/group.write'
				| 'socialplanner/hashtag.readonly'
				| 'socialplanner/hashtag.write'
				| 'socialplanner/oauth.readonly'
				| 'socialplanner/oauth.write'
				| 'socialplanner/post.readonly'
				| 'socialplanner/recurring.readonly'
				| 'socialplanner/recurring.write'
				| 'socialplanner/review.readonly'
				| 'socialplanner/review.write'
				| 'socialplanner/rss.readonly'
				| 'socialplanner/rss.write'
				| 'socialplanner/search.readonly'
				| 'socialplanner/setting.readonly'
				| 'socialplanner/setting.write'
				| 'socialplanner/stat.readonly'
				| 'socialplanner/tag.readonly'
				| 'socialplanner/tag.write'
				| 'socialplanner/filters.readonly'
				| 'socialplanner/medias.readonly'
				| 'socialplanner/medias.write'
				| 'socialplanner/watermarks.readonly'
				| 'socialplanner/watermarks.write'
				| 'socialplanner/metatag.readonly'
				| 'socialplanner/facebook.readonly'
				| 'socialplanner/linkedin.readonly'
				| 'socialplanner/twitter.readonly'
				| 'socialplanner/notification.readonly'
				| 'socialplanner/notification.write'
				| 'socialplanner/snapshot.readonly'
				| 'socialplanner/snapshot.write'
				| 'marketing/affiliate.write'
				| 'blogs.write'
				| 'membership.write'
				| 'communities.write'
				| 'gokollab.write'
				| 'certificates.write'
				| 'certificates.readonly'
				| 'adPublishing.write'
				| 'adPublishing.readonly'
				| 'prospecting.write'
				| 'prospecting.readonly'
				| 'prospecting/reports.readonly'
				| 'private-integration-location.readonly'
				| 'private-integration-location.write'
				| 'private-integration-company.readonly'
				| 'private-integration-company.write'
				| 'native-integrations.readonly'
				| 'native-integrations.write'
				| 'wordpress.write'
				| 'wordpress.read'
				| 'custom-menu-link.write'
				| 'qrcodes.write'
				| 'users/team-management.write'
				| 'users/team-management.readonly'
				| 'loginas.write'
				| 'users-sso-login-management.write'
				| 'users-sso-login-management.readonly'
				| 'sso-config.write'
				| 'snapshots/api.readonly'
				| 'snapshots/api.create'
				| 'snapshots/api.edit'
				| 'snapshots/api.push'
				| 'snapshots/api.refresh'
				| 'snapshots/api.share'
				| 'snapshots/api.delete'
				| 'internaltools.location-transfer.write'
				| 'internaltools.location-transfer.readonly'
				| 'affiliateportal.write'
				| 'affiliateportal.readonly'
				| 'companies.write'
				| 'internaltools.billing.write'
				| 'internaltools.billing.readonly'
				| 'internaltools.billing-common.readonly'
				| 'internaltools.billing-common.write'
				| 'voice-ai-agents.write'
				| 'voice-ai-agents.readonly'
				| 'voice-ai-common.readonly'
				| 'voice-ai-common.write'
				| 'voice-ai-agent-goals.readonly'
				| 'voice-ai-agent-goals.write'
				| 'voice-ai-dashboard.readonly'
				| 'agency/launchpad.write'
				| 'agency/launchpad.readonly'
				| 'launchpad/location.write'
				| 'launchpad/location.readonly'
				| 'text-ai-agents.write'
				| 'text-ai-agent-goals.readonly'
				| 'text-ai-agent-goals.write'
				| 'text-ai-agent-training.write'
				| 'text-ai-agents-dashboard.readonly'
				| 'locations.create'
				| 'locations.delete'
				| 'askai.write'
				| 'copilot.readonly'
				| 'locations.export.list'
				| 'locations.features-limits.manage'
				| 'locations.pause-resume'
				| 'locations.agency-subaccounts.manage'
				| 'locations.billing.manage'
				| 'locations.details.manage'
				| 'audit-logs.readonly'
				| 'audit-logs.export'
		}
		UserSuccessfulResponseDto: {
			/**
			 * @description Email address of the user
			 * @example john@deo.com
			 */
			email?: string
			/**
			 * @description Phone extension of the user
			 * @example
			 */
			extension?: string
			/**
			 * @description First name of the user
			 * @example John
			 */
			firstName?: string
			/**
			 * @description Unique identifier of the user
			 * @example 0IHuJvc2ofPAAA8GzTRi
			 */
			id?: string
			/**
			 * @description Last name of the user
			 * @example Deo
			 */
			lastName?: string
			/**
			 * @description LC Phone Inbound Phone Numbers
			 * @example {
			 *       "locationId": "+1234556677"
			 *     }
			 */
			lcPhone?: Record<string, never>
			/**
			 * @description Full name of the user
			 * @example John Deo
			 */
			name?: string
			/**
			 * @description User permissions controlling access to various features
			 * @example {
			 *       "campaignsEnabled": true,
			 *       "campaignsReadOnly": false,
			 *       "contactsEnabled": true,
			 *       "workflowsEnabled": true
			 *     }
			 */
			permissions?: components['schemas']['PermissionsDto']
			/**
			 * @description Phone number of the user
			 * @example +1 808-868-8888
			 */
			phone?: string
			/**
			 * @description Platform language preference for the user
			 * @example en_US
			 * @enum {string}
			 */
			platformLanguage?:
				| 'en_US'
				| 'es'
				| 'fr_CA'
				| 'fr_FR'
				| 'nl'
				| 'de'
				| 'pt_PT'
				| 'pt_BR'
				| 'it'
				| 'sv'
				| 'da'
				| 'fi'
				| 'no'
			/**
			 * @description Role and access configuration for the user
			 * @example {
			 *       "type": "account",
			 *       "role": "admin",
			 *       "locationIds": [
			 *         "ve9EPM428h8vShlRW1KT"
			 *       ]
			 *     }
			 */
			roles?: components['schemas']['RoleSchema']
			/**
			 * @description List of OAuth scopes granted to this user
			 * @example [
			 *       "contacts.write",
			 *       "campaigns.readonly"
			 *     ]
			 * @enum {string}
			 */
			scopes?:
				| 'campaigns.readonly'
				| 'campaigns.write'
				| 'calendars.readonly'
				| 'calendars/events.write'
				| 'calendars/groups.write'
				| 'calendars.write'
				| 'contacts.write'
				| 'contacts/bulkActions.write'
				| 'workflows.readonly'
				| 'workflows.write'
				| 'triggers.write'
				| 'funnels.write'
				| 'forms.write'
				| 'surveys.write'
				| 'quizzes.write'
				| 'websites.write'
				| 'medias.write'
				| 'medias.readonly'
				| 'opportunities.write'
				| 'opportunities/leadValue.readonly'
				| 'opportunities/bulkActions.write'
				| 'pipelines.create'
				| 'reporting/phone.readonly'
				| 'reporting/adwords.readonly'
				| 'reporting/facebookAds.readonly'
				| 'reporting/attributions.readonly'
				| 'prospecting/auditReport.write'
				| 'reporting/reports.readonly'
				| 'reporting/agent.readonly'
				| 'reporting/reports.write'
				| 'reporting/stats.export'
				| 'payments.write'
				| 'payments/records.write'
				| 'payments/orders.readonly'
				| 'payments/orders.export'
				| 'payments/orders.import'
				| 'payments/orders.collectPayment'
				| 'payments/subscriptions.readonly'
				| 'payments/subscriptions.write'
				| 'payments/subscriptions.update'
				| 'payments/subscriptions.export'
				| 'payments/subscriptions.pauseResumeCancel'
				| 'payments/subscriptions.sharePaymentMethod'
				| 'payments/transactions.readonly'
				| 'payments/transactions.export'
				| 'payments/transactions.import'
				| 'payments/transactions.refund'
				| 'payments/transactions.viewReceipts'
				| 'payments/taxesSettings.readonly'
				| 'payments/settings.readonly'
				| 'payments/taxesSettings.updateInclusiveExclusive'
				| 'payments/taxesSettings.manageRates'
				| 'payments/taxesSettings.configureAutomatic'
				| 'products.readonly'
				| 'products.write'
				| 'products.delete'
				| 'products.duplicate'
				| 'products.bulkActions'
				| 'payments/settings.write'
				| 'payments/settings.configureReceipt'
				| 'payments/settings.configureSubscription'
				| 'invoices.write'
				| 'invoices.readonly'
				| 'invoices/schedule.readonly'
				| 'invoices/schedule.write'
				| 'invoices/template.readonly'
				| 'invoices/template.write'
				| 'reputation/review.write'
				| 'reputation/listing.write'
				| 'reputation/reviewsAIAgents.write'
				| 'reputation/gbp.write'
				| 'conversations.write'
				| 'conversations.readonly'
				| 'conversations/message.readonly'
				| 'conversations/message.write'
				| 'contentAI.write'
				| 'ai-studio.readonly'
				| 'ai-studio.write'
				| 'dashboard/stats.readonly'
				| 'locations/tags.write'
				| 'locations/tags.readonly'
				| 'marketing.write'
				| 'eliza.write'
				| 'settings.write'
				| 'socialplanner/post.write'
				| 'socialplanner/account.readonly'
				| 'socialplanner/account.write'
				| 'socialplanner/category.readonly'
				| 'socialplanner/category.write'
				| 'socialplanner/csv.readonly'
				| 'socialplanner/csv.write'
				| 'socialplanner/group.write'
				| 'socialplanner/hashtag.readonly'
				| 'socialplanner/hashtag.write'
				| 'socialplanner/oauth.readonly'
				| 'socialplanner/oauth.write'
				| 'socialplanner/post.readonly'
				| 'socialplanner/recurring.readonly'
				| 'socialplanner/recurring.write'
				| 'socialplanner/review.readonly'
				| 'socialplanner/review.write'
				| 'socialplanner/rss.readonly'
				| 'socialplanner/rss.write'
				| 'socialplanner/search.readonly'
				| 'socialplanner/setting.readonly'
				| 'socialplanner/setting.write'
				| 'socialplanner/stat.readonly'
				| 'socialplanner/tag.readonly'
				| 'socialplanner/tag.write'
				| 'socialplanner/filters.readonly'
				| 'socialplanner/medias.readonly'
				| 'socialplanner/medias.write'
				| 'socialplanner/watermarks.readonly'
				| 'socialplanner/watermarks.write'
				| 'socialplanner/metatag.readonly'
				| 'socialplanner/facebook.readonly'
				| 'socialplanner/linkedin.readonly'
				| 'socialplanner/twitter.readonly'
				| 'socialplanner/notification.readonly'
				| 'socialplanner/notification.write'
				| 'socialplanner/snapshot.readonly'
				| 'socialplanner/snapshot.write'
				| 'marketing/affiliate.write'
				| 'blogs.write'
				| 'membership.write'
				| 'communities.write'
				| 'gokollab.write'
				| 'certificates.write'
				| 'certificates.readonly'
				| 'adPublishing.write'
				| 'adPublishing.readonly'
				| 'prospecting.write'
				| 'prospecting.readonly'
				| 'prospecting/reports.readonly'
				| 'private-integration-location.readonly'
				| 'private-integration-location.write'
				| 'private-integration-company.readonly'
				| 'private-integration-company.write'
				| 'native-integrations.readonly'
				| 'native-integrations.write'
				| 'wordpress.write'
				| 'wordpress.read'
				| 'custom-menu-link.write'
				| 'qrcodes.write'
				| 'users/team-management.write'
				| 'users/team-management.readonly'
				| 'loginas.write'
				| 'users-sso-login-management.write'
				| 'users-sso-login-management.readonly'
				| 'sso-config.write'
				| 'snapshots/api.readonly'
				| 'snapshots/api.create'
				| 'snapshots/api.edit'
				| 'snapshots/api.push'
				| 'snapshots/api.refresh'
				| 'snapshots/api.share'
				| 'snapshots/api.delete'
				| 'internaltools.location-transfer.write'
				| 'internaltools.location-transfer.readonly'
				| 'affiliateportal.write'
				| 'affiliateportal.readonly'
				| 'companies.write'
				| 'internaltools.billing.write'
				| 'internaltools.billing.readonly'
				| 'internaltools.billing-common.readonly'
				| 'internaltools.billing-common.write'
				| 'voice-ai-agents.write'
				| 'voice-ai-agents.readonly'
				| 'voice-ai-common.readonly'
				| 'voice-ai-common.write'
				| 'voice-ai-agent-goals.readonly'
				| 'voice-ai-agent-goals.write'
				| 'voice-ai-dashboard.readonly'
				| 'agency/launchpad.write'
				| 'agency/launchpad.readonly'
				| 'launchpad/location.write'
				| 'launchpad/location.readonly'
				| 'text-ai-agents.write'
				| 'text-ai-agent-goals.readonly'
				| 'text-ai-agent-goals.write'
				| 'text-ai-agent-training.write'
				| 'text-ai-agents-dashboard.readonly'
				| 'locations.create'
				| 'locations.delete'
				| 'askai.write'
				| 'copilot.readonly'
				| 'locations.export.list'
				| 'locations.features-limits.manage'
				| 'locations.pause-resume'
				| 'locations.agency-subaccounts.manage'
				| 'locations.billing.manage'
				| 'locations.details.manage'
				| 'audit-logs.readonly'
				| 'audit-logs.export'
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
	'get-user-by-location': {
		parameters: {
			query: {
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
					'application/json': components['schemas']['LocationSuccessfulResponseDto']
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
	'create-user': {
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
				'application/json': components['schemas']['CreateUserDto']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UserSuccessfulResponseDto']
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
	'get-user': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description User Id */
				userId: string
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
					'application/json': components['schemas']['UserSuccessfulResponseDto']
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
	'update-user': {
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
				'application/json': components['schemas']['UpdateUserDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UserSuccessfulResponseDto']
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
	'delete-user': {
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
				content: {
					'application/json': components['schemas']['DeleteUserSuccessfulResponseDto']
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
	'search-users': {
		parameters: {
			query: {
				/** @description Company ID in which the search needs to be performed */
				companyId: string
				/** @description Filter users by whether 2-way sync is enabled */
				enabled2waySync?: boolean
				/** @description List of User IDs to be filtered in the search */
				ids?: string
				/** @description No of results to be limited before returning the result */
				limit?: string
				/** @description Location ID in which the search needs to be performed */
				locationId?: string
				/** @description The search term for the user is matched based on the user full name, email or phone */
				query?: string
				/** @description Role of the users to be filtered in the search */
				role?: string
				/** @description No of results to be skipped before returning the result */
				skip?: string
				/** @description The field on which sort is applied in which the results need to be sorted. Default is based on the first and last name */
				sort?: string
				/** @description The direction in which the results need to be sorted */
				sortDirection?: string
				/** @description Type of the users to be filtered in the search */
				type?: string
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
					'application/json': components['schemas']['SearchUserSuccessfulResponseDto']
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
	'filter-users-by-email': {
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
				'application/json': components['schemas']['FilterByEmailDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['SearchUserSuccessfulResponseDto']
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
