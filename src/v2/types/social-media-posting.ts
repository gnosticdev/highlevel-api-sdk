export interface paths {
	'/social-media-posting/{locationId}/accounts': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Accounts
		 * @description Get list of accounts and groups
		 */
		get: operations['get-account']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/accounts/{id}': {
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
		 * Delete Account
		 * @description Delete account and account from group
		 */
		delete: operations['delete-account']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/categories': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get categories by location ID
		 * @description Retrieve all categories for a specific location with optional search and pagination
		 */
		get: operations['get-categories-location-id']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/categories/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get category by ID
		 * @description Retrieve a specific category by its ID
		 */
		get: operations['get-categories-id']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/community/accounts/{accountId}/users': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Community Members
		 * @description List the members you can publish a post as, for one connected Community channel.
		 *
		 *     `accountId` is the Community account ID from the Get Accounts API. Each Community account represents one channel and members are scoped to it: for a private channel only that channel's members are returned, for a public channel the group's members are. Always list members per account rather than reusing one list across accounts.
		 *
		 *     Pass a returned `contactId` as `communityPostDetails.postAsUser[accountId].id` when creating a post. Only members who can publish are returned — a member must be `Active` and hold a `role` in the group.
		 *
		 *     Results are paginated; `meta.nextPage` is `null` on the last page.
		 */
		get: operations['get-community-users']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/community/groups/{groupId}/users/{contactId}/validate': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Validate Community Member
		 * @description Check whether a contact can publish in a Community group. `isActive` is `true` only when the contact is an active member holding a role — the same condition enforced when a post is published, so use this to confirm a stored `postAsUser` is still valid before scheduling.
		 *
		 *     `groupId` is the `meta.groupId` of a Community account from the Get Accounts API. `contactId` is the `contactId` of a member returned by the Get Community Members API.
		 */
		get: operations['validate-community-user-membership']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/csv': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Upload Status
		 * @description Get the status of all CSV imports for a location
		 */
		get: operations['get-upload-status']
		put?: never
		/**
		 * Upload CSV
		 * @description Upload a CSV file containing social media posts for bulk scheduling
		 */
		post: operations['upload-csv']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/csv/{csvId}/post/{postId}': {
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
		 * Delete CSV Post
		 * @description Delete a specific post from a CSV import
		 */
		delete: operations['delete-csv-post']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/csv/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get CSV Post
		 * @description Get details of a specific CSV import including its posts
		 */
		get: operations['get-csv-post']
		put?: never
		post?: never
		/**
		 * Delete CSV
		 * @description Delete a CSV import and all its associated posts
		 */
		delete: operations['delete-csv']
		options?: never
		head?: never
		/**
		 * Start CSV Finalize
		 * @description Finalize a CSV import and schedule all posts for publishing
		 */
		patch: operations['start-csv-finalize']
		trace?: never
	}
	'/social-media-posting/{locationId}/posts': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create post
		 * @description Create posts for all supported platforms. It is possible to create customized posts per channel by using the same platform account IDs in a request and hitting the create post API multiple times with different summaries and account IDs per platform.
		 *
		 *     The content and media limitations, as well as platform rate limiters corresponding to the respective platforms, are provided in the following reference link:
		 *
		 *       Link: [Platform Limitations](https://help.leadconnectorhq.com/support/solutions/articles/48001240003-social-planner-image-video-content-and-api-limitations "Social Planner Help")
		 */
		post: operations['create-post']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/posts/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get post
		 * @description Get post
		 */
		get: operations['get-post']
		/**
		 * Edit post
		 * @description Create posts for all supported platforms. It is possible to create customized posts per channel by using the same platform account IDs in a request and hitting the create post API multiple times with different summaries and account IDs per platform.
		 *
		 *     The content and media limitations, as well as platform rate limiters corresponding to the respective platforms, are provided in the following reference link:
		 *
		 *       Link: [Platform Limitations](https://help.leadconnectorhq.com/support/solutions/articles/48001240003-social-planner-image-video-content-and-api-limitations "Social Planner Help")
		 */
		put: operations['edit-post']
		post?: never
		/**
		 * Delete Post
		 * @description Delete Post
		 */
		delete: operations['delete-post']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/posts/bulk-delete': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Bulk Delete Social Planner Posts
		 * @description Deletes multiple posts based on the provided list of post IDs.
		 *                       This operation is useful for clearing up large numbers of posts efficiently.
		 *
		 *     Note:
		 *
		 *     1.The maximum number of posts that can be deleted in a single request is '50'.
		 *
		 *     2.However, It will only get deleted in the platform database but still
		 *                        it is recommended to be cautious of this operation.
		 */
		post: operations['bulk-delete-social-planner-posts']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/posts/list': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Get posts
		 * @description Get Posts
		 */
		post: operations['get-posts']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/set-accounts': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Set Accounts
		 * @description Set social media accounts for a CSV import to publish posts to
		 */
		post: operations['set-accounts']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/tags': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get tags by location ID
		 * @description Retrieve all tags for a specific location with optional search and pagination
		 */
		get: operations['get-tags-location-id']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/tags/details': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Get tags by IDs
		 * @description Retrieve specific tags by their IDs
		 */
		post: operations['get-tags-by-ids']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/watermarks': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List watermark templates
		 * @description Retrieve a paginated list of watermark templates for a specific location. Each template exposes the connected accounts it applies to via `accountIds`. Use the [Get Accounts](./get-account) endpoint to look up account IDs.
		 */
		get: operations['getAllWatermarks']
		put?: never
		/**
		 * Create a watermark template
		 * @description Create a new reusable watermark template for a location. The template stores the watermark image URL, position, scale, opacity, padding, and the connected accounts it applies to.
		 *
		 *     At post-publish time, the template is resolved for a given connected account via the `accountIds` binding — the `accountId` you provide here maps a connected social account to this template. To fetch account IDs, use the [Get Accounts](./get-account) endpoint.
		 */
		post: operations['createWatermark']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/watermarks/{templateId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get a watermark template by ID
		 * @description Retrieve the full details of a specific watermark template, including its image URL, position, scale, opacity, padding, template name, and the connected accounts it applies to (`accountIds`). Use the [Get Accounts](./get-account) endpoint to look up account IDs.
		 */
		get: operations['getWatermark']
		/**
		 * Update a watermark template by ID
		 * @description Update the config on an existing watermark template — image URL, position, scale, opacity, padding, template name, or the connected accounts it applies to. Updating `accountIds` re-binds the template to a different set of accounts; use the [Get Accounts](./get-account) endpoint to look up account IDs.
		 */
		put: operations['updateWatermark']
		post?: never
		/**
		 * Delete a watermark template by ID
		 * @description Soft-delete a watermark template. The template is marked as deleted and no longer applies at post-publish time, but the record is preserved in the database. Any accounts previously bound via `accountIds` are released and become eligible for other templates.
		 */
		delete: operations['deleteWatermark']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/{locationId}/watermarks/add-image-watermark': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Apply watermark to an image
		 * @description Apply a watermark to an image using either a specific template ID or by resolving the template bound to a specific connected account.
		 *
		 *     If the same watermark + image combination has been processed before, the response returns immediately with `status: completed` and the output URL in `message`. Otherwise, processing is queued and the response returns `status: pending` with a `progressId`.
		 *
		 *     **Rate limits:** This endpoint may be rate-limited to prevent abuse. To resolve a template dynamically at publish time, pass `accountId` — the endpoint will resolve the template bound to that connected account. Use the [Get Accounts](./get-account) endpoint to look up account IDs.
		 *
		 *     Processing is asynchronous — the response returns a `progressId` that identifies this preview job.
		 *
		 *     **Document fields:**
		 *     - `status`: 'pending' | 'processing' | 'completed' | 'failed'
		 *     - `outputMediaUrl`: string, available when `status` is `completed`
		 *     - `errorMessage`: string, available when `status` is `failed`
		 */
		post: operations['addWatermarkOnImage']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create a new category queue
		 * @description Creates a queue in draft status for a category. Published posts are auto-added. Use update endpoint to activate.
		 */
		post: operations['createQueue']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/{postId}/active-post': {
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
		 * Delete an active post and schedule the next one
		 * @description Deletes a post that is currently scheduled and automatically triggers the scheduling of the next available post in the queue.
		 */
		delete: operations['deleteCurrentActivePostAndScheduleNext']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/{queueId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Fetch a category queue by ID
		 * @description Retrieves the details of a single category queue by its unique ID. The response includes a count of posts within the queue that have errors.
		 */
		get: operations['fetchQueueById']
		/**
		 * Update queue settings or status
		 * @description Updates queue status (active/paused/deleted), time slots, or skip dates.
		 */
		put: operations['updateQueue']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/{queueId}/create/item': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create a new item in the queue
		 * @description Adds a new post item to a queue. Use sessionId for edit session or directToQueue for immediate addition.
		 */
		post: operations['createQueueItem']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/{queueId}/edit/calendar': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Fetch calendar view for an edit session
		 * @description Retrieves a calendar preview of scheduled posts based on draft items within an edit session. This shows how posts would be scheduled if changes were saved.
		 */
		post: operations['fetchEditSessionCalendar']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/{queueId}/edit/discard': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Discard edit session changes
		 * @description Cancels the edit session and deletes all staged changes without affecting the live queue.
		 */
		post: operations['discardEditSession']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/{queueId}/edit/save': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Save edit session changes
		 * @description Applies all staged changes to the live queue and closes the edit session.
		 */
		post: operations['saveEditSession']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/{queueId}/edit/start': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Start or resume an edit session
		 * @description Creates a draft copy of queue items for editing. Changes are staged until saved or discarded.
		 */
		post: operations['startEditSession']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/{queueId}/items': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Fetch items from a queue
		 * @description Returns paginated queue items. Pass sessionId to get draft items from an edit session instead of live items.
		 */
		post: operations['fetchQueueItems']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/{queueId}/items/{itemId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update an item in a queue
		 * @description Updates the content or variations of a specific item within a category queue.
		 */
		put: operations['updateQueueItem']
		post?: never
		/**
		 * Delete an item from a queue
		 * @description Deletes an item from a specific category queue.
		 */
		delete: operations['deleteQueueItem']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/{queueId}/items/{itemId}/clone': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Clone a queue item
		 * @description Duplicates an existing queue item at a specified order position. Requires an active edit session.
		 */
		post: operations['cloneQueueItem']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/{queueId}/items/{itemId}/reset': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Reset an item in a queue
		 * @description Resets a specific queue item to its original state, discarding any modifications made.
		 */
		put: operations['resetQueueItem']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/{queueId}/slots': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Fetch slot information for queue items
		 * @description Returns paginated slot information (scheduledDateTime, isSkipped) for queue items. Pass sessionId to get slots for draft items, or omit for live items. Call this after mutations to refresh slot data.
		 */
		post: operations['fetchSlots']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/available-categories': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get all categories with their queue status
		 * @description Returns categories with status: "available" (no queue), "in_queue" (active/paused queue), or "draft" (queue in draft).
		 */
		get: operations['fetchAvailableCategories']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/list': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Fetch category queues for a location
		 * @description Retrieves a paginated list of all category queues for a given location, excluding any that have been marked as deleted.
		 */
		post: operations['fetchQueues']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/category/queues/list/calendar': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Get scheduled posts calendar view
		 * @description Returns scheduled posts from active queues within a date range. Supports filtering by categories and accounts.
		 */
		post: operations['fetchCalendarList']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/comments/{platform}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create a comment or reply
		 * @description Create a top-level comment on a post (`isParentThread: true`, `parentId` = postId) or a reply to an existing comment (`isParentThread: false`, `parentId` = commentId). Per-platform content max length: Facebook 8000, Instagram 2200, Linkedin 3000, Community 8000, Tiktok 150, Bluesky 300, Youtube 10000, Threads 500.
		 *
		 *     **Optional-field platform support:**
		 *     - `attachments` — supported on **Facebook only**. Ignored on Instagram, LinkedIn, TikTok, Bluesky, Community (Community processes the field but external URLs are not rendered due to its bucket restriction).
		 *     - `mentions` — supported on **Facebook**, **LinkedIn**, and **Community** only. Ignored on Instagram, TikTok, Bluesky.
		 *     - `notifyAllGroupMembers` — supported on **Community** only. When `true`, all group members get a push/in-app notification (equivalent to an `@everyone` broadcast). Independent of the `mentions` array and of `@everyone` text in `content`. Default `false`.
		 */
		post: operations['create-comment']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/comments/{platform}/{id}/like': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Like a comment
		 * @description Like a comment by its internal comment ID (the `_id` returned by the list-comments endpoint — not the native platform ID).
		 *
		 *     Works for any comment level — top-level comments, replies, and replies-to-replies. **Supported platforms:** Facebook, LinkedIn, Community, TikTok, Bluesky. Instagram is not supported (passing `instagram` returns 400).
		 */
		post: operations['create-like']
		/**
		 * Unlike a comment
		 * @description Remove a like from a comment by its internal comment ID (the `_id` returned by the list-comments endpoint — not the native platform ID).
		 *
		 *     Works for any comment level — top-level comments, replies, and replies-to-replies. **Supported platforms:** Facebook, LinkedIn, Community, TikTok, Bluesky. Instagram is not supported (passing `instagram` returns 400).
		 */
		delete: operations['delete-like']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/comments/{platform}/list': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * List comments for a post or thread
		 * @description Paginated list of comments scoped to a post (`parentId` = postId) or a comment thread (`parentId` = commentId). Use `skip`/`limit` for pagination, `sortBy` for ordering, `originIds` to filter by connected account, and `search` for keyword search.
		 */
		post: operations['get-comment-list']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/oauth/{locationId}/{platform}/accounts/{accountId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Available Accounts (Step 2 of 3)
		 * @description ## OAuth Connection Flow - Step 2: Get Available Accounts
		 *
		 *     After completing OAuth authentication (Step 1), use this endpoint to retrieve the list of available pages, channels, or locations that can be connected.
		 *
		 *     ### OAuth Flow Position
		 *
		 *     1. **Start OAuth** → User authenticates, returns `accountId`
		 *     2. **Get Accounts** (this endpoint) → Lists available pages/channels to connect
		 *     3. **Attach Account** → Connect the selected account
		 *
		 *     ### What This Returns
		 *
		 *     The response varies by platform:
		 *
		 *     | Platform | Returns |
		 *     |----------|--------|
		 *     | **facebook** | List of Facebook Pages the user manages |
		 *     | **instagram** | List of Instagram Professional Accounts (linked to Facebook Pages) |
		 *     | **google** | Google Business Profile locations |
		 *     | **linkedin** | LinkedIn Pages and Profile |
		 *     | **tiktok** | TikTok Creator account info |
		 *     | **tiktok-business** | TikTok Business Center accounts |
		 *     | **youtube** | YouTube Channels |
		 *     | **pinterest** | Pinterest Business accounts and boards |
		 *     | **threads** | Threads profiles |
		 *
		 *     ### Next Step
		 *
		 *     From the response, select the account/page you want to connect and use its details in Step 3:
		 *     ```
		 *     POST /social-media-posting/oauth/{locationId}/{platform}/accounts/{accountId}
		 *     ```
		 */
		get: operations['get-oauth-accounts']
		put?: never
		/**
		 * Connect Account (Step 3 of 3)
		 * @description ## OAuth Connection Flow - Step 3: Connect the Account
		 *
		 *     This is the final step in the OAuth flow. After retrieving available accounts (Step 2), use this endpoint to connect the selected account to your location.
		 *
		 *     ### OAuth Flow Summary
		 *
		 *     1. **Start OAuth** → User authenticates with platform
		 *     2. **Get Accounts** → Retrieved available pages/channels
		 *     3. **Attach Account** (this endpoint) → Connect the selected account
		 *
		 *     ### Request Body
		 *
		 *     The accepted fields depend on the `platform` path parameter — pick the matching schema in the request body below. Most platforms take the `originId`, `name` and optional `avatar` of the account you selected in Step 2; Google Business Profile takes the full `location` and `account` objects.
		 *
		 *     > `tiktok-business` accounts are connected through the TikTok Business flow, not this endpoint.
		 *
		 *     ### After Connection
		 *
		 *     Once connected, the account will appear in your location's connected accounts and can be used for social media posting.
		 */
		post: operations['attach-oauth-accounts']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/oauth/{platform}/start': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Start OAuth Flow (Step 1 of 3)
		 * @description ## OAuth Connection Flow - Step 1: Initiate OAuth
		 *
		 *     This is the first step in the 3-step OAuth flow to connect a social media account:
		 *
		 *     1. **Start OAuth** (this endpoint) → User authenticates with the platform
		 *     2. **Get Accounts** → Retrieve available pages/channels to connect
		 *     3. **Attach Account** → Connect the selected account to your location
		 *
		 *     ### How to Use
		 *
		 *     Open this API in a browser window (not via cURL) with the required query parameters. The user will be redirected to the platform's OAuth login screen.
		 *
		 *     ### Receiving the OAuth Response
		 *
		 *     After successful authentication, the OAuth window will post a message back to your application. Listen for this message to get the `accountId` needed for the next step.
		 *
		 *     ```javascript
		 *     window.addEventListener('message', function(e) {
		 *       if (e.data && e.data.page === 'social_media_posting') {
		 *         const { actionType, page, platform, placement, accountId, reconnectAccounts } = e.data;
		 *         // Use accountId for Step 2: GET /oauth/{locationId}/{platform}/accounts/{accountId}
		 *       }
		 *     }, false);
		 *     ```
		 *
		 *     ### Event Data Response
		 *
		 *     | Field | Type | Example | Description |
		 *     |-------|------|---------|-------------|
		 *     | actionType | string | "close" | The action type |
		 *     | page | string | "social-media-posting" | Source page identifier |
		 *     | platform | string | "facebook" | The OAuth platform |
		 *     | placement | string | "placement" | Placement context |
		 *     | accountId | string | "658a9b6833b91e0ecb8f3958" | **Use this for Step 2** |
		 *     | reconnectAccounts | string[] | ["658a9b...", "efd2da..."] | Accounts that need reconnection |
		 *
		 *     ### Next Step
		 *
		 *     Use the `accountId` from the response to call:
		 *     ```
		 *     GET /social-media-posting/oauth/{locationId}/{platform}/accounts/{accountId}
		 *     ```
		 *
		 *     ### Platform Notes
		 *
		 *     - **bluesky**: Currently not supported, will return an error
		 *     - **tiktok-business**: Uses a separate business OAuth flow
		 */
		get: operations['start-oauth']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/statistics': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Get Social Media Statistics
		 * @description Retrieve analytics data for multiple social media accounts. Supports custom date ranges for both the current period and a comparison period. If no date ranges are provided, defaults to the last 7 days (excluding today) with comparison to the previous 7 days.
		 */
		post: operations['get-statistics']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/social-media-posting/trends/latest': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get trending topics for post ideas
		 * @description Returns what is trending right now on YouTube, Google Search, Wikipedia and Pinterest, ranked, from the latest daily scan. Use it when the user asks what is trending, wants timely post ideas, or wants topics to write about this week. Returns one list per source and chart, each with ranked items (title, link, key metric such as views or searches, and whether it is new today). The lists are the same for every sub-account: narrow them with `platforms`, a `region`, or a `country`; `date` reads an earlier day. Trends are third-party content: present them as ideas, not as facts about the business. For what people say about one brand or keyword, use Social Listening's Get trending terms and hashtags for a topic (`get-topic-trending`).
		 */
		get: operations['get-latest-trends']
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
		AccountsListResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Accounts
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "accounts": [
			 *         {
			 *           "id": "aF3KhyL8JIuBwzK3m7Ly_Lx1EI6YIgQYMQi0ytFXv_12554616564525983496",
			 *           "name": "Sample Account",
			 *           "platform": "google"
			 *         }
			 *       ],
			 *       "groups": [
			 *         {
			 *           "id": "6284c43d519161e96cc09c13",
			 *           "name": "Primary"
			 *         }
			 *       ]
			 *     }
			 */
			results?: components['schemas']['AccountsListResponseSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		AccountsListResponseSchema: {
			/**
			 * @description Array of connected social media accounts
			 * @example [
			 *       {
			 *         "id": "aF3KhyL8JIuBwzK3m7Ly_Lx1EI6YIgQYMQi0ytFXv_12554616564525983496",
			 *         "name": "Sample Account",
			 *         "platform": "google",
			 *         "type": "location"
			 *       }
			 *     ]
			 */
			accounts?: components['schemas']['GetAccountSchema'][]
			/**
			 * @description Array of account groups
			 * @example [
			 *       {
			 *         "id": "6284c43d519161e96cc09c13",
			 *         "name": "Primary",
			 *         "accountIds": [
			 *           "6494063f4260855c1c5776b5_mhoUgTPkz19vjF5Qu7Av_2774080328752823730"
			 *         ]
			 *       }
			 *     ]
			 */
			groups?: components['schemas']['GetGroupSchema'][]
			/**
			 * @description Number of accounts returned. This endpoint is not paginated, so it is the length of `accounts`
			 * @example 2
			 */
			total?: number
		}
		AddImageWatermarkRequestDTO: {
			/**
			 * @description Connected account ID — the endpoint will resolve the template bound to this account. Required if `templateId` is not provided. Use the [Get Accounts](./get-account) endpoint to look up account IDs.
			 * @example 665f1bac78fda9b6c5f48099
			 */
			accountId?: string
			/**
			 * @description Input media URL (either video or image)
			 * @example http://example.com/media.mp4
			 */
			inputMediaUrl: string
			/**
			 * @description MIME type of the media
			 * @example image/png
			 * @enum {string}
			 */
			mimeType?:
				| 'image/jpeg'
				| 'image/jpg'
				| 'image/png'
				| 'image/gif'
				| 'image/bmp'
				| 'image/webp'
				| 'image/tiff'
				| 'image/svg+xml'
				| 'image/vnd.microsoft.icon'
				| 'image/heic'
				| 'image/heif'
				| 'video/mp4'
				| 'video/mpeg'
				| 'video/webm'
				| 'video/ogg'
				| 'video/x-msvideo'
				| 'video/x-ms-wmv'
				| 'video/quicktime'
				| 'video/x-flv'
				| 'video/x-matroska'
				| 'video/3gpp'
			/**
			 * @description Optional post ID to associate the watermark output with
			 * @example ve9EPM428h8vShlRW1KT
			 */
			postId?: string
			/**
			 * @description Template ID to apply. Required if `accountId` is not provided.
			 * @example 665f1bac78fda9b6c5f48012
			 */
			templateId?: string
			/**
			 * @description Whether to update or create the linked post after watermarking
			 * @example false
			 */
			updatePost?: boolean
			/**
			 * @description Optional cache key to fetch a previously-generated watermark result
			 * @example ve9EPM428h8vShlRW1KT
			 */
			watermarkId?: string
		}
		AsyncWatermarkPreviewPayloadSchema: {
			/**
			 * @description Status message
			 * @example Watermark preview processing initiated.
			 */
			message: string
			/**
			 * @description URL of the watermarked output. Present only when status is completed (or on cache hit)
			 * @example https://storage.googleapis.com/bucket/watermarked.png
			 */
			outputMediaUrl?: string
			/**
			 * @description Progress ID identifying this asynchronous preview job
			 * @example abc123def456
			 */
			progressId: string
			/**
			 * @description Current processing status
			 * @example pending
			 * @enum {string}
			 */
			status: 'pending' | 'processing' | 'completed' | 'failed'
		}
		AsyncWatermarkPreviewResponseDTO: {
			/**
			 * @description Message
			 * @example Created Watermark Image
			 */
			message: string
			/**
			 * @description Async processing result
			 * @example {
			 *       "progressId": "abc123def456",
			 *       "status": "pending",
			 *       "message": "Watermark preview processing initiated."
			 *     }
			 */
			results?: components['schemas']['AsyncWatermarkPreviewPayloadSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		AttachBlueskyAccountDTO: {
			/**
			 * @description Profile avatar URL
			 * @example https://example.com/avatar.jpg
			 */
			avatar?: string
			/**
			 * @description Bluesky handle of the profile
			 * @example handle.bsky.social
			 */
			handle?: string
			/**
			 * @description Display name of the profile to connect
			 * @example John Doe
			 */
			name?: string
			/**
			 * @description Bluesky DID (decentralized identifier) of the profile to connect, taken from Get Accounts.
			 * @example did:plc:abc123
			 */
			originId?: string
			/**
			 * @description Account type. Bluesky accounts always connect as `profile`.
			 * @example profile
			 * @enum {string}
			 */
			type?: 'profile'
		}
		AttachFBAccountDTO: {
			/**
			 * @description Avatar or profile picture URL
			 * @example https://storage.googleapis.com/2ad21ebc23/test
			 */
			avatar?: string
			/**
			 * @description Name of the Facebook page or account
			 * @example JOHN_DEO
			 */
			name?: string
			/**
			 * @description Original Facebook platform identifier
			 * @example 244405****11687
			 */
			originId?: string
			/**
			 * @description Type of Facebook account (must be page)
			 * @example page
			 * @enum {string}
			 */
			type?: 'page' | 'group' | 'profile' | 'location' | 'business'
		}
		AttachGMBLocationAccountDTO: {
			/**
			 * @description Display name of the account
			 * @example My Business Account
			 */
			accountName: string
			/**
			 * @description Account name identifier
			 * @example accounts/114659701071209971352
			 */
			name: string
			/**
			 * @description Type of the account
			 * @example PERSONAL
			 */
			type: string
			/**
			 * @description State of account verification
			 * @example VERIFIED
			 */
			verificationState: string
			/**
			 * @description Vetting state of the account
			 * @example NOT_VETTED
			 */
			vettedState: string
		}
		AttachGMBLocationDTO: {
			/**
			 * @description Google My Business account details
			 * @example {
			 *       "name": "accounts/12345",
			 *       "accountName": "My Business Account",
			 *       "type": "LOCATION_GROUP",
			 *       "verificationState": "VERIFIED",
			 *       "vettedState": "VETTED"
			 *     }
			 */
			account?: components['schemas']['AttachGMBLocationAccountDTO']
			/**
			 * @description Google My Business location details to attach
			 * @example {
			 *       "name": "locations/12345",
			 *       "title": "My Business Location",
			 *       "storeCode": "STORE123",
			 *       "isVerified": "ChIJsZQpj1qbXjkRQNDUG4UUx6k",
			 *       "isConnected": true
			 *     }
			 */
			location?: components['schemas']['AttachGMBLocationLocationDTO']
		}
		AttachGMBLocationLocationDTO: {
			/**
			 * @description Whether the location is connected
			 * @example false
			 */
			isConnected?: boolean
			/**
			 * @description Google Place ID indicating verification, or "false" if unverified
			 * @example ChIJsZQpj1qbXjkRQNDUG4UUx6k
			 */
			isVerified?: string
			/**
			 * @description Whether this is a max location
			 * @example false
			 */
			maxLocation?: boolean
			/**
			 * @description Additional location metadata, passed through from the Google Business Profile location
			 * @example {
			 *       "hasVoiceOfMerchant": true,
			 *       "canOperateLocalPost": true,
			 *       "canHaveFoodMenus": false
			 *     }
			 */
			metadata?: Record<string, never>
			/**
			 * @description Location name
			 * @example accounts/114659701071209971352/locations/17909648580344584627
			 */
			name: string
			/**
			 * @description Store code
			 * @example STORE-001
			 */
			storeCode?: string
			/**
			 * @description Storefront address details, passed through from the Google Business Profile location
			 * @example {
			 *       "regionCode": "US",
			 *       "languageCode": "en",
			 *       "postalCode": "94043",
			 *       "administrativeArea": "CA",
			 *       "locality": "Mountain View",
			 *       "addressLines": [
			 *         "1600 Amphitheatre Pkwy"
			 *       ]
			 *     }
			 */
			storefrontAddress?: Record<string, never>
			/**
			 * @description Location title
			 * @example My Business Location
			 */
			title: string
		}
		AttachIGAccountDTO: {
			/**
			 * @description Avatar or profile picture URL
			 * @example https://storage.googleapis.com/2ad21ebc23/test
			 */
			avatar?: string
			/**
			 * @description Display name of the account
			 * @example JOHN_DEO
			 */
			name?: string
			/**
			 * @description Original platform-specific account identifier
			 * @example 244405****11687
			 */
			originId?: string
			/**
			 * @description Facebook page ID associated with the Instagram account
			 * @example 234234234242sd
			 */
			pageId: string
		}
		AttachLinkedinAccountDTO: {
			/**
			 * @description Avatar or profile picture URL
			 * @example https://storage.googleapis.com/2ad21ebc23/test
			 */
			avatar?: string
			/**
			 * @description Name of the LinkedIn page or profile
			 * @example JOHN_DEO
			 */
			name?: string
			/**
			 * @description Original LinkedIn platform identifier
			 * @example 244405****11687
			 */
			originId?: string
			/**
			 * @description Type of LinkedIn account (must be one of: page, profile)
			 * @example page
			 * @enum {string}
			 */
			type?: 'page' | 'profile'
			/**
			 * @description LinkedIn URN (Uniform Resource Name) identifier
			 * @example urn:li:organization:80847980
			 */
			urn?: string
		}
		AttachmentDTO: {
			/**
			 * @description Type of the attachment
			 * @example image
			 * @enum {string}
			 */
			type: 'image'
			/**
			 * @description URL of the attachment
			 * @example https://example.com/image.jpg
			 */
			url: string
		}
		AttachPinterestAccountDTO: {
			/**
			 * @description Avatar URL
			 * @example https://i.pinimg.com/example-avatar.jpg
			 */
			avatar?: string
			/**
			 * @description Pinterest account display name
			 * @example Ayush
			 */
			name: string
			/**
			 * @description Origin account type
			 * @example business
			 */
			originAccountType?: string
			/**
			 * @description Pinterest origin account id
			 * @example 244405****11687
			 */
			originId: string
			/**
			 * @description Account type must be one of the following values: profile
			 * @example profile
			 * @enum {string}
			 */
			type?: 'profile'
			/**
			 * @description Username
			 * @example @ayush
			 */
			username: string
			/**
			 * @description Verification status
			 * @example true
			 */
			verified: boolean
			/**
			 * @description Website URL
			 * @example https://www.website.com
			 */
			websiteUrl: string
		}
		AttachPinterestAccountResponseDTO: {
			/**
			 * @description Pinterest account avatar URL
			 * @example https://i.pinimg.com/example-avatar.jpg
			 */
			avatar?: string
			/**
			 * @description Pinterest account display name
			 * @example Ayush
			 */
			name?: string
			/**
			 * @description Pinterest origin account id
			 * @example 244405****11687
			 */
			originId?: string
			/**
			 * @description Connected account type
			 * @example profile
			 * @enum {string}
			 */
			type?: 'page' | 'group' | 'profile' | 'location' | 'business'
			/**
			 * @description Pinterest account username
			 * @example @ayush
			 */
			username?: string
			/**
			 * @description Whether the Pinterest account is verified
			 * @example true
			 */
			verified?: boolean
		}
		AttachThreadsAccountDTO: {
			/**
			 * @description Profile avatar URL
			 * @example https://storage.googleapis.com/2ad21ebc23/test
			 */
			avatar?: string
			/**
			 * @description Display name of the profile to connect
			 * @example JOHN_DEO
			 */
			name?: string
			/**
			 * @description Threads profile ID to connect, taken from Get Accounts.
			 * @example 244405****11687
			 */
			originId?: string
			/**
			 * @description Account type. Threads accounts always connect as `profile`.
			 * @example profile
			 * @enum {string}
			 */
			type?: 'profile'
		}
		AttachTiktokAccountDTO: {
			/**
			 * @description Avatar or profile picture URL
			 * @example https://storage.googleapis.com/2ad21ebc23/test
			 */
			avatar?: string
			/**
			 * @description Source that connected the TikTok account
			 * @example social_media_posting
			 * @enum {string}
			 */
			connectionSource?: 'integration' | 'social_media_posting'
			/**
			 * @description Display name of the account
			 * @example JOHN_DEO
			 */
			name?: string
			/**
			 * @description Original platform-specific account identifier
			 * @example 244405****11687
			 */
			originId?: string
			/**
			 * @description Type of TikTok account (defaults to business)
			 * @default business
			 * @example business
			 * @enum {string}
			 */
			type: 'profile' | 'business'
			/**
			 * @description Username or handle of the TikTok account
			 * @example JOHN_DEO
			 */
			username?: string
			/**
			 * @description Indicates if the TikTok account is verified
			 * @example true
			 */
			verified?: boolean
		}
		AttachYoutubeAccountResponseDTO: {
			/**
			 * @description Avatar URL
			 * @example https://yt3.ggpht.com/example-avatar
			 */
			avatar?: string
			/**
			 * @description Name
			 * @example Ayush
			 */
			name?: string
			/**
			 * @description Origin ID
			 * @example 244405****11687
			 */
			originId?: string
			/**
			 * @description Account type
			 * @example profile
			 * @enum {string}
			 */
			type?: 'profile'
			/**
			 * @description YouTube channel handle
			 * @example @ayush
			 */
			username?: string
			/**
			 * @description Whether the YouTube channel is verified
			 * @example true
			 */
			verified?: boolean
		}
		AvailableCategoryDTO: {
			/**
			 * @description Category ID
			 * @example 65cb3d2f68baa617aa0c286e
			 */
			_id?: string
			/**
			 * @description Creation timestamp
			 * @example 2024-02-13T09:58:07.129Z
			 */
			createdAt?: string
			/**
			 * @description Creator user ID
			 * @example SQ6d63Va2PUbWEZ9k0TD
			 */
			createdBy?: string
			/**
			 * @description Indicates if deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Location ID
			 * @example fvg1TXIiVxGcdOaL0riG
			 */
			locationId?: string
			/**
			 * @description Category name
			 * @example Facebook Reel
			 */
			name?: string
			/**
			 * @description Primary color (hex)
			 * @example #004EEB
			 */
			primaryColor?: string
			/**
			 * @description Published posts count
			 * @example 80
			 */
			publishedPostsCount?: number
			/**
			 * @description Queue details (present when in_queue or draft)
			 * @example {
			 *       "queueId": "67fc07c6d7657c9aee764762",
			 *       "prioritizeNewContent": false,
			 *       "enableFuturePosts": true
			 *     }
			 */
			queueDetails?:
				| components['schemas']['AvailableCategoryQueueDetailsDTO']
				| null
			/**
			 * @description Secondary color (hex)
			 * @example #EFF4FF
			 */
			secondaryColor?: string
			/**
			 * @description Status: available (no queue), in_queue (active/paused), or draft
			 * @example in_queue
			 * @enum {string}
			 */
			status?: 'available' | 'in_queue' | 'draft'
			/**
			 * @description Last update timestamp
			 * @example 2024-02-13T09:58:07.129Z
			 */
			updatedAt?: string
		}
		AvailableCategoryQueueDetailsDTO: {
			/**
			 * @description Enable posting future content
			 * @example true
			 */
			enableFuturePosts?: boolean
			/**
			 * @description Prioritize new content over older content
			 * @example false
			 */
			prioritizeNewContent?: boolean
			/**
			 * @description Queue ID
			 * @example 67fc07c6d7657c9aee764762
			 */
			queueId?: string
		}
		BadRequestDTO: {
			/** @example Bad Request */
			message?: string
			/** @example 400 */
			statusCode?: number
		}
		BlueskyPostSchema: {
			/**
			 * @description External URL to embed as a link card in the post.
			 * @example https://yoursite.com/article
			 */
			externalLink?: string
			/**
			 * @description Description for the external link card. Brief summary displayed below the title.
			 * @example Learn how to improve your social media presence with these proven strategies.
			 */
			externalLinkDescription?: string
			/**
			 * @description Title for the external link card. Displayed prominently in the embed.
			 * @example 10 Tips for Better Social Media Marketing
			 */
			externalLinkTitle?: string
			/**
			 * @description ISO 639-1 language code for the post content.
			 *
			 *     **Examples:** `en` (English), `es` (Spanish), `fr` (French), `de` (German)
			 * @example en
			 */
			language?: string
			/**
			 * @description Bluesky AT Protocol URI of a post to quote.
			 *
			 *     **Format:** `at://did:plc:{user-id}/app.bsky.feed.post/{post-id}`
			 *
			 *     **Use Case:** Quote-post another user's post with your commentary.
			 * @example at://did:plc:abc123def456/app.bsky.feed.post/xyz789
			 */
			quotePost?: string
			/**
			 * @description Bluesky AT Protocol URI of a post to reply to.
			 *
			 *     **Format:** `at://did:plc:{user-id}/app.bsky.feed.post/{post-id}`
			 *
			 *     **Use Case:** Create a reply thread to an existing Bluesky post.
			 * @example at://did:plc:abc123def456/app.bsky.feed.post/xyz789
			 */
			replyTo?: string
			/**
			 * @description Shortened links for the post (auto-generated).
			 * @example [
			 *       {
			 *         "originalUrl": "https://example.com",
			 *         "shortenedUrl": "https://short.link/abc"
			 *       }
			 *     ]
			 */
			shortenedLinks?: string[]
		}
		BlueskyProfileSchema: {
			/**
			 * @description Avatar of profile
			 * @example https://example.com/avatar.jpg
			 */
			avatar?: string
			/**
			 * @description Display name of the profile
			 * @example John Doe
			 */
			displayName?: string
			/**
			 * @description Bluesky handle of the profile
			 * @example handle.bsky.social
			 */
			handle?: string
			/**
			 * @description Bluesky DID (decentralized identifier) of the profile
			 * @example did:plc:abc123
			 */
			id?: string
			/**
			 * @description Is connected
			 * @example false
			 */
			isConnected?: boolean
			/**
			 * @description Name of profile
			 * @example John Doe
			 */
			name?: string
		}
		BulkDeletePostSuccessfulResponseSchema: {
			/**
			 * @description Number of posts successfully deleted
			 * @example 10
			 */
			deletedCount?: number
			/**
			 * @description Result message
			 * @example Posts deleted successfully
			 */
			message: string
		}
		BulkDeleteResponseDto: {
			/**
			 * @description Message
			 * @example Posts Deleted Successfully
			 */
			message: string
			/**
			 * @description Message and deleted count
			 * @example {
			 *       "message": "Posts deleted successfully",
			 *       "deletedCount": 10
			 *     }
			 */
			results: components['schemas']['BulkDeletePostSuccessfulResponseSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		CalendarListDTO: {
			/**
			 * @description Filter by Account IDs. If not provided or empty, returns all posts.
			 * @example [
			 *       "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
			 *     ]
			 */
			accountIds?: string[]
			/**
			 * @description Category Id
			 * @example [
			 *       "64e431dcaf507c4b26dbdf8b"
			 *     ]
			 */
			categoryIds?: string[]
			/**
			 * @description End Date in ISO format
			 * @example 2023-10-31T23:59:59.999Z
			 */
			endDate: string
			/**
			 * @description Location ID
			 * @example 609e126a1c4ae1001291e1b5
			 */
			locationId: string
			/**
			 * @description Start Date in ISO format
			 * @example 2023-10-01T00:00:00.000Z
			 */
			startDate: string
		}
		CategoryInfoDTO: {
			/**
			 * @description Category ID
			 * @example 6756f381be2553245b08d30c
			 */
			_id?: string
			/**
			 * @description Creation timestamp
			 * @example 2024-12-09T13:41:21.385Z
			 */
			createdAt?: string
			/**
			 * @description ID of the user who created the category
			 * @example SQ6d63Va2PUbWEZ9k0TD
			 */
			createdBy?: string
			/**
			 * @description Indicates if the category is deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Location ID
			 * @example fvg1TXIiVxGcdOaL0riG
			 */
			locationId?: string
			/**
			 * @description Name of the category
			 * @example Category Name
			 */
			name?: string
			/**
			 * @description Primary color of the category
			 * @example #FFFFFF
			 */
			primaryColor?: string
			/**
			 * @description Secondary color of the category
			 * @example #000000
			 */
			secondaryColor?: string
			/**
			 * @description Last update timestamp
			 * @example 2024-12-09T13:41:21.385Z
			 */
			updatedAt?: string
		}
		CategoryQueueDTO: {
			/**
			 * @description Queue ID
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			_id?: string
			/**
			 * @description Category ID
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			categoryId?: string
			/**
			 * Format: date-time
			 * @description Creation timestamp
			 * @example 2023-01-01T00:00:00Z
			 */
			createdAt?: string
			/**
			 * @description ID of the user who created the queue
			 * @example user-123
			 */
			createdBy?: string
			/**
			 * @description Current order number in the queue
			 * @example 1000
			 */
			currentOrder?: number
			/**
			 * @description ID of the currently scheduled post
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			currentPostId?: string | null
			/**
			 * @description Enable posting future content
			 * @example false
			 */
			enableFuturePosts?: boolean
			/**
			 * Format: date-time
			 * @description Timestamp of the last scheduled post
			 * @example 2023-01-01T12:00:00Z
			 */
			lastScheduledTime?: string | null
			/**
			 * @description Location ID
			 * @example location-123
			 */
			locationId?: string
			/**
			 * @description Prioritize new content over older content
			 * @example false
			 */
			prioritizeNewContent?: boolean
			/**
			 * @description Dates/times to skip posting
			 * @example [
			 *       "2023-01-02T12:00:00Z"
			 *     ]
			 */
			skipDateTime?: string[]
			/**
			 * Format: date-time
			 * @description Start date of the queue
			 * @example 2023-01-01T12:00:00Z
			 */
			startDate?: string
			/**
			 * @description Status of the queue. Possible values: active, paused, draft.
			 * @example active
			 * @enum {string}
			 */
			status?: 'active' | 'paused' | 'draft'
			/**
			 * @description Time slots for scheduling posts
			 * @example [
			 *       {
			 *         "_id": "65f1a4e1b1d7f0b8d5a7d6a5",
			 *         "dayOfWeek": 1,
			 *         "time": "10:00"
			 *       }
			 *     ]
			 */
			timeSlots?: components['schemas']['TimeSlotDTO'][]
			/**
			 * @description Total number of posts in the queue
			 * @example 10
			 */
			totalPosts?: number
			/**
			 * Format: date-time
			 * @description Last update timestamp
			 * @example 2023-01-01T00:00:00Z
			 */
			updatedAt?: string
		}
		CategoryQueueWithCategoryDTO: {
			/**
			 * @description Queue ID
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			_id?: string
			/**
			 * @description The category associated with the queue.
			 * @example {
			 *       "_id": "6756f381be2553245b08d30c",
			 *       "name": "Category Name",
			 *       "primaryColor": "#FFFFFF",
			 *       "secondaryColor": "#000000",
			 *       "deleted": false,
			 *       "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *       "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *       "createdAt": "2024-12-09T13:41:21.385Z",
			 *       "updatedAt": "2024-12-09T13:41:21.385Z"
			 *     }
			 */
			category?: components['schemas']['CategoryInfoDTO']
			/**
			 * @description Category ID
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			categoryId?: string
			/**
			 * Format: date-time
			 * @description Creation timestamp
			 * @example 2023-01-01T00:00:00Z
			 */
			createdAt?: string
			/**
			 * @description ID of the user who created the queue
			 * @example user-123
			 */
			createdBy?: string
			/**
			 * @description Current order number in the queue
			 * @example 1000
			 */
			currentOrder?: number
			/**
			 * @description ID of the currently scheduled post
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			currentPostId?: string | null
			/**
			 * @description Enable posting future content
			 * @example false
			 */
			enableFuturePosts?: boolean
			/**
			 * Format: date-time
			 * @description Timestamp of the last scheduled post
			 * @example 2023-01-01T12:00:00Z
			 */
			lastScheduledTime?: string | null
			/**
			 * @description Location ID
			 * @example location-123
			 */
			locationId?: string
			/**
			 * @description Prioritize new content over older content
			 * @example false
			 */
			prioritizeNewContent?: boolean
			/**
			 * @description Dates/times to skip posting
			 * @example [
			 *       "2023-01-02T12:00:00Z"
			 *     ]
			 */
			skipDateTime?: string[]
			/**
			 * Format: date-time
			 * @description Start date of the queue
			 * @example 2023-01-01T12:00:00Z
			 */
			startDate?: string
			/**
			 * @description Status of the queue. Possible values: active, paused, draft.
			 * @example active
			 * @enum {string}
			 */
			status?: 'active' | 'paused' | 'draft'
			/**
			 * @description Time slots for scheduling posts
			 * @example [
			 *       {
			 *         "_id": "65f1a4e1b1d7f0b8d5a7d6a5",
			 *         "dayOfWeek": 1,
			 *         "time": "10:00"
			 *       }
			 *     ]
			 */
			timeSlots?: components['schemas']['TimeSlotDTO'][]
			/**
			 * @description Total number of posts in the queue
			 * @example 10
			 */
			totalPosts?: number
			/**
			 * Format: date-time
			 * @description Last update timestamp
			 * @example 2023-01-01T00:00:00Z
			 */
			updatedAt?: string
		}
		CategorySchema: {
			/**
			 * @description ID
			 * @example Lx1EI6YIgQYMQi0ytFXv
			 */
			_id?: string
			/**
			 * Format: date-time
			 * @description Date when the category was created
			 * @example 2023-08-02T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Created By User
			 * @example Lx1EI6YIgQYMQi0ytFXv
			 */
			createdBy?: string
			/**
			 * @description Deleted Value
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Location ID
			 * @example Lx1EI6YIgQYMQi0ytFXv
			 */
			locationId?: string
			/**
			 * @description Category Name
			 * @example Primary
			 */
			name?: string
			/**
			 * @description Color For Category
			 * @example #FFFFFF
			 */
			primaryColor?: string
			/**
			 * @description Secondary Color
			 * @example #FFFFFF
			 */
			secondaryColor?: string
			/**
			 * Format: date-time
			 * @description Date when the category was last updated
			 * @example 2023-08-02T00:00:00.000Z
			 */
			updatedAt?: string
		}
		CloneQueueItemDTO: {
			/**
			 * @description Location ID
			 * @example 609e126a1c4ae1001291e1b5
			 */
			locationId: string
			/**
			 * @description Order for the cloned item (typically between source and next item)
			 * @example 1.5
			 */
			order: number
			/**
			 * @description Edit session ID
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			sessionId: string
		}
		CloneQueueItemResponseDTO: {
			/**
			 * @description Message
			 * @example Queue item cloned successfully
			 */
			message?: string
			/**
			 * @description The cloned queue item
			 * @example {
			 *       "_id": "60af88475f1b2c001f5d5f4b",
			 *       "order": 1000,
			 *       "variations": [
			 *         {
			 *           "_id": "60af88475f1b2c001f5d5f4c",
			 *           "content": "Check out our latest blog post! #marketing #socialmedia",
			 *           "mentions": [
			 *             {
			 *               "platform": "instagram",
			 *               "username": "example_user",
			 *               "offset": 10,
			 *               "length": 12
			 *             }
			 *           ],
			 *           "ogTags": {
			 *             "metaLink": "https://example.com",
			 *             "metaImage": "https://example.com/image.png",
			 *             "ogTitle": "Example Title"
			 *           }
			 *         }
			 *       ],
			 *       "primaryImage": "https://example.com/images/post-image.png",
			 *       "postId": "60af88475f1b2c001f5d5f4d",
			 *       "post": {
			 *         "_id": "60af88475f1b2c001f5d5f4d",
			 *         "summary": "Scheduled queue post",
			 *         "media": [],
			 *         "type": "post"
			 *       },
			 *       "errors": [],
			 *       "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *       "scheduledVariationIndex": 0,
			 *       "isSkipped": false,
			 *       "currentVariation": 0
			 *     }
			 */
			queueItem?: components['schemas']['CreatedQueueItemWithVariationsDTO']
		}
		CommentAttachmentDTO: {
			/**
			 * @description Thumbnail URL
			 * @example https://example.com/thumb.jpg
			 */
			thumbnail?: string
			/**
			 * @description Attachment MIME type or platform-specific type
			 * @example image/jpeg
			 */
			type?: string
			/**
			 * @description Attachment URL
			 * @example https://example.com/image.jpg
			 */
			url?: string
			/**
			 * @description Video URL (when attachment is a video)
			 * @example https://example.com/video.mp4
			 */
			videoUrl?: string
		}
		CommentAuthorDTO: {
			/**
			 * @description Platform author ID
			 * @example 123456789
			 */
			id?: string
			/**
			 * @description Author display name
			 * @example John Doe
			 */
			name?: string
			/**
			 * @description Author profile picture URL
			 * @example https://example.com/avatar.jpg
			 */
			profilePic?: string
		}
		CommentItemDTO: {
			/**
			 * @description Internal comment ID
			 * @example 507f1f77bcf86cd799439011
			 */
			_id: string
			/**
			 * @description Attachments on the comment
			 * @example [
			 *       {
			 *         "type": "image/jpeg",
			 *         "url": "https://example.com/image.jpg"
			 *       }
			 *     ]
			 */
			attachments?: components['schemas']['CommentAttachmentDTO'][]
			/**
			 * @description Author of the comment. May be partial or missing for some sync paths.
			 * @example {
			 *       "id": "123456789",
			 *       "name": "John Doe",
			 *       "profilePic": "https://example.com/avatar.jpg"
			 *     }
			 */
			author?: components['schemas']['CommentAuthorDTO']
			/**
			 * @description Comment content. May be empty or missing for attachment-only comments.
			 * @example Nice post!
			 */
			content?: string
			/**
			 * Format: date-time
			 * @description Time the comment record was created in the system
			 * @example 2026-04-01T10:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Whether the comment was deleted
			 * @example false
			 */
			isDeleted: boolean
			/**
			 * @description Whether the comment was edited
			 * @example false
			 */
			isEdited: boolean
			/**
			 * @description True if this comment is a top-level comment on the post; false if it is a reply to another comment
			 * @example true
			 */
			isParentThread?: boolean
			/**
			 * @description True if this record represents the root post (not a comment)
			 * @example false
			 */
			isPost: boolean
			/**
			 * @description Whether the comment has been read
			 * @example false
			 */
			isRead: boolean
			/**
			 * @description Comment depth (0 = post, 1 = comment, 2 = reply)
			 * @example 1
			 */
			level?: number
			/**
			 * @description Number of likes on the comment
			 * @example 0
			 */
			likeCount: number
			/**
			 * @description Connected account / page ID on the native platform
			 * @example 956033194258752
			 */
			originId: string
			/**
			 * @description Platform the comment was posted on
			 * @example facebook
			 */
			platform: string
			/**
			 * @description Native platform comment ID
			 * @example 122129390871181019_974705035458625
			 */
			platformCommentId?: string
			/**
			 * @description Native platform parent ID (the post or comment this is a reply to)
			 * @example 956033194258752_122129390871181019
			 */
			platformParentId?: string
			/**
			 * @description Native platform post ID
			 * @example 122129390871181019
			 */
			platformPostId?: string
			/**
			 * @description Internal post ID
			 * @example 6a169db95c78177a5c24ef7c
			 */
			postId: string
			/**
			 * @description Direct link to view the comment on the native platform
			 * @example https://www.facebook.com/.../posts/...
			 */
			previewLink?: string
			/**
			 * Format: date-time
			 * @description Time the comment was published on the native platform. May be missing for legacy or webhook-synced records.
			 * @example 2026-04-01T10:00:00.000Z
			 */
			publishedAt?: string
			/**
			 * @description Number of quote posts (platform-specific)
			 * @example 0
			 */
			quoteCount: number
			/**
			 * @description Number of reactions on the comment
			 * @example 0
			 */
			reactionCount: number
			/**
			 * @description Number of replies to the comment
			 * @example 0
			 */
			replyCount: number
			/**
			 * @description Number of reposts of the comment (platform-specific)
			 * @example 0
			 */
			repostCount: number
			/**
			 * @description Number of shares of the comment
			 * @example 0
			 */
			shareCount: number
			/**
			 * Format: date-time
			 * @description Time the comment record was last updated in the system
			 * @example 2026-04-01T10:00:00.000Z
			 */
			updatedAt?: string
		}
		CommentsCreateBodyDTO: {
			/**
			 * @description Attachments for the comment (max 1 image). **Supported on:** Facebook only. **Not supported on:** Instagram, LinkedIn, TikTok, Bluesky, Community — the field is accepted by the API but the attachment will not appear on the comment. (Community processes the field server-side, but external URLs are not rendered due to its bucket restriction.)
			 * @example [
			 *       {
			 *         "url": "https://example.com/image.jpg",
			 *         "type": "image"
			 *       }
			 *     ]
			 */
			attachments?: components['schemas']['AttachmentDTO'][]
			/**
			 * @description Content of the comment. Per-platform max length: Facebook 8000, Instagram 2200, Linkedin 3000, Community 8000, Tiktok 150, Bluesky 300, Youtube 10000, Threads 500.
			 * @example Great post, Alex Morgan!
			 */
			content: string
			/**
			 * @description Set `true` to create a top-level comment on a post (parentId = post ID). Set `false` to create a reply to an existing comment (parentId = comment ID).
			 * @example true
			 */
			isParentThread: boolean
			/**
			 * @description Mentions for the comment. **Supported on:** Facebook, LinkedIn, Community. **Ignored on:** Instagram, TikTok, Bluesky — the field is accepted but mentions are not rendered on these platforms.
			 *
			 *     `offset`/`length` must locate `name` inside `content` exactly — `content.substring(offset, offset + length) === name` — otherwise the request is rejected with 400. The example below aligns with the `content` example above.
			 * @example [
			 *       {
			 *         "name": "Alex Morgan",
			 *         "id": "102694781978972",
			 *         "offset": 12,
			 *         "length": 11
			 *       }
			 *     ]
			 */
			mentions?: components['schemas']['MentionsDTO'][]
			/**
			 * @description When `true`, all members of the Community group receive a push/in-app notification about this comment — equivalent to an `@everyone` broadcast.
			 *
			 *     **Supported on:** Community only. Ignored on all other platforms (the field is accepted but no notification is sent).
			 *
			 *     **Independent of the `mentions` array** — you do not need to add an `@everyone` entry to `mentions` for this to take effect. Conversely, putting the literal text `@everyone` in `content` does **not** by itself trigger notifications; only this flag does.
			 *
			 *     Defaults to `false` (no broadcast notification). Use `true` only when the comment is genuinely intended for every member of the group — overuse may cause members to mute the group.
			 * @example false
			 */
			notifyAllGroupMembers?: boolean
			/**
			 * @description For top-level comments (`isParentThread: true`): pass the post ID returned by the posts API. For replies (`isParentThread: false`): pass the parent comment ID returned by the list-comments API. In both cases this must be a valid 24-character internal ID — not the native platform ID.
			 * @example 6975b186f3442844ec07665b
			 */
			parentId: string
			/**
			 * @description Poll options for Threads reply (2-4 options)
			 * @example {
			 *       "option_a": "Yes",
			 *       "option_b": "No",
			 *       "option_c": "Maybe"
			 *     }
			 */
			pollOptions?: Record<string, never>
			/**
			 * @description Text attachment for Threads reply with optional styling info
			 * @example {
			 *       "plaintext": "Styled text content",
			 *       "textWithStylingInfo": [
			 *         {
			 *           "offset": 0,
			 *           "length": 5,
			 *           "styling_info": [
			 *             "bold"
			 *           ]
			 *         }
			 *       ]
			 *     }
			 */
			textAttachment?: Record<string, never>
			/**
			 * @description Location ID for Threads reply location tagging
			 * @example 123456
			 */
			threadLocationId?: string
		}
		CommentsCreateResponseDTO: {
			/**
			 * @description Message
			 * @example Created Comment
			 */
			message: string
			/**
			 * @description The created comment
			 * @example {
			 *       "_id": "507f1f77bcf86cd799439011",
			 *       "platform": "facebook",
			 *       "platformCommentId": "122129390871181019_974705035458625",
			 *       "postId": "6a169db95c78177a5c24ef7c",
			 *       "originId": "956033194258752",
			 *       "isParentThread": true,
			 *       "isPost": false,
			 *       "message": "Nice post!",
			 *       "attachments": [
			 *         {
			 *           "type": "image/jpeg",
			 *           "url": "https://example.com/image.jpg"
			 *         }
			 *       ],
			 *       "author": {
			 *         "id": "123456789",
			 *         "name": "John Doe",
			 *         "profilePic": "https://example.com/avatar.jpg"
			 *       }
			 *     }
			 */
			results: components['schemas']['CommentItemDTO']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		CommentsGetListBodyDTO: {
			/**
			 * @description Start of the published-date window (ISO 8601). If provided, `toDate` is also required, and `fromDate` must be ≤ `toDate`. Omit both to disable date filtering.
			 * @example 2026-05-22T05:32:49.463Z
			 */
			fromDate?: string
			/**
			 * @description Pagination page size — number of comments to return. Must be between 1 and 100.
			 * @default 10
			 * @example 10
			 */
			limit: number
			/**
			 * @description Origin IDs of connected accounts to filter by
			 * @example [
			 *       "1234",
			 *       "5678",
			 *       "9101"
			 *     ]
			 */
			originIds: string[]
			/**
			 * @description Parent ID — pass the internal post ID (for replies under a specific post) or the internal comment ID (for replies under a specific comment). Omit to list all top-level comments for the location filtered by `originIds`. Must be a valid 24-character internal ID, not the native platform ID.
			 * @example 6975b186f3442844ec07665b
			 */
			parentId?: string
			/**
			 * @description Search
			 * @example 1234
			 */
			search?: string
			/**
			 * @description Pagination offset — number of comments to skip (zero-based). Must be ≥ 0.
			 * @default 0
			 * @example 0
			 */
			skip: number
			/**
			 * @description Sort by top comments or latest comments
			 * @default latest
			 * @example top
			 * @enum {string}
			 */
			sortBy: 'top' | 'latest'
			/**
			 * @description End of the published-date window (ISO 8601). If provided, `fromDate` is also required.
			 * @example 2026-05-29T05:32:49.463Z
			 */
			toDate?: string
		}
		CommentsGetListResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Comments
			 */
			message: string
			/**
			 * @description Comments and pagination metadata
			 * @example {
			 *       "comments": [
			 *         {
			 *           "_id": "507f1f77bcf86cd799439011",
			 *           "platform": "facebook",
			 *           "platformCommentId": "122129390871181019_974705035458625",
			 *           "postId": "6a169db95c78177a5c24ef7c",
			 *           "originId": "956033194258752",
			 *           "isParentThread": true,
			 *           "isPost": false,
			 *           "message": "Nice post!",
			 *           "attachments": [
			 *             {
			 *               "type": "image/jpeg",
			 *               "url": "https://example.com/image.jpg"
			 *             }
			 *           ],
			 *           "author": {
			 *             "id": "123456789",
			 *             "name": "John Doe",
			 *             "profilePic": "https://example.com/avatar.jpg"
			 *           }
			 *         }
			 *       ],
			 *       "meta": {
			 *         "total": 42,
			 *         "totalUnread": 7,
			 *         "skip": 0,
			 *         "limit": 10,
			 *         "hasMore": true
			 *       }
			 *     }
			 */
			results: components['schemas']['CommentsGetListResultsDTO']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		CommentsGetListResultsDTO: {
			/**
			 * @description List of comments
			 * @example [
			 *       {
			 *         "_id": "507f1f77bcf86cd799439011",
			 *         "platform": "facebook",
			 *         "platformCommentId": "122129390871181019_974705035458625",
			 *         "postId": "6a169db95c78177a5c24ef7c",
			 *         "originId": "956033194258752",
			 *         "isParentThread": true,
			 *         "isPost": false,
			 *         "message": "Nice post!",
			 *         "attachments": [
			 *           {
			 *             "type": "image/jpeg",
			 *             "url": "https://example.com/image.jpg"
			 *           }
			 *         ],
			 *         "author": {
			 *           "id": "123456789",
			 *           "name": "John Doe",
			 *           "profilePic": "https://example.com/avatar.jpg"
			 *         }
			 *       }
			 *     ]
			 */
			comments: components['schemas']['CommentItemDTO'][]
			/**
			 * @description Pagination metadata
			 * @example {
			 *       "total": 42,
			 *       "totalUnread": 7,
			 *       "skip": 0,
			 *       "limit": 10,
			 *       "hasMore": true
			 *     }
			 */
			meta: components['schemas']['CommentsListMetaDTO']
		}
		CommentsLikeResponseDTO: {
			/**
			 * @description Message
			 * @example Created Like
			 */
			message: string
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		CommentsListMetaDTO: {
			/**
			 * @description True if more pages exist beyond this batch
			 * @example true
			 */
			hasMore: boolean
			/**
			 * @description Pagination limit
			 * @example 10
			 */
			limit: number
			/**
			 * @description Pagination skip
			 * @example 0
			 */
			skip: number
			/**
			 * @description Total comments matching the query
			 * @example 42
			 */
			total: number
			/**
			 * @description Total unread comments matching the query
			 * @example 7
			 */
			totalUnread?: number
		}
		CommunityMemberDTO: {
			/**
			 * @description Avatar URL of the community member
			 * @example https://storage.googleapis.com/revex-communities/avatars/jane.png
			 */
			avatar?: string
			/**
			 * @description Contact ID of the community member. Pass this as `communityPostDetails.postAsUser[accountId].id` when creating a post.
			 * @example YBjxnYiXJKmoyV7WDjjG
			 */
			contactId: string
			/**
			 * @description Display name of the community member
			 * @example Jane Cooper
			 */
			fullName?: string
			/**
			 * @description Role held by the member in the group. A member without a role cannot publish.
			 * @example admin
			 */
			role?: string
			/**
			 * @description Membership status in the group. Only `Active` members can publish.
			 * @example Active
			 */
			status?: string
		}
		CommunityPostSchema: {
			/**
			 * @description Notify every member of the group when the post is published, equivalent to an `@everyone` broadcast prepended to the post content.
			 *
			 *     **Use Case:** Enable for announcements that all members should see.
			 *
			 *     **Default:** `false`
			 * @example true
			 */
			notifyAllGroupMembers?: boolean
			/**
			 * @description The Community member each post is published as, keyed by Community account ID.
			 *
			 *     **Structure:** `{ accountId: { id, name, avatar } }`
			 *
			 *     - **Key** — the Community account ID. This is the same value you pass in `accountIds`: take it from the `id` field of a Community account in the Get Accounts API, not the `oauthId` field.
			 *     - `id` (required) — `contactId` of the member to publish as, from the Get Community Members API.
			 *     - `name` (optional) — display name shown as the post author.
			 *     - `avatar` (optional) — profile image URL shown against the post.
			 *
			 *     **Required:** Yes. Every Community account listed in `accountIds` must have an entry here, otherwise the request is rejected.
			 *
			 *     **Member eligibility:** the member must be an active member of the group and hold a role in it. This is checked again at publish time, so a member who leaves the group or loses access between scheduling and publishing causes that post to fail. Use the Validate Community Member API to confirm a stored member is still eligible before scheduling.
			 *
			 *     **Private channels:** list members per account rather than reusing one list across accounts — for a private channel only that channel's members may be posted as.
			 * @example {
			 *       "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496": {
			 *         "avatar": "https://storage.googleapis.com/revex-communities/avatars/jane.png",
			 *         "id": "YBjxnYiXJKmoyV7WDjjG",
			 *         "name": "Jane Cooper"
			 *       }
			 *     }
			 */
			postAsUser: Record<string, never>
			/**
			 * @description Title of the community post. Displayed as the post headline.
			 *
			 *     **Max length:** 1,000 characters
			 *
			 *     **Required:** Yes, for all Community posts.
			 * @example Welcome to Our New Community Feature!
			 */
			title: string
		}
		CreateCategoryQueueDTO: {
			/**
			 * @description Category ID
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			categoryId: string
			/**
			 * @description Enable Future Posts. Defaults to false.
			 * @example true
			 */
			enableFuturePosts?: boolean
			/**
			 * @description Location ID
			 * @example 609e126a1c4ae1001291e1b5
			 */
			locationId: string
			/**
			 * @description Prioritize New Content. Defaults to false.
			 * @example false
			 */
			prioritizeNewContent?: boolean
			/**
			 * @description Time slots defining when posts should be published
			 * @example [
			 *       {
			 *         "dayOfWeek": 1,
			 *         "time": "09:00"
			 *       },
			 *       {
			 *         "dayOfWeek": 3,
			 *         "time": "14:30"
			 *       }
			 *     ]
			 */
			timeSlots: components['schemas']['TimeSlotDTO'][]
			/**
			 * @description User id
			 * @example w37swmmLbA02zgqKPpxITe
			 */
			userId: string
		}
		CreateCategoryQueueResponseDTO: {
			/**
			 * @description Message
			 * @example Queue created successfully
			 */
			message?: string
			/**
			 * @description The newly created queue.
			 * @example {
			 *       "_id": "686ebf10c78c233e45c28d66",
			 *       "locationId": "Qp26qppJgfrTZis7jsBy",
			 *       "categoryId": "683702938b19583ce320e5eb",
			 *       "timeSlots": [
			 *         {
			 *           "_id": "686ebf10c78c23d665c28d67",
			 *           "dayOfWeek": 0,
			 *           "time": "00:00"
			 *         }
			 *       ],
			 *       "enableFuturePosts": true,
			 *       "prioritizeNewContent": true,
			 *       "status": "draft",
			 *       "startDate": "2025-07-09T19:12:16.363Z",
			 *       "skipDateTime": [],
			 *       "totalPosts": 0,
			 *       "lastScheduledTime": null,
			 *       "createdBy": "uefV3MmLHs2sjJr2KfmL",
			 *       "createdAt": "2025-07-09T19:12:16.366Z",
			 *       "updatedAt": "2025-07-09T19:12:16.366Z"
			 *     }
			 */
			queue?: components['schemas']['CreatedCategoryQueueDTO']
		}
		CreatedCategoryQueueDTO: {
			/**
			 * @description Queue ID
			 * @example 686ebf10c78c233e45c28d66
			 */
			_id?: string
			/**
			 * @description Category ID
			 * @example 683702938b19583ce320e5eb
			 */
			categoryId?: string
			/**
			 * Format: date-time
			 * @description Creation timestamp
			 * @example 2025-07-09T19:12:16.366Z
			 */
			createdAt?: string
			/**
			 * @description ID of the user who created the queue
			 * @example uefV3MmLHs2sjJr2KfmL
			 */
			createdBy?: string
			/**
			 * @description Enable posting future content
			 * @example true
			 */
			enableFuturePosts?: boolean
			/**
			 * Format: date-time
			 * @description Timestamp of the last scheduled post. Always null for a new queue.
			 * @example null
			 */
			lastScheduledTime?: string | null
			/**
			 * @description Location ID
			 * @example Qp26qppJgfrTZis7jsBy
			 */
			locationId?: string
			/**
			 * @description Prioritize new content over older content
			 * @example true
			 */
			prioritizeNewContent?: boolean
			/**
			 * @description Dates/times to skip posting. Always empty for a new queue.
			 * @example []
			 */
			skipDateTime?: string[]
			/**
			 * Format: date-time
			 * @description Start date of the queue
			 * @example 2025-07-09T19:12:16.363Z
			 */
			startDate?: string
			/**
			 * @description Status of the queue. Always "draft" for a new queue.
			 * @example draft
			 * @enum {string}
			 */
			status?: 'active' | 'paused' | 'draft'
			/**
			 * @description Time slots for scheduling posts
			 * @example [
			 *       {
			 *         "_id": "686ebf10c78c23d665c28d67",
			 *         "dayOfWeek": 0,
			 *         "time": "00:00"
			 *       }
			 *     ]
			 */
			timeSlots?: components['schemas']['CreatedTimeSlotDTO'][]
			/**
			 * @description Total number of posts in the queue. Always 0 for a new queue.
			 * @example 0
			 */
			totalPosts?: number
			/**
			 * Format: date-time
			 * @description Last update timestamp
			 * @example 2025-07-09T19:12:16.366Z
			 */
			updatedAt?: string
		}
		CreatedQueueItemWithVariationsDTO: {
			/**
			 * @description The unique identifier of the queue item.
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			_id?: string
			/**
			 * @description Creation timestamp
			 * @example 2024-12-09T13:41:21.385Z
			 */
			createdAt?: string
			/**
			 * @description The index of the current variation being used for this post
			 * @example 0
			 */
			currentVariation?: number
			/**
			 * @description Indicates if the item is deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description List of errors associated with the queue item. Possible values: INVALID_USER_ID, PIXABAY_MEDIA.
			 * @example [
			 *       "INVALID_USER_ID",
			 *       "PIXABAY_MEDIA"
			 *     ]
			 */
			errors?: string[]
			/**
			 * Format: date-time
			 * @description Timestamp of the last scheduled post. Always null for a new queue.
			 * @example null
			 */
			lastScheduledTime?: string | null
			/**
			 * @description Location ID
			 * @example fvg1TXIiVxGcdOaL0riG
			 */
			locationId?: string
			/**
			 * @description The formatted post data modified from original post.
			 * @example {
			 *       "_id": "60af88475f1b2c001f5d5f4d",
			 *       "summary": "Scheduled queue post",
			 *       "media": [],
			 *       "type": "post"
			 *     }
			 */
			modifiedPostPayload?: components['schemas']['GetModifiedPayloadFormattedSchema']
			/**
			 * @description The order of the item in the queue.
			 * @example 1000
			 */
			order?: number
			/**
			 * @description The ID of the parent post before splitting to individual social posts.
			 * @example 60af88475f1b2c001f5d5f4e
			 */
			parentPostId?: string
			/**
			 * @description The ID of the original post, if any.
			 * @example 60af88475f1b2c001f5d5f4d
			 */
			postId?: string
			/**
			 * @description The primary image URL for the post.
			 * @example https://example.com/images/post-image.png
			 */
			primaryImage?: string
			/**
			 * @description The ID of the queue this post belongs to
			 * @example 60af88475f1b2c001f5d5f4a
			 */
			queueId?: string
			/**
			 * @description Last update timestamp
			 * @example 2024-12-09T13:41:21.385Z
			 */
			updatedAt?: string
			/**
			 * @description A list of content variations for the post.
			 * @example [
			 *       {
			 *         "_id": "60af88475f1b2c001f5d5f4c",
			 *         "content": "Check out our latest blog post! #marketing #socialmedia",
			 *         "mentions": [
			 *           {
			 *             "platform": "instagram",
			 *             "username": "example_user",
			 *             "offset": 10,
			 *             "length": 12
			 *           }
			 *         ],
			 *         "ogTags": {
			 *           "metaLink": "https://example.com",
			 *           "metaImage": "https://example.com/image.png",
			 *           "ogTitle": "Example Title"
			 *         }
			 *       }
			 *     ]
			 */
			variations?: components['schemas']['VariationDTO'][]
		}
		CreatedTimeSlotDTO: {
			/**
			 * @description Time slot ID
			 * @example 686ebf10c78c23d665c28d67
			 */
			_id?: string
			/**
			 * @description Day of the week (0=Sunday, 1=Monday, ...)
			 * @example 0
			 */
			dayOfWeek?: number
			/**
			 * @description Time of the day (HH:mm format)
			 * @example 00:00
			 */
			time?: string
		}
		CreatePostDTO: {
			/**
			 * @description Account IDs for the post. Each account ID identifies a connected social media account.
			 *
			 *     **Get IDs from:** [Get Accounts API](/social-media-posting/oauth/{locationId}/accounts) — use the `id` field from each account.
			 *
			 *     **One request = one post, shared across every account in this list.**
			 *     - All accounts share the same `summary` and the same `media` array.
			 *     - `summary` is trimmed to the **strictest** character limit among the selected platforms. Adding a Bluesky account (300 chars) therefore trims the caption to 300 for Facebook, Instagram and LinkedIn in that same request.
			 *     - `media` is capped to each platform's own maximum at publish time (e.g. Bluesky publishes the first 4 items, Instagram the first 20).
			 *     - **To keep full-length, platform-specific captions, send one request per platform** - one post per platform, each with only that platform's account IDs.
			 *
			 *     **Validations:**
			 *     - Required for non-draft posts
			 *     - Must be a non-empty array
			 *     - All account IDs must be valid connected accounts for the location
			 * @example [
			 *       "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
			 *     ]
			 */
			accountIds?: string[]
			/**
			 * @description Apply watermark to media in this post.
			 *
			 *     **Note:** Watermarks are applied to images only. Videos are not watermarked.
			 * @example true
			 */
			applyWatermark?: boolean
			/**
			 * @description Category ID to organize the post. Categories help group related posts.
			 *
			 *     **Get Category IDs from:** [Get Categories API](/social-media-posting/{locationId}/categories) — use the `_id` field.
			 *
			 *     **Validation:** Must be a valid 24-character hex ID.
			 * @example 65f151c99bc2bf3aaf970d72
			 */
			categoryId?: string
			/**
			 * @description Community-specific post configuration for Communities.
			 *
			 *     **Required Fields:**
			 *     - `title`: Post title (max 1,000 characters)
			 *     - `postAsUser`: the member to publish as, keyed by Community account ID
			 *
			 *     **Optional Fields:**
			 *     - `notifyAllGroupMembers`: notify all group members (`@everyone` broadcast)
			 *
			 *     **Limits:**
			 *     - Max 4 media items
			 *     - Caption max 100,000 characters
			 *
			 *     **Required when** `accountIds` contains a Community account and the post is not a draft.
			 * @example {
			 *       "title": "Welcome to our community!",
			 *       "notifyAllGroupMembers": false,
			 *       "postAsUser": {
			 *         "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496": {
			 *           "id": "YBjxnYiXJKmoyV7WDjjG",
			 *           "name": "Jane Cooper"
			 *         }
			 *       }
			 *     }
			 */
			communityPostDetails?: components['schemas']['CommunityPostSchema']
			/**
			 * @description User ID of the creator who is creating/managing the post. Must be a valid 24-character hex ID.
			 *
			 *     **Get User IDs from:** [Get User API](/users/{userId}) — use the `id` field from the user object.
			 *
			 *     **Validation:** Must be a valid 24-character hex ID.
			 * @example 65f151c99bc2bf3aaf970d72
			 */
			createdBy?: string
			/**
			 * @description Facebook-specific post configuration.
			 *
			 *     **Key Fields:**
			 *     - `type`: Post type (`post`, `story`, `reel`)
			 *
			 *     **Restrictions:**
			 *     - Facebook Groups do NOT support Reels
			 *     - Reels require exactly 1 video
			 *     - Stories do not support captions
			 *
			 *     **Reference:** [Platform Limitations Guide](https://help.leadconnectorhq.com/support/solutions/articles/48001240003-social-planner-image-video-content-and-api-limitations)
			 * @example {
			 *       "type": "feed"
			 *     }
			 */
			facebookPostDetails?: components['schemas']['FacebookPostSchema']
			/**
			 * @description Follow-up comment to be posted immediately after the main post is published.
			 *
			 *     **Supported Platforms:** Facebook, Instagram, LinkedIn, Community, Threads, Bluesky, YouTube, TikTok
			 *
			 *     **NOT Supported:** GBP (Google Business Profile), Pinterest
			 *
			 *     - TikTok: posted once the video becomes publicly viewable (~1-3 min), not instantly
			 *
			 *     - TikTok: only public videos support a follow-up comment. Set `privacyLevel` to `PUBLIC_TO_EVERYONE` — friends-only and private videos are not supported
			 *
			 *     **Use Case:** Great for adding hashtags, additional context, or engagement prompts without cluttering the main post.
			 *
			 *     - Like `summary`, the follow-up comment is trimmed to the **strictest** limit among the post's platforms, not to each platform's own limit — a post that includes Bluesky (300) trims the comment to 300 everywhere. Send one request per platform to keep the full comment on each.
			 *
			 *     **Reference:** [Platform Limitations Guide](https://help.leadconnectorhq.com/support/solutions/articles/48001240003-social-planner-image-video-content-and-api-limitations)
			 * @example What do you think? Let us know in the comments!
			 */
			followUpComment?: string
			/**
			 * @description GMB Post Details
			 * @example {
			 *       "gmbEventType": "STANDARD",
			 *       "actionType": "BOOK",
			 *       "url": "https://example.com"
			 *     }
			 */
			gmbPostDetails?: components['schemas']['GMBPostSchema']
			/**
			 * @description Instagram-specific post configuration.
			 *
			 *     **Key Fields:**
			 *     - `type`: Post type (`post`, `story`, `reel`)
			 *     - `collaborators`: Map of account IDs to Instagram usernames for collaboration invites (max 5 per account)
			 *     - `showOnFeed`: Show reel on profile feed (for reels)
			 *     - `trialReel`: Publish the reel as a Trial Reel, shown to non-followers first (`{ enabled, graduationStrategy: MANUAL | SS_PERFORMANCE }`)
			 *
			 *     **Collaborators Structure:**
			 *     ```json
			 *     { "accountId": ["username1", "username2"] }
			 *     ```
			 *     Where `accountId` is from [Get Accounts API](/social-media-posting/oauth/{locationId}/accounts) and usernames are Instagram handles without @.
			 *
			 *     **Restrictions:**
			 *     - Media is REQUIRED for all Instagram posts
			 *     - Max 30 hashtags allowed in caption
			 *     - Stories do not support captions
			 *     - Collaborators: Posts/Reels only (NOT Stories)
			 *     - Reels require exactly 1 video
			 *     - Trial Reels: Reels only (`reel`, or a `post` with a single video). `graduationStrategy` is required when `enabled` is true
			 *
			 *     **Reference:** [Platform Limitations Guide](https://help.leadconnectorhq.com/support/solutions/articles/48001240003-social-planner-image-video-content-and-api-limitations)
			 * @example {
			 *       "type": "feed",
			 *       "share_to_feed": true
			 *     }
			 */
			instagramPostDetails?: components['schemas']['InstagramPostSchema']
			/**
			 * @description LinkedIn-specific post configuration.
			 *
			 *     **Key Fields:**
			 *     - `postAsPdf`: Set to `true` to post images as a PDF carousel document
			 *     - `pdfTitle`: Title for the PDF document (max 100 characters)
			 *
			 *     **Limits:**
			 *     - Max 20 images, or 1 video, for regular posts
			 *     - Max 300 pages for PDF carousel
			 *     - Max PDF size: 100 MB
			 *
			 *     **Reference:** [Platform Limitations Guide](https://help.leadconnectorhq.com/support/solutions/articles/48001240003-social-planner-image-video-content-and-api-limitations)
			 * @example {
			 *       "visibility": "PUBLIC"
			 *     }
			 */
			linkedinPostDetails?: components['schemas']['LinkedinPostSchema']
			/**
			 * @description Post Media Data. Per-platform media limits are listed in the reference link in the API description.
			 *
			 *     **Across multiple platforms:** the same media array is sent to every account in `accountIds` and capped to each platform's own maximum at publish time — the array is NOT reduced to the strictest limit the way `summary` is. An 8-item array publishes 8 items to Facebook and the first 4 to Bluesky.
			 *     Send one request per platform if a platform needs a different set of media.
			 * @example [
			 *       {
			 *         "url": "https://example.com/image.jpg",
			 *         "type": "image/jpeg",
			 *         "caption": "Sample caption"
			 *       }
			 *     ]
			 */
			media?: components['schemas']['PostMediaSchema'][]
			/**
			 * @description Og Tags Meta Data
			 * @example {
			 *       "metaImage": "https://example.com/image.jpg",
			 *       "metaLink": "https://www.yahoo.com/",
			 *       "ogTitle": "Page Title",
			 *       "ogDescription": "Page Description"
			 *     }
			 */
			ogTagsDetails?: components['schemas']['OgTagsSchema']
			/**
			 * @description Pinterest-specific post configuration. Required when posting to Pinterest accounts.
			 *
			 *     **Required Fields:**
			 *     - `boardIds`: Object mapping account OAuth IDs to Pinterest board IDs
			 *
			 *     **Optional Fields:**
			 *     - `title`: Pin title (max 100 characters)
			 *     - `link`: Destination URL for the pin (max 2048 characters)
			 *
			 *     **Get Board IDs:** Use the Pinterest boards API or retrieve from connected account details.
			 *
			 *     **Limits:**
			 *     - Max 1 image/video per pin
			 *     - Caption max 800 characters
			 *
			 *     **Reference:** [Platform Limitations Guide](https://help.leadconnectorhq.com/support/solutions/articles/48001240003-social-planner-image-video-content-and-api-limitations)
			 * @example {
			 *       "boardId": "123456789",
			 *       "title": "Pin Title"
			 *     }
			 */
			pinterestPostDetails?: components['schemas']['PinterestPostSchema']
			/**
			 * @description Post Approval Details
			 * @example {
			 *       "approver": "iVrVJ2uoXNF0wzcBzgl5",
			 *       "approvalStatus": "pending"
			 *     }
			 */
			postApprovalDetails?: components['schemas']['PostApprovalSchema']
			/**
			 * @description Schedule Date in ISO format. Required when `status` is `scheduled` or `in_review`. Must be at least 1 minute after the current time when creating a post, or when editing a post with `status` `scheduled`; past dates are rejected with a 422.
			 * @example 2024-01-15T10:00:00Z
			 */
			scheduleDate?: string
			/**
			 * @description Flag indicating if the schedule datetime was manually updated. Used for tracking rescheduled posts.
			 * @example true
			 */
			scheduleTimeUpdated?: boolean
			/**
			 * @description Selected Best Time slot for scheduling
			 * @example 2024-01-15T10:00:00Z
			 */
			selectedBestTime?: string
			/**
			 * @description Post status indicating the current state of the post.
			 *
			 *     **Available Status Values:**
			 *     - `draft` - Post saved as draft, not yet ready for publishing
			 *     - `scheduled` - Post scheduled for future publishing (requires `scheduleDate`)
			 *     - `in_review` - Post pending approval (requires `scheduleDate` and `postApprovalDetails`)
			 *     - `published` - Post has been published
			 *     - `in_progress` - Post is currently being processed
			 *     - `pending` - Post is awaiting platform processing for Instagram media container creation
			 *     - `failed` - Post publishing failed
			 *     - `notification_sent` - Story notification sent (for manual story posting)
			 *     - `deleted` - Post has been deleted
			 *
			 *     **Validations:**
			 *     - `scheduled` or `in_review` status requires `scheduleDate` to be set
			 *     - Submitting for review (`in_review`) requires `postApprovalDetails.approver`; approve/reject actions reuse the stored approver
			 *     - Draft posts skip most validations (accountIds, media requirements)
			 * @example draft
			 * @enum {string}
			 */
			status?:
				| 'draft'
				| 'scheduled'
				| 'in_review'
				| 'published'
				| 'in_progress'
				| 'pending'
				| 'failed'
				| 'notification_sent'
				| 'deleted'
			/**
			 * @description Post content/caption text. Character limits vary by platform.
			 *
			 *     **Custom Values & Hashtags:**
			 *     - You can include custom values/variables in the content (e.g., `{{contact.name}}`)
			 *     - Hashtags: Use `#hashtag` format. Instagram allows max 30 hashtags.
			 *     - Mentions: Use platform-specific mention format (see `mentions` field for structured mentions)
			 *
			 *     **Validations:**
			 *     - Instagram/Facebook Story: Caption NOT supported for direct publishing
			 *     - Facebook, LinkedIn, GMB: Content OR media is required (at least one)
			 *
			 *     **Trimming across multiple platforms:**
			 *     One post carries ONE caption for every account in `accountIds`, so the caption is silently trimmed to the **strictest** limit among the selected platforms — not to each platform's own limit.
			 *     - Facebook 63,206 · LinkedIn 3,000 · Instagram / TikTok 2,200 · Google 1,500 · Pinterest 800 · Threads 500 · **Bluesky 300**
			 *     - Example: `accountIds` covering Facebook + Instagram + Bluesky trims the caption to **300 characters on all three**.
			 *     - Instagram/Facebook Stories without push-notification publishing force the limit to 0, dropping the caption entirely.
			 *     - **To keep the full caption on each platform, send one request per platform** instead of one request mixing platforms.
			 *
			 *     **Reference:** [Platform Limitations Guide](https://help.leadconnectorhq.com/support/solutions/articles/48001240003-social-planner-image-video-content-and-api-limitations)
			 * @example Hello World! Check out our latest updates. #social #marketing
			 */
			summary?: string
			/**
			 * @description Array of Tag IDs to associate with the post for organization and filtering.
			 *
			 *     **Get Tag IDs from:** [Get Tags API](/social-media-posting/{locationId}/tags) — use the `_id` field from each tag.
			 *
			 *     **Validation:** All IDs must be valid 24-character hex IDs.
			 * @example [
			 *       "65f151c99bc2bf3aaf970d72",
			 *       "65f151c99bc2bf3aaf970d73"
			 *     ]
			 */
			tags?: string[]
			/**
			 * @description Tiktok Post Details
			 * @example {
			 *       "privacyLevel": "PUBLIC_TO_EVERYONE",
			 *       "enableComment": true,
			 *       "enableDuet": false
			 *     }
			 */
			tiktokPostDetails?: components['schemas']['TiktokPostSchema']
			/**
			 * @description Type of post to create. Determines the format and platform requirements.
			 *
			 *     **Available Types:**
			 *     - `post` - Standard feed post (all platforms)
			 *     - `story` - Temporary 24-hour story (Instagram, Facebook)
			 *     - `reel` - Short-form video content (Instagram, Facebook, TikTok, YouTube)
			 *
			 *     **Customize Per Platform:**
			 *     You can specify different content/types per platform using `facebookPostDetails.type`, `instagramPostDetails.type`, etc.
			 *
			 *     **Validations:**
			 *     - Reels require exactly 1 video
			 *     - Stories: Caption not supported for Instagram/Facebook
			 *     - Facebook Groups do not support Reels
			 * @example post
			 * @enum {string}
			 */
			type: 'post' | 'story' | 'reel'
			/**
			 * @description User ID of the user creating/managing the post. Required for OAuth channel posts (non-draft).
			 * @example sdfdsfdsfEWEsdfsdsW32dd
			 */
			userId?: string
			/**
			 * @description YouTube-specific post configuration.
			 *
			 *     **Key Fields:**
			 *     - `title`: Video title (max 100 characters)
			 *     - `type`: Video type (`video` for regular videos, `short` for YouTube Shorts)
			 *     - `privacyLevel`: Video visibility (`private`, `public`, `unlisted`)
			 *
			 *     **Limits:**
			 *     - Max 1 video per post
			 *     - Caption (description) max 5,000 characters
			 *
			 *     **Requirements:**
			 *     - Video is REQUIRED for YouTube posts
			 *     - `type` field is required
			 * @example {
			 *       "title": "Video Title",
			 *       "privacyStatus": "public"
			 *     }
			 */
			youtubePostDetails?: components['schemas']['YoutubePostSchema']
		}
		CreatePostSuccessfulResponseDTO: {
			/**
			 * @description Message
			 * @example Created Post
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "post": {
			 *         "_id": "61bb16833b3f2791f9715be2",
			 *         "locationId": "ve9EPM428h8vShlRW1KT",
			 *         "status": "published"
			 *       }
			 *     }
			 */
			results?: components['schemas']['CreatePostSuccessfulResponseSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		CreatePostSuccessfulResponseSchema: {
			/**
			 * @description Post Data
			 * @example {
			 *       "_id": "61bb16833b3f2791f9715be2",
			 *       "locationId": "ve9EPM428h8vShlRW1KT",
			 *       "platform": "google",
			 *       "summary": "Sample Summary",
			 *       "status": "published"
			 *     }
			 */
			post?: components['schemas']['GetPostFormattedSchema']
		}
		CreateQueueItemDTO: {
			/**
			 * @description When true, creates the queue item directly without requiring an edit session, even for active/paused queues. The order field is ignored and the item position is determined by the queue's prioritizeNewContent setting: if true, the item is added to the top of the queue; if false, it is added to the bottom.
			 * @example false
			 */
			directToQueue?: boolean
			/**
			 * @description Location ID
			 * @example 609e126a1c4ae1001291e1b5
			 */
			locationId: string
			/**
			 * @description New post details
			 * @example {
			 *       "summary": "New queued post content",
			 *       "media": []
			 *     }
			 */
			modifiedPostPayload?: components['schemas']['QueueModifiedPostDTO']
			/**
			 * @description Order for the new item in the queue (cyclic-aware). Accepts:
			 *     - A number: explicit order value calculated by FE as midpoint between adjacent items
			 *     - "top": place at cyclic top (first to be scheduled next)
			 *     - "bottom": place at cyclic bottom (last to be scheduled)
			 *
			 *     For positions between items, FE calculates: Math.floor((prevItem.order + nextItem.order) / 2)
			 *     Defaults to end if not provided. Note: This field is ignored when directToQueue is true -
			 *     the order will be automatically calculated based on the queue's prioritizeNewContent setting.
			 * @example top
			 */
			order?: number | string
			/**
			 * @description Primary media URL (image) for the post. Falls back to modifiedPostPayload.primaryImage if not set.
			 * @example http://example.com/media.png
			 */
			primaryImage?: string
			/**
			 * @description Edit session ID
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			sessionId?: string
			/**
			 * @description Variations
			 * @example [
			 *       {
			 *         "content": "Try this variation",
			 *         "mentions": [],
			 *         "ogTags": {
			 *           "metaLink": "https://example.com"
			 *         }
			 *       }
			 *     ]
			 */
			variations?: components['schemas']['VariationInputDTO'][]
		}
		CreateQueueItemResponseDTO: {
			/**
			 * @description Message
			 * @example Queue item created successfully
			 */
			message?: string
			/**
			 * @description The newly created queue item
			 * @example {
			 *       "_id": "60af88475f1b2c001f5d5f4b",
			 *       "order": 1000,
			 *       "variations": [
			 *         {
			 *           "_id": "60af88475f1b2c001f5d5f4c",
			 *           "content": "Check out our latest blog post! #marketing #socialmedia",
			 *           "mentions": [
			 *             {
			 *               "platform": "instagram",
			 *               "username": "example_user",
			 *               "offset": 10,
			 *               "length": 12
			 *             }
			 *           ],
			 *           "ogTags": {
			 *             "metaLink": "https://example.com",
			 *             "metaImage": "https://example.com/image.png",
			 *             "ogTitle": "Example Title"
			 *           }
			 *         }
			 *       ],
			 *       "primaryImage": "https://example.com/images/post-image.png",
			 *       "postId": "60af88475f1b2c001f5d5f4d",
			 *       "post": {
			 *         "_id": "60af88475f1b2c001f5d5f4d",
			 *         "summary": "Scheduled queue post",
			 *         "media": [],
			 *         "type": "post"
			 *       },
			 *       "errors": [],
			 *       "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *       "scheduledVariationIndex": 0,
			 *       "isSkipped": false,
			 *       "currentVariation": 0
			 *     }
			 */
			queueItem?: components['schemas']['CreatedQueueItemWithVariationsDTO']
		}
		CreateWatermarkTemplateRequestDTO: {
			/**
			 * @description Connected account IDs to bind this template to. These IDs map user accounts to this template at post-publish time. Use the [Get Accounts](./get-account) endpoint to look up account IDs.
			 * @example [
			 *       "507f1f77bcf86cd799439011",
			 *       "507f1f77bcf86cd799439012"
			 *     ]
			 */
			accountIds?: string[]
			/**
			 * @description Watermark opacity. opacity value must be between 0 - 1
			 * @example 0.7
			 */
			opacity?: number
			/**
			 * @description Whether padding is applied around the watermark
			 * @example true
			 */
			padding?: boolean
			/**
			 * @description Watermark position. Position can be one of the following values: top-left, top-center, top-right, left-center, center, right-center, bottom-left, bottom-center, bottom-right
			 * @example top-left
			 * @enum {string}
			 */
			position?:
				| 'top-left'
				| 'top-right'
				| 'bottom-left'
				| 'bottom-right'
				| 'center'
				| 'top-center'
				| 'bottom-center'
				| 'left-center'
				| 'right-center'
			/**
			 * @description Scale factor for watermark. scale value must be between 0 - 1
			 * @example 0.5
			 */
			scale?: number
			/**
			 * @description Name of the watermark template
			 * @example DefaultTemplate
			 */
			templateName?: string
			/**
			 * @description URL of the watermark image. Must be a PNG or JPG file, minimum 200x200 pixels, and no larger than 5 MB.
			 * @example http://example.com/watermark.png
			 */
			watermarkImageUrl?: string
		}
		CSVDefaultDTO: {
			/**
			 * @description User ID
			 * @example sdfdsfdsfEWEsdfsdsW32dd
			 */
			userId: string
		}
		CSVErrorResponseDTO: {
			/**
			 * @description Error code for CSV processing errors
			 * @example CSV_HEADERS_NOT_MATCHING
			 * @enum {string}
			 */
			code:
				| 'CSV_EMPTY_FILE'
				| 'CSV_INVALID_FORMAT'
				| 'CSV_HEADERS_NOT_MATCHING'
				| 'CSV_MISSING_HEADERS'
				| 'CSV_MISSING_REQUIRED_ROWS'
				| 'CSV_UNSUPPORTED_EXTENSION'
				| 'CSV_NO_VALID_POST'
				| 'CSV_PROCESSING_ERROR'
				| 'CSV_FILE_TOO_LARGE'
			/**
			 * @description CSV file type
			 * @example basic
			 * @enum {string}
			 */
			csvFileType?: 'basic' | 'advance'
			/**
			 * @description File type detected
			 * @example CSV
			 * @enum {string}
			 */
			fileType?: 'CSV' | 'XLSX'
			/**
			 * @description Error message describing the CSV validation error
			 * @example CSV headers are not identical to sample file.
			 */
			message: string
			/**
			 * @description Comma-separated list of missing headers from the file
			 * @example postAtSpecificTime (YYYY-MM-DD HH:mm:ss), content, link (OGmetaUrl)
			 */
			missingHeaders?: string
		}
		CSVFileRequiredBadRequestDTO: {
			/**
			 * @description Error type
			 * @example Bad Request
			 */
			error: string
			/**
			 * @description Error message
			 * @example File is required
			 */
			message: string
			/**
			 * @description Exception name
			 * @example BadRequestException
			 */
			name: string
			/**
			 * @description Options
			 * @example {}
			 */
			options?: Record<string, never>
			/**
			 * @description HTTP Status
			 * @example 400
			 */
			status: number
			/**
			 * @description Status Code
			 * @example 400
			 */
			statusCode: number
			/**
			 * @description Trace ID for debugging
			 * @example 376a2de3-a3a4-4588-a6b5-bafe828f614b
			 */
			traceId?: string
		}
		CSVImportSchema: {
			/**
			 * @description Account Ids
			 * @example [
			 *       "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
			 *     ]
			 */
			accountIds?: string[]
			/**
			 * @description Apply watermark flag
			 * @example false
			 */
			applyWatermark?: boolean
			/**
			 * @description Approver Id
			 * @example FSeSDsdfdf45Dgs4w3ssss
			 */
			approver?: string
			/**
			 * @description Channel
			 * @example oauth
			 */
			channel?: string
			/**
			 * @description Posts count
			 * @example 5
			 */
			count?: number
			/**
			 * Format: date-time
			 * @description Date Created
			 * @example 2023-08-02T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Created By Id
			 * @example SDsdfdf45Dgs4w3ssss
			 */
			createdBy?: string
			/**
			 * @description CSV file type
			 * @example basic
			 * @enum {string}
			 */
			csvFileType?: 'basic' | 'advance'
			/**
			 * @description File path
			 * @example omaDY3RbWtTP511e/social-import/d23d68c2-82c0-1db6e2.csv
			 */
			file?: string
			/**
			 * @description File Name
			 * @example sample.csv
			 */
			fileName?: string
			/**
			 * @description CSV Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			id: string
			/**
			 * @description Location Id
			 * @example iVrVJ2uoXNF0wzcBzgl5
			 */
			locationId?: string
			/**
			 * @description Media optimization flag
			 * @example true
			 */
			mediaOptimization?: boolean
			/**
			 * @description Origin Id
			 * @example FSeSDsdfdf45Dgs4w3ssss
			 */
			originId?: string
			/**
			 * @description CSV import status
			 * @example completed
			 * @enum {string}
			 */
			status?:
				| 'pending'
				| 'in_progress'
				| 'completed'
				| 'failed'
				| 'in_review'
				| 'importing'
				| 'deleted'
			/**
			 * @description Trace ID for debugging
			 * @example FSeSDsdfdf45Dgs4w3ssss
			 */
			traceId?: string
			/**
			 * Format: date-time
			 * @description Date Updated
			 * @example 2023-08-02T00:00:00.000Z
			 */
			updatedAt?: string
		}
		CSVMediaResponseSchema: {
			/**
			 * @description Alt text for accessibility. Supported on Instagram (1000), Threads (1000), Pinterest (500), Bluesky (2000), LinkedIn (4086). Limit varies by platform.
			 * @example A sunset over the ocean with silhouetted palm trees
			 */
			altText?: string
			/**
			 * @description Media Aspect Ratio
			 * @example 1.5
			 */
			aspectRatio?: number
			/**
			 * @description Audio Channel
			 * @example 1
			 */
			audioChannels?: number
			/**
			 * @description Audio Codec
			 * @example aac
			 */
			audioCodecName?: string
			/**
			 * @description Community media error. It can be one of the following errors: imageType, imageSize, videoType, videoDuration, videoSize
			 * @example imageSize
			 */
			communityError?: string
			/**
			 * @description Display Aspect Ratio
			 * @example 250 : 167
			 */
			displayAspectRatio?: string
			/**
			 * @description Media Aspect Ratio
			 * @example 60
			 */
			duration?: number
			/**
			 * @description Error
			 * @example Image is larger than 10MB
			 */
			error?: string
			/**
			 * @description Facebook media error. It can be one of the following errors: imageSize, imageType, videoDuration, videoSize
			 * @example videoDuration
			 */
			facebookError?: string
			/**
			 * @description Media format
			 * @example jpg
			 */
			format?: string
			/**
			 * @description Video Frame Rate
			 * @example 21
			 */
			frameRate?: number
			/**
			 * @description List of frames
			 * @example [
			 *       "https://storage.googleapis.com/storage-test/frame1.jpg",
			 *       "https://storage.googleapis.com/storage-test/frame2.jpg"
			 *     ]
			 */
			frames?: string[]
			/**
			 * @description GMB media error. It can be one of the following errors: imageSize, imageDimension, imageType
			 * @example imageDimension
			 */
			gmbError?: string
			/**
			 * @description Media Height
			 * @example 500
			 */
			height?: number
			/**
			 * @description Instagram media error. It can be one of the following errors: imageSize, imageType, videoType, videoDuration, videoSize, videoAspectRatio, videoWidthHeight, audioCodec, audioCodecChannels, videoCodec, videoFrameRate
			 * @example imageSize
			 */
			instagramError?: string
			/**
			 * @description Media error. It can be one of the following values: imageSize, imageWidth
			 * @example imageSize
			 */
			invalidError?: string
			/**
			 * @description LinkedIn media error. It can be one of the following errors: imageSize, imageType, videoType, videoDuration, videoSize
			 * @example imageType
			 */
			linkedinError?: string
			/**
			 * @description Pinterest media error. It can be one of the following errors: imageType, imageSize, videoType, videoDuration, videoSize, videoCodec, videoAspectRatio
			 * @example videoFrameRate
			 */
			pinterestError?: string
			/**
			 * @description Rotation
			 * @example -90
			 */
			rotation?: string
			/**
			 * @description Selected Poster
			 * @example 0
			 */
			selectedPoster?: number
			/**
			 * @description Media Size
			 * @example 18362
			 */
			size?: number
			/**
			 * @description Tikok Business media error. It can be one of the following errors: videoType, videoDuration, videoSize, videoWidthHeight, videoCodec, videoFrameRate
			 * @example videoType
			 */
			tiktokBusinessError?: string
			/**
			 * @description Tiktok media error. It can be one of the following errors: videoType, videoDuration, videoSize, videoWidthHeight, videoCodec, videoFrameRate
			 * @example videoFrameRate
			 */
			tiktokError?: string
			/**
			 * @description Media Type
			 * @example image/webp
			 */
			type?: string
			/**
			 * @description Media Url
			 * @example https://storage.googleapis.com/storage-test/omaDY3RbWtTP511e808O/media/38e53059-b92706571605.png
			 */
			url?: string
			/**
			 * @description Video Codec
			 * @example h264
			 */
			videoCodecName?: string
			/**
			 * @description Media Width
			 * @example 500
			 */
			width?: number
		}
		CSVPostSchema: {
			/**
			 * @description Account Ids
			 * @example [
			 *       "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
			 *     ]
			 */
			accountIds?: string[]
			/**
			 * @description Apply watermark flag
			 * @example false
			 */
			applyWatermark?: boolean
			/**
			 * @description CSV file type
			 * @example basic
			 * @enum {string}
			 */
			csvFileType?: 'basic' | 'advance'
			/**
			 * @description Error Description
			 * @example Invalid media format
			 */
			errorMessage?: string
			/**
			 * @description Follow-up comment to be posted immediately after the main post is published.
			 *
			 *     **Supported Platforms:** Facebook, Instagram, LinkedIn, YouTube, TikTok
			 *
			 *     **NOT Supported:** Google My Business (GMB), Pinterest
			 *
			 *     **Use Case:** Great for adding hashtags, additional context, or engagement prompts without cluttering the main post.
			 *
			 *     - Like `summary`, the follow-up comment is trimmed to the **strictest** limit among the post's platforms, not to each platform's own limit — a post that includes Bluesky (300) trims the comment to 300 everywhere. Send one request per platform to keep the full comment on each.
			 *     - TikTok: the comment is published once the video becomes publicly viewable on TikTok (typically 1-3 minutes after the post goes out), not immediately. Max 1,200 characters.
			 *     - TikTok: only public videos are supported. Set `privacyLevel` to `PUBLIC_TO_EVERYONE`; friends-only and private videos are not supported.
			 *
			 *     **Reference:** [Platform Limitations Guide](https://help.leadconnectorhq.com/support/solutions/articles/48001240003-social-planner-image-video-content-and-api-limitations)
			 * @example Initial Comment
			 */
			followUpComment?: string
			/**
			 * @description GMB Post Details
			 * @example {
			 *       "topicType": "STANDARD"
			 *     }
			 */
			gmbPostDetails?: components['schemas']['GMBPostSchema']
			/**
			 * @description OG Tag
			 * @example {
			 *       "url": "https://example.com/article",
			 *       "ogTitle": "The Impact of Social Media",
			 *       "ogDescription": "Social media as we know it has barely reached its 20th birthday"
			 *     }
			 */
			link?: components['schemas']['IOgTagsSchema']
			/**
			 * @description Media optimization flag
			 * @example true
			 */
			mediaOptimization?: boolean
			/**
			 * @description Post Media List
			 * @example [
			 *       {
			 *         "url": "https://storage.googleapis.com/storage-test/omaDY3RbWtTP511e808O/media/38e53059-b92706571605.png",
			 *         "type": "image/webp",
			 *         "size": 18362
			 *       }
			 *     ]
			 */
			medias?: components['schemas']['CSVMediaResponseSchema'][]
			/**
			 * @description Schedule date for the post in ISO format
			 * @example 2022-11-23T05:53:00.000Z
			 */
			scheduleDate?: string
			/**
			 * @description Post status
			 * @example pending
			 * @enum {string}
			 */
			status?: 'pending' | 'accepted' | 'rejected' | 'deleted'
			/**
			 * @description Post content/summary
			 * @example First post
			 */
			summary?: string
			/**
			 * @description Tiktok Post Details
			 * @example {
			 *       "privacyLevel": "PUBLIC_TO_EVERYONE",
			 *       "enableComment": true,
			 *       "enableDuet": false,
			 *       "enableStitch": false
			 *     }
			 */
			tiktokPostDetails?: components['schemas']['TiktokPostSchema']
			/**
			 * @description Post type - post, story, or reel
			 * @example post
			 * @enum {string}
			 */
			type?: 'post' | 'story' | 'reel' | 'short'
			/**
			 * Format: date-time
			 * @description Date Updated
			 * @example 2023-08-02T00:00:00.000Z
			 */
			updatedAt?: string
		}
		CsvPostStatusResponseDTO: {
			/**
			 * @description Message
			 * @example Updated Successfully
			 */
			message: string
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		CsvResponse: {
			/**
			 * @description Account Ids
			 * @example [
			 *       "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
			 *     ]
			 */
			accountIds?: string[]
			/**
			 * @description Apply watermark flag
			 * @example false
			 */
			applyWatermark?: boolean
			/**
			 * @description Approver User Id
			 * @example FSeSDsdfdf45Dgs4w3ssss
			 */
			approver?: string
			/**
			 * @description Number of posts in the CSV
			 * @example 5
			 */
			count?: number
			/**
			 * @description User Id who created the CSV import
			 * @example AccountId_SDsdfdf45Dgs4w3ssss
			 */
			createdBy?: string
			/**
			 * @description CSV file type
			 * @example basic
			 * @enum {string}
			 */
			csvFileType?: 'basic' | 'advance'
			/**
			 * @description File path of the CSV
			 * @example omaDY3RbWtTP511e/social-import/d23d68c2-82c0-1db6e2.csv
			 */
			file?: string
			/**
			 * @description Name of the CSV file
			 * @example sample.csv
			 */
			fileName?: string
			/**
			 * @description Location Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId?: string
			/**
			 * @description Media optimization flag
			 * @example true
			 */
			mediaOptimization?: boolean
			/**
			 * @description Origin Id for tracking source
			 * @example FSeSDsdfdf45Dgs4w3ssss
			 */
			originId?: string
			/**
			 * @description CSV import status
			 * @example completed
			 * @enum {string}
			 */
			status?:
				| 'pending'
				| 'in_progress'
				| 'completed'
				| 'failed'
				| 'in_review'
				| 'importing'
				| 'deleted'
			/**
			 * @description Trace ID for debugging
			 * @example FSeSDsdfdf45Dgs4w3ssss
			 */
			traceId?: string
			/**
			 * Format: date-time
			 * @description Date Updated
			 * @example 2023-08-02T00:00:00.000Z
			 */
			updatedAt?: string
		}
		CSVResponseSchema: {
			/**
			 * @description CSV Data
			 * @example {
			 *       "locationId": "ve9EPM428h8vShlRW1KT",
			 *       "fileName": "sample.csv",
			 *       "status": "completed",
			 *       "count": 5
			 *     }
			 */
			csv?: components['schemas']['CsvResponse']
		}
		DateRangeDto: {
			/**
			 * @description End date (ISO 8601 format)
			 * @example 2025-01-07T23:59:59.999Z
			 */
			endDate: string
			/**
			 * @description Start date (ISO 8601 format)
			 * @example 2025-01-01T00:00:00.000Z
			 */
			startDate: string
		}
		DateSchema: {
			/**
			 * @description Day component of the date (1-31)
			 * @example 1
			 */
			day: number
			/**
			 * @description Month component of the date (1-12)
			 * @example 1
			 */
			month: number
			/**
			 * @description Year component of the date
			 * @example 2022
			 */
			year: number
		}
		DeleteAccountResponseSchema: {
			/**
			 * @description Id
			 * @example 65fac446d599990d1313c1dd
			 */
			id?: string
			/**
			 * @description Location Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId?: string
		}
		DeleteActivePostResponseDTO: {
			/**
			 * @description Message
			 * @example Current post deleted and next post scheduled successfully
			 */
			message?: string
		}
		DeleteCsvResponseDTO: {
			/**
			 * @description Message
			 * @example Deleted CSV
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "csv": {
			 *         "locationId": "ve9EPM428h8vShlRW1KT",
			 *         "fileName": "sample.csv",
			 *         "status": "deleted",
			 *         "count": 5
			 *       }
			 *     }
			 */
			results?: components['schemas']['CSVResponseSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		DeleteLikeResponseDTO: {
			/**
			 * @description Message
			 * @example Deleted Like
			 */
			message: string
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		DeletePostCsvSchema: {
			/**
			 * @description CSV Id
			 * @example 65f92e55cc884f0d0845e447
			 */
			_id: string
			/**
			 * @description Apply watermark flag
			 * @example false
			 */
			applyWatermark?: boolean
			/**
			 * @description CSV file type
			 * @example basic
			 * @enum {string}
			 */
			csvFileType?: 'basic' | 'advance'
			/**
			 * @description Media optimization flag
			 * @example true
			 */
			mediaOptimization?: boolean
			/**
			 * @description CSV import status
			 * @example completed
			 * @enum {string}
			 */
			status?:
				| 'pending'
				| 'in_progress'
				| 'completed'
				| 'failed'
				| 'in_review'
				| 'importing'
				| 'deleted'
			/**
			 * Format: date-time
			 * @description Date Updated
			 * @example 2023-08-02T00:00:00.000Z
			 */
			updatedAt?: string
		}
		DeletePostResponseDTO: {
			/**
			 * @description Message
			 * @example Deleted CSV Post
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "postId": "65f92e55cc884f0d0845e447",
			 *       "csv": {
			 *         "_id": "65f92e55cc884f0d0845e447",
			 *         "status": "completed"
			 *       }
			 *     }
			 */
			results?: components['schemas']['DeletePostResponseSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		DeletePostResponseSchema: {
			/**
			 * @description CSV Data
			 * @example {
			 *       "_id": "65f92e55cc884f0d0845e447",
			 *       "status": "completed"
			 *     }
			 */
			csv?: components['schemas']['DeletePostCsvSchema']
			/**
			 * @description Post Id
			 * @example 65f92e55cc884f0d0845e447
			 */
			postId: string
		}
		DeletePostsDto: {
			/**
			 * @description Post identifiers to delete. Each is either a 24-char post id or a 40-char native post id.
			 * @example [
			 *       "662791ee3f216822d7da0c8c"
			 *     ]
			 */
			postIds?: string[]
		}
		DeletePostSuccessfulResponseDTO: {
			/**
			 * @description Message
			 * @example Deleted Post
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "postId": "323534534435"
			 *     }
			 */
			results?: components['schemas']['DeletePostSuccessfulResponseSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		DeletePostSuccessfulResponseSchema: {
			/**
			 * @description Platform-specific post identifier
			 * @example 323534534435
			 */
			postId?: string
		}
		DiscardEditSessionDTO: {
			/**
			 * @description If true, keeps the queue in DRAFT state after saving instead of automatically activating it. Only applicable when the queue is currently in DRAFT status.
			 * @default false
			 * @example false
			 */
			keepInDraft: boolean
			/**
			 * @description Location ID
			 * @example 609e126a1c4ae1001291e1b5
			 */
			locationId: string
			/**
			 * @description Edit session ID
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			sessionId: string
		}
		DiscardEditSessionResponseDTO: {
			/**
			 * @description Message
			 * @example Edit session discarded successfully
			 */
			message?: string
		}
		EditSessionCalendarDTO: {
			/**
			 * @description Filter by Account IDs. If not provided or empty, returns all posts.
			 * @example [
			 *       "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
			 *     ]
			 */
			accountIds?: string[]
			/**
			 * @description End Date in ISO format
			 * @example 2023-10-31T23:59:59.999Z
			 */
			endDate: string
			/**
			 * @description Location ID
			 * @example 609e126a1c4ae1001291e1b5
			 */
			locationId: string
			/**
			 * @description Edit session ID
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			sessionId: string
			/**
			 * @description Start Date in ISO format
			 * @example 2023-10-01T00:00:00.000Z
			 */
			startDate: string
		}
		EditSessionCalendarResponseDTO: {
			/**
			 * @description Message
			 * @example Edit session calendar fetched successfully
			 */
			message?: string
			/**
			 * @description List of scheduled posts for the edit session calendar view
			 * @example [
			 *       {
			 *         "_id": "60af88475f1b2c001f5d5f4b",
			 *         "order": 1000,
			 *         "variations": [
			 *           {
			 *             "_id": "60af88475f1b2c001f5d5f4c",
			 *             "content": "Check out our latest blog post! #marketing #socialmedia",
			 *             "mentions": [
			 *               {
			 *                 "platform": "instagram",
			 *                 "username": "example_user",
			 *                 "offset": 10,
			 *                 "length": 12
			 *               }
			 *             ],
			 *             "ogTags": {
			 *               "metaLink": "https://example.com",
			 *               "metaImage": "https://example.com/image.png",
			 *               "ogTitle": "Example Title"
			 *             }
			 *           }
			 *         ],
			 *         "primaryImage": "https://example.com/images/post-image.png",
			 *         "postId": "60af88475f1b2c001f5d5f4d",
			 *         "post": {
			 *           "_id": "60af88475f1b2c001f5d5f4d",
			 *           "summary": "Scheduled queue post",
			 *           "media": [],
			 *           "type": "post"
			 *         },
			 *         "errors": [],
			 *         "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *         "scheduledVariationIndex": 0,
			 *         "isSkipped": false,
			 *         "category": {
			 *           "_id": "6756f381be2553245b08d30c",
			 *           "name": "Category Name",
			 *           "primaryColor": "#FFFFFF",
			 *           "secondaryColor": "#000000",
			 *           "deleted": false,
			 *           "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *           "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *           "createdAt": "2024-12-09T13:41:21.385Z",
			 *           "updatedAt": "2024-12-09T13:41:21.385Z"
			 *         },
			 *         "timezone": "America/New_York",
			 *         "isDraft": true,
			 *         "originalItemId": "60af88475f1b2c001f5d5f4b"
			 *       }
			 *     ]
			 */
			scheduledPosts?: components['schemas']['EditSessionScheduledPostDTO'][]
			/**
			 * @description The timezone used for scheduling, e.g., "Asia/Calcutta"
			 * @example Asia/Calcutta
			 */
			timezone?: string
			/**
			 * @description Total number of scheduled posts returned
			 * @example 25
			 */
			total?: number
		}
		EditSessionScheduledPostDTO: {
			/**
			 * @description The category associated with this post
			 * @example {
			 *       "_id": "6756f381be2553245b08d30c",
			 *       "name": "Category Name",
			 *       "primaryColor": "#FFFFFF",
			 *       "secondaryColor": "#000000",
			 *       "deleted": false,
			 *       "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *       "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *       "createdAt": "2024-12-09T13:41:21.385Z",
			 *       "updatedAt": "2024-12-09T13:41:21.385Z"
			 *     }
			 */
			category?: components['schemas']['CategoryInfoDTO'] | null
			/**
			 * @description The index of the current variation being used for this post
			 * @example 0
			 */
			currentVariation?: number
			/**
			 * @description List of errors associated with the queue item. Possible values: INVALID_USER_ID, PIXABAY_MEDIA.
			 * @example [
			 *       "INVALID_USER_ID",
			 *       "PIXABAY_MEDIA"
			 *     ]
			 */
			errors?: string[]
			/**
			 * @description Indicates this is a draft item from an edit session
			 * @example true
			 */
			isDraft?: boolean
			/**
			 * @description The order of the item in the queue.
			 * @example 1000
			 */
			order?: number
			/**
			 * @description Original queue item ID if this draft was created from an existing item
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			originalItemId?: string | null
			/**
			 * @description The formatted post data.
			 * @example {
			 *       "_id": "60af88475f1b2c001f5d5f4d",
			 *       "summary": "Scheduled queue post",
			 *       "media": [],
			 *       "type": "post"
			 *     }
			 */
			post?: components['schemas']['GetPostFormattedSchema']
			/**
			 * @description The primary image URL for the post.
			 * @example https://example.com/images/post-image.png
			 */
			primaryImage?: string
			/**
			 * @description The ID of the queue this post belongs to
			 * @example 60af88475f1b2c001f5d5f4a
			 */
			queueId?: string
			/**
			 * @description The unique identifier of the queue item.
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			queueItemId?: string
			/**
			 * Format: date-time
			 * @description The date and time the post is scheduled to be published
			 * @example 2023-10-15T10:00:00.000Z
			 */
			scheduledDateTime?: string
			/**
			 * @description The timezone in which the post is scheduled
			 * @example America/New_York
			 */
			timezone?: string
			/**
			 * @description A list of content variations for the post.
			 * @example [
			 *       {
			 *         "_id": "60af88475f1b2c001f5d5f4c",
			 *         "content": "Check out our latest blog post! #marketing #socialmedia",
			 *         "mentions": [
			 *           {
			 *             "platform": "instagram",
			 *             "username": "example_user",
			 *             "offset": 10,
			 *             "length": 12
			 *           }
			 *         ],
			 *         "ogTags": {
			 *           "metaLink": "https://example.com",
			 *           "metaImage": "https://example.com/image.png",
			 *           "ogTitle": "Example Title"
			 *         }
			 *       }
			 *     ]
			 */
			variations?: components['schemas']['VariationDTO'][]
		}
		EndDateSchema: {
			/**
			 * @description End Date
			 * @example {
			 *       "year": 2024,
			 *       "month": 1,
			 *       "day": 20
			 *     }
			 */
			endDate?: components['schemas']['DateSchema']
			/**
			 * @description End Time
			 * @example {
			 *       "hours": 18,
			 *       "minutes": 0,
			 *       "seconds": 0
			 *     }
			 */
			endTime?: components['schemas']['TimeSchema']
		}
		FacebookPageSchema: {
			/**
			 * @description Page picture URL from Facebook's `picture` field; absent if Facebook did not return one.
			 * @example https://graph.facebook.com/1234567890/picture
			 */
			avatar?: string
			/**
			 * @description Facebook page identifier
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			id?: string
			/**
			 * @description True when this page's ID is already among the location's connected Facebook accounts — computed by this API, not returned by Facebook.
			 * @example true
			 */
			isConnected?: boolean
			/**
			 * @description True when the authenticated user has the `CREATE_CONTENT` task permission on this page. Only present when this list was served from the background-fetched page cache rather than fetched live; absent otherwise.
			 * @example true
			 */
			isCreatorTask?: boolean
			/**
			 * @description Facebook's `is_owned` flag — true when the authenticated user is the Business Manager owner of this page, as opposed to only having a task-based role on it.
			 * @example true
			 */
			isOwned?: boolean
			/**
			 * @description Name of the Facebook page
			 * @example FB Page
			 */
			name?: string
		}
		FacebookPostSchema: {
			/**
			 * @description Facebook background preset ID for text-only feed posts. **Facebook `post` only** — not `story` or `reel`. Ignored when media is attached; `metaLink` is omitted on publish.
			 *
			 *     **Validations** — request returns `400` if violated:
			 *     - Must be a valid preset ID from the [Facebook text background preset reference](https://help.leadconnectorhq.com/support/solutions/articles/155000008005-facebook-text-background-posts-preset-reference). Empty strings, whitespace-only values, and `null` are rejected.
			 *     - When set, `summary` must be 130 characters or fewer.
			 * @example 303063890126415
			 */
			textFormatPresetId?: string
			/**
			 * @description Facebook post format type.
			 *
			 *     **Available Types:**
			 *     - `post` - Standard feed post (images, videos, text)
			 *     - `story` - 24-hour temporary story
			 *     - `reel` - Short-form vertical video
			 *
			 *     **Restrictions:**
			 *     - Reels: Require exactly 1 video, not supported on Groups
			 *     - Stories: Captions not supported
			 * @example post
			 * @enum {string}
			 */
			type: 'post' | 'story' | 'reel'
		}
		FetchAvailableCategoriesResponseDTO: {
			/**
			 * @description List of categories with queue status
			 * @example [
			 *       {
			 *         "_id": "6756f381be2553245b08d30c",
			 *         "name": "Category Name",
			 *         "primaryColor": "#FFFFFF",
			 *         "secondaryColor": "#000000",
			 *         "deleted": false,
			 *         "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *         "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *         "createdAt": "2024-12-09T13:41:21.385Z",
			 *         "updatedAt": "2024-12-09T13:41:21.385Z",
			 *         "publishedPostsCount": 80,
			 *         "status": "in_queue",
			 *         "queueDetails": {
			 *           "queueId": "67fc07c6d7657c9aee764762",
			 *           "prioritizeNewContent": false,
			 *           "enableFuturePosts": true
			 *         }
			 *       }
			 *     ]
			 */
			categories?: components['schemas']['AvailableCategoryDTO'][]
			/**
			 * @description Message
			 * @example Available categories fetched successfully
			 */
			message?: string
			/**
			 * @description Pagination metadata
			 * @example {
			 *       "count": "100"
			 *     }
			 */
			meta?: components['schemas']['MetaDTO']
		}
		FetchCalendarListResponseDTO: {
			/**
			 * @description Message
			 * @example Calendar list fetched successfully
			 */
			message?: string
			/**
			 * @description List of scheduled posts for the calendar view
			 * @example [
			 *       {
			 *         "_id": "60af88475f1b2c001f5d5f4b",
			 *         "order": 1000,
			 *         "variations": [
			 *           {
			 *             "_id": "60af88475f1b2c001f5d5f4c",
			 *             "content": "Check out our latest blog post! #marketing #socialmedia",
			 *             "mentions": [
			 *               {
			 *                 "platform": "instagram",
			 *                 "username": "example_user",
			 *                 "offset": 10,
			 *                 "length": 12
			 *               }
			 *             ],
			 *             "ogTags": {
			 *               "metaLink": "https://example.com",
			 *               "metaImage": "https://example.com/image.png",
			 *               "ogTitle": "Example Title"
			 *             }
			 *           }
			 *         ],
			 *         "primaryImage": "https://example.com/images/post-image.png",
			 *         "postId": "60af88475f1b2c001f5d5f4d",
			 *         "post": {
			 *           "_id": "60af88475f1b2c001f5d5f4d",
			 *           "summary": "Scheduled queue post",
			 *           "media": [],
			 *           "type": "post"
			 *         },
			 *         "errors": [],
			 *         "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *         "scheduledVariationIndex": 0,
			 *         "isSkipped": false,
			 *         "category": {
			 *           "_id": "6756f381be2553245b08d30c",
			 *           "name": "Category Name",
			 *           "primaryColor": "#FFFFFF",
			 *           "secondaryColor": "#000000",
			 *           "deleted": false,
			 *           "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *           "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *           "createdAt": "2024-12-09T13:41:21.385Z",
			 *           "updatedAt": "2024-12-09T13:41:21.385Z"
			 *         },
			 *         "timezone": "America/New_York"
			 *       }
			 *     ]
			 */
			scheduledPosts?: components['schemas']['ScheduledPostDTO'][]
			/**
			 * @description The timezone used for scheduling, e.g., "Asia/Calcutta"
			 * @example Asia/Calcutta
			 */
			timezone?: string
			/**
			 * @description Total number of scheduled posts returned
			 * @example 25
			 */
			total?: number
		}
		FetchCategoryQueuesDTO: {
			/**
			 * @description Maximum number of items to return
			 * @example 10
			 */
			limit?: number
			/**
			 * @description Location ID
			 * @example 609e126a1c4ae1001291e1b5
			 */
			locationId: string
			/**
			 * @description Number of items to skip
			 * @example 0
			 */
			skip?: number
		}
		FetchCategoryQueuesResponseDTO: {
			/**
			 * @description Message
			 * @example Queues fetched successfully
			 */
			message?: string
			/**
			 * @description Pagination metadata
			 * @example {
			 *       "count": "100"
			 *     }
			 */
			meta?: components['schemas']['MetaDTO']
			/**
			 * @description List of category queues with their associated categories
			 * @example [
			 *       {
			 *         "_id": "60af88475f1b2c001f5d5f4b",
			 *         "locationId": "location-123",
			 *         "categoryId": "6756f381be2553245b08d30c",
			 *         "timeSlots": [
			 *           {
			 *             "_id": "65f1a4e1b1d7f0b8d5a7d6a5",
			 *             "dayOfWeek": 1,
			 *             "time": "10:00"
			 *           }
			 *         ],
			 *         "enableFuturePosts": false,
			 *         "prioritizeNewContent": false,
			 *         "status": "active",
			 *         "startDate": "2023-01-01T12:00:00Z",
			 *         "totalPosts": 10,
			 *         "lastScheduledTime": "2023-01-01T12:00:00Z",
			 *         "createdBy": "user-123",
			 *         "createdAt": "2023-01-01T00:00:00Z",
			 *         "updatedAt": "2023-01-01T00:00:00Z",
			 *         "category": {
			 *           "_id": "6756f381be2553245b08d30c",
			 *           "name": "Category Name",
			 *           "primaryColor": "#FFFFFF",
			 *           "secondaryColor": "#000000",
			 *           "deleted": false,
			 *           "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *           "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *           "createdAt": "2024-12-09T13:41:21.385Z",
			 *           "updatedAt": "2024-12-09T13:41:21.385Z"
			 *         }
			 *       }
			 *     ]
			 */
			queues?: components['schemas']['CategoryQueueWithCategoryDTO'][]
		}
		FetchQueueByIdResponseDTO: {
			/**
			 * @description Message
			 * @example Queue fetched successfully
			 */
			message?: string
			/**
			 * @description The fetched queue along with its category metadata.
			 * @example {
			 *       "_id": "60af88475f1b2c001f5d5f4b",
			 *       "locationId": "location-123",
			 *       "categoryId": "6756f381be2553245b08d30c",
			 *       "timeSlots": [
			 *         {
			 *           "_id": "65f1a4e1b1d7f0b8d5a7d6a5",
			 *           "dayOfWeek": 1,
			 *           "time": "10:00"
			 *         }
			 *       ],
			 *       "enableFuturePosts": false,
			 *       "prioritizeNewContent": false,
			 *       "status": "active",
			 *       "startDate": "2023-01-01T12:00:00Z",
			 *       "totalPosts": 10,
			 *       "lastScheduledTime": "2023-01-01T12:00:00Z",
			 *       "createdBy": "user-123",
			 *       "createdAt": "2023-01-01T00:00:00Z",
			 *       "updatedAt": "2023-01-01T00:00:00Z",
			 *       "category": {
			 *         "_id": "6756f381be2553245b08d30c",
			 *         "name": "Category Name",
			 *         "primaryColor": "#FFFFFF",
			 *         "secondaryColor": "#000000",
			 *         "deleted": false,
			 *         "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *         "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *         "createdAt": "2024-12-09T13:41:21.385Z",
			 *         "updatedAt": "2024-12-09T13:41:21.385Z"
			 *       }
			 *     }
			 */
			queue?: components['schemas']['CategoryQueueWithCategoryDTO']
		}
		FetchQueueItemsDTO: {
			/**
			 * @description To return only queue items with errors
			 * @example true
			 */
			errorFilter?: boolean
			/**
			 * @description Item ID to center the response around. When provided, the response will position this item in the center with items above and below based on limit. The skip parameter is ignored when itemId is provided.
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			itemId?: string
			/**
			 * @description Maximum number of items to return
			 * @example 10
			 */
			limit?: number
			/**
			 * @description Location ID
			 * @example 609e126a1c4ae1001291e1b5
			 */
			locationId: string
			/**
			 * @description Edit session ID
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			sessionId?: string
			/**
			 * @description Number of items to skip
			 * @example 0
			 */
			skip?: number
		}
		FetchQueueItemsMetaDTO: {
			/**
			 * @description Total count of items
			 * @example 100
			 */
			count?: string
			/**
			 * @description Maximum number of items returned
			 * @example 10
			 */
			limit?: number
			/**
			 * @description Number of items skipped (offset from start)
			 * @example 0
			 */
			skip?: number
		}
		FetchQueueItemsResponseDTO: {
			/**
			 * @description List of queue items
			 * @example [
			 *       {
			 *         "_id": "60af88475f1b2c001f5d5f4b",
			 *         "order": 1000,
			 *         "variations": [
			 *           {
			 *             "_id": "60af88475f1b2c001f5d5f4c",
			 *             "content": "Check out our latest blog post! #marketing #socialmedia",
			 *             "mentions": [
			 *               {
			 *                 "platform": "instagram",
			 *                 "username": "example_user",
			 *                 "offset": 10,
			 *                 "length": 12
			 *               }
			 *             ],
			 *             "ogTags": {
			 *               "metaLink": "https://example.com",
			 *               "metaImage": "https://example.com/image.png",
			 *               "ogTitle": "Example Title"
			 *             }
			 *           }
			 *         ],
			 *         "primaryImage": "https://example.com/images/post-image.png",
			 *         "postId": "60af88475f1b2c001f5d5f4d",
			 *         "post": {
			 *           "_id": "60af88475f1b2c001f5d5f4d",
			 *           "summary": "Scheduled queue post",
			 *           "media": [],
			 *           "type": "post"
			 *         },
			 *         "errors": [],
			 *         "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *         "scheduledVariationIndex": 0,
			 *         "isSkipped": false
			 *       }
			 *     ]
			 */
			items?: components['schemas']['QueueItemDTO'][]
			/**
			 * @description Message
			 * @example Queue items fetched successfully
			 */
			message?: string
			/**
			 * @description Pagination metadata
			 * @example {
			 *       "count": "100",
			 *       "skip": 0,
			 *       "limit": 10
			 *     }
			 */
			meta?: components['schemas']['FetchQueueItemsMetaDTO']
		}
		FetchSlotsDTO: {
			/**
			 * @description Number of items to return
			 * @default 20
			 * @example 20
			 */
			limit: number
			/**
			 * @description The location ID
			 * @example abc123
			 */
			locationId: string
			/**
			 * @description Session ID for edit mode. If not provided, calculates slots for live items.
			 * @example 507f1f77bcf86cd799439011
			 */
			sessionId?: string
			/**
			 * @description Number of items to skip
			 * @default 0
			 * @example 0
			 */
			skip: number
		}
		FetchSlotsResponseDTO: {
			/**
			 * @description Number of items returned
			 * @example 20
			 */
			limit?: number
			/**
			 * @description Message
			 * @example Slots fetched successfully
			 */
			message?: string
			/**
			 * @description Number of items skipped
			 * @example 0
			 */
			skip?: number
			/**
			 * @description Slot information for items in the requested range
			 * @example [
			 *       {
			 *         "itemId": "60af88475f1b2c001f5d5f4b",
			 *         "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *         "isSkipped": false,
			 *         "order": 18000
			 *       }
			 *     ]
			 */
			slots?: components['schemas']['UpdatedSlotInfoDTO'][]
			/**
			 * @description Timezone used for slot calculations
			 * @example America/New_York
			 */
			timezone?: string
			/**
			 * @description Total number of items in the queue
			 * @example 100
			 */
			total?: number
		}
		FormatedApprovalDetails: {
			/**
			 * @description Current approval status of the post.
			 *
			 *     **Available Values:**
			 *     - `pending` - Awaiting approver review
			 *     - `approved` - Approved and ready for publishing
			 *     - `rejected` - Rejected by approver (needs revision)
			 *     - `not_required` - No approval workflow needed
			 * @example pending
			 * @enum {string}
			 */
			approvalStatus?:
				| 'pending'
				| 'approved'
				| 'rejected'
				| 'not_required'
			/**
			 * @description User ID of the designated approver.
			 *
			 *     **Note:** The approver will receive a notification when a post is submitted for review.
			 * @example iVrVJ2uoXNF0wzcBzgl5
			 */
			approver?: string
			/**
			 * @description Note from the approver to the post creator with feedback or approval comments.
			 * @example Approved! Great content. Consider adding more hashtags for visibility.
			 */
			approverNote?: string
			/**
			 * @description Approver User Details
			 * @example {
			 *       "id": "6284c43d519161e96cc09c13",
			 *       "title": "Mr",
			 *       "firstName": "Harry",
			 *       "lastName": "Spencer",
			 *       "email": "abc@xyc.com"
			 *     }
			 */
			approverUser?: components['schemas']['PostUserSchema']
			/**
			 * @description Note from the post creator to the approver explaining the post or requesting specific feedback.
			 * @example Please review the messaging for our Q4 campaign launch. Let me know if the CTA needs adjustment.
			 */
			requesterNote?: string
		}
		GeneralSuccessResponseDTO: {
			/**
			 * @description Message
			 * @example The queue item has been successfully deleted.
			 */
			message?: string
			/**
			 * @description Number of unique posts that had their slots changed
			 * @example 5
			 */
			totalPostsChanged?: number
			/**
			 * @description Updated slot information for items affected by the operation
			 * @example [
			 *       {
			 *         "itemId": "60af88475f1b2c001f5d5f4b",
			 *         "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *         "isSkipped": false,
			 *         "order": 18000
			 *       }
			 *     ]
			 */
			updatedSlots?: components['schemas']['UpdatedSlotInfoDTO'][]
		}
		GetAccountSchema: {
			/**
			 * @description Whether the connection is active. Unlike isExpired, this is the raw flag and does not fold in token expiry
			 * @example true
			 */
			active?: boolean
			/**
			 * @description Which service the account was connected through
			 * @example social_media_posting
			 * @enum {string}
			 */
			connectionSource?: 'integration' | 'social_media_posting'
			/**
			 * @description Token expiration date and time
			 * @example 2024-03-11T19:29:59.785Z
			 */
			expire?: string
			/**
			 * @description Always true. Social Planner has no per-page setting to suppress direct-message sync, so this is a constant Integrations asked us to send rather than a field read off the account. Consumed by Integrations when mapping these accounts onto their own connected-page shape
			 * @example true
			 */
			facebookIgnoreMessages?: boolean
			/**
			 * @description Unique identifier for the connected account
			 * @example aF3KhyL8JIuBwzK3m7Ly_Lx1EI6YIgQYMQi0ytFXv_12554616564525983496
			 */
			id?: string
			/**
			 * @description Indicates if the account token has expired
			 * @example false
			 */
			isExpired?: boolean
			/**
			 * @description Sub-account this connected account belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId?: string
			/**
			 * @description Additional metadata for the account
			 * @example {
			 *       "hasGoogleUpdated": true,
			 *       "canDelete": true
			 *     }
			 */
			meta?: Record<string, never>
			/**
			 * @description Display name of the account
			 * @example Sample Account
			 */
			name?: string
			/**
			 * @description OAuth provider account identifier
			 * @example aF3KhyL8JIuBwzK3m7Ly
			 */
			oauthId?: string
			/**
			 * @description platform must be one of the following values: google, facebook, instagram, linkedin, tiktok
			 * @example google
			 */
			platform?: string
			/**
			 * @description Profile identifier from the social media platform
			 * @example aF3KhyL8JIuBwzK3m7Ly
			 */
			profileId?: string
			/**
			 * @description Type of account (e.g., location, page, profile)
			 * @example location
			 */
			type?: string
		}
		GetAnalyticsBodyDTOV2: {
			/**
			 * @description Current date range for analytics. If not provided, defaults to the last 7 days (excluding today) with comparison to the previous 7 days.
			 * @example {
			 *       "startDate": "2025-01-01T00:00:00.000Z",
			 *       "endDate": "2025-01-07T23:59:59.999Z"
			 *     }
			 */
			currentRange?: components['schemas']['DateRangeDto']
			/**
			 * @description Array of social media platforms to filter analytics by. If not provided, all platforms will be included.
			 * @example [
			 *       "facebook",
			 *       "instagram",
			 *       "linkedin",
			 *       "google",
			 *       "pinterest",
			 *       "youtube",
			 *       "tiktok"
			 *     ]
			 */
			platforms?: (
				| 'facebook'
				| 'instagram'
				| 'linkedin'
				| 'google'
				| 'pinterest'
				| 'youtube'
				| 'tiktok'
			)[]
			/**
			 * @description Comparison date range. If not provided, no comparison will be made.
			 * @example {
			 *       "startDate": "2024-12-25T00:00:00.000Z",
			 *       "endDate": "2024-12-31T23:59:59.999Z"
			 *     }
			 */
			prevRange?: components['schemas']['DateRangeDto']
			/**
			 * @description Array of connected social media account IDs to fetch analytics for. Limited to 100 accounts maximum.
			 * @example [
			 *       "6673d4f770801753dcafd7b8_SovchenxzWl9R3OFPgsj_9285776684082983366"
			 *     ]
			 */
			profileIds?: string[]
		}
		GetBlueskyAccountsResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Bluesky Account
			 */
			message: string
			/**
			 * @description The Bluesky profile available to connect.
			 * @example {
			 *       "profile": [
			 *         {
			 *           "id": "did:plc:abc123",
			 *           "name": "John Doe",
			 *           "avatar": "https://example.com/avatar.jpg",
			 *           "handle": "handle.bsky.social",
			 *           "displayName": "John Doe",
			 *           "isConnected": false
			 *         }
			 *       ]
			 *     }
			 */
			results?: components['schemas']['GetBlueskyAccountsSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetBlueskyAccountsSchema: {
			/**
			 * @description Bluesky Profile Details
			 * @example [
			 *       {
			 *         "id": "did:plc:abc123",
			 *         "name": "John Doe",
			 *         "avatar": "https://example.com/avatar.jpg",
			 *         "handle": "handle.bsky.social",
			 *         "displayName": "John Doe",
			 *         "isConnected": false
			 *       }
			 *     ]
			 */
			profile?: components['schemas']['BlueskyProfileSchema'][]
		}
		GetByIdResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Category
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "category": {
			 *         "_id": "6284c43d519161e96cc09c13",
			 *         "name": "Primary",
			 *         "primaryColor": "#FFFFFF",
			 *         "secondaryColor": "#FFFFFF",
			 *         "locationId": "Lx1EI6YIgQYMQi0ytFXv",
			 *         "deleted": false,
			 *         "createdAt": "2023-08-02T00:00:00.000Z",
			 *         "updatedAt": "2023-08-02T00:00:00.000Z"
			 *       }
			 *     }
			 */
			results?: components['schemas']['GetCategorySchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetByIdResponseSchema: {
			/**
			 * @description ID
			 * @example Lx1EI6YIgQYMQi0ytFXv
			 */
			_id?: string
			/**
			 * Format: date-time
			 * @description Date when the category was created
			 * @example 2023-08-02T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Created By User
			 * @example Lx1EI6YIgQYMQi0ytFXv
			 */
			createdBy?: string
			/**
			 * @description Deleted Value
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Location ID
			 * @example Lx1EI6YIgQYMQi0ytFXv
			 */
			locationId?: string
			/**
			 * @description Message
			 * @example Category not found
			 */
			message?: string
			/**
			 * @description Category Name
			 * @example Primary
			 */
			name?: string
			/**
			 * @description Color For Category
			 * @example #32a852
			 */
			primaryColor?: string
			/**
			 * @description Secondary Color
			 * @example #32a852
			 */
			secondaryColor?: string
			/**
			 * Format: date-time
			 * @description Date when the category was last updated
			 * @example 2023-08-02T00:00:00.000Z
			 */
			updatedAt?: string
		}
		GetByLocationIdResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Categories by Location ID
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "count": 3,
			 *       "categories": [
			 *         {
			 *           "_id": "6284c43d519161e96cc09c13",
			 *           "name": "Primary",
			 *           "primaryColor": "#FFFFFF",
			 *           "secondaryColor": "#FFFFFF",
			 *           "locationId": "Lx1EI6YIgQYMQi0ytFXv",
			 *           "deleted": false,
			 *           "createdAt": "2023-08-02T00:00:00.000Z",
			 *           "updatedAt": "2023-08-02T00:00:00.000Z"
			 *         }
			 *       ]
			 *     }
			 */
			results?: components['schemas']['GetByLocationIdResponseSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetByLocationIdResponseSchema: {
			/**
			 * @description Meta Data
			 * @example [
			 *       {
			 *         "_id": "6284c43d519161e96cc09c13",
			 *         "name": "Primary",
			 *         "primaryColor": "#FFFFFF",
			 *         "secondaryColor": "#FFFFFF",
			 *         "locationId": "Lx1EI6YIgQYMQi0ytFXv",
			 *         "deleted": false,
			 *         "createdAt": "2023-08-02T00:00:00.000Z",
			 *         "updatedAt": "2023-08-02T00:00:00.000Z"
			 *       }
			 *     ]
			 */
			categories: components['schemas']['CategorySchema'][]
			/**
			 * @description Count
			 * @example 3
			 */
			count: number
		}
		GetCategorySchema: {
			/**
			 * @description Category Schema
			 * @example {
			 *       "_id": "6284c43d519161e96cc09c13",
			 *       "name": "Primary",
			 *       "primaryColor": "#FFFFFF",
			 *       "secondaryColor": "#FFFFFF",
			 *       "locationId": "Lx1EI6YIgQYMQi0ytFXv",
			 *       "deleted": false,
			 *       "createdAt": "2023-08-02T00:00:00.000Z",
			 *       "updatedAt": "2023-08-02T00:00:00.000Z"
			 *     }
			 */
			category?: components['schemas']['GetByIdResponseSchema']
		}
		GetCommunityUsersResponseDTO: {
			/**
			 * @description Pagination metadata. `nextPage` is `null` on the last page.
			 * @example {
			 *       "currentPage": 1,
			 *       "nextPage": 2,
			 *       "prevPage": null,
			 *       "total": 10
			 *     }
			 */
			meta?: components['schemas']['PaginationMeta']
			/**
			 * @description Community members who can be selected to post as
			 * @example [
			 *       {
			 *         "contactId": "YBjxnYiXJKmoyV7WDjjG",
			 *         "fullName": "Jane Cooper",
			 *         "role": "admin",
			 *         "status": "Active"
			 *       }
			 *     ]
			 */
			users: components['schemas']['CommunityMemberDTO'][]
		}
		GetCommunityUsersSuccessfulResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Community Members
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "users": [
			 *         {
			 *           "contactId": "YBjxnYiXJKmoyV7WDjjG",
			 *           "fullName": "Jane Cooper",
			 *           "avatar": "https://storage.googleapis.com/revex-communities/avatars/jane.png",
			 *           "role": "admin",
			 *           "status": "Active"
			 *         }
			 *       ],
			 *       "meta": {
			 *         "currentPage": 1,
			 *         "nextPage": null,
			 *         "prevPage": null,
			 *         "total": 1
			 *       }
			 *     }
			 */
			results?: components['schemas']['GetCommunityUsersResponseDTO']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetCsvPostResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched CSV Post
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "csv": {
			 *         "id": "ve9EPM428h8vShlRW1KT",
			 *         "locationId": "iVrVJ2uoXNF0wzcBzgl5",
			 *         "fileName": "sample.csv",
			 *         "status": "completed",
			 *         "count": 5
			 *       },
			 *       "count": 6,
			 *       "posts": [
			 *         {
			 *           "accountIds": [
			 *             "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
			 *           ],
			 *           "summary": "First post",
			 *           "type": "post"
			 *         }
			 *       ]
			 *     }
			 */
			results?: components['schemas']['GetCsvPostResponseSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetCsvPostResponseSchema: {
			/**
			 * @description Total count of posts in CSV
			 * @example 6
			 */
			count?: number
			/**
			 * @description CSV Data
			 * @example {
			 *       "id": "ve9EPM428h8vShlRW1KT",
			 *       "locationId": "iVrVJ2uoXNF0wzcBzgl5",
			 *       "fileName": "sample.csv",
			 *       "status": "completed",
			 *       "count": 5
			 *     }
			 */
			csv?: components['schemas']['CSVImportSchema']
			/**
			 * @description CSV Posts
			 * @example [
			 *       {
			 *         "accountIds": [
			 *           "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
			 *         ],
			 *         "summary": "First post",
			 *         "type": "post"
			 *       }
			 *     ]
			 */
			posts?: components['schemas']['CSVPostSchema'][]
		}
		GetFacebookAccountsResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Facebook Account
			 */
			message: string
			/**
			 * @description The Facebook Pages available to connect. See `GetFacebookAccountsSchema` for the full field breakdown.
			 * @example {
			 *       "pages": [
			 *         {
			 *           "id": "u37swmmLbA02zgqKPpxITe2",
			 *           "name": "FB Page",
			 *           "isOwned": true,
			 *           "isConnected": false
			 *         }
			 *       ]
			 *     }
			 */
			results?: components['schemas']['GetFacebookAccountsSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Whether the page lookup completed without an upstream API error
			 * @example true
			 */
			success: boolean
		}
		GetFacebookAccountsSchema: {
			/**
			 * @description Populated only when `success` is false — a generic, retry-safe error summary (never the raw upstream Facebook error). `code` is always `FACEBOOK_API_ERROR`.
			 * @example {
			 *       "message": "Failed to get facebook accounts. Please try again later.",
			 *       "code": "FACEBOOK_API_ERROR"
			 *     }
			 */
			error?: Record<string, never>
			/**
			 * @description Facebook Pages the authenticated user manages and either owns or can post to (`CREATE_CONTENT` task). Always an array — empty when the user has no eligible pages, or when the lookup failed (see `success`/`error` below). Optionally filtered by the `search` query parameter on the request.
			 * @example [
			 *       {
			 *         "id": "u37swmmLbA02zgqKPpxITe2",
			 *         "name": "FB Page",
			 *         "avatar": "https://graph.facebook.com/1234567890/picture",
			 *         "isOwned": true,
			 *         "isConnected": false
			 *       }
			 *     ]
			 */
			pages?: components['schemas']['FacebookPageSchema'][]
			/**
			 * @description False when the Facebook Graph API call failed; omitted entirely on a successful call. The response envelope's top-level `success` is also set to false in that case.
			 * @example false
			 */
			success?: boolean
		}
		GetGoogleLocationAccountSchema: {
			/**
			 * @description Always null. Present only when the Business Profile lookup failed (see `success`/`error` below); kept so the response shape stays consistent for callers even on failure.
			 * @example null
			 */
			account?: Record<string, never> | null
			/**
			 * @description 24-character hex identifier of the OAuth connection record this poll is for. Only present when this response came from the "get locations by request id" flow; echoes the `accountId` delivered by Start OAuth.
			 * @example 65f2d989a4f2f1e5322c3856
			 */
			accountId?: string
			/**
			 * @description Populated only when `success` is false — a generic, retry-safe error summary (never the raw upstream Google error). `code` is always `GOOGLE_API_ERROR`.
			 * @example {
			 *       "message": "Failed to get google locations. Please try again later.",
			 *       "code": "GOOGLE_API_ERROR"
			 *     }
			 */
			error?: Record<string, never>
			/**
			 * @description Every Business Profile location the authenticated Google user can manage, each paired with the account that owns it. Always an array — empty when the user has no locations, or when the lookup failed (see `success`/`error` below). Pick one entry and send its `location`/`account` pair as the Attach Account (Step 3) request body.
			 * @example [
			 *       {
			 *         "location": {
			 *           "name": "locations/17909648580344584627",
			 *           "title": "Location Title",
			 *           "maxLocation": false,
			 *           "isVerified": true,
			 *           "isConnected": false
			 *         },
			 *         "account": {
			 *           "name": "accounts/114659701071209971352",
			 *           "accountName": "Account Name Test",
			 *           "type": "PERSONAL",
			 *           "verificationState": "UNVERIFIED",
			 *           "vettedState": "NOT_VETTED"
			 *         }
			 *       }
			 *     ]
			 */
			locations?: components['schemas']['GetGoogleLocationSchema'][]
			/**
			 * @description Only present when this response came from the "get locations by request id" polling flow (not the direct Get Accounts call). One entry per previously-connected location that needed re-authentication during the OAuth callback: `isConnected: true` if this login restored access automatically, or `error`/`helpMessage`/`helpUrl` if the user still lacks permission to that location and must pick a different one. Each entry also carries the location's native Google `originId`, which this shared reconnect schema does not list; note `error` is set as the literal boolean `true` on this platform, not a message string.
			 * @example [
			 *       {
			 *         "_id": "65f2d989a4f2f1e5322c3856",
			 *         "id": "65f2d989a4f2f1e5322c3856_65f2d989a4f2f1e5322c3856",
			 *         "isConnected": true
			 *       }
			 *     ]
			 */
			reconnectDetails?: string[]
			/**
			 * @description False when the Google Business Profile lookup failed; omitted entirely on a successful call. The response envelope's top-level `success` is also set to false in that case.
			 * @example false
			 */
			success?: boolean
		}
		GetGoogleLocationResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Google Business Account
			 */
			message: string
			/**
			 * @description The Business Profile locations available to connect, plus reconnect/error context when applicable. See `GetGoogleLocationAccountSchema` for the full field breakdown.
			 * @example {
			 *       "locations": [
			 *         {
			 *           "location": {
			 *             "name": "locations/17909648580344584627",
			 *             "title": "Location Title"
			 *           },
			 *           "account": {
			 *             "name": "accounts/114659701071209971352",
			 *             "accountName": "Account Name Test"
			 *           }
			 *         }
			 *       ]
			 *     }
			 */
			results?: components['schemas']['GetGoogleLocationAccountSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Whether the location lookup completed without an upstream API error
			 * @example true
			 */
			success: boolean
		}
		GetGoogleLocationSchema: {
			/**
			 * @description The Business Profile account that owns the location above, paired with it for this entry.
			 * @example {
			 *       "name": "accounts/114659701071209971352",
			 *       "accountName": "Account Name Test",
			 *       "type": "PERSONAL",
			 *       "verificationState": "UNVERIFIED",
			 *       "vettedState": "NOT_VETTED"
			 *     }
			 */
			account?: components['schemas']['GoogleAccountsSchema']
			/**
			 * @description The Business Profile location for this entry in the `locations` array.
			 * @example {
			 *       "name": "locations/17909648580344584627",
			 *       "storeCode": "STORE-001",
			 *       "title": "Location Title",
			 *       "maxLocation": false,
			 *       "isVerified": true,
			 *       "isConnected": false
			 *     }
			 */
			location?: components['schemas']['GoogleLocationSchema']
		}
		GetGroupSchema: {
			/**
			 * @description Array of account IDs belonging to this group
			 * @example [
			 *       "6494063f4260855c1c5776b5_mhoUgTPkz19vjF5Qu7Av_2774080328752823730"
			 *     ]
			 */
			accountIds: string[]
			/**
			 * @description Group Id
			 * @example 6284c43d519161e96cc09c13
			 */
			id: string
			/**
			 * @description name of group
			 * @example Primary
			 */
			name: string
		}
		GetInstagramAccountsResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Instagram Account
			 */
			message: string
			/**
			 * @description The Instagram Professional accounts available to connect, plus reconnect/error context when applicable. See `GetInstagramAccountsSchema` for the full field breakdown.
			 * @example {
			 *       "accounts": [
			 *         {
			 *           "id": "idu37swmmLbA02zgqKPpxITe2",
			 *           "name": "Insta account",
			 *           "avatar": "avau37swmmLbA02zgqKPpxITe2",
			 *           "pageId": "pidu37swmmLbA02zgqKPpxITe2",
			 *           "isConnected": true
			 *         }
			 *       ]
			 *     }
			 */
			results?: components['schemas']['GetInstagramAccountsSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Whether the account lookup completed without an upstream API error
			 * @example true
			 */
			success: boolean
		}
		GetInstagramAccountsSchema: {
			/**
			 * @description 24-character hex identifier of the OAuth connection record this poll is for. Only present when this response came from the "get accounts by request id" flow; echoes the `accountId` delivered by Start OAuth. Null if that flow itself failed.
			 * @example instagram_account_123
			 */
			accountId?: string | null
			/**
			 * @description Instagram Professional (Business/Creator) accounts the authenticated user can post to. Always an array — empty when the user has no eligible accounts, or when the lookup failed (see `success`/`error` below). Optionally filtered by the `search` query parameter on the request.
			 * @example [
			 *       {
			 *         "id": "idu37swmmLbA02zgqKPpxITe2",
			 *         "name": "Insta account",
			 *         "avatar": "avau37swmmLbA02zgqKPpxITe2",
			 *         "pageId": "pidu37swmmLbA02zgqKPpxITe2",
			 *         "isConnected": true
			 *       }
			 *     ]
			 */
			accounts?: components['schemas']['InstagramAccountSchema'][]
			/**
			 * @description Populated only when `success` is false — a generic, retry-safe error summary (never the raw upstream error). `code` is always `INSTAGRAM_API_ERROR`.
			 * @example {
			 *       "message": "Failed to get accounts. Please try again later.",
			 *       "code": "INSTAGRAM_API_ERROR"
			 *     }
			 */
			error?: Record<string, never>
			/**
			 * @description Only present when this response came from the "get accounts by request id" polling flow (not the direct Get Accounts call). One entry per previously-connected Instagram account that needed re-authentication during the OAuth callback: `isConnected: true` if this login restored access automatically, or `error`/`helpMessage`/`helpUrl` if the account is still not linked to a Page the user manages (or, for direct Instagram login, no longer owned by the user). Each entry also carries the account's native `originId`, which this shared reconnect schema does not list; note `error` is set as the literal boolean `true` on this platform, not a message string.
			 * @example [
			 *       {
			 *         "_id": "65f2d989a4f2f1e5322c3856",
			 *         "id": "65f2d989a4f2f1e5322c3856_instagram_account_123",
			 *         "isConnected": true
			 *       }
			 *     ]
			 */
			reconnectDetails?: string[]
			/**
			 * @description False when the Instagram/Facebook Graph API call failed; omitted entirely on a successful call. The response envelope's top-level `success` is also set to false in that case.
			 * @example false
			 */
			success?: boolean
		}
		GetLatestTrendsDto: {
			/**
			 * Format: date-time
			 * @description When the newest list in the response was scanned (with `date`, the latest scan on or before that day). Null when no list has a scan.
			 * @example 2026-01-15T12:00:00.000Z
			 */
			createdAt: string | null
			/**
			 * @description One list per source and chart.
			 * @example [
			 *       {
			 *         "name": "google_trends_search_24h",
			 *         "trends": [
			 *           {
			 *             "title": "world cup draw",
			 *             "rank": 1
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			lists: components['schemas']['TrendListDto'][]
			/**
			 * @description Region the lists are for; null for worldwide.
			 * @example anz
			 * @enum {string|null}
			 */
			region:
				| 'us'
				| 'ca'
				| 'uk-ie'
				| 'anz'
				| 'latam'
				| 'europe'
				| 'asia-me'
				| 'africa'
				| null
		}
		GetLatestTrendsResponseDTO: {
			/**
			 * @description Message
			 * @example Latest trends fetched successfully
			 */
			message: string
			/**
			 * @description Latest trends results
			 * @example {
			 *       "createdAt": "2026-01-15T12:00:00.000Z",
			 *       "region": "anz",
			 *       "lists": [
			 *         {
			 *           "name": "google_trends_search_24h",
			 *           "trends": [
			 *             {
			 *               "title": "world cup draw",
			 *               "rank": 1
			 *             }
			 *           ]
			 *         }
			 *       ]
			 *     }
			 */
			results: components['schemas']['GetLatestTrendsDto']
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetLinkedInAccountSchema: {
			/**
			 * @description Local OAuth record ID for the connection that was just completed or reconnected. Only populated by the request-id polling endpoint (GET /oauth/linkedin/accounts), never by the Get Accounts step.
			 * @example 65f2d989a4f2f1e5322c3856
			 */
			accountId?: string
			/**
			 * @description LinkedIn Pages the authenticated user administers. Always an array — empty when the user has no admin-level page access.
			 * @example [
			 *       {
			 *         "id": "80847980",
			 *         "name": "Sample Name",
			 *         "avatar": "https://media.licdn.com/dms/image/sample-page-logo.jpg",
			 *         "urn": "urn:li:organization:80847980",
			 *         "isConnected": true
			 *       }
			 *     ]
			 */
			pages?: components['schemas']['LinkedInPageSchema'][]
			/**
			 * @description The authenticated LinkedIn member. Always a single-element array — LinkedIn OAuth authenticates exactly one member per connection, and there is no way to list other members.
			 * @example [
			 *       {
			 *         "id": "78945612",
			 *         "name": "Profile Name",
			 *         "avatar": "https://media.licdn.com/dms/image/sample-member-photo.jpg",
			 *         "urn": "urn:li:person:78945612",
			 *         "isConnected": true
			 *       }
			 *     ]
			 */
			profile?: components['schemas']['LinkedInProfileSchema'][]
			/**
			 * @description Only populated when this schema is returned by the request-id polling endpoint (GET /oauth/linkedin/accounts) during a reconnect, never by the Get Accounts step. Lists the location's previously-connected pages/profiles: an entry with isConnected: true was reactivated under the freshly-authenticated user's token, while an entry carrying error/helpMessage belongs to a different LinkedIn user and still needs its original owner to reconnect.
			 * @example [
			 *       {
			 *         "_id": "65f2d989a4f2f1e5322c3856",
			 *         "id": "65f2d989a4f2f1e5322c3856_65f2d989a4f2f1e5322c3856",
			 *         "error": "Token expired",
			 *         "helpMessage": "Reconnect this account to continue publishing."
			 *       }
			 *     ]
			 */
			reconnectDetails?: string[]
		}
		GetLinkedInAccountsResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched LinkedIn Account
			 */
			message: string
			/**
			 * @description LinkedIn pages and member profile available to connect for this OAuth account.
			 * @example {
			 *       "pages": [
			 *         {
			 *           "id": "80847980",
			 *           "name": "Sample Name",
			 *           "avatar": "https://media.licdn.com/dms/image/sample-page-logo.jpg",
			 *           "urn": "urn:li:organization:80847980",
			 *           "isConnected": true
			 *         }
			 *       ],
			 *       "profile": [
			 *         {
			 *           "id": "78945612",
			 *           "name": "Profile Name",
			 *           "avatar": "https://media.licdn.com/dms/image/sample-member-photo.jpg",
			 *           "urn": "urn:li:person:78945612",
			 *           "isConnected": true
			 *         }
			 *       ]
			 *     }
			 */
			results?: components['schemas']['GetLinkedInAccountSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetModifiedPayloadFormattedSchema: {
			/**
			 * @description Unique identifier of the post
			 * @example 61bb16833b3f2791f9715be2
			 */
			_id?: string
			/**
			 * @description Account Id
			 * @example w37swmmLbA02zgqKPpxITe
			 */
			accountId?: string
			/**
			 * @description Account Ids
			 * @example [
			 *       "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
			 *     ]
			 */
			accountIds?: string[]
			/**
			 * @description Bluesky Post Details
			 * @example {
			 *       "content": "Check out our latest post!"
			 *     }
			 */
			blueskyPostDetails?: components['schemas']['BlueskyPostSchema']
			/**
			 * @description Community Post Details
			 * @example {
			 *       "title": "Welcome to our community!",
			 *       "notifyAllGroupMembers": false,
			 *       "postAsUser": {
			 *         "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496": {
			 *           "id": "YBjxnYiXJKmoyV7WDjjG",
			 *           "name": "Jane Cooper"
			 *         }
			 *       }
			 *     }
			 */
			communityPostDetails?: components['schemas']['CommunityPostSchema']
			/**
			 * Format: date-time
			 * @description Date when the post was created
			 * @example 2023-08-02T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description User ID who created the post
			 * @example Lx1EI6YIgQYMQi0ytFXv
			 */
			createdBy?: string
			/**
			 * Format: date-time
			 * @description Display date for the post
			 * @example 2023-08-02T00:00:00.000Z
			 */
			displayDate?: string
			/**
			 * @description Error
			 * @example Failed due to auth token
			 */
			error: string
			/**
			 * @description Facebook Post Details
			 * @example {
			 *       "type": "feed"
			 *     }
			 */
			facebookPostDetails?: components['schemas']['FacebookPostSchema']
			/**
			 * @description GMB Post Details
			 * @example {
			 *       "gmbEventType": "STANDARD",
			 *       "actionType": "BOOK"
			 *     }
			 */
			gmbPostDetails?: components['schemas']['GMBPostSchema']
			/**
			 * @description Aggregated engagement metrics for the published post. Populated asynchronously by the insights sync workers for supported platforms (Facebook, Instagram, LinkedIn, YouTube). Absent on posts that have not been synced yet or on platforms where insights are not supported.
			 * @example {
			 *       "like": 12,
			 *       "share": 3,
			 *       "comment": 5
			 *     }
			 */
			insights?: components['schemas']['PostInsightsSchema']
			/**
			 * @description Instagram Post Details
			 * @example {
			 *       "type": "feed",
			 *       "share_to_feed": true
			 *     }
			 */
			instagramPostDetails?: components['schemas']['InstagramPostSchema']
			/**
			 * @description Linkedin Post Details
			 * @example {
			 *       "visibility": "PUBLIC"
			 *     }
			 */
			linkedinPostDetails?: components['schemas']['LinkedinPostSchema']
			/**
			 * @description Location Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Post Media Data
			 *      The limitations of media as per the platforms is provided through the reference link in API description
			 * @example [
			 *       {
			 *         "url": "https://example.com/image.jpg",
			 *         "type": "image/jpeg",
			 *         "caption": "Sample caption"
			 *       }
			 *     ]
			 */
			media?: components['schemas']['PostMediaSchema'][]
			/**
			 * @description Pass this parameter to optimize the image media
			 * @example true
			 */
			mediaOptimization?: boolean
			/**
			 * @description Og Tags Meta Data
			 * @example {
			 *       "metaImage": "https://example.com/image.jpg",
			 *       "metaLink": "https://www.yahoo.com/",
			 *       "ogTitle": "Page Title",
			 *       "ogDescription": "Page Description"
			 *     }
			 */
			ogTagsDetails?: components['schemas']['OgTagsSchema']
			/**
			 * @description Pinterest Post Details
			 * @example {
			 *       "boardId": "123456789",
			 *       "title": "Pin Title"
			 *     }
			 */
			pinterestPostDetails?: components['schemas']['PinterestPostSchema']
			/**
			 * @description Post Approval Details
			 * @example {
			 *       "approver": "iVrVJ2uoXNF0wzcBzgl5",
			 *       "approvalStatus": "approved"
			 *     }
			 */
			postApprovalDetails?: components['schemas']['FormatedApprovalDetails']
			/**
			 * @description Platform-specific post identifier
			 * @example 323534534435
			 */
			postId?: string
			/**
			 * @description Direct link to view the published post on the native platform. Populated once the post is published on a platform that returns a permalink; `null` for posts that are not yet published (draft, scheduled, failed) or on platforms that do not return a link.
			 * @example https://www.facebook.com/12345/posts/67890
			 */
			previewLink?: string
			/**
			 * @description Date when the post was published
			 * @example 2021-06-22T05:32:49.463Z
			 */
			publishedAt?: string
			/**
			 * @description source must be one of the following values: composer, recurring, csv
			 * @example composer
			 * @enum {string}
			 */
			source?:
				| 'composer'
				| 'csv'
				| 'recurring'
				| 'review'
				| 'rss'
				| 'template-library'
				| 'category-queue'
				| 'native'
			/**
			 * @description Status must be one of the following values: in_progress, draft, failed, published, scheduled, in_review, notification_sent, pending, deleted
			 * @example published
			 * @enum {string}
			 */
			status?:
				| 'in_progress'
				| 'draft'
				| 'failed'
				| 'published'
				| 'scheduled'
				| 'in_review'
				| 'notification_sent'
				| 'pending'
				| 'deleted'
			/**
			 * @description Content text of the post
			 * @example Sample Summary
			 */
			summary?: string
			/**
			 * @description Tag Ids
			 * @example [
			 *       "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
			 *     ]
			 */
			tags?: string[]
			/**
			 * @description Post-level cover image (thumbnail) URL.
			 *
			 *     For posts that contain a video, this is the resolved cover image used for the first video in `media[]`. It is set automatically from the `thumbnail` provided on the first video media item at create/edit time, or auto-generated from the video when one is not supplied. Per-item thumbnails inside `media[]` are not retained on the response — the primary cover image lives on this field.
			 * @example https://storage.googleapis.com/test/test/media/test.jpeg
			 */
			thumbnail?: string
			/**
			 * @description Tiktok Post Details
			 * @example {
			 *       "privacyLevel": "PUBLIC_TO_EVERYONE",
			 *       "enableComment": true
			 *     }
			 */
			tiktokPostDetails?: components['schemas']['TiktokPostSchema']
			/**
			 * @description Post Type must be one of the following values: post, story, reel, short
			 * @example post
			 * @enum {string}
			 */
			type: 'post' | 'story' | 'reel' | 'short'
			/**
			 * Format: date-time
			 * @description Date when the post was last updated
			 * @example 2023-08-02T00:00:00.000Z
			 */
			updatedAt?: string
			/**
			 * @description User
			 * @example {
			 *       "id": "6284c43d519161e96cc09c13",
			 *       "firstName": "Harry",
			 *       "lastName": "Spencer",
			 *       "email": "abc@xyc.com"
			 *     }
			 */
			user?: components['schemas']['PostUserSchema']
			/**
			 * @description Youtube Post Details
			 * @example {
			 *       "title": "Video Title",
			 *       "privacyStatus": "public"
			 *     }
			 */
			youtubePostDetails?: components['schemas']['YoutubePostSchema']
		}
		GetPinterestAccountResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Pinterest Account
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "profile": [
			 *         {
			 *           "id": "pinterest_account_123",
			 *           "name": "Pinterest account",
			 *           "username": "sample_user",
			 *           "avatar": "https://example.com/avatar.jpg",
			 *           "isConnected": true,
			 *           "type": "PINNER"
			 *         }
			 *       ],
			 *       "reconnectDetails": [],
			 *       "accountId": "pinterest_account_123"
			 *     }
			 */
			results?: components['schemas']['GetPinterestAccountSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetPinterestAccountSchema: {
			/**
			 * @description Account ID
			 * @example pinterest_account_123
			 */
			accountId?: string
			/**
			 * @description Pinterest Profile Details
			 * @example [
			 *       {
			 *         "id": "pinterest_account_123",
			 *         "name": "Pinterest account",
			 *         "username": "sample_user",
			 *         "avatar": "https://example.com/avatar.jpg",
			 *         "isConnected": true,
			 *         "type": "PINNER"
			 *       }
			 *     ]
			 */
			profile?: components['schemas']['PinterestProfileSchema'][]
			/**
			 * @description Reconnect Account Details
			 * @example [
			 *       {
			 *         "_id": "65f2d989a4f2f1e5322c3856",
			 *         "id": "65f2d989a4f2f1e5322c3856_pinterest_account_123",
			 *         "error": "Token expired",
			 *         "helpMessage": "Reconnect this account to continue publishing."
			 *       }
			 *     ]
			 */
			reconnectDetails?: string[]
		}
		GetPostFormattedSchema: {
			/**
			 * @description Unique identifier of the post
			 * @example 61bb16833b3f2791f9715be2
			 */
			_id?: string
			/**
			 * @description Account Id
			 * @example w37swmmLbA02zgqKPpxITe
			 */
			accountId?: string
			/**
			 * @description Account Ids
			 * @example [
			 *       "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
			 *     ]
			 */
			accountIds?: string[]
			/**
			 * @description Bluesky Post Details
			 * @example {
			 *       "content": "Check out our latest post!"
			 *     }
			 */
			blueskyPostDetails?: components['schemas']['BlueskyPostSchema']
			/**
			 * @description Community Post Details
			 * @example {
			 *       "title": "Welcome to our community!",
			 *       "notifyAllGroupMembers": false,
			 *       "postAsUser": {
			 *         "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496": {
			 *           "id": "YBjxnYiXJKmoyV7WDjjG",
			 *           "name": "Jane Cooper"
			 *         }
			 *       }
			 *     }
			 */
			communityPostDetails?: components['schemas']['CommunityPostSchema']
			/**
			 * Format: date-time
			 * @description Date when the post was created
			 * @example 2023-08-02T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description User ID who created the post
			 * @example Lx1EI6YIgQYMQi0ytFXv
			 */
			createdBy?: string
			/**
			 * Format: date-time
			 * @description Display date for the post
			 * @example 2023-08-02T00:00:00.000Z
			 */
			displayDate?: string
			/**
			 * @description Error
			 * @example Failed due to auth token
			 */
			error: string
			/**
			 * @description Facebook Post Details
			 * @example {
			 *       "type": "feed"
			 *     }
			 */
			facebookPostDetails?: components['schemas']['FacebookPostSchema']
			/**
			 * @description GMB Post Details
			 * @example {
			 *       "gmbEventType": "STANDARD",
			 *       "actionType": "BOOK"
			 *     }
			 */
			gmbPostDetails?: components['schemas']['GMBPostSchema']
			/**
			 * @description Aggregated engagement metrics for the published post. Populated asynchronously by the insights sync workers for supported platforms (Facebook, Instagram, LinkedIn, YouTube). Absent on posts that have not been synced yet or on platforms where insights are not supported.
			 * @example {
			 *       "like": 12,
			 *       "share": 3,
			 *       "comment": 5
			 *     }
			 */
			insights?: components['schemas']['PostInsightsSchema']
			/**
			 * @description Instagram Post Details
			 * @example {
			 *       "type": "feed",
			 *       "share_to_feed": true
			 *     }
			 */
			instagramPostDetails?: components['schemas']['InstagramPostSchema']
			/**
			 * @description Linkedin Post Details
			 * @example {
			 *       "visibility": "PUBLIC"
			 *     }
			 */
			linkedinPostDetails?: components['schemas']['LinkedinPostSchema']
			/**
			 * @description Location Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Post Media Data
			 *      The limitations of media as per the platforms is provided through the reference link in API description
			 * @example [
			 *       {
			 *         "url": "https://example.com/image.jpg",
			 *         "type": "image/jpeg",
			 *         "caption": "Sample caption"
			 *       }
			 *     ]
			 */
			media?: components['schemas']['PostMediaSchema'][]
			/**
			 * @description Pass this parameter to optimize the image media
			 * @example true
			 */
			mediaOptimization?: boolean
			/**
			 * @description Og Tags Meta Data
			 * @example {
			 *       "metaImage": "https://example.com/image.jpg",
			 *       "metaLink": "https://www.yahoo.com/",
			 *       "ogTitle": "Page Title",
			 *       "ogDescription": "Page Description"
			 *     }
			 */
			ogTagsDetails?: components['schemas']['OgTagsSchema']
			/**
			 * @description Pinterest Post Details
			 * @example {
			 *       "boardId": "123456789",
			 *       "title": "Pin Title"
			 *     }
			 */
			pinterestPostDetails?: components['schemas']['PinterestPostSchema']
			/**
			 * @description platform must be one of the following values: google, facebook, instagram, linkedin, twitter, tiktok
			 * @example google
			 */
			platform?: string
			/**
			 * @description Post Approval Details
			 * @example {
			 *       "approver": "iVrVJ2uoXNF0wzcBzgl5",
			 *       "approvalStatus": "approved"
			 *     }
			 */
			postApprovalDetails?: components['schemas']['FormatedApprovalDetails']
			/**
			 * @description Platform-specific post identifier
			 * @example 323534534435
			 */
			postId?: string
			/**
			 * @description Direct link to view the published post on the native platform. Populated once the post is published on a platform that returns a permalink; `null` for posts that are not yet published (draft, scheduled, failed) or on platforms that do not return a link.
			 * @example https://www.facebook.com/12345/posts/67890
			 */
			previewLink?: string
			/**
			 * @description Date when the post was published
			 * @example 2021-06-22T05:32:49.463Z
			 */
			publishedAt?: string
			/**
			 * @description source must be one of the following values: composer, recurring, csv
			 * @example composer
			 * @enum {string}
			 */
			source?:
				| 'composer'
				| 'csv'
				| 'recurring'
				| 'review'
				| 'rss'
				| 'template-library'
				| 'category-queue'
				| 'native'
			/**
			 * @description Status must be one of the following values: in_progress, draft, failed, published, scheduled, in_review, notification_sent, pending, deleted
			 * @example published
			 * @enum {string}
			 */
			status?:
				| 'in_progress'
				| 'draft'
				| 'failed'
				| 'published'
				| 'scheduled'
				| 'in_review'
				| 'notification_sent'
				| 'pending'
				| 'deleted'
			/**
			 * @description Content text of the post
			 * @example Sample Summary
			 */
			summary?: string
			/**
			 * @description Tag Ids
			 * @example [
			 *       "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
			 *     ]
			 */
			tags?: string[]
			/**
			 * @description Post-level cover image (thumbnail) URL.
			 *
			 *     For posts that contain a video, this is the resolved cover image used for the first video in `media[]`. It is set automatically from the `thumbnail` provided on the first video media item at create/edit time, or auto-generated from the video when one is not supplied. Per-item thumbnails inside `media[]` are not retained on the response — the primary cover image lives on this field.
			 * @example https://storage.googleapis.com/test/test/media/test.jpeg
			 */
			thumbnail?: string
			/**
			 * @description Tiktok Post Details
			 * @example {
			 *       "privacyLevel": "PUBLIC_TO_EVERYONE",
			 *       "enableComment": true
			 *     }
			 */
			tiktokPostDetails?: components['schemas']['TiktokPostSchema']
			/**
			 * @description Post Type must be one of the following values: post, story, reel, short
			 * @example post
			 * @enum {string}
			 */
			type: 'post' | 'story' | 'reel' | 'short'
			/**
			 * Format: date-time
			 * @description Date when the post was last updated
			 * @example 2023-08-02T00:00:00.000Z
			 */
			updatedAt?: string
			/**
			 * @description User
			 * @example {
			 *       "id": "6284c43d519161e96cc09c13",
			 *       "firstName": "Harry",
			 *       "lastName": "Spencer",
			 *       "email": "abc@xyc.com"
			 *     }
			 */
			user?: components['schemas']['PostUserSchema']
			/**
			 * @description Youtube Post Details
			 * @example {
			 *       "title": "Video Title",
			 *       "privacyStatus": "public"
			 *     }
			 */
			youtubePostDetails?: components['schemas']['YoutubePostSchema']
		}
		GetPostSuccessfulResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Post
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "post": {
			 *         "_id": "61bb16833b3f2791f9715be2",
			 *         "locationId": "ve9EPM428h8vShlRW1KT",
			 *         "status": "published",
			 *         "insights": {
			 *           "like": 0,
			 *           "share": 0,
			 *           "comment": 0
			 *         }
			 *       }
			 *     }
			 */
			results?: components['schemas']['GetPostSuccessfulResponseSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetPostSuccessfulResponseSchema: {
			/**
			 * @description Post Data
			 * @example {
			 *       "_id": "61bb16833b3f2791f9715be2",
			 *       "locationId": "ve9EPM428h8vShlRW1KT",
			 *       "platform": "google",
			 *       "summary": "Sample Summary",
			 *       "status": "published"
			 *     }
			 */
			post?: components['schemas']['GetPostFormattedSchema']
		}
		GetTagsByIdResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Tags by Tag IDs
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "tags": [
			 *         {
			 *           "tag": "Primary Tag",
			 *           "locationId": "Lx1EI6YIgQYMQi0ytFXv",
			 *           "_id": "Lx1EI6YIgQYMQi0ytFXv",
			 *           "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
			 *           "deleted": false,
			 *           "createdAt": "2023-08-02T00:00:00.000Z",
			 *           "updatedAt": "2023-08-02T00:00:00.000Z"
			 *         }
			 *       ],
			 *       "count": 3
			 *     }
			 */
			results?: components['schemas']['GetTagsByIdResponseSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetTagsByIdResponseSchema: {
			/**
			 * @description Count
			 * @example 3
			 */
			count?: number
			/**
			 * @description Social Media Tag Data
			 * @example [
			 *       {
			 *         "tag": "Primary Tag",
			 *         "locationId": "Lx1EI6YIgQYMQi0ytFXv",
			 *         "_id": "Lx1EI6YIgQYMQi0ytFXv",
			 *         "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
			 *         "deleted": false,
			 *         "createdAt": "2023-08-02T00:00:00.000Z",
			 *         "updatedAt": "2023-08-02T00:00:00.000Z"
			 *       }
			 *     ]
			 */
			tags: components['schemas']['SocialMediaTagSchema'][]
		}
		GetTagsByLocationIdResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Tags by Location ID
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "tags": [
			 *         {
			 *           "tag": "Primary Tag",
			 *           "locationId": "Lx1EI6YIgQYMQi0ytFXv",
			 *           "_id": "Lx1EI6YIgQYMQi0ytFXv",
			 *           "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
			 *           "deleted": false,
			 *           "createdAt": "2023-08-02T00:00:00.000Z",
			 *           "updatedAt": "2023-08-02T00:00:00.000Z"
			 *         }
			 *       ],
			 *       "count": 3
			 *     }
			 */
			results?: components['schemas']['GetTagsByLocationIdResponseSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetTagsByLocationIdResponseSchema: {
			/**
			 * @description Count
			 * @example 3
			 */
			count?: number
			/**
			 * @description Tags Data
			 * @example [
			 *       {
			 *         "tag": "Primary Tag",
			 *         "locationId": "Lx1EI6YIgQYMQi0ytFXv",
			 *         "_id": "Lx1EI6YIgQYMQi0ytFXv",
			 *         "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
			 *         "deleted": false,
			 *         "createdAt": "2023-08-02T00:00:00.000Z",
			 *         "updatedAt": "2023-08-02T00:00:00.000Z"
			 *       }
			 *     ]
			 */
			tags?: components['schemas']['SocialMediaTagSchema'][]
		}
		GetThreadsAccountsResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Threads Account
			 */
			message: string
			/**
			 * @description The Threads profile available to connect.
			 * @example {
			 *       "profile": [
			 *         {
			 *           "id": "u37swmmLbA02zgqKPpxITe2",
			 *           "name": "John Doe",
			 *           "avatar": "https://example.com/avatar.jpg",
			 *           "username": "johndoe",
			 *           "isConnected": false
			 *         }
			 *       ]
			 *     }
			 */
			results?: components['schemas']['GetThreadsAccountsSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetThreadsAccountsSchema: {
			/**
			 * @description Threads Profile Details
			 * @example [
			 *       {
			 *         "id": "u37swmmLbA02zgqKPpxITe2",
			 *         "name": "John Doe",
			 *         "avatar": "https://example.com/avatar.jpg",
			 *         "username": "johndoe",
			 *         "isConnected": false
			 *       }
			 *     ]
			 */
			profile?: components['schemas']['ThreadsProfileSchema'][]
		}
		GetTiktokBusinessAccountResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Tiktok Business Account
			 */
			message: string
			/**
			 * @description The TikTok account available to connect for this OAuth account. Used for both the tiktok and tiktok-business platforms — both route through the same TikTok Business API lookup.
			 * @example {
			 *       "profile": [
			 *         {
			 *           "id": "7401982639320318982",
			 *           "name": "Account Name",
			 *           "username": "user_name",
			 *           "avatar": "https://p16-sign-va.tiktokcdn.com/sample-avatar.jpeg",
			 *           "verified": true,
			 *           "isConnected": true,
			 *           "type": "business",
			 *           "isBusinessAccount": true
			 *         }
			 *       ]
			 *     }
			 */
			results?: components['schemas']['GetTiktokBusinessAccountSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetTiktokBusinessAccountSchema: {
			/**
			 * @description The TikTok account available to connect. A single-element array — TikTok OAuth authenticates exactly one account per connection, whether it is a personal creator account (tiktok) or a Business Center account (tiktok-business). Empty array when the profile could not be fetched.
			 * @example [
			 *       {
			 *         "id": "7401982639320318982",
			 *         "name": "Account Name",
			 *         "username": "user_name",
			 *         "avatar": "https://p16-sign-va.tiktokcdn.com/sample-avatar.jpeg",
			 *         "verified": true,
			 *         "isConnected": true,
			 *         "type": "business",
			 *         "isBusinessAccount": true
			 *       }
			 *     ]
			 */
			profile?: components['schemas']['TiktokProfileSchema'][]
		}
		GetUploadStatusResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched CSV Upload Status
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "csvs": [
			 *         {
			 *           "id": "ve9EPM428h8vShlRW1KT",
			 *           "locationId": "iVrVJ2uoXNF0wzcBzgl5",
			 *           "fileName": "sample.csv",
			 *           "status": "completed",
			 *           "count": 5
			 *         }
			 *       ],
			 *       "count": 6
			 *     }
			 */
			results?: components['schemas']['GetUploadStatusResponseSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetUploadStatusResponseSchema: {
			/**
			 * @description Total count of CSV records
			 * @example 6
			 */
			count: number
			/**
			 * @description CSV Data
			 * @example [
			 *       {
			 *         "id": "ve9EPM428h8vShlRW1KT",
			 *         "locationId": "iVrVJ2uoXNF0wzcBzgl5",
			 *         "fileName": "sample.csv",
			 *         "status": "completed",
			 *         "count": 5
			 *       }
			 *     ]
			 */
			csvs: components['schemas']['CSVImportSchema'][]
		}
		GetYoutubeAccountResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Youtube Account
			 */
			message: string
			/**
			 * @description The YouTube channels available to connect.
			 * @example {
			 *       "profile": [
			 *         {
			 *           "id": "UC_x5XG1OV2P6uZZ5FSM9Ttw",
			 *           "name": "Account Name",
			 *           "username": "@username",
			 *           "avatar": "https://yt3.ggpht.com/sample-channel-avatar=s240-c-k-c0x00ffffff-no-rj",
			 *           "verified": true,
			 *           "isConnected": true,
			 *           "type": "profile"
			 *         }
			 *       ]
			 *     }
			 */
			results?: components['schemas']['GetYoutubeAccountSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		GetYoutubeAccountSchema: {
			/**
			 * @description Only present in the Attach Account (POST) response. Unique identifier of the connected account record, generated when the channel is first attached. Use it as accountId in later calls such as Update Account Meta.
			 * @example 65f2d989a4f2f1e5322c3856
			 */
			_id?: string
			/**
			 * @description Local OAuth record ID for the connection that was just completed or reconnected. Only populated by the request-id polling endpoint, not by the Get Accounts step.
			 * @example w37swmmLbA02zgqKPpxITe
			 */
			accountId?: string
			/**
			 * @description Only present in the Attach Account (POST) response. True while the account is connected and its token is valid; false once it needs to be reconnected.
			 * @example true
			 */
			active?: boolean
			/**
			 * @description Only present in the Attach Account (POST) response. Avatar image URL, copied from the Attach Account request body.
			 * @example https://yt3.ggpht.com/sample-channel-avatar=s240-c-k-c0x00ffffff-no-rj
			 */
			avatar?: string
			/**
			 * Format: date-time
			 * @description Only present in the Attach Account (POST) response. Timestamp the account was first attached.
			 * @example 2024-03-14T11:03:37.015Z
			 */
			createdAt?: string
			/**
			 * @description Only present in the Attach Account (POST) response. True once the account has been soft-deleted (disconnected); deleted accounts are excluded from Get Accounts results.
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Only present in the Attach Account (POST) response. Location the account is connected to.
			 * @example w37swmmLbA02zgqKPpxITe2
			 */
			locationId?: string
			/**
			 * @description Only present in the Attach Account (POST) response. YouTube-specific metadata; today this is always { verified, username } copied from the Attach Account request body.
			 * @example {
			 *       "verified": true,
			 *       "username": "@username"
			 *     }
			 */
			meta?: Record<string, never>
			/**
			 * @description Only present in the Attach Account (POST) response. Display name of the channel, copied from the Attach Account request body.
			 * @example Account Name
			 */
			name?: string
			/**
			 * @description Only present in the Attach Account (POST) response. ID of the YouTube OAuth record (the stored token pair) this account authenticates through.
			 * @example 65f2d989a4f2f1e5322c3850
			 */
			oAuthId?: string
			/**
			 * @description Only present in the Attach Account (POST) response. Composite legacy key built as {oAuthId}_{locationId}_{originId}_{type}, kept for backward compatibility with integrations that stored this format before _id was used as the account reference.
			 * @example 65f2d989a4f2f1e5322c3850_w37swmmLbA02zgqKPpxITe2_UC_x5XG1OV2P6uZZ5FSM9Ttw_profile
			 */
			oldId?: string
			/**
			 * @description Only present in the Attach Account (POST) response. YouTube channel ID this account represents — the same value sent as originId in the Attach Account request.
			 * @example UC_x5XG1OV2P6uZZ5FSM9Ttw
			 */
			originId?: string
			/**
			 * @description Only present in the Attach Account (POST) response. Always 'youtube' for a YouTube connected account.
			 * @example youtube
			 * @enum {string}
			 */
			platform?:
				| 'google'
				| 'facebook'
				| 'instagram'
				| 'threads'
				| 'bluesky'
				| 'linkedin'
				| 'twitter'
				| 'tiktok'
				| 'youtube'
				| 'pinterest'
				| 'community'
			/**
			 * @description YouTube channel profile details for the connected accounts
			 * @example [
			 *       {
			 *         "id": "UC_x5XG1OV2P6uZZ5FSM9Ttw",
			 *         "name": "Account Name",
			 *         "username": "@username",
			 *         "avatar": "https://yt3.ggpht.com/sample-channel-avatar=s240-c-k-c0x00ffffff-no-rj",
			 *         "verified": true,
			 *         "isConnected": true,
			 *         "type": "profile"
			 *       }
			 *     ]
			 */
			profile?: components['schemas']['YoutubeProfileSchema'][]
			/**
			 * @description Only meaningful during a reconnect (query param reconnect=true on the request-id polling call) — always empty on a plain new connect. Lists the location's previously-connected YouTube accounts under this OAuth: an entry with isConnected: true was reactivated because it belongs to the same channel owner who just re-authenticated, while an entry carrying error/helpMessage is owned by a different YouTube account and still needs its original owner to reconnect.
			 * @example [
			 *       {
			 *         "_id": "65f2d989a4f2f1e5322c3856",
			 *         "id": "65f2d989a4f2f1e5322c3856_65f2d989a4f2f1e5322c3856_65f2d989a4f2f1e5322c3856",
			 *         "error": "Token expired",
			 *         "helpMessage": "Reconnect this account to continue publishing."
			 *       }
			 *     ]
			 */
			reconnectDetails?: string[]
			/**
			 * @description Only present in the Attach Account (POST) response. Always 'profile' — YouTube only supports connecting a channel as a personal profile account.
			 * @example profile
			 * @enum {string}
			 */
			type?: 'page' | 'group' | 'profile' | 'location' | 'business'
			/**
			 * Format: date-time
			 * @description Only present in the Attach Account (POST) response. Timestamp of the most recent update to this record.
			 * @example 2024-03-14T11:03:37.015Z
			 */
			updatedAt?: string
		}
		GMBPostSchema: {
			/**
			 * @description Call-to-action button type for the post.
			 *
			 *     **Available Actions:**
			 *     - `none` - No action button
			 *     - `order` - Order online
			 *     - `book` - Book appointment
			 *     - `shop` - Shop now
			 *     - `learn_more` - Learn more
			 *     - `call` - Call now (no URL required)
			 *     - `sign_up` - Sign up
			 *
			 *     **Note:** All actions except `none` and `call` require a `url`.
			 * @example book
			 * @enum {string}
			 */
			actionType?:
				| 'none'
				| 'order'
				| 'book'
				| 'shop'
				| 'learn_more'
				| 'call'
				| 'sign_up'
			/**
			 * @description Promotional coupon code. Required for OFFER posts.
			 * @example SAVE50
			 */
			couponCode?: string
			/**
			 * @description End date and time for EVENT or OFFER posts.
			 *
			 *     **Required:** When `gmbEventType` is `EVENT` or `OFFER`.
			 *     **Validation:** Must be after `startDate`.
			 *
			 *     **Structure:**
			 *     - `endDate`: { year, month, day }
			 *     - `endTime`: { hours, minutes, seconds }
			 * @example {
			 *       "endDate": {
			 *         "year": 2024,
			 *         "month": 1,
			 *         "day": 20
			 *       },
			 *       "endTime": {
			 *         "hours": 18,
			 *         "minutes": 0,
			 *         "seconds": 0
			 *       }
			 *     }
			 */
			endDate?: components['schemas']['EndDateSchema']
			/**
			 * @description Google My Business post type.
			 *
			 *     **Available Types:**
			 *     - `STANDARD` - Regular update post (What's New)
			 *     - `EVENT` - Event announcement with dates and title
			 *     - `OFFER` - Promotional offer with coupon and redemption details
			 *
			 *     **Required fields by type:**
			 *     - STANDARD: None additional
			 *     - EVENT: `title`, `startDate`, `endDate`
			 *     - OFFER: `offerTitle`, `startDate`, `endDate`, `termsConditions`, `couponCode`, `redeemOnlineUrl`
			 * @example STANDARD
			 * @enum {string}
			 */
			gmbEventType: 'STANDARD' | 'EVENT' | 'OFFER'
			/**
			 * @description Offer title. Required when `gmbEventType` is `OFFER`.
			 * @example 50% Off All Products
			 */
			offerTitle?: string
			/**
			 * @description URL where customers can redeem the offer online. Required for OFFER posts.
			 * @example https://yoursite.com/redeem-offer
			 */
			redeemOnlineUrl?: string
			/**
			 * @description Start date and time for EVENT or OFFER posts.
			 *
			 *     **Required:** When `gmbEventType` is `EVENT` or `OFFER`.
			 *
			 *     **Structure:**
			 *     - `startDate`: { year, month, day }
			 *     - `startTime`: { hours, minutes, seconds }
			 * @example {
			 *       "startDate": {
			 *         "year": 2024,
			 *         "month": 1,
			 *         "day": 15
			 *       },
			 *       "startTime": {
			 *         "hours": 10,
			 *         "minutes": 0,
			 *         "seconds": 0
			 *       }
			 *     }
			 */
			startDate?: components['schemas']['StartDateSchema']
			/**
			 * @description URL to terms and conditions page. Required for OFFER posts.
			 * @example https://yoursite.com/terms-and-conditions
			 */
			termsConditions?: string
			/**
			 * @description Event title. Required when `gmbEventType` is `EVENT`.
			 *
			 *     **Max length:** 58 characters
			 * @example Summer Sale Event 2024
			 */
			title?: string
			/**
			 * @description Call-to-action URL. Required when `actionType` is set (except `none` and `call`).
			 *
			 *     **Required for:** STANDARD and EVENT posts with actionType other than `none` or `call`.
			 * @example https://yoursite.com/book-now
			 */
			url?: string
		}
		GoogleAccountsSchema: {
			/**
			 * @description Display name of the Google Business account
			 * @example Account Name Test
			 */
			accountName?: string
			/**
			 * @description Business Profile account resource name, in the form `accounts/{accountId}`. Returned as-is from Google's Accounts API alongside each location; pass it back as `account.name` in the Attach Account (Step 3) request body.
			 * @example accounts/114659701071209971352
			 */
			name?: string
			/**
			 * @description Google account type, e.g. `PERSONAL`, `LOCATION_GROUP` or `ORGANIZATION`. Passed through from Google's API unmodified.
			 * @example PERSONAL
			 */
			type?: string
			/**
			 * @description Google's verification state for the account, e.g. `VERIFIED` or `UNVERIFIED`.
			 * @example UNVERIFIED
			 */
			verificationState?: string
			/**
			 * @description Google's vetting state for the account, e.g. `VETTED` or `NOT_VETTED`.
			 * @example NOT_VETTED
			 */
			vettedState?: string
		}
		GoogleLocationSchema: {
			/**
			 * @description True when this location is already connected to the location making the request, determined by matching this location's ID against already-connected accounts — not a value Google returns.
			 * @example false
			 */
			isConnected?: boolean
			/**
			 * @description True when Google has assigned this location a Place ID (`metadata.placeId`), meaning the listing is mapped and verified on Google Maps; false if unverified.
			 * @example true
			 */
			isVerified?: boolean
			/**
			 * @description True when this location has 10 or more child locations listed in `relationshipData` (i.e. it heads a large chain). Computed from `relationshipData.childrenLocations.length`; Google does not return this flag directly.
			 * @example false
			 */
			maxLocation?: boolean
			/**
			 * @description Google-controlled attributes for this location as returned by the Business Profile API — e.g. `placeId` once Google has mapped the listing (used to compute `isVerified` below). Not editable by the caller.
			 * @example {
			 *       "placeId": "ChIJsZQpj1qbXjkRQNDUG4UUx6k"
			 *     }
			 */
			metadata?: Record<string, never>
			/**
			 * @description Business Profile location resource name, in the form `locations/{locationId}`. Pass it back as `location.name` in the Attach Account (Step 3) request body to connect this location.
			 * @example locations/17909648580344584627
			 */
			name?: string
			/**
			 * @description Google-reported relationships for this location, including `childrenLocations` when it is the parent of a multi-location chain. `maxLocation` below is derived from this.
			 * @example {
			 *       "childrenLocations": []
			 *     }
			 */
			relationshipData?: Record<string, never>
			/**
			 * @description Merchant-assigned store code for this location, if one was set on Google Business Profile.
			 * @example STORE-001
			 */
			storeCode?: string
			/**
			 * @description Postal address of the location as returned by Google (address lines, locality, region code, etc.).
			 * @example {
			 *       "addressLines": [
			 *         "1600 Amphitheatre Pkwy"
			 *       ],
			 *       "locality": "Mountain View",
			 *       "regionCode": "US"
			 *     }
			 */
			storefrontAddress?: Record<string, never>
			/**
			 * @description Business location title or name
			 * @example Location Title
			 */
			title?: string
		}
		InstagramAccountSchema: {
			/**
			 * @description Profile picture URL from Instagram's `profile_picture_url` field.
			 * @example avau37swmmLbA02zgqKPpxITe2
			 */
			avatar?: string
			/**
			 * @description Instagram-scoped user ID — the Instagram Business/Creator account's own ID when linked through a Facebook Page, or the account's `user_id` when connected via direct Instagram login.
			 * @example idu37swmmLbA02zgqKPpxITe2
			 */
			id?: string
			/**
			 * @description True when this account's ID is already among the location's connected Instagram accounts — computed by this API, not returned by Instagram.
			 * @example true
			 */
			isConnected?: boolean
			/**
			 * @description Instagram username of the account
			 * @example Insta account
			 */
			name?: string
			/**
			 * @description ID of the Facebook Page this Instagram account is linked to. Only present when the account was discovered through the Facebook-login flow; absent for accounts connected via direct Instagram login.
			 * @example pidu37swmmLbA02zgqKPpxITe2
			 */
			pageId?: string
		}
		InstagramPostSchema: {
			/**
			 * @description Collaboration invites mapping account IDs to Instagram usernames.
			 *
			 *     **Structure:** `{ accountId: [username1, username2, username3] }`
			 *
			 *     - **Key:** Account ID from `accountIds` array (the Instagram account posting)
			 *     - **Value:** Array of Instagram usernames to invite as collaborators
			 *
			 *     **Get Account IDs from:** [Get Accounts API](/social-media-posting/oauth/{locationId}/accounts) — use the `id` field from Instagram accounts.
			 *
			 *     **✅ Supported for:** Posts and Reels only (NOT Stories)
			 *
			 *     **Validations:**
			 *     - Maximum 5 collaborators per account
			 *     - No duplicate usernames allowed
			 *     - Usernames are Instagram handles without @
			 *
			 *     **Use Case:** Invite other Instagram users to collaborate. Once accepted, the post appears on both profiles.
			 * @example {
			 *       "640ab864e8e47e7f8a186425_hE998piDgAGZDY1xzmFD_17841453046826624": [
			 *         "influencer_username",
			 *         "partner_brand"
			 *       ]
			 *     }
			 */
			collaborators?: Record<string, never>
			/**
			 * @description Number of push notifications sent for this Instagram Story. Tracks how many notifications have been sent out.
			 * @example 1
			 */
			notificationSentCount?: number
			/**
			 * @description Source of where the post was marked as published. Values: "web" (web interface), "mobile" (mobile app), or null.
			 * @example web
			 * @enum {string}
			 */
			postedVia?: 'web' | 'mobile'
			/**
			 * @description Note to the publisher for manual posting guidance. Only used when publishViaPushNotification is true.
			 * @example When publishing, add swipe up link to the landing page so that we can direct them to the sales page
			 */
			publisherNote?: string
			/**
			 * @description Send Instagram Story via Push  Notification instead of direct posting. Only applicable for Story type.
			 * @example true
			 */
			publishViaPushNotification?: boolean
			/**
			 * @description Show Reel on profile grid/feed.
			 *
			 *     **✅ Applies to:** Reels only
			 *
			 *     - `true` - Reel appears on your profile grid
			 *     - `false` - Reel only appears in Reels tab
			 * @example true
			 */
			showOnFeed?: boolean
			/**
			 * @description Publish the Reel as a Trial Reel: shown to non-followers first, then shared with followers.
			 *
			 *     **✅ Applies to:** Reels only (`reel`, or a `post` with a single video)
			 */
			trialReel?: components['schemas']['InstagramTrialReelSchema']
			/**
			 * @description Instagram post format type.
			 *
			 *     **Available Types:**
			 *     - `post` - Standard feed post (images, videos, carousels)
			 *     - `story` - 24-hour temporary story
			 *     - `reel` - Short-form vertical video (up to 90 seconds)
			 *
			 *     **Restrictions:**
			 *     - Media is REQUIRED for all Instagram posts
			 *     - Reels: Require exactly 1 video
			 *     - Stories: Captions not supported, JPEG only for images
			 * @example post
			 * @enum {string}
			 */
			type: 'post' | 'story' | 'reel'
		}
		InstagramTrialReelSchema: {
			/**
			 * @description Post the Reel as a Trial Reel.
			 * @example true
			 */
			enabled: boolean
			/**
			 * @description When the Trial Reel is shared with followers. Required when `enabled` is true.
			 *
			 *     - `MANUAL` - The user shares it from the Instagram app
			 *     - `SS_PERFORMANCE` - Instagram shares it automatically if it performs well
			 * @example MANUAL
			 * @enum {string}
			 */
			graduationStrategy?: 'MANUAL' | 'SS_PERFORMANCE'
		}
		IOgTagsSchema: {
			/**
			 * @description Og Tag Error
			 * @example InvalidLink
			 */
			error?: string
			/**
			 * @description Tag description
			 * @example Social media as we know it has barely
			 */
			ogDescription?: string
			/**
			 * @description OG Image data
			 * @example {
			 *       "url": "https://knowledge.wharton.upenn.edu/wp-content/uploads/2019/07/072619_socialmedia_phonelikes-600x440.jpg"
			 *     }
			 */
			ogImage?: components['schemas']['OgImageSchema']
			/**
			 * @description Site Name
			 * @example Knowledge at Wharton
			 */
			ogSiteName?: string
			/**
			 * @description Tag Title
			 * @example The Impact of Social Media: Is it Irreplaceable?
			 */
			ogTitle?: string
			/**
			 * @description Tag Url
			 * @example https://knowledge.wharton.upenn.edu/article/impact-of-social-media/
			 */
			ogUrl?: string
			/**
			 * @description Tag url
			 * @example https://knowledge.wharton.upenn.edu/article/impact-of-social-media/
			 */
			url?: string
		}
		LinkedInPageSchema: {
			/**
			 * @description URL of the page's logo image. Empty string when LinkedIn has no logo on file.
			 * @example https://media.licdn.com/dms/image/sample-page-logo.jpg
			 */
			avatar?: string
			/**
			 * @description Numeric LinkedIn organization ID for the page (the suffix of its urn). Send this value back as originId when calling Attach Account.
			 * @example 80847980
			 */
			id?: string
			/**
			 * @description True when this page is already attached to the location as a connected account.
			 * @example true
			 */
			isConnected?: boolean
			/**
			 * @description Display name of the LinkedIn Page, as returned by the LinkedIn API.
			 * @example Sample Name
			 */
			name?: string
			/**
			 * @description LinkedIn URN identifying the organization. Send this value back as urn when calling Attach Account.
			 * @example urn:li:organization:80847980
			 */
			urn?: string
		}
		LinkedinPollDto: {
			/**
			 * @description Poll options. Minimum 2, maximum 4. Each option text max 30 characters. Option texts must be unique.
			 * @example [
			 *       {
			 *         "text": "Blue"
			 *       },
			 *       {
			 *         "text": "Green"
			 *       }
			 *     ]
			 */
			options: components['schemas']['LinkedinPollOptionDto'][]
			/**
			 * @description Question for the poll. Max length: 140 characters.
			 * @example What is your favorite color?
			 */
			question: string
			/**
			 * @description Poll settings (duration).
			 * @example {
			 *       "duration": "SEVEN_DAYS"
			 *     }
			 */
			settings: components['schemas']['LinkedinPollSettingsDto']
		}
		LinkedinPollOptionDto: {
			/**
			 * @description Text describing the option. Max length: 30 characters.
			 * @example Red
			 */
			text: string
		}
		LinkedinPollSettingsDto: {
			/**
			 * @description Duration the poll stays open for votes.
			 * @example SEVEN_DAYS
			 * @enum {string}
			 */
			duration: 'ONE_DAY' | 'THREE_DAYS' | 'SEVEN_DAYS' | 'FOURTEEN_DAYS'
		}
		LinkedinPostSchema: {
			/**
			 * @description Title for the PDF document carousel. Displayed as the document name on LinkedIn.
			 *
			 *     **Max length:** 100 characters
			 *
			 *     **Tip:** Use a descriptive title that explains the document content.
			 * @example Q4 Marketing Strategy Presentation
			 */
			pdfTitle?: string
			/**
			 * @description Publish a LinkedIn poll post.
			 *
			 *     **Required fields when `poll` is supplied:**
			 *     - `question` (max 140 characters)
			 *     - `options`: 2 to 4 entries, each `text` ≤ 30 characters; option texts must be unique
			 *     - `settings.duration`: one of `ONE_DAY`, `THREE_DAYS`, `SEVEN_DAYS`, `FOURTEEN_DAYS`
			 *
			 *     **LinkedIn restrictions:**
			 *     - Polls cannot be edited after publishing.
			 *     - A poll post cannot include `media` or a meta-link preview.
			 * @example {
			 *       "question": "What is your favorite color?",
			 *       "options": [
			 *         {
			 *           "text": "Blue"
			 *         },
			 *         {
			 *           "text": "Green"
			 *         }
			 *       ],
			 *       "settings": {
			 *         "duration": "SEVEN_DAYS"
			 *       }
			 *     }
			 */
			poll?: components['schemas']['LinkedinPollDto']
			/**
			 * @description Post images as a PDF document carousel.
			 *
			 *     **Limits:**
			 *     - Max 300 pages/images
			 *     - Max PDF size: 100 MB
			 * @example true
			 */
			postAsPdf?: boolean
		}
		LinkedInProfileSchema: {
			/**
			 * @description URL of the member's LinkedIn profile picture. Empty string when none is set.
			 * @example https://media.licdn.com/dms/image/sample-member-photo.jpg
			 */
			avatar?: string
			/**
			 * @description Numeric LinkedIn member ID for the authenticated user (the suffix of their urn).
			 * @example 78945612
			 */
			id?: string
			/**
			 * @description True when this profile is already attached to the location as a connected account.
			 * @example true
			 */
			isConnected?: boolean
			/**
			 * @description Full name of the authenticated LinkedIn member.
			 * @example Profile Name
			 */
			name?: string
			/**
			 * @description LinkedIn URN identifying the member. Send this value back as urn when calling Attach Account.
			 * @example urn:li:person:78945612
			 */
			urn?: string
		}
		LocationAndAccountDeleteResponseDTO: {
			/**
			 * @description Message
			 * @example Deleted Account
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "locationId": "ve9EPM428h8vShlRW1KT",
			 *       "id": "65fac446d599990d1313c1dd"
			 *     }
			 */
			results?: components['schemas']['DeleteAccountResponseSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		MentionsDTO: {
			/**
			 * @description Mention ID
			 * @example 102694781978972
			 */
			id: string
			/**
			 * @description Character length of `name` — `content.substring(offset, offset + length)` must equal `name`.
			 * @example 11
			 */
			length: number
			/**
			 * @description Mention name. Must appear verbatim in `content` at `offset`.
			 * @example Alex Morgan
			 */
			name: string
			/**
			 * @description Zero-based character index in `content` where `name` starts. For content `"Great post, Alex Morgan!"` the mention `"Alex Morgan"` starts at 12.
			 * @example 12
			 */
			offset: number
			/**
			 * @description Mention slug for community profile link
			 * @example mohammed-marvan-8bRf3H
			 */
			slug?: string
		}
		MetaDTO: {
			/**
			 * @description Total count of items
			 * @example 100
			 */
			count?: string
		}
		NotFoundDTO: {
			/**
			 * @description Error type identifier
			 * @example The requested resource was not found
			 */
			error?: string
			/**
			 * @description Error message describing the not found failure
			 * @example Not Found
			 */
			message?: string
			/**
			 * @description HTTP status code for not found
			 * @example 404
			 */
			statusCode?: number
		}
		OgImageSchema: {
			/**
			 * @description Image height
			 * @example 400
			 */
			height?: number
			/**
			 * @description Image Type
			 * @example image/jpg
			 */
			type?: string
			/**
			 * @description Image url
			 * @example https://knowledge.wharton.upenn.edu/wp-content/uploads/2019/07/072619_socialmedia_phonelikes-600x440.jpg
			 */
			url?: string
			/**
			 * @description Image width
			 * @example 400
			 */
			width?: number
		}
		OgTagsDTO: {
			/**
			 * @description URL of the content's primary image.
			 * @example https://example.com/image.png
			 */
			metaImage?: string
			/**
			 * @description The canonical URL of the content.
			 * @example https://example.com
			 */
			metaLink?: string
			/**
			 * @description The title of the content.
			 * @example Example Title
			 */
			ogTitle?: string
		}
		OgTagsInputDTO: {
			/**
			 * @description URL of the image to display in link preview.
			 * @example https://example.com/images/preview.png
			 */
			metaImage?: string
			/**
			 * @description The canonical URL of the content for link preview.
			 * @example https://example.com/blog/post-title
			 */
			metaLink?: string
			/**
			 * @description Title to display in link preview.
			 * @example Check out our latest blog post!
			 */
			ogTitle?: string
		}
		OgTagsSchema: {
			/**
			 * @description Preview image URL for the shared link.
			 *
			 *     **Best Practices:**
			 *     - Use high-quality images (1200x630px recommended)
			 *     - Ensure the image is publicly accessible
			 *
			 *     **Auto-fetch:** Use the Get Metatags API to fetch OG data from a URL.
			 * @example https://yoursite.com/images/og-image.jpg
			 */
			metaImage?: string
			/**
			 * @description URL of the webpage being shared. This is the destination when users click the link preview.
			 * @example https://yoursite.com/blog/amazing-article
			 */
			metaLink?: string
			/**
			 * @description Custom description for the link preview. Overrides the page's og:description meta tag.
			 *
			 *     **Tip:** Keep descriptions under 155 characters for optimal display.
			 * @example Learn proven strategies to boost your social media engagement and grow your audience.
			 */
			ogDescription?: string
			/**
			 * @description Custom title for the link preview. Overrides the page's og:title meta tag.
			 *
			 *     **Tip:** Keep titles concise (50-60 characters) for best display across platforms.
			 * @example How to Double Your Social Media Engagement
			 */
			ogTitle?: string
		}
		PaginationMeta: {
			/**
			 * @description Current page number
			 * @example 1
			 */
			currentPage?: number
			/**
			 * @description Next page number, or `null` on the last page
			 * @example 2
			 */
			nextPage?: number | null
			/**
			 * @description Previous page number, or `null` on the first page
			 * @example null
			 */
			prevPage?: number | null
			/**
			 * @description Number of members returned on this page, not the total across all pages. Page through using `nextPage` until it is `null`.
			 * @example 10
			 */
			total?: number
		}
		PinterestBoardSelection: {
			/**
			 * @description Connected Pinterest account ID. Must match one of the accounts referenced in the post's `userIds`.
			 * @example 6887d6de1d8175813d50dab8
			 */
			accountId: string
			/**
			 * @description Pinterest board IDs to publish to on this account. Each board produces an independent child post tracked separately for success/failure. Capped at 25 boards per account.
			 * @example [
			 *       "987654321098765432",
			 *       "234567890123456789"
			 *     ]
			 */
			boards: string[]
		}
		PinterestPostSchema: {
			/**
			 * @deprecated
			 * @description **DEPRECATED — use `pinterestBoards` instead.** Will be removed on July 31, 2026.
			 *
			 *     Legacy mapping of Pinterest account OAuth IDs to a single board ID:
			 *     `{ accountOAuthId: "boardId" }`
			 *
			 *     For multi-board posting, use `pinterestBoards`.
			 * @example {
			 *       "6887d6de1d8175813d50dab8": "987654321098765432"
			 *     }
			 */
			boardIds?: {
				[key: string]: string
			}
			/**
			 * @description Destination URL for the pin. Users clicking the pin will be directed to this URL.
			 *
			 *     **Max length:** 2048 characters
			 *
			 *     **Best Practices:**
			 *     - Use direct links to relevant content
			 *     - Track with UTM parameters for analytics
			 * @example https://yoursite.com/blog/home-decor-ideas
			 */
			link?: string
			/**
			 * @description Per-account Pinterest board selection. Each entry binds one connected Pinterest account to a list of boards on that account. Each board produces an independent child post tracked separately for success/failure. Capped at 25 boards per account.
			 *
			 *     When supplied, this field takes precedence over the deprecated `boardIds` field.
			 * @example [
			 *       {
			 *         "accountId": "6887d6de1d8175813d50dab8",
			 *         "boards": [
			 *           "987654321098765432",
			 *           "234567890123456789"
			 *         ]
			 *       },
			 *       {
			 *         "accountId": "682c7d1710a2fe3d805a3513",
			 *         "boards": [
			 *           "111222333444555666"
			 *         ]
			 *       }
			 *     ]
			 */
			pinterestBoards?: components['schemas']['PinterestBoardSelection'][]
			/**
			 * @description Shortened links for the post (auto-generated).
			 * @example [
			 *       {
			 *         "originalUrl": "https://example.com",
			 *         "shortenedUrl": "https://short.link/abc"
			 *       }
			 *     ]
			 */
			shortenedLinks?: string[]
			/**
			 * @description Pin title displayed on Pinterest.
			 *
			 *     **Max length:** 100 characters
			 *
			 *     **Best Practices:**
			 *     - Include relevant keywords
			 *     - Be descriptive and engaging
			 * @example 10 Easy Home Decor Ideas for 2024
			 */
			title?: string
		}
		PinterestProfileSchema: {
			/**
			 * @description Avatar of profile account
			 * @example w37swmmLbA02zgqKPpxITe
			 */
			avatar?: string
			/**
			 * @description Id
			 * @example w37swmmLbA02zgqKPpxITe
			 */
			id?: string
			/**
			 * @description Is connected
			 * @example true
			 */
			isConnected?: boolean
			/**
			 * @description Name of account
			 * @example Account Name
			 */
			name?: string
			/**
			 * @description Pinterest Account Type
			 * @example PINNER
			 */
			type?: string
			/**
			 * @description Username of account
			 * @example @username
			 */
			username?: string
			/**
			 * @description Pinterest Account website Url
			 * @example https://www.pinterest.com/
			 */
			websiteUrl?: string
		}
		PostApprovalSchema: {
			/**
			 * @description Current approval status of the post.
			 *
			 *     **Available Values:**
			 *     - `pending` - Awaiting approver review
			 *     - `approved` - Approved and ready for publishing
			 *     - `rejected` - Rejected by approver (needs revision)
			 *     - `not_required` - No approval workflow needed
			 * @example pending
			 * @enum {string}
			 */
			approvalStatus?:
				| 'pending'
				| 'approved'
				| 'rejected'
				| 'not_required'
			/**
			 * @description User ID of the designated approver.
			 *
			 *     **Note:** The approver will receive a notification when a post is submitted for review.
			 * @example iVrVJ2uoXNF0wzcBzgl5
			 */
			approver?: string
			/**
			 * @description Note from the approver to the post creator with feedback or approval comments.
			 * @example Approved! Great content. Consider adding more hashtags for visibility.
			 */
			approverNote?: string
			/**
			 * @description Note from the post creator to the approver explaining the post or requesting specific feedback.
			 * @example Please review the messaging for our Q4 campaign launch. Let me know if the CTA needs adjustment.
			 */
			requesterNote?: string
		}
		PostInsightsSchema: {
			/**
			 * @description Number of comments on the published post
			 * @example 5
			 */
			comment?: number
			/**
			 * @description Number of likes on the published post
			 * @example 12
			 */
			like?: number
			/**
			 * @description Number of shares of the published post
			 * @example 3
			 */
			share?: number
		}
		PostMediaSchema: {
			/**
			 * @description Alt text for accessibility. Supported on Instagram, Threads, Pinterest, Bluesky, and LinkedIn image posts (ignored for video and other platforms). Auto-truncated per platform: Pinterest 500, Instagram/Threads 1000, Bluesky 2000, LinkedIn 4086 chars.
			 * @example A sunset over the ocean with silhouetted palm trees
			 */
			altText?: string
			/**
			 * @description Alt text or caption for the media. Used for accessibility and SEO.
			 * @example Caption 1
			 */
			caption?: string
			/**
			 * @description Default thumbnail URL, auto-generated from video if not provided.
			 * @example https://storage.googleapis.com/test/test/media/default-thumb.jpeg
			 */
			defaultThumb?: string
			/**
			 * @description Unique identifier for the media item. Used for tracking and referencing.
			 * @example media_abc123xyz
			 */
			id?: string
			/**
			 * @description Flag indicating if the media was modified (watermarked, optimized, or processed).
			 * @example true
			 */
			isModified?: boolean
			/**
			 * @description MIME type of the optimized media. May differ from original if format conversion occurred.
			 * @example image/jpeg
			 */
			optimizedType?: string
			/**
			 * @description URL of the optimized/compressed media. Set automatically when media optimization is enabled.
			 *
			 *     **Enable Optimization:** Set `mediaOptimization: true` in the post request.
			 * @example https://storage.googleapis.com/your-bucket/media/optimized-image.jpg
			 */
			optimizedUrl?: string
			/**
			 * @description Original media URL before any processing (watermarking/optimization). Set automatically by the system.
			 * @example https://storage.googleapis.com/test/test/media/original.jpeg
			 */
			originalUrl?: string
			/**
			 * @description Cover image URL for a video media item.
			 *
			 *     **Scope**
			 *     - Applies to the **first video** in `media[]`. Values supplied on subsequent video items are ignored.
			 *     - Has no effect on image-only media items.
			 *
			 *     **Response behavior**
			 *     - After the post is published, the resolved cover image is surfaced on the post-level `thumbnail` field of the response and is no longer echoed back inside `media[]`. This represents the post's primary cover image and the cover used for the first video.
			 *
			 *     **Limitations**
			 *     - Per-item thumbnails for multi-video posts are not supported. Each destination network exposes a single cover image per post for the leading video; this matches the behavior of the underlying social platform APIs.
			 *
			 *     **Format**
			 *     - Provide a publicly accessible JPEG or PNG URL. Animated formats and video URLs are not accepted.
			 *     - Recommended: an image matching the orientation of your video and ≤ 2 MB.
			 * @example https://storage.googleapis.com/test/test/media/test.jpeg
			 */
			thumbnail?: string
			/**
			 * @description MIME type of the media file. See Platform Limitations Guide for platform-specific format support.
			 * @example image/jpeg
			 * @enum {string}
			 */
			type:
				| 'image/jpeg'
				| 'image/jpg'
				| 'image/png'
				| 'image/gif'
				| 'video/mp4'
				| 'video/mov'
				| 'video/webm'
			/**
			 * @description Public URL of the media file. Must be a valid, accessible HTTPS URL.
			 * @example https://i0.wp.com/www.lifeofanarchitect.com/wp-content/uploads/2021/10/architectural-model-making-stairs.jpg
			 */
			url: string
			/**
			 * @description URL of the media after watermarking. Set automatically when watermark is applied.
			 * @example https://storage.googleapis.com/test/test/media/watermarked.jpeg
			 */
			watermarkedUrl?: string
		}
		PostSuccessfulResponseDTO: {
			/**
			 * @description Message
			 * @example Fetched Posts
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "posts": [
			 *         {
			 *           "_id": "61bb16833b3f2791f9715be2",
			 *           "locationId": "ve9EPM428h8vShlRW1KT",
			 *           "status": "published",
			 *           "insights": {
			 *             "like": 0,
			 *             "share": 0,
			 *             "comment": 0
			 *           }
			 *         }
			 *       ],
			 *       "count": 6
			 *     }
			 */
			results?: components['schemas']['PostSuccessfulResponseSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		PostSuccessfulResponseSchema: {
			/**
			 * @description Total count of posts
			 * @example 6
			 */
			count?: number
			/**
			 * @description Post Data
			 * @example [
			 *       {
			 *         "_id": "61bb16833b3f2791f9715be2",
			 *         "locationId": "ve9EPM428h8vShlRW1KT",
			 *         "platform": "google",
			 *         "summary": "Sample Summary",
			 *         "status": "published"
			 *       }
			 *     ]
			 */
			posts?: components['schemas']['GetPostFormattedSchema'][]
		}
		PostUserSchema: {
			/**
			 * @description Email Id
			 * @example abc@xyc.com
			 */
			email: string
			/**
			 * @description First name
			 * @example Harry
			 */
			firstName: string
			/**
			 * @description User Id
			 * @example 6284c43d519161e96cc09c13
			 */
			id: string
			/**
			 * @description Last name
			 * @example Spencer
			 */
			lastName: string
			/**
			 * @description Phone number
			 * @example 901111119
			 */
			phone: string
			/**
			 * @description Profile photo
			 * @example https://storage.googleapis.com/user/kCrjKGHZQ2/profile/1dca8c-61c9-404d-a459-751fbcb.jpeg
			 */
			profilePhoto: string
			/**
			 * @description Title
			 * @example Mr
			 */
			title: string
		}
		QueueItemDTO: {
			/**
			 * @description The unique identifier of the queue item.
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			_id?: string
			/**
			 * @description List of errors associated with the queue item. Possible values: INVALID_USER_ID, PIXABAY_MEDIA.
			 * @example [
			 *       "INVALID_USER_ID",
			 *       "PIXABAY_MEDIA"
			 *     ]
			 */
			errors?: string[]
			/**
			 * @description Indicates if this time slot is skipped and the post will not be published at this time
			 * @example false
			 */
			isSkipped?: boolean
			/**
			 * @description The order of the item in the queue.
			 * @example 1000
			 */
			order?: number
			/**
			 * @description The formatted post data.
			 * @example {
			 *       "_id": "60af88475f1b2c001f5d5f4d",
			 *       "summary": "Scheduled queue post",
			 *       "media": [],
			 *       "type": "post"
			 *     }
			 */
			post?: components['schemas']['GetPostFormattedSchema']
			/**
			 * @description The ID of the original post, if any.
			 * @example 60af88475f1b2c001f5d5f4d
			 */
			postId?: string
			/**
			 * @description The primary image URL for the post.
			 * @example https://example.com/images/post-image.png
			 */
			primaryImage?: string
			/**
			 * Format: date-time
			 * @description The calculated date/time when this item is scheduled to be posted
			 * @example 2023-10-15T10:00:00.000Z
			 */
			scheduledDateTime?: string | null
			/**
			 * @description The variation index that will be used when this item is posted
			 * @example 0
			 */
			scheduledVariationIndex?: number
			/**
			 * @description A list of content variations for the post.
			 * @example [
			 *       {
			 *         "_id": "60af88475f1b2c001f5d5f4c",
			 *         "content": "Check out our latest blog post! #marketing #socialmedia",
			 *         "mentions": [
			 *           {
			 *             "platform": "instagram",
			 *             "username": "example_user",
			 *             "offset": 10,
			 *             "length": 12
			 *           }
			 *         ],
			 *         "ogTags": {
			 *           "metaLink": "https://example.com",
			 *           "metaImage": "https://example.com/image.png",
			 *           "ogTitle": "Example Title"
			 *         }
			 *       }
			 *     ]
			 */
			variations?: components['schemas']['VariationDTO'][]
		}
		QueueItemWithVariationsDTO: {
			/**
			 * @description The unique identifier of the queue item.
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			_id?: string
			/**
			 * @description The index of the current variation being used for this post
			 * @example 0
			 */
			currentVariation?: number
			/**
			 * @description List of errors associated with the queue item. Possible values: INVALID_USER_ID, PIXABAY_MEDIA.
			 * @example [
			 *       "INVALID_USER_ID",
			 *       "PIXABAY_MEDIA"
			 *     ]
			 */
			errors?: string[]
			/**
			 * @description Indicates if this time slot is skipped and the post will not be published at this time
			 * @example false
			 */
			isSkipped?: boolean
			/**
			 * @description The order of the item in the queue.
			 * @example 1000
			 */
			order?: number
			/**
			 * @description The formatted post data.
			 * @example {
			 *       "_id": "60af88475f1b2c001f5d5f4d",
			 *       "summary": "Scheduled queue post",
			 *       "media": [],
			 *       "type": "post"
			 *     }
			 */
			post?: components['schemas']['GetPostFormattedSchema']
			/**
			 * @description The ID of the original post, if any.
			 * @example 60af88475f1b2c001f5d5f4d
			 */
			postId?: string
			/**
			 * @description The primary image URL for the post.
			 * @example https://example.com/images/post-image.png
			 */
			primaryImage?: string
			/**
			 * Format: date-time
			 * @description The calculated date/time when this item is scheduled to be posted
			 * @example 2023-10-15T10:00:00.000Z
			 */
			scheduledDateTime?: string | null
			/**
			 * @description The variation index that will be used when this item is posted
			 * @example 0
			 */
			scheduledVariationIndex?: number
			/**
			 * @description A list of content variations for the post.
			 * @example [
			 *       {
			 *         "_id": "60af88475f1b2c001f5d5f4c",
			 *         "content": "Check out our latest blog post! #marketing #socialmedia",
			 *         "mentions": [
			 *           {
			 *             "platform": "instagram",
			 *             "username": "example_user",
			 *             "offset": 10,
			 *             "length": 12
			 *           }
			 *         ],
			 *         "ogTags": {
			 *           "metaLink": "https://example.com",
			 *           "metaImage": "https://example.com/image.png",
			 *           "ogTitle": "Example Title"
			 *         }
			 *       }
			 *     ]
			 */
			variations?: components['schemas']['VariationDTO'][]
		}
		QueueModifiedPostDTO: {
			/**
			 * @description Account Ids (OAuth only)
			 * @example [
			 *       "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
			 *     ]
			 */
			accountIds?: string[]
			/**
			 * @description Apply watermark to media in this post.
			 *
			 *     **Note:** Watermarks are applied to images only. Videos are not watermarked.
			 * @example true
			 */
			applyWatermark?: boolean
			/**
			 * @description Category ID to organize the post. Categories help group related posts.
			 *
			 *     **Get Category IDs from:** [Get Categories API](/social-media-posting/{locationId}/categories) — use the `_id` field.
			 *
			 *     **Validation:** Must be a valid 24-character hex ID.
			 * @example 65f151c99bc2bf3aaf970d72
			 */
			categoryId?: string
			/**
			 * @description Community-specific post configuration for Communities.
			 *
			 *     **Required Fields:**
			 *     - `title`: Post title (max 1,000 characters)
			 *     - `postAsUser`: the member to publish as, keyed by Community account ID
			 *
			 *     **Optional Fields:**
			 *     - `notifyAllGroupMembers`: notify all group members (`@everyone` broadcast)
			 *
			 *     **Limits:**
			 *     - Max 4 media items
			 *     - Caption max 100,000 characters
			 *
			 *     **Required when** `accountIds` contains a Community account and the post is not a draft.
			 * @example {
			 *       "title": "Welcome to our community!",
			 *       "notifyAllGroupMembers": false,
			 *       "postAsUser": {
			 *         "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496": {
			 *           "id": "YBjxnYiXJKmoyV7WDjjG",
			 *           "name": "Jane Cooper"
			 *         }
			 *       }
			 *     }
			 */
			communityPostDetails?: components['schemas']['CommunityPostSchema']
			/**
			 * @description User ID of the creator who is creating/managing the post. Must be a valid 24-character hex ID.
			 *
			 *     **Get User IDs from:** [Get User API](/users/{userId}) — use the `id` field from the user object.
			 *
			 *     **Validation:** Must be a valid 24-character hex ID.
			 * @example 65f151c99bc2bf3aaf970d72
			 */
			createdBy?: string
			/**
			 * @description Facebook Post Details
			 * @example {
			 *       "postType": "feed"
			 *     }
			 */
			facebookPostDetails?: components['schemas']['FacebookPostSchema']
			/**
			 * @description Follow-up comment to be posted immediately after the main post is published.
			 *
			 *     **Supported Platforms:** Facebook, Instagram, LinkedIn, Community, Threads, Bluesky, YouTube, TikTok
			 *
			 *     **NOT Supported:** GBP (Google Business Profile), Pinterest
			 *
			 *     - TikTok: posted once the video becomes publicly viewable (~1-3 min), not instantly
			 *
			 *     - TikTok: only public videos support a follow-up comment. Set `privacyLevel` to `PUBLIC_TO_EVERYONE` — friends-only and private videos are not supported
			 *
			 *     **Use Case:** Great for adding hashtags, additional context, or engagement prompts without cluttering the main post.
			 *
			 *     - Like `summary`, the follow-up comment is trimmed to the **strictest** limit among the post's platforms, not to each platform's own limit — a post that includes Bluesky (300) trims the comment to 300 everywhere. Send one request per platform to keep the full comment on each.
			 *
			 *     **Reference:** [Platform Limitations Guide](https://help.leadconnectorhq.com/support/solutions/articles/48001240003-social-planner-image-video-content-and-api-limitations)
			 * @example What do you think? Let us know in the comments!
			 */
			followUpComment?: string
			/**
			 * @description GMB Post Details
			 * @example {
			 *       "topicType": "STANDARD"
			 *     }
			 */
			gmbPostDetails?: components['schemas']['GMBPostSchema']
			/**
			 * @description Instagram Post Details
			 * @example {
			 *       "type": "post",
			 *       "collaborators": []
			 *     }
			 */
			instagramPostDetails?: components['schemas']['InstagramPostSchema']
			/**
			 * @description Linkedin Post Details
			 * @example {
			 *       "postAsPdf": false,
			 *       "pdfTitle": "Q4 Marketing Strategy Presentation"
			 *     }
			 */
			linkedinPostDetails?: components['schemas']['LinkedinPostSchema']
			/**
			 * @description Location Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId?: string
			/**
			 * @description Post Media
			 * @example [
			 *       {
			 *         "type": "image",
			 *         "url": "https://example.com/image.jpg"
			 *       }
			 *     ]
			 */
			media?: components['schemas']['PostMediaSchema'][]
			/**
			 * @description Og Tags Meta Data
			 * @example {
			 *       "metaImage": "https://example.com/image.jpg",
			 *       "metaLink": "https://www.yahoo.com/",
			 *       "ogTitle": "Page Title",
			 *       "ogDescription": "Page Description"
			 *     }
			 */
			ogTagsDetails?: components['schemas']['OgTagsSchema']
			/**
			 * @description Pinterest Post Details
			 * @example {
			 *       "title": "New collection",
			 *       "link": "https://example.com",
			 *       "boardIds": {
			 *         "account_123": "board_123"
			 *       }
			 *     }
			 */
			pinterestPostDetails?: components['schemas']['PinterestPostSchema']
			/**
			 * @description Post Approval Details
			 * @example {
			 *       "approver": "iVrVJ2uoXNF0wzcBzgl5",
			 *       "approvalStatus": "pending"
			 *     }
			 */
			postApprovalDetails?: components['schemas']['PostApprovalSchema']
			/**
			 * @description Schedule Date in ISO format. Required when `status` is `scheduled` or `in_review`. Must be at least 1 minute after the current time when creating a post, or when editing a post with `status` `scheduled`; past dates are rejected with a 422.
			 * @example 2024-01-15T10:00:00Z
			 */
			scheduleDate?: string
			/**
			 * @description Flag indicating if the schedule datetime was manually updated. Used for tracking rescheduled posts.
			 * @example true
			 */
			scheduleTimeUpdated?: boolean
			/**
			 * @description Selected Best Time slot for scheduling
			 * @example 2024-01-15T10:00:00Z
			 */
			selectedBestTime?: string
			/**
			 * @description Post status indicating the current state of the post.
			 *
			 *     **Available Status Values:**
			 *     - `draft` - Post saved as draft, not yet ready for publishing
			 *     - `scheduled` - Post scheduled for future publishing (requires `scheduleDate`)
			 *     - `in_review` - Post pending approval (requires `scheduleDate` and `postApprovalDetails`)
			 *     - `published` - Post has been published
			 *     - `in_progress` - Post is currently being processed
			 *     - `pending` - Post is awaiting platform processing for Instagram media container creation
			 *     - `failed` - Post publishing failed
			 *     - `notification_sent` - Story notification sent (for manual story posting)
			 *     - `deleted` - Post has been deleted
			 *
			 *     **Validations:**
			 *     - `scheduled` or `in_review` status requires `scheduleDate` to be set
			 *     - Submitting for review (`in_review`) requires `postApprovalDetails.approver`; approve/reject actions reuse the stored approver
			 *     - Draft posts skip most validations (accountIds, media requirements)
			 * @example draft
			 * @enum {string}
			 */
			status?:
				| 'draft'
				| 'scheduled'
				| 'in_review'
				| 'published'
				| 'in_progress'
				| 'pending'
				| 'failed'
				| 'notification_sent'
				| 'deleted'
			/**
			 * @description Post Content
			 * @example Hello World
			 */
			summary?: string
			/**
			 * @description Array of Tag IDs to associate with the post for organization and filtering.
			 *
			 *     **Get Tag IDs from:** [Get Tags API](/social-media-posting/{locationId}/tags) — use the `_id` field from each tag.
			 *
			 *     **Validation:** All IDs must be valid 24-character hex IDs.
			 * @example [
			 *       "65f151c99bc2bf3aaf970d72",
			 *       "65f151c99bc2bf3aaf970d73"
			 *     ]
			 */
			tags?: string[]
			/**
			 * @description Tiktok Post Details
			 * @example {
			 *       "privacyLevel": "PUBLIC_TO_EVERYONE",
			 *       "disableDuet": false,
			 *       "disableStitch": false,
			 *       "disableComment": false
			 *     }
			 */
			tiktokPostDetails?: components['schemas']['TiktokPostSchema']
			/**
			 * @description Post Type must be one of the following values: post, story, reel, short
			 * @example post
			 * @enum {string}
			 */
			type?: 'post' | 'story' | 'reel'
			/**
			 * @description User ID
			 * @example sdfdsfdsfEWEsdfsdsW32dd
			 */
			userId?: string
			/**
			 * @description Youtube Post Details
			 * @example {
			 *       "title": "Product walkthrough",
			 *       "description": "A short product walkthrough video."
			 *     }
			 */
			youtubePostDetails?: components['schemas']['YoutubePostSchema']
		}
		ResetQueueItemDTO: {
			/**
			 * @description Location ID
			 * @example 609e126a1c4ae1001291e1b5
			 */
			locationId: string
			/**
			 * @description Edit session ID
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			sessionId?: string
		}
		ResetQueueItemResponseDTO: {
			/**
			 * @description A message indicating the result of the operation. Examples: "Queue item reset successfully", "Dummy queue item deleted successfully".
			 * @example Queue item reset successfully
			 */
			message?: string
			/**
			 * @description The reset queue item, including its current variation.
			 * @example {
			 *       "_id": "60af88475f1b2c001f5d5f4b",
			 *       "order": 1000,
			 *       "variations": [
			 *         {
			 *           "_id": "60af88475f1b2c001f5d5f4c",
			 *           "content": "Check out our latest blog post! #marketing #socialmedia",
			 *           "mentions": [
			 *             {
			 *               "platform": "instagram",
			 *               "username": "example_user",
			 *               "offset": 10,
			 *               "length": 12
			 *             }
			 *           ],
			 *           "ogTags": {
			 *             "metaLink": "https://example.com",
			 *             "metaImage": "https://example.com/image.png",
			 *             "ogTitle": "Example Title"
			 *           }
			 *         }
			 *       ],
			 *       "primaryImage": "https://example.com/images/post-image.png",
			 *       "postId": "60af88475f1b2c001f5d5f4d",
			 *       "post": {
			 *         "_id": "60af88475f1b2c001f5d5f4d",
			 *         "summary": "Scheduled queue post",
			 *         "media": [],
			 *         "type": "post"
			 *       },
			 *       "errors": [],
			 *       "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *       "scheduledVariationIndex": 0,
			 *       "isSkipped": false,
			 *       "currentVariation": 0
			 *     }
			 */
			queueItem?: components['schemas']['QueueItemWithVariationsDTO']
		}
		SaveEditSessionDTO: {
			/**
			 * @description If true, keeps the queue in DRAFT state after saving instead of automatically activating it. Only applicable when the queue is currently in DRAFT status.
			 * @default false
			 * @example false
			 */
			keepInDraft: boolean
			/**
			 * @description Location ID
			 * @example 609e126a1c4ae1001291e1b5
			 */
			locationId: string
			/**
			 * @description Edit session ID
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			sessionId: string
		}
		SaveEditSessionResponseDTO: {
			/**
			 * @description Message
			 * @example Edit session saved successfully
			 */
			message?: string
			/**
			 * @description Number of unique posts that had their slots changed
			 * @example 10
			 */
			totalPostsChanged?: number
			/**
			 * @description Updated slot information for all items after saving changes
			 * @example [
			 *       {
			 *         "itemId": "60af88475f1b2c001f5d5f4b",
			 *         "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *         "isSkipped": false,
			 *         "order": 18000
			 *       }
			 *     ]
			 */
			updatedSlots?: components['schemas']['UpdatedSlotInfoDTO'][]
		}
		ScheduledPostDTO: {
			/**
			 * @description The category associated with this post
			 * @example {
			 *       "_id": "6756f381be2553245b08d30c",
			 *       "name": "Category Name",
			 *       "primaryColor": "#FFFFFF",
			 *       "secondaryColor": "#000000",
			 *       "deleted": false,
			 *       "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *       "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *       "createdAt": "2024-12-09T13:41:21.385Z",
			 *       "updatedAt": "2024-12-09T13:41:21.385Z"
			 *     }
			 */
			category?: components['schemas']['CategoryInfoDTO'] | null
			/**
			 * @description The index of the current variation being used for this post
			 * @example 0
			 */
			currentVariation?: number
			/**
			 * @description List of errors associated with the queue item. Possible values: INVALID_USER_ID, PIXABAY_MEDIA.
			 * @example [
			 *       "INVALID_USER_ID",
			 *       "PIXABAY_MEDIA"
			 *     ]
			 */
			errors?: string[]
			/**
			 * @description The order of the item in the queue.
			 * @example 1000
			 */
			order?: number
			/**
			 * @description The formatted post data.
			 * @example {
			 *       "_id": "60af88475f1b2c001f5d5f4d",
			 *       "summary": "Scheduled queue post",
			 *       "media": [],
			 *       "type": "post"
			 *     }
			 */
			post?: components['schemas']['GetPostFormattedSchema']
			/**
			 * @description The primary image URL for the post.
			 * @example https://example.com/images/post-image.png
			 */
			primaryImage?: string
			/**
			 * @description The ID of the queue this post belongs to
			 * @example 60af88475f1b2c001f5d5f4a
			 */
			queueId?: string
			/**
			 * @description The unique identifier of the queue item.
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			queueItemId?: string
			/**
			 * Format: date-time
			 * @description The date and time the post is scheduled to be published
			 * @example 2023-10-15T10:00:00.000Z
			 */
			scheduledDateTime?: string
			/**
			 * @description The timezone in which the post is scheduled
			 * @example America/New_York
			 */
			timezone?: string
			/**
			 * @description A list of content variations for the post.
			 * @example [
			 *       {
			 *         "_id": "60af88475f1b2c001f5d5f4c",
			 *         "content": "Check out our latest blog post! #marketing #socialmedia",
			 *         "mentions": [
			 *           {
			 *             "platform": "instagram",
			 *             "username": "example_user",
			 *             "offset": 10,
			 *             "length": 12
			 *           }
			 *         ],
			 *         "ogTags": {
			 *           "metaLink": "https://example.com",
			 *           "metaImage": "https://example.com/image.png",
			 *           "ogTitle": "Example Title"
			 *         }
			 *       }
			 *     ]
			 */
			variations?: components['schemas']['VariationDTO'][]
		}
		SearchPostDTO: {
			/**
			 * @description List of account Ids separated by comma as a string
			 * @example 660a83fc29deacac50033e2b_omaDY3RbWtTP511e808O_17841465964543589, 38bF83fc29deacac50033e2b_omaDY3RbWtr3P11e808O_17841465964543998
			 */
			accounts?: string
			/**
			 * @description From Date
			 * @example 2024-01-22T05:32:49.463Z
			 */
			fromDate?: string
			/**
			 * @description Include User Data
			 * @example true
			 */
			includeUsers?: string
			/**
			 * @description Maximum number of records to return. Send as a numeric string — a JSON number is rejected.
			 * @default 10
			 * @example 10
			 */
			limit: string
			/**
			 * @description Post Type must be one of the following values: post, story, reel, short
			 *
			 *     Matches the top-level `type` a post was created with (see the `type` field on Create Post), so only these three values can ever match a post.
			 * @example post
			 * @enum {string}
			 */
			postType?: 'post' | 'story' | 'reel'
			/**
			 * @description Number of records to skip for pagination. Send as a numeric string — a JSON number is rejected.
			 * @default 0
			 * @example 0
			 */
			skip: string
			/**
			 * @description To Date
			 * @example 2024-03-20T05:32:49.463Z
			 */
			toDate?: string
			/**
			 * @description type must be one of the following values: recent, all, scheduled, draft, failed, in_review, published, in_progress, pending and deleted
			 * @default all
			 * @example all
			 */
			type: string
		}
		SetAccountsDTO: {
			/**
			 * @description Account Ids
			 * @example [
			 *       "aF3KhyL8JIuBwzK3m7Ly_iVrVJ2uoXNF0wzcBzgl5_12554616564525983496"
			 *     ]
			 */
			accountIds: string[]
			/**
			 * @description Approver User Id
			 * @example o6241QsiRwUIJHyjuhos
			 */
			approver?: string
			/**
			 * @description CSV file type - determines the format of the CSV file being imported
			 * @example basic
			 * @enum {string}
			 */
			csvFileType?: 'basic' | 'advance'
			/**
			 * @description Name of file
			 * @example test.csv
			 */
			fileName: string
			/**
			 * @description File path
			 * @example omaDY3RbWtTP511e/social-import/d23d68c2-82c0-1db6e2.csv
			 */
			filePath: string
			/**
			 * @description Entries Count. rowsCount must be between 1 and number of posts in CSV
			 * @example 1
			 */
			rowsCount: number
			/**
			 * @description User ID
			 * @example ve9EPM428h8vShlRW1KT
			 */
			userId: string
		}
		SetAccountsResponseDTO: {
			/**
			 * @description Message
			 * @example Accounts Set Successfully
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "csvId": "6953a0be84b7ff10f6025d53"
			 *     }
			 */
			results?: components['schemas']['SetAccountsResultSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		SetAccountsResultSchema: {
			/**
			 * @description CSV Id
			 * @example 6953a0be84b7ff10f6025d53
			 */
			csvId: string
		}
		SetAccountsUnprocessableDTO: {
			/**
			 * @description Error type
			 * @example Unprocessable Entity
			 */
			error: string
			/**
			 * @description Validation error messages
			 * @example [
			 *       "accountIds should not be null or undefined",
			 *       "accountIds should not be empty",
			 *       "accountIds must be an array",
			 *       "Invalid account id in accountIds list"
			 *     ]
			 */
			message: string[]
			/**
			 * @description Exception name
			 * @example UnprocessableEntityException
			 */
			name: string
			/**
			 * @description Options
			 * @example {}
			 */
			options?: Record<string, never>
			/**
			 * @description HTTP Status
			 * @example 422
			 */
			status: number
			/**
			 * @description Status Code
			 * @example 422
			 */
			statusCode: number
			/**
			 * @description Trace ID for debugging
			 * @example 22b1c520-258a-4473-b378-a97ddfd9d1bc
			 */
			traceId?: string
		}
		SocialGoogleMediaAccountSchema: {
			/**
			 * @description Unique identifier of the connected social media account
			 * @example 65f2d989a4f2f1e5322c3856
			 */
			_id?: string
			/**
			 * @description Indicates if the account is currently active
			 * @example true
			 */
			active?: boolean
			/**
			 * @description Avatar or profile picture URL
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			avatar?: string
			/**
			 * Format: date-time
			 * @description created date
			 * @example 2024-03-14T11:03:37.015Z
			 */
			createdAt?: string
			/**
			 * @description Indicates if the account has been deleted
			 * @example true
			 */
			deleted?: boolean
			/**
			 * @description Location ID associated with this account
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			locationId?: string
			/**
			 * @description The Google location and account names submitted in the Attach Account request body, plus the store code, verification flag and address that were on the chosen location — set once at attach time and not refreshed afterwards.
			 * @example {
			 *       "locationId": "locations/17909648580344584627",
			 *       "accountId": "accounts/114659701071209971352",
			 *       "storeCode": "STORE-001",
			 *       "isVerified": "true"
			 *     }
			 */
			meta?: Record<string, never>
			/**
			 * @description Display name of the account
			 * @example Account Name
			 */
			name?: string
			/**
			 * @description OAuth provider account identifier
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			oAuthId?: string
			/**
			 * @description Legacy account identifier for backward compatibility
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			oldId?: string
			/**
			 * @description Original platform-specific account identifier
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			originId?: string
			/**
			 * @description Social media platform name
			 * @example google
			 * @enum {string}
			 */
			platform?:
				| 'google'
				| 'facebook'
				| 'instagram'
				| 'threads'
				| 'bluesky'
				| 'linkedin'
				| 'twitter'
				| 'tiktok'
				| 'youtube'
				| 'pinterest'
				| 'community'
			/**
			 * @description Type of account (e.g., location, page, profile)
			 * @example location
			 * @enum {string}
			 */
			type?: 'page' | 'group' | 'profile' | 'location' | 'business'
			/**
			 * Format: date-time
			 * @description updated date
			 * @example 2024-03-14T11:03:37.015Z
			 */
			updatedAt?: string
		}
		SocialMediaBlueskyAccountResponseDTO: {
			/**
			 * @description Message
			 * @example Added Bluesky Account
			 */
			message: string
			/**
			 * @description The connected account record that was created or updated.
			 * @example {
			 *       "_id": "65f2d989a4f2f1e5322c3856",
			 *       "oAuthId": "u37swmmLbA02zgqKPpxITe2",
			 *       "locationId": "u37swmmLbA02zgqKPpxITe2",
			 *       "originId": "did:plc:abc123",
			 *       "platform": "bluesky",
			 *       "type": "profile",
			 *       "name": "John Doe",
			 *       "avatar": "https://example.com/avatar.jpg",
			 *       "active": true,
			 *       "deleted": false
			 *     }
			 */
			results?: components['schemas']['SocialMediaBlueskyAccountSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		SocialMediaBlueskyAccountSchema: {
			/**
			 * @description MongoDB document ID of the social media account
			 * @example 65f2d989a4f2f1e5322c3856
			 */
			_id?: string
			/**
			 * @description Indicates if the account is currently active
			 * @example true
			 */
			active?: boolean
			/**
			 * @description Avatar or profile picture URL
			 * @example https://example.com/avatar.jpg
			 */
			avatar?: string
			/**
			 * Format: date-time
			 * @description created date
			 * @example 2024-03-14T11:03:37.015Z
			 */
			createdAt?: string
			/**
			 * @description Indicates if the account has been deleted
			 * @example true
			 */
			deleted?: boolean
			/**
			 * @description Location ID associated with this account
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			locationId?: string
			/**
			 * @description Additional metadata for the account
			 * @example {
			 *       "pageId": "u37swmmLbA02zgqKPpxITe2",
			 *       "page": {
			 *         "id": "u37swmmLbA02zgqKPpxITe2",
			 *         "name": "Account Name",
			 *         "avatar": "u37swmmLbA02zgqKPpxITe2"
			 *       },
			 *       "storeCode": "122",
			 *       "isVerified": "true",
			 *       "verified": true,
			 *       "protected": true,
			 *       "locationId": "u37swmmLbA02zgqKPpxITe2",
			 *       "accountId": "u37swmmLbA02zgqKPpxITe2",
			 *       "openId": "u37swmmLbA02zgqKPpxITe2",
			 *       "urn": "u37swmmLbA02zgqKPpxITe2",
			 *       "username": "testUser",
			 *       "storefrontAddress": {
			 *         "regionCode": "30021",
			 *         "languageCode": "E001",
			 *         "postalCode": "1221",
			 *         "administrativeArea": "Down Town",
			 *         "locality": "Louis Street",
			 *         "addressLines": [
			 *           "207",
			 *           "county"
			 *         ]
			 *       }
			 *     }
			 */
			meta?: Record<string, never>
			/**
			 * @description Display name of the account
			 * @example John Doe
			 */
			name?: string
			/**
			 * @description OAuth provider account identifier
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			oAuthId?: string
			/**
			 * @description Legacy account identifier for backward compatibility
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			oldId?: string
			/**
			 * @description Original platform-specific account identifier
			 * @example did:plc:abc123
			 */
			originId?: string
			/**
			 * @description Social media platform name
			 * @example bluesky
			 * @enum {string}
			 */
			platform?:
				| 'google'
				| 'facebook'
				| 'instagram'
				| 'threads'
				| 'bluesky'
				| 'linkedin'
				| 'twitter'
				| 'tiktok'
				| 'youtube'
				| 'pinterest'
				| 'community'
			/**
			 * @description type value must be profile
			 * @example profile
			 * @enum {string}
			 */
			type?: 'page' | 'group' | 'profile' | 'location' | 'business'
			/**
			 * Format: date-time
			 * @description updated date
			 * @example 2024-03-14T11:03:37.015Z
			 */
			updatedAt?: string
		}
		SocialMediaFacebookAccountSchema: {
			/**
			 * @description Unique identifier of the connected social media account
			 * @example 65f2d989a4f2f1e5322c3856
			 */
			_id?: string
			/**
			 * @description Indicates if the account is currently active
			 * @example true
			 */
			active?: boolean
			/**
			 * @description Avatar or profile picture URL
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			avatar?: string
			/**
			 * Format: date-time
			 * @description created date
			 * @example 2024-03-14T11:03:37.015Z
			 */
			createdAt?: string
			/**
			 * @description Indicates if the account has been deleted
			 * @example true
			 */
			deleted?: boolean
			/**
			 * @description Location ID associated with this account
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			locationId?: string
			/**
			 * @description Empty for a page attached through the standard page flow. For an account attached through the group-posting flow, holds the underlying page's `id`/`name`/`avatar` when the group is posted as a page rather than as the user themself.
			 * @example {}
			 */
			meta?: Record<string, never>
			/**
			 * @description Display name of the account
			 * @example Account Name
			 */
			name?: string
			/**
			 * @description OAuth provider account identifier
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			oAuthId?: string
			/**
			 * @description Legacy account identifier for backward compatibility
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			oldId?: string
			/**
			 * @description Original platform-specific account identifier
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			originId?: string
			/**
			 * @description Social media platform name
			 * @example facebook
			 * @enum {string}
			 */
			platform?:
				| 'google'
				| 'facebook'
				| 'instagram'
				| 'threads'
				| 'bluesky'
				| 'linkedin'
				| 'twitter'
				| 'tiktok'
				| 'youtube'
				| 'pinterest'
				| 'community'
			/**
			 * @description Type of the connected account: `page` when attached through the standard page flow (Attach Account), or `group` when attached through the group-posting flow (Attach Facebook Page to Group).
			 * @example page
			 * @enum {string}
			 */
			type?: 'page' | 'group' | 'profile' | 'location' | 'business'
			/**
			 * Format: date-time
			 * @description updated date
			 * @example 2024-03-14T11:03:37.015Z
			 */
			updatedAt?: string
		}
		SocialMediaFBAccountResponseDTO: {
			/**
			 * @description Human-readable message confirming the account was attached
			 * @example Added Facebook Account
			 */
			message: string
			/**
			 * @description The connected account record created (or updated) for the page that was just attached.
			 * @example {
			 *       "_id": "65f2d989a4f2f1e5322c3856",
			 *       "oAuthId": "u37swmmLbA02zgqKPpxITe2",
			 *       "locationId": "u37swmmLbA02zgqKPpxITe2",
			 *       "platform": "facebook",
			 *       "type": "page",
			 *       "name": "Account Name",
			 *       "active": true
			 *     }
			 */
			results?: components['schemas']['SocialMediaFacebookAccountSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Whether the Facebook page was successfully attached to the requesting location
			 * @example true
			 */
			success: boolean
		}
		SocialMediaGmbAccountResponseDTO: {
			/**
			 * @description Human-readable message confirming the account was attached
			 * @example Added Google Business Account
			 */
			message: string
			/**
			 * @description The connected account record created (or updated) for the location that was just attached.
			 * @example {
			 *       "_id": "65f2d989a4f2f1e5322c3856",
			 *       "oAuthId": "u37swmmLbA02zgqKPpxITe2",
			 *       "locationId": "u37swmmLbA02zgqKPpxITe2",
			 *       "platform": "google",
			 *       "type": "location",
			 *       "name": "Account Name",
			 *       "active": true
			 *     }
			 */
			results?: components['schemas']['SocialGoogleMediaAccountSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Whether the Google location was successfully attached to the requesting location
			 * @example true
			 */
			success: boolean
		}
		SocialMediaInstagramAccountResponseDTO: {
			/**
			 * @description Human-readable message confirming the account was attached
			 * @example Added Instagram Account
			 */
			message: string
			/**
			 * @description The connected account record created (or updated) for the Instagram account that was just attached.
			 * @example {
			 *       "_id": "65f2d989a4f2f1e5322c3856",
			 *       "oAuthId": "u37swmmLbA02zgqKPpxITe2",
			 *       "locationId": "u37swmmLbA02zgqKPpxITe2",
			 *       "platform": "instagram",
			 *       "type": "profile",
			 *       "name": "Profile Name",
			 *       "active": true
			 *     }
			 */
			results?: components['schemas']['SocialMediaInstagramAccountSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Whether the Instagram account was successfully attached to the requesting location
			 * @example true
			 */
			success: boolean
		}
		SocialMediaInstagramAccountSchema: {
			/**
			 * @description Unique identifier of the connected social media account
			 * @example 65f2d989a4f2f1e5322c3856
			 */
			_id?: string
			/**
			 * @description Indicates if the account is currently active
			 * @example true
			 */
			active?: boolean
			/**
			 * @description Avatar or profile picture URL
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			avatar?: string
			/**
			 * Format: date-time
			 * @description created date
			 * @example 2024-03-14T11:03:37.015Z
			 */
			createdAt?: string
			/**
			 * @description Indicates if the account has been deleted
			 * @example true
			 */
			deleted?: boolean
			/**
			 * @description Location ID associated with this account
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			locationId?: string
			/**
			 * @description Records how this account was connected, set once at attach time: `{ pageId, loginType: 'facebook' }` when connected via a linked Facebook Page, or `{ loginType: 'instagram' }` (no `pageId`) when connected via direct Instagram login.
			 * @example {
			 *       "pageId": "234234234242sd",
			 *       "loginType": "facebook"
			 *     }
			 */
			meta?: Record<string, never>
			/**
			 * @description Display name of the account
			 * @example Profile Name
			 */
			name?: string
			/**
			 * @description OAuth provider account identifier
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			oAuthId?: string
			/**
			 * @description Legacy account identifier for backward compatibility
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			oldId?: string
			/**
			 * @description Original platform-specific account identifier
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			originId?: string
			/**
			 * @description Social media platform name
			 * @example instagram
			 * @enum {string}
			 */
			platform?:
				| 'google'
				| 'facebook'
				| 'instagram'
				| 'threads'
				| 'bluesky'
				| 'linkedin'
				| 'twitter'
				| 'tiktok'
				| 'youtube'
				| 'pinterest'
				| 'community'
			/**
			 * @description Type of the connected account — always `profile` for Instagram.
			 * @example profile
			 * @enum {string}
			 */
			type?: 'page' | 'group' | 'profile' | 'location' | 'business'
			/**
			 * Format: date-time
			 * @description updated date
			 * @example 2024-03-14T11:03:37.015Z
			 */
			updatedAt?: string
		}
		SocialMediaLinkedInAccountResponseDTO: {
			/**
			 * @description Message
			 * @example Added LinkedIn Account
			 */
			message: string
			/**
			 * @description The connected account record just created or updated by this Attach Account call.
			 * @example {
			 *       "_id": "65f2d989a4f2f1e5322c3856",
			 *       "name": "Acme LinkedIn Page",
			 *       "platform": "linkedin",
			 *       "type": "page"
			 *     }
			 */
			results?: components['schemas']['SocialMediaLinkedInAccountSchema']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		SocialMediaLinkedInAccountSchema: {
			/**
			 * @description Unique identifier of the connected account record, generated when the page or profile is first attached. Use it as accountId in later calls such as Update Account Meta.
			 * @example 65f2d989a4f2f1e5322c3856
			 */
			_id?: string
			/**
			 * @description True while the account is connected and its token is valid; false once it needs to be reconnected.
			 * @example true
			 */
			active?: boolean
			/**
			 * @description Avatar image URL. If the Attach Account request included one, the backend downloads it and returns its own stable URL instead of the original one.
			 * @example https://storage.example.com/social-media-posting/linkedin/profile/65f2d989a4f2f1e5322c3856.jpg
			 */
			avatar?: string
			/**
			 * Format: date-time
			 * @description Timestamp the account was first attached.
			 * @example 2024-03-14T11:03:37.015Z
			 */
			createdAt?: string
			/**
			 * @description True once the account has been soft-deleted (disconnected); deleted accounts are excluded from Get Accounts results.
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Location the account is connected to.
			 * @example w37swmmLbA02zgqKPpxITe2
			 */
			locationId?: string
			/**
			 * @description LinkedIn-specific metadata. For LinkedIn this is always the urn of the connected page or profile.
			 * @example {
			 *       "urn": "urn:li:organization:80847980"
			 *     }
			 */
			meta?: Record<string, never>
			/**
			 * @description Display name of the page or profile, copied from the Attach Account request body.
			 * @example Profile Name
			 */
			name?: string
			/**
			 * @description ID of the LinkedIn OAuth record (the stored token pair) this account authenticates through.
			 * @example 65f2d989a4f2f1e5322c3850
			 */
			oAuthId?: string
			/**
			 * @description Composite legacy key built as {oAuthId}_{locationId}_{originId}_{type}, kept for backward compatibility with integrations that stored this format before _id was used as the account reference.
			 * @example 65f2d989a4f2f1e5322c3850_w37swmmLbA02zgqKPpxITe2_80847980_page
			 */
			oldId?: string
			/**
			 * @description LinkedIn page or member ID this account represents — the same value sent as originId in the Attach Account request.
			 * @example 80847980
			 */
			originId?: string
			/**
			 * @description Always 'linkedin' for a LinkedIn connected account.
			 * @example linkedin
			 * @enum {string}
			 */
			platform?:
				| 'google'
				| 'facebook'
				| 'instagram'
				| 'threads'
				| 'bluesky'
				| 'linkedin'
				| 'twitter'
				| 'tiktok'
				| 'youtube'
				| 'pinterest'
				| 'community'
			/**
			 * @description 'page' for a LinkedIn Company Page or 'profile' for a personal LinkedIn member — the only two account types LinkedIn supports.
			 * @example profile
			 * @enum {string}
			 */
			type?: 'page' | 'group' | 'profile' | 'location' | 'business'
			/**
			 * Format: date-time
			 * @description Timestamp of the most recent update to this record.
			 * @example 2024-03-14T11:03:37.015Z
			 */
			updatedAt?: string
		}
		SocialMediaTagSchema: {
			/**
			 * @description Unique identifier
			 * @example Lx1EI6YIgQYMQi0ytFXv
			 */
			_id?: string
			/**
			 * Format: date-time
			 * @description Date when the record was created
			 * @example 2023-08-02T00:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Created By User Id
			 * @example Lx1EI6YIgQYMQi0ytFXv
			 */
			createdBy?: string
			/**
			 * @description Deleted boolean value
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Location Id
			 * @example Lx1EI6YIgQYMQi0ytFXv
			 */
			locationId?: string
			/**
			 * @description Tag Name
			 * @example Primary Tag
			 */
			tag?: string
			/**
			 * Format: date-time
			 * @description Date when the record was last updated
			 * @example 2023-08-02T00:00:00.000Z
			 */
			updatedAt?: string
		}
		SocialMediaThreadsAccountResponseDTO: {
			/**
			 * @description Message
			 * @example Added Threads Account
			 */
			message: string
			/**
			 * @description The connected account record that was created or updated.
			 * @example {
			 *       "_id": "65f2d989a4f2f1e5322c3856",
			 *       "oAuthId": "u37swmmLbA02zgqKPpxITe2",
			 *       "locationId": "u37swmmLbA02zgqKPpxITe2",
			 *       "originId": "u37swmmLbA02zgqKPpxITe2",
			 *       "platform": "threads",
			 *       "type": "profile",
			 *       "name": "John Doe",
			 *       "avatar": "https://example.com/avatar.jpg",
			 *       "active": true,
			 *       "deleted": false
			 *     }
			 */
			results?: components['schemas']['SocialMediaThreadsAccountSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		SocialMediaThreadsAccountSchema: {
			/**
			 * @description MongoDB document ID of the social media account
			 * @example 65f2d989a4f2f1e5322c3856
			 */
			_id?: string
			/**
			 * @description Indicates if the account is currently active
			 * @example true
			 */
			active?: boolean
			/**
			 * @description Avatar or profile picture URL
			 * @example https://example.com/avatar.jpg
			 */
			avatar?: string
			/**
			 * Format: date-time
			 * @description created date
			 * @example 2024-03-14T11:03:37.015Z
			 */
			createdAt?: string
			/**
			 * @description Indicates if the account has been deleted
			 * @example true
			 */
			deleted?: boolean
			/**
			 * @description Location ID associated with this account
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			locationId?: string
			/**
			 * @description Additional metadata for the account
			 * @example {
			 *       "pageId": "u37swmmLbA02zgqKPpxITe2",
			 *       "page": {
			 *         "id": "u37swmmLbA02zgqKPpxITe2",
			 *         "name": "Account Name",
			 *         "avatar": "u37swmmLbA02zgqKPpxITe2"
			 *       },
			 *       "storeCode": "122",
			 *       "isVerified": "true",
			 *       "verified": true,
			 *       "protected": true,
			 *       "locationId": "u37swmmLbA02zgqKPpxITe2",
			 *       "accountId": "u37swmmLbA02zgqKPpxITe2",
			 *       "openId": "u37swmmLbA02zgqKPpxITe2",
			 *       "urn": "u37swmmLbA02zgqKPpxITe2",
			 *       "username": "testUser",
			 *       "storefrontAddress": {
			 *         "regionCode": "30021",
			 *         "languageCode": "E001",
			 *         "postalCode": "1221",
			 *         "administrativeArea": "Down Town",
			 *         "locality": "Louis Street",
			 *         "addressLines": [
			 *           "207",
			 *           "county"
			 *         ]
			 *       }
			 *     }
			 */
			meta?: Record<string, never>
			/**
			 * @description Display name of the account
			 * @example John Doe
			 */
			name?: string
			/**
			 * @description OAuth provider account identifier
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			oAuthId?: string
			/**
			 * @description Legacy account identifier for backward compatibility
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			oldId?: string
			/**
			 * @description Original platform-specific account identifier
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			originId?: string
			/**
			 * @description Social media platform name
			 * @example threads
			 * @enum {string}
			 */
			platform?:
				| 'google'
				| 'facebook'
				| 'instagram'
				| 'threads'
				| 'bluesky'
				| 'linkedin'
				| 'twitter'
				| 'tiktok'
				| 'youtube'
				| 'pinterest'
				| 'community'
			/**
			 * @description type value must be profile
			 * @example profile
			 * @enum {string}
			 */
			type?: 'page' | 'group' | 'profile' | 'location' | 'business'
			/**
			 * Format: date-time
			 * @description updated date
			 * @example 2024-03-14T11:03:37.015Z
			 */
			updatedAt?: string
		}
		SocialMediaTiktokAccountResponseDTO: {
			/**
			 * @description Message
			 * @example Added Tiktok Account
			 */
			message: string
			/**
			 * @description The connected account record just created or updated by this Attach Account call.
			 * @example {
			 *       "_id": "65f2d989a4f2f1e5322c3856",
			 *       "oAuthId": "u37swmmLbA02zgqKPpxITe2",
			 *       "locationId": "u37swmmLbA02zgqKPpxITe2",
			 *       "platform": "tiktok",
			 *       "type": "profile",
			 *       "name": "Account Name",
			 *       "active": true
			 *     }
			 */
			results?: components['schemas']['SocialMediaTiktokAccountSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		SocialMediaTiktokAccountSchema: {
			/**
			 * @description Unique identifier of the connected social media account
			 * @example 65f2d989a4f2f1e5322c3856
			 */
			_id?: string
			/**
			 * @description Indicates if the account is currently active
			 * @example true
			 */
			active?: boolean
			/**
			 * @description Avatar or profile picture URL
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			avatar?: string
			/**
			 * Format: date-time
			 * @description created date
			 * @example 2024-03-14T11:03:37.015Z
			 */
			createdAt?: string
			/**
			 * @description Indicates if the account has been deleted
			 * @example true
			 */
			deleted?: boolean
			/**
			 * @description Location ID associated with this account
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			locationId?: string
			/**
			 * @description Additional metadata for the account
			 * @example {
			 *       "pageId": "u37swmmLbA02zgqKPpxITe2",
			 *       "page": {
			 *         "id": "u37swmmLbA02zgqKPpxITe2",
			 *         "name": "Account Name",
			 *         "avatar": "u37swmmLbA02zgqKPpxITe2"
			 *       },
			 *       "storeCode": "122",
			 *       "isVerified": "true",
			 *       "verified": true,
			 *       "protected": true,
			 *       "locationId": "u37swmmLbA02zgqKPpxITe2",
			 *       "accountId": "u37swmmLbA02zgqKPpxITe2",
			 *       "openId": "u37swmmLbA02zgqKPpxITe2",
			 *       "urn": "u37swmmLbA02zgqKPpxITe2",
			 *       "username": "testUser",
			 *       "storefrontAddress": {
			 *         "regionCode": "30021",
			 *         "languageCode": "E001",
			 *         "postalCode": "1221",
			 *         "administrativeArea": "Down Town",
			 *         "locality": "Louis Street",
			 *         "addressLines": [
			 *           "207",
			 *           "county"
			 *         ]
			 *       }
			 *     }
			 */
			meta?: Record<string, never>
			/**
			 * @description Display name of the account
			 * @example Account Name
			 */
			name?: string
			/**
			 * @description OAuth provider account identifier
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			oAuthId?: string
			/**
			 * @description Legacy account identifier for backward compatibility
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			oldId?: string
			/**
			 * @description Original platform-specific account identifier
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			originId?: string
			/**
			 * @description Social media platform name
			 * @example tiktok
			 * @enum {string}
			 */
			platform?:
				| 'google'
				| 'facebook'
				| 'instagram'
				| 'threads'
				| 'bluesky'
				| 'linkedin'
				| 'twitter'
				| 'tiktok'
				| 'youtube'
				| 'pinterest'
				| 'community'
			/**
			 * @description type must be one of the following values: profile, business
			 * @example profile
			 * @enum {string}
			 */
			type?: 'page' | 'group' | 'profile' | 'location' | 'business'
			/**
			 * Format: date-time
			 * @description updated date
			 * @example 2024-03-14T11:03:37.015Z
			 */
			updatedAt?: string
		}
		SocialMediaYoutubeAccountResponseDTO: {
			/**
			 * @description Message
			 * @example Added Youtube Account
			 */
			message: string
			/**
			 * @description The connected account record that was created or updated.
			 * @example {
			 *       "_id": "65f2d989a4f2f1e5322c3856",
			 *       "oAuthId": "w37swmmLbA02zgqKPpxITe2",
			 *       "locationId": "w37swmmLbA02zgqKPpxITe2",
			 *       "originId": "UC_x5XG1OV2P6uZZ5FSM9Ttw",
			 *       "platform": "youtube",
			 *       "type": "profile",
			 *       "name": "Account Name",
			 *       "avatar": "https://yt3.ggpht.com/sample-channel-avatar=s240-c-k-c0x00ffffff-no-rj",
			 *       "meta": {
			 *         "verified": true,
			 *         "username": "@username"
			 *       },
			 *       "active": true,
			 *       "deleted": false
			 *     }
			 */
			results?: components['schemas']['SocialMediaYoutubeAccountSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		SocialMediaYoutubeAccountSchema: {
			/**
			 * @description Document ID of the connected social media account
			 * @example 65f2d989a4f2f1e5322c3856
			 */
			_id?: string
			/**
			 * @description Whether the account is currently active
			 * @example true
			 */
			active?: boolean
			/**
			 * @description Channel avatar URL
			 * @example https://yt3.ggpht.com/sample-channel-avatar=s240-c-k-c0x00ffffff-no-rj
			 */
			avatar?: string
			/**
			 * Format: date-time
			 * @description Created date
			 * @example 2024-03-14T11:03:37.015Z
			 */
			createdAt?: string
			/**
			 * @description Whether the account has been deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Location ID this account is connected to
			 * @example w37swmmLbA02zgqKPpxITe2
			 */
			locationId?: string
			/**
			 * @description Additional channel metadata captured at connect time
			 * @example {
			 *       "verified": true,
			 *       "username": "@username"
			 *     }
			 */
			meta?: Record<string, never>
			/**
			 * @description Channel display name
			 * @example Account Name
			 */
			name?: string
			/**
			 * @description OAuth provider account identifier
			 * @example w37swmmLbA02zgqKPpxITe2
			 */
			oAuthId?: string
			/**
			 * @description Legacy account identifier retained for backward compatibility
			 * @example w37swmmLbA02zgqKPpxITe2
			 */
			oldId?: string
			/**
			 * @description YouTube channel ID
			 * @example UC_x5XG1OV2P6uZZ5FSM9Ttw
			 */
			originId?: string
			/**
			 * @description Social media platform name
			 * @example youtube
			 * @enum {string}
			 */
			platform?:
				| 'google'
				| 'facebook'
				| 'instagram'
				| 'threads'
				| 'bluesky'
				| 'linkedin'
				| 'twitter'
				| 'tiktok'
				| 'youtube'
				| 'pinterest'
				| 'community'
			/**
			 * @description Account type. YouTube channels always connect as `profile`.
			 * @example profile
			 * @enum {string}
			 */
			type?: 'profile'
			/**
			 * Format: date-time
			 * @description Updated date
			 * @example 2024-03-14T11:03:37.015Z
			 */
			updatedAt?: string
		}
		StartDateSchema: {
			/**
			 * @description Start Date
			 * @example {
			 *       "year": 2024,
			 *       "month": 1,
			 *       "day": 15
			 *     }
			 */
			startDate?: components['schemas']['DateSchema']
			/**
			 * @description Start Time
			 * @example {
			 *       "hours": 10,
			 *       "minutes": 30,
			 *       "seconds": 0
			 *     }
			 */
			startTime?: components['schemas']['TimeSchema']
		}
		StartEditSessionDTO: {
			/**
			 * @description Location ID
			 * @example 609e126a1c4ae1001291e1b5
			 */
			locationId: string
		}
		StartEditSessionResponseDTO: {
			/**
			 * @description Number of items staged for editing.
			 * @example 25
			 */
			itemCount?: number
			/**
			 * @description Message
			 * @example Edit session started successfully
			 */
			message?: string
			/**
			 * @description The ID of the edit session.
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			sessionId?: string
		}
		StatisticsAgeDemographicsDTO: {
			/**
			 * @description Total audience count per age group, keyed by age range. Keys are `13-17`, `18-24`, `25-34`, `35-44`, `45-54`, `55-64` and `65+`.
			 * @example {
			 *       "13-17": 0,
			 *       "18-24": 0,
			 *       "25-34": 0,
			 *       "35-44": 0,
			 *       "45-54": 0,
			 *       "55-64": 0,
			 *       "65+": 0
			 *     }
			 */
			totals: {
				[key: string]: number
			}
		}
		StatisticsBreakdownsDTO: {
			/**
			 * @description Engagement metrics (likes, comments, shares, change), keyed by platform name.
			 * @example {
			 *       "instagram": {
			 *         "likes": 0,
			 *         "comments": 11,
			 *         "shares": 0,
			 *         "change": -66.67
			 *       }
			 *     }
			 */
			engagement: {
				[key: string]: components['schemas']['StatisticsEngagementPlatformDTO']
			}
			/**
			 * @description Impressions breakdown by platform.
			 * @example {
			 *       "total": 944,
			 *       "totalChange": -49.68,
			 *       "platforms": {
			 *         "instagram": {
			 *           "value": 239,
			 *           "change": 83.85
			 *         }
			 *       }
			 *     }
			 */
			impressions: components['schemas']['StatisticsMetricBreakdownDTO']
			/**
			 * @description Post count breakdown by platform.
			 * @example {
			 *       "total": 356,
			 *       "totalChange": -39.35,
			 *       "platforms": {
			 *         "instagram": {
			 *           "value": 46,
			 *           "change": -71.95
			 *         }
			 *       }
			 *     }
			 */
			posts: components['schemas']['StatisticsMetricBreakdownDTO']
			/**
			 * @description Reach breakdown by platform.
			 * @example {
			 *       "total": 354,
			 *       "totalChange": 98.88,
			 *       "platforms": {
			 *         "instagram": {
			 *           "value": 233,
			 *           "change": 128.43
			 *         }
			 *       }
			 *     }
			 */
			reach: components['schemas']['StatisticsMetricBreakdownDTO']
		}
		StatisticsDemographicsDTO: {
			/**
			 * @description Age distribution of the audience. Currently only populated from Instagram accounts.
			 * @example {
			 *       "totals": {
			 *         "13-17": 0,
			 *         "18-24": 0,
			 *         "25-34": 0,
			 *         "35-44": 0,
			 *         "45-54": 0,
			 *         "55-64": 0,
			 *         "65+": 0
			 *       }
			 *     }
			 */
			age: components['schemas']['StatisticsAgeDemographicsDTO']
			/**
			 * @description Gender distribution of the audience. Currently only populated from Instagram accounts.
			 * @example {
			 *       "totals": {
			 *         "male": {
			 *           "total": 0,
			 *           "percentage": 0
			 *         },
			 *         "female": {
			 *           "total": 0,
			 *           "percentage": 0
			 *         },
			 *         "unknown": {
			 *           "total": 0,
			 *           "percentage": 0
			 *         }
			 *       }
			 *     }
			 */
			gender: components['schemas']['StatisticsGenderDemographicsDTO']
		}
		StatisticsEngagementPlatformDTO: {
			/**
			 * @description Percentage change in total engagement (likes + comments + shares) versus the previous period.
			 * @example -66.67
			 */
			change: number
			/**
			 * @description Number of comments received on this platform.
			 * @example 11
			 */
			comments: number
			/**
			 * @description Number of likes received on this platform.
			 * @example 0
			 */
			likes: number
			/**
			 * @description Number of shares on this platform.
			 * @example 0
			 */
			shares: number
		}
		StatisticsGenderDemographicsDTO: {
			/**
			 * @description Total counts and percentages by gender.
			 * @example {
			 *       "male": {
			 *         "total": 0,
			 *         "percentage": 0
			 *       },
			 *       "female": {
			 *         "total": 0,
			 *         "percentage": 0
			 *       },
			 *       "unknown": {
			 *         "total": 0,
			 *         "percentage": 0
			 *       }
			 *     }
			 */
			totals: components['schemas']['StatisticsGenderTotalsDTO']
		}
		StatisticsGenderStatDTO: {
			/**
			 * @description Percentage of the total audience this gender bucket represents.
			 * @example 0
			 */
			percentage: number
			/**
			 * @description Total number of audience members in this gender bucket.
			 * @example 0
			 */
			total: number
		}
		StatisticsGenderTotalsDTO: {
			/**
			 * @description Female audience statistics.
			 * @example {
			 *       "total": 0,
			 *       "percentage": 0
			 *     }
			 */
			female: components['schemas']['StatisticsGenderStatDTO']
			/**
			 * @description Male audience statistics.
			 * @example {
			 *       "total": 0,
			 *       "percentage": 0
			 *     }
			 */
			male: components['schemas']['StatisticsGenderStatDTO']
			/**
			 * @description Audience statistics for followers with unspecified gender.
			 * @example {
			 *       "total": 0,
			 *       "percentage": 0
			 *     }
			 */
			unknown: components['schemas']['StatisticsGenderStatDTO']
		}
		StatisticsMetricBreakdownDTO: {
			/**
			 * @description Per-platform value and percentage change, keyed by platform name.
			 * @example {
			 *       "instagram": {
			 *         "value": 46,
			 *         "change": -71.95
			 *       }
			 *     }
			 */
			platforms: {
				[key: string]: components['schemas']['StatisticsPlatformValueChangeDTO']
			}
			/**
			 * @description Total value for this metric across all platforms.
			 * @example 356
			 */
			total: number
			/**
			 * @description Percentage change in the total versus the previous comparison period.
			 * @example -39.35
			 */
			totalChange: number
		}
		StatisticsPlatformSeriesDTO: {
			/**
			 * @description Per-time-bucket values for this platform, aligned index-for-index with results.dayRange.
			 * @example [
			 *       22,
			 *       6,
			 *       4,
			 *       69,
			 *       138,
			 *       0,
			 *       0
			 *     ]
			 */
			series: number[]
			/**
			 * @description Total value for this platform across the whole period.
			 * @example 239
			 */
			total: number
		}
		StatisticsPlatformTotalsDTO: {
			/**
			 * @description Daily follower totals and series, keyed by platform name.
			 * @example {
			 *       "instagram": {
			 *         "total": 0,
			 *         "series": [
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0
			 *         ]
			 *       }
			 *     }
			 */
			followers: {
				[key: string]: components['schemas']['StatisticsPlatformSeriesDTO']
			}
			/**
			 * @description Daily impression totals and series, keyed by platform name.
			 * @example {
			 *       "instagram": {
			 *         "total": 239,
			 *         "series": [
			 *           22,
			 *           6,
			 *           4,
			 *           69,
			 *           138,
			 *           0,
			 *           0
			 *         ]
			 *       }
			 *     }
			 */
			impressions: {
				[key: string]: components['schemas']['StatisticsPlatformSeriesDTO']
			}
			/**
			 * @description Daily like totals and series, keyed by platform name.
			 * @example {
			 *       "linkedin": {
			 *         "total": 1,
			 *         "series": [
			 *           0,
			 *           0,
			 *           0,
			 *           1,
			 *           0,
			 *           0,
			 *           0
			 *         ]
			 *       }
			 *     }
			 */
			likes: {
				[key: string]: components['schemas']['StatisticsPlatformSeriesDTO']
			}
		}
		StatisticsPlatformValueChangeDTO: {
			/**
			 * @description Percentage change versus the previous comparison period. 0 when there is no previous period or the previous value was 0.
			 * @example -71.95
			 */
			change: number
			/**
			 * @description Metric value for this platform in the current period.
			 * @example 46
			 */
			value: number
		}
		StatisticsPostPerformanceDTO: {
			/**
			 * @description Total comments per time bucket, summed across all platforms.
			 * @example [
			 *       0,
			 *       0,
			 *       0,
			 *       0,
			 *       0,
			 *       0,
			 *       0
			 *     ]
			 */
			comments: number[]
			/**
			 * @description Total impressions per time bucket, summed across all platforms.
			 * @example [
			 *       0,
			 *       0,
			 *       0,
			 *       0,
			 *       0,
			 *       0,
			 *       0
			 *     ]
			 */
			impressions: number[]
			/**
			 * @description Total likes per time bucket, summed across all platforms.
			 * @example [
			 *       0,
			 *       0,
			 *       0,
			 *       0,
			 *       0,
			 *       0,
			 *       0
			 *     ]
			 */
			likes: number[]
			/**
			 * @description Number of posts published per time bucket, keyed by platform name.
			 * @example {
			 *       "instagram": [
			 *         2,
			 *         1,
			 *         3,
			 *         0,
			 *         1,
			 *         2,
			 *         4
			 *       ],
			 *       "facebook": [
			 *         1,
			 *         0,
			 *         2,
			 *         1,
			 *         0,
			 *         1,
			 *         1
			 *       ]
			 *     }
			 */
			posts: {
				[key: string]: number[]
			}
		}
		StatisticsResponseDTO: {
			/**
			 * @description Human-readable status message confirming the analytics were built successfully.
			 * @example Analytics Built Successfully
			 */
			message: string
			/**
			 * @description Analytics data grouped by metrics and platforms for the requested accounts and date range.
			 * @example {
			 *       "dayRange": [
			 *         "Mon",
			 *         "Tue",
			 *         "Wed",
			 *         "Thu",
			 *         "Fri",
			 *         "Sat",
			 *         "Sun"
			 *       ],
			 *       "grouping": "daily",
			 *       "totals": {
			 *         "posts": 0,
			 *         "likes": 0,
			 *         "followers": 0,
			 *         "impressions": 0,
			 *         "comments": 0
			 *       },
			 *       "postPerformance": {
			 *         "posts": {
			 *           "google": [
			 *             0,
			 *             0,
			 *             0,
			 *             0,
			 *             0,
			 *             0,
			 *             0
			 *           ]
			 *         },
			 *         "impressions": [
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0
			 *         ],
			 *         "likes": [
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0
			 *         ],
			 *         "comments": [
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0
			 *         ]
			 *       },
			 *       "breakdowns": {
			 *         "posts": {
			 *           "total": 0,
			 *           "totalChange": 0,
			 *           "platforms": {
			 *             "google": {
			 *               "value": 0,
			 *               "change": 0
			 *             }
			 *           }
			 *         },
			 *         "impressions": {
			 *           "total": 0,
			 *           "totalChange": 0,
			 *           "platforms": {
			 *             "google": {
			 *               "value": 0,
			 *               "change": 0
			 *             }
			 *           }
			 *         },
			 *         "reach": {
			 *           "total": 0,
			 *           "totalChange": 0,
			 *           "platforms": {
			 *             "google": {
			 *               "value": 0,
			 *               "change": 0
			 *             }
			 *           }
			 *         },
			 *         "engagement": {
			 *           "google": {
			 *             "likes": 0,
			 *             "comments": 0,
			 *             "shares": 0,
			 *             "change": 0
			 *           }
			 *         }
			 *       },
			 *       "platformTotals": {
			 *         "impressions": {
			 *           "google": {
			 *             "total": 0,
			 *             "series": [
			 *               0,
			 *               0,
			 *               0,
			 *               0,
			 *               0,
			 *               0,
			 *               0
			 *             ]
			 *           }
			 *         },
			 *         "followers": {
			 *           "google": {
			 *             "total": 0,
			 *             "series": [
			 *               0,
			 *               0,
			 *               0,
			 *               0,
			 *               0,
			 *               0,
			 *               0
			 *             ]
			 *           }
			 *         },
			 *         "likes": {
			 *           "google": {
			 *             "total": 0,
			 *             "series": [
			 *               0,
			 *               0,
			 *               0,
			 *               0,
			 *               0,
			 *               0,
			 *               0
			 *             ]
			 *           }
			 *         }
			 *       },
			 *       "demographics": {
			 *         "gender": {
			 *           "totals": {
			 *             "male": {
			 *               "total": 0,
			 *               "percentage": 0
			 *             },
			 *             "female": {
			 *               "total": 0,
			 *               "percentage": 0
			 *             },
			 *             "unknown": {
			 *               "total": 0,
			 *               "percentage": 0
			 *             }
			 *           }
			 *         },
			 *         "age": {
			 *           "totals": {
			 *             "13-17": 0,
			 *             "18-24": 0,
			 *             "25-34": 0,
			 *             "35-44": 0,
			 *             "45-54": 0,
			 *             "55-64": 0,
			 *             "65+": 0
			 *           }
			 *         }
			 *       }
			 *     }
			 */
			results: components['schemas']['StatisticsResultsDTO']
			/**
			 * @description Trace ID for debugging
			 * @example 42fc8dd8-d55b-475f-944f-9efb90d77564
			 */
			traceId: string
		}
		StatisticsResultsDTO: {
			/**
			 * @description Detailed breakdowns by metric (posts, impressions, reach, engagement) and platform, including percentage change versus the comparison period.
			 * @example {
			 *       "posts": {
			 *         "total": 0,
			 *         "totalChange": 0,
			 *         "platforms": {
			 *           "google": {
			 *             "value": 0,
			 *             "change": 0
			 *           }
			 *         }
			 *       },
			 *       "impressions": {
			 *         "total": 0,
			 *         "totalChange": 0,
			 *         "platforms": {
			 *           "google": {
			 *             "value": 0,
			 *             "change": 0
			 *           }
			 *         }
			 *       },
			 *       "reach": {
			 *         "total": 0,
			 *         "totalChange": 0,
			 *         "platforms": {
			 *           "google": {
			 *             "value": 0,
			 *             "change": 0
			 *           }
			 *         }
			 *       },
			 *       "engagement": {
			 *         "google": {
			 *           "likes": 0,
			 *           "comments": 0,
			 *           "shares": 0,
			 *           "change": 0
			 *         }
			 *       }
			 *     }
			 */
			breakdowns: components['schemas']['StatisticsBreakdownsDTO']
			/**
			 * @description Display label for each time bucket in the period (weekday name for daily grouping, or a date-range label for bidaily/weekly/monthly/yearly grouping).
			 * @example [
			 *       "Mon",
			 *       "Tue",
			 *       "Wed",
			 *       "Thu",
			 *       "Fri",
			 *       "Sat",
			 *       "Sun"
			 *     ]
			 */
			dayRange: string[]
			/**
			 * @description Audience demographic breakdown by gender and age. Currently only populated for Instagram accounts.
			 * @example {
			 *       "gender": {
			 *         "totals": {
			 *           "male": {
			 *             "total": 0,
			 *             "percentage": 0
			 *           },
			 *           "female": {
			 *             "total": 0,
			 *             "percentage": 0
			 *           },
			 *           "unknown": {
			 *             "total": 0,
			 *             "percentage": 0
			 *           }
			 *         }
			 *       },
			 *       "age": {
			 *         "totals": {
			 *           "13-17": 0,
			 *           "18-24": 0,
			 *           "25-34": 0,
			 *           "35-44": 0,
			 *           "45-54": 0,
			 *           "55-64": 0,
			 *           "65+": 0
			 *         }
			 *       }
			 *     }
			 */
			demographics: components['schemas']['StatisticsDemographicsDTO']
			/**
			 * @description Time-bucket granularity used to build this response, derived from the length of the requested date range (daily up to 10 days, bidaily up to 20 days, weekly up to 60 days, otherwise monthly or yearly).
			 * @example daily
			 * @enum {string}
			 */
			grouping: 'daily' | 'bidaily' | 'weekly' | 'monthly' | 'yearly'
			/**
			 * @description Platform-wise totals with per-time-bucket series data for impressions, followers and likes.
			 * @example {
			 *       "impressions": {
			 *         "google": {
			 *           "total": 0,
			 *           "series": [
			 *             0,
			 *             0,
			 *             0,
			 *             0,
			 *             0,
			 *             0,
			 *             0
			 *           ]
			 *         }
			 *       },
			 *       "followers": {
			 *         "google": {
			 *           "total": 0,
			 *           "series": [
			 *             0,
			 *             0,
			 *             0,
			 *             0,
			 *             0,
			 *             0,
			 *             0
			 *           ]
			 *         }
			 *       },
			 *       "likes": {
			 *         "google": {
			 *           "total": 0,
			 *           "series": [
			 *             0,
			 *             0,
			 *             0,
			 *             0,
			 *             0,
			 *             0,
			 *             0
			 *           ]
			 *         }
			 *       }
			 *     }
			 */
			platformTotals: components['schemas']['StatisticsPlatformTotalsDTO']
			/**
			 * @description Post performance metrics over time, split by platform and by overall daily/bucketed totals.
			 * @example {
			 *       "posts": {
			 *         "google": [
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0,
			 *           0
			 *         ]
			 *       },
			 *       "impressions": [
			 *         0,
			 *         0,
			 *         0,
			 *         0,
			 *         0,
			 *         0,
			 *         0
			 *       ],
			 *       "likes": [
			 *         0,
			 *         0,
			 *         0,
			 *         0,
			 *         0,
			 *         0,
			 *         0
			 *       ],
			 *       "comments": [
			 *         0,
			 *         0,
			 *         0,
			 *         0,
			 *         0,
			 *         0,
			 *         0
			 *       ]
			 *     }
			 */
			postPerformance: components['schemas']['StatisticsPostPerformanceDTO']
			/**
			 * @description Aggregated metric totals for the current period.
			 * @example {
			 *       "posts": 0,
			 *       "likes": 0,
			 *       "followers": 0,
			 *       "impressions": 0,
			 *       "comments": 0
			 *     }
			 */
			totals: components['schemas']['StatisticsTotalsDTO']
		}
		StatisticsTotalsDTO: {
			/**
			 * @description Total number of comments received across all requested accounts in the period.
			 * @example 11
			 */
			comments: number
			/**
			 * @description Total number of followers across all requested accounts.
			 * @example 12000
			 */
			followers: number
			/**
			 * @description Total number of impressions across all posts in the period.
			 * @example 944
			 */
			impressions: number
			/**
			 * @description Total number of likes received across all requested accounts in the period.
			 * @example 46
			 */
			likes: number
			/**
			 * @description Total number of posts published across all requested accounts in the period.
			 * @example 356
			 */
			posts: number
		}
		ThreadsProfileSchema: {
			/**
			 * @description Avatar of profile
			 * @example https://example.com/avatar.jpg
			 */
			avatar?: string
			/**
			 * @description ID of profile
			 * @example u37swmmLbA02zgqKPpxITe2
			 */
			id?: string
			/**
			 * @description Is connected
			 * @example false
			 */
			isConnected?: boolean
			/**
			 * @description Name of profile
			 * @example John Doe
			 */
			name?: string
			/**
			 * @description Username of profile
			 * @example johndoe
			 */
			username?: string
		}
		TiktokPostSchema: {
			/**
			 * @description Automatically add background music to TikTok photo carousel posts.
			 *
			 *     **Note:** Only applicable when posting images. Ignored for video posts.
			 * @example false
			 */
			autoAddMusic?: boolean
			/**
			 * @description Allow users to comment on the post (video or photo). Default is determined by account settings.
			 * @example true
			 */
			enableComment?: boolean
			/**
			 * @description Allow users to create Duet videos with your content.
			 *
			 *     **Duet:** Side-by-side video featuring your content and the creator's reaction/addition.
			 *
			 *     **Note:** Only applicable to video posts. Ignored for photo posts.
			 * @example true
			 */
			enableDuet?: boolean
			/**
			 * @description Allow users to create Stitch videos with your content.
			 *
			 *     **Stitch:** Clips up to 5 seconds of your video that creators can use in their own videos.
			 *
			 *     **Note:** Only applicable to video posts. Ignored for photo posts.
			 * @example true
			 */
			enableStitch?: boolean
			/**
			 * @description Short title for TikTok photo carousel posts.
			 *
			 *     **Max length:** 90 UTF-16 characters
			 *
			 *     **Note:** Only applicable when posting images. Ignored for video posts.
			 * @example Check out these highlights
			 */
			photoTitle?: string
			/**
			 * @description Privacy level controlling who can view the post (video or photo).
			 *
			 *     **Available Values:**
			 *     - `PUBLIC_TO_EVERYONE` - Anyone can view (default)
			 *     - `MUTUAL_FOLLOW_FRIENDS` - Only mutual followers can view
			 *     - `SELF_ONLY` - Only you can view (private)
			 *
			 *     **Note:** If set to `SELF_ONLY`, `videoDisclosure` must be `false`.
			 * @example PUBLIC_TO_EVERYONE
			 * @enum {string}
			 */
			privacyLevel?:
				| 'PUBLIC_TO_EVERYONE'
				| 'MUTUAL_FOLLOW_FRIENDS'
				| 'SELF_ONLY'
			/**
			 * @description Indicates if the post (video or photo) promotes a third-party brand or product.
			 *
			 *     **Required:** Must be `true` if `videoDisclosure` is enabled and you're promoting another brand.
			 * @example false
			 */
			promoteOtherBrand?: boolean
			/**
			 * @description Indicates if the post (video or photo) promotes your own brand or product.
			 *
			 *     **Required:** Must be `true` if `videoDisclosure` is enabled and you're promoting your own brand.
			 * @example false
			 */
			promoteYourBrand?: boolean
			/**
			 * @description Enable branded content disclosure. Required when the post (video or photo) is promotional content.
			 *
			 *     **Validations:**
			 *     - Cannot be `true` if `privacyLevel` is `SELF_ONLY`
			 *     - If enabled, at least one of `promoteYourBrand` or `promoteOtherBrand` must be `true`
			 * @example false
			 */
			videoDisclosure?: boolean
		}
		TiktokProfileSchema: {
			/**
			 * @description URL of the account's profile image, as returned by TikTok.
			 * @example https://p16-sign-va.tiktokcdn.com/sample-avatar.jpeg
			 */
			avatar?: string
			/**
			 * @description The TikTok user's open_id, scoped to this app. Send this value back as originId when calling Attach Account.
			 * @example 7401982639320318982
			 */
			id?: string
			/**
			 * @description True when this profile was fetched through the TikTok Business API (a tiktok-business connect). Not present on profiles returned for the personal tiktok platform.
			 * @example true
			 */
			isBusinessAccount?: boolean
			/**
			 * @description True when this profile is already attached to the location as a connected account.
			 * @example true
			 */
			isConnected?: boolean
			/**
			 * @description Display name of the TikTok account.
			 * @example Account Name
			 */
			name?: string
			/**
			 * @description 'profile' for a personal TikTok creator login (tiktok platform) or 'business' for a TikTok Business Center login (tiktok-business platform).
			 * @example business
			 * @enum {string}
			 */
			type?: 'profile' | 'business'
			/**
			 * @description @handle of the TikTok account.
			 * @example user_name
			 */
			username?: string
			/**
			 * @description True when TikTok has verified the account. For a profile (personal creator) account this reflects the caller's own longUploadsStatus; for a business account it is only filled in once the profile is matched to an already-connected account, so it can be absent on a first-time business connect.
			 * @example true
			 */
			verified?: boolean
		}
		TimeSchema: {
			/**
			 * @description Hour component of the time (0-23)
			 * @example 23
			 */
			hours: number
			/**
			 * @description Minute component of the time (0-59)
			 * @example 56
			 */
			minutes: number
			/**
			 * @description Second component of the time (0-59)
			 * @example 34
			 */
			seconds: number
		}
		TimeSlotDTO: {
			/**
			 * @description Day of the week (0-6)
			 * @example 0
			 */
			dayOfWeek: number
			/**
			 * @description Time in HH:mm format
			 * @example 09:00
			 */
			time: string
		}
		TrendItemDto: {
			/**
			 * @description Extra facts about the item as `key`/`value` pairs.
			 * @example [
			 *       {
			 *         "key": "viewCount",
			 *         "value": "1.2M"
			 *       }
			 *     ]
			 */
			additionalMeta?: string[]
			/**
			 * @deprecated
			 * @description Short notes about the item, in English. Use `additionalMeta`.
			 * @example [
			 *       "1.2M views"
			 *     ]
			 */
			additionalSummary?: string[]
			/**
			 * @description Link to the source's own stats page for the item.
			 * @example https://trends.google.com/trends/explore?q=world%20cup%20draw
			 */
			analyticsUrl?: string
			/**
			 * @description True when the item was not in the previous scan of its list.
			 * @example true
			 */
			isNew?: boolean
			/**
			 * Format: date-time
			 * @description When the source dated the item; null when it did not.
			 * @example 2026-01-15T00:00:00.000Z
			 */
			itemDateCollected?: string | null
			/**
			 * @description The main number for the item, such as views or searches; `keyMetricUnit` says which.
			 * @example 14130147
			 */
			keyMetricNumber?: number
			/**
			 * @deprecated
			 * @description `keyMetricNumber` formatted in English, such as `14.1M views`. Use `keyMetricNumber` and `keyMetricUnit`.
			 * @example 14.1M views
			 */
			keyMetricText?: string
			/**
			 * @description What `keyMetricNumber` counts.
			 * @example views
			 * @enum {string|null}
			 */
			keyMetricUnit?:
				| 'views'
				| 'searches'
				| 'tweets'
				| 'posts'
				| 'videos'
				| 'growth'
				| null
			/**
			 * @description Position in the list, starting at 1.
			 * @example 1
			 */
			rank: number
			/**
			 * @description Image for the item.
			 * @example https://i.ytimg.com/vi/abc123xyz00/hqdefault.jpg
			 */
			thumbnailUrl?: string
			/**
			 * @description What is trending: a search term, video, page or pin title.
			 * @example world cup draw
			 */
			title: string
			/**
			 * @description Whether the item moved up (`rising`) or down (`falling`) since the previous scan; null when unknown.
			 * @example rising
			 * @enum {string|null}
			 */
			trend?: 'rising' | 'falling' | null
			/**
			 * @description Link to the item.
			 * @example https://www.youtube.com/watch?v=abc123xyz00
			 */
			url?: string
		}
		TrendListDto: {
			/**
			 * @description Which list this is: the source, then the chart, such as `google_trends_search_24h`.
			 * @example google_trends_search_24h
			 */
			name: string
			/**
			 * @description The ranked items, best first.
			 * @example [
			 *       {
			 *         "title": "world cup draw",
			 *         "rank": 1
			 *       }
			 *     ]
			 */
			trends: components['schemas']['TrendItemDto'][]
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
		UpdateCategoryQueueDTO: {
			/**
			 * @description Enable posting future content. Automatically Queue any New Posts Created in this Category.
			 * @example true
			 */
			enableFuturePosts?: boolean
			/**
			 * @description Location ID
			 * @example 609e126a1c4ae1001291e1b5
			 */
			locationId: string
			/**
			 * @description Prioritize new content over older content. When true, new items added via directToQueue will be placed at the top of the queue.
			 * @example false
			 */
			prioritizeNewContent?: boolean
			/**
			 * @description Skip Date Time in ISO format
			 * @example 2023-10-05T14:48:00.000Z
			 */
			skipDateTime?: string
			/**
			 * @description Skip legacy watermark cleanup when rescheduling posts
			 * @example false
			 */
			skipLegacyWatermark?: boolean
			/**
			 * @description Status of the Queue
			 * @example paused
			 * @enum {string}
			 */
			status?: 'active' | 'paused' | 'deleted'
			/**
			 * @description Time slots defining when posts should be published
			 * @example [
			 *       {
			 *         "dayOfWeek": 1,
			 *         "time": "09:00"
			 *       },
			 *       {
			 *         "dayOfWeek": 3,
			 *         "time": "14:30"
			 *       }
			 *     ]
			 */
			timeSlots?: components['schemas']['TimeSlotDTO'][]
		}
		UpdateCategoryQueueResponseDTO: {
			/**
			 * @description A message indicating the result of the operation. Examples: "Queue updated successfully.", "Queue paused successfully.", "Queue activated successfully.", "Queue deleted successfully."
			 * @example Queue paused successfully.
			 */
			message?: string
			/**
			 * @description The updated queue.
			 * @example {
			 *       "_id": "60af88475f1b2c001f5d5f4b",
			 *       "locationId": "location-123",
			 *       "categoryId": "6756f381be2553245b08d30c",
			 *       "timeSlots": [
			 *         {
			 *           "_id": "65f1a4e1b1d7f0b8d5a7d6a5",
			 *           "dayOfWeek": 1,
			 *           "time": "10:00"
			 *         }
			 *       ],
			 *       "enableFuturePosts": false,
			 *       "prioritizeNewContent": false,
			 *       "status": "active",
			 *       "startDate": "2023-01-01T12:00:00Z",
			 *       "totalPosts": 10,
			 *       "lastScheduledTime": "2023-01-01T12:00:00Z",
			 *       "createdBy": "user-123",
			 *       "createdAt": "2023-01-01T00:00:00Z",
			 *       "updatedAt": "2023-01-01T00:00:00Z",
			 *       "category": {
			 *         "_id": "6756f381be2553245b08d30c",
			 *         "name": "Category Name",
			 *         "primaryColor": "#FFFFFF",
			 *         "secondaryColor": "#000000",
			 *         "deleted": false,
			 *         "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *         "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *         "createdAt": "2024-12-09T13:41:21.385Z",
			 *         "updatedAt": "2024-12-09T13:41:21.385Z"
			 *       }
			 *     }
			 */
			queue?: components['schemas']['CategoryQueueDTO']
		}
		UpdatedSlotInfoDTO: {
			/**
			 * @description Indicates if this time slot is skipped
			 * @example false
			 */
			isSkipped?: boolean
			/**
			 * @description The ID of the queue item
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			itemId?: string
			/**
			 * @description The order value of the queue item. Use this to sort items for consistent display ordering.
			 * @example 18000
			 */
			order?: number
			/**
			 * Format: date-time
			 * @description The updated scheduled date/time for this item
			 * @example 2023-10-15T10:00:00.000Z
			 */
			scheduledDateTime?: string | null
		}
		UpdatePostSuccessfulResponseDTO: {
			/**
			 * @description Message
			 * @example Updated Post
			 */
			message: string
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		UpdateQueueItemDTO: {
			/**
			 * @description Location ID
			 * @example 609e126a1c4ae1001291e1b5
			 */
			locationId: string
			/**
			 * @description Modifications to the original post
			 * @example {
			 *       "summary": "Updated queued post content",
			 *       "media": []
			 *     }
			 */
			modifiedPostPayload?: components['schemas']['QueueModifiedPostDTO']
			/**
			 * @description New order value or position keyword (cyclic-aware). Accepts:
			 *     - A number: explicit order value calculated by FE as midpoint between adjacent items
			 *     - "top": place at cyclic top (first to be scheduled next)
			 *     - "bottom": place at cyclic bottom (last to be scheduled)
			 *
			 *     For positions between items, FE calculates: Math.floor((prevItem.order + nextItem.order) / 2)
			 * @example top
			 */
			newOrder?: number | string
			/**
			 * @description Primary media URL (image)
			 * @example http://example.com/media.png
			 */
			primaryImage?: string
			/**
			 * @description Edit session ID
			 * @example 60af88475f1b2c001f5d5f4b
			 */
			sessionId?: string
			/**
			 * @description Variations
			 * @example [
			 *       {
			 *         "content": "Try this variation",
			 *         "mentions": [],
			 *         "ogTags": {
			 *           "metaLink": "https://example.com"
			 *         }
			 *       }
			 *     ]
			 */
			variations?: components['schemas']['VariationInputDTO'][]
		}
		UpdateQueueItemResponseDTO: {
			/**
			 * @description Message
			 * @example Queue item updated successfully
			 */
			message?: string
			/**
			 * @description The updated queue item.
			 * @example {
			 *       "_id": "60af88475f1b2c001f5d5f4b",
			 *       "order": 1000,
			 *       "variations": [
			 *         {
			 *           "_id": "60af88475f1b2c001f5d5f4c",
			 *           "content": "Check out our latest blog post! #marketing #socialmedia",
			 *           "mentions": [
			 *             {
			 *               "platform": "instagram",
			 *               "username": "example_user",
			 *               "offset": 10,
			 *               "length": 12
			 *             }
			 *           ],
			 *           "ogTags": {
			 *             "metaLink": "https://example.com",
			 *             "metaImage": "https://example.com/image.png",
			 *             "ogTitle": "Example Title"
			 *           }
			 *         }
			 *       ],
			 *       "primaryImage": "https://example.com/images/post-image.png",
			 *       "postId": "60af88475f1b2c001f5d5f4d",
			 *       "post": {
			 *         "_id": "60af88475f1b2c001f5d5f4d",
			 *         "summary": "Scheduled queue post",
			 *         "media": [],
			 *         "type": "post"
			 *       },
			 *       "errors": [],
			 *       "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *       "scheduledVariationIndex": 0,
			 *       "isSkipped": false,
			 *       "currentVariation": 0
			 *     }
			 */
			queueItem?: components['schemas']['CreatedQueueItemWithVariationsDTO']
			/**
			 * @description Number of unique posts that had their slots changed
			 * @example 5
			 */
			totalPostsChanged?: number
			/**
			 * @description Updated slot information for items affected by reorder operation
			 * @example [
			 *       {
			 *         "itemId": "60af88475f1b2c001f5d5f4b",
			 *         "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *         "isSkipped": false,
			 *         "order": 18000
			 *       }
			 *     ]
			 */
			updatedSlots?: components['schemas']['UpdatedSlotInfoDTO'][]
		}
		UpdateTagDTO: {
			/**
			 * @description Array of Tag Ids
			 * @example [
			 *       "65fbdcfecc884f07e645ea8b"
			 *     ]
			 */
			tagIds: string[]
		}
		UpdateWatermarkTemplateRequestDTO: {
			/**
			 * @description Connected account IDs to re-bind this template to. Sending this replaces the current binding entirely. Use the [Get Accounts](./get-account) endpoint to look up account IDs.
			 * @example [
			 *       "507f1f77bcf86cd799439011",
			 *       "507f1f77bcf86cd799439012"
			 *     ]
			 */
			accountIds?: string[]
			/**
			 * @description Set true to soft-delete this template
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Watermark opacity. opacity value must be between 0 - 1
			 * @example 0.7
			 */
			opacity?: number
			/**
			 * @description Whether padding is applied around the watermark
			 * @example true
			 */
			padding?: boolean
			/**
			 * @description Watermark position. Position can be one of the following values: top-left, top-center, top-right, left-center, center, right-center, bottom-left, bottom-center, bottom-right
			 * @example top-left
			 * @enum {string}
			 */
			position?:
				| 'top-left'
				| 'top-right'
				| 'bottom-left'
				| 'bottom-right'
				| 'center'
				| 'top-center'
				| 'bottom-center'
				| 'left-center'
				| 'right-center'
			/**
			 * @description Scale factor for watermark. scale value must be between 0 - 1
			 * @example 0.5
			 */
			scale?: number
			/**
			 * @description Name of the watermark template
			 * @example DefaultTemplate
			 */
			templateName?: string
			/**
			 * @description URL of the watermark image. Must be a PNG or JPG file, minimum 200x200 pixels, and no larger than 5 MB.
			 * @example http://example.com/watermark.png
			 */
			watermarkImageUrl?: string
		}
		UploadFileResponseDTO: {
			/**
			 * @description Message
			 * @example Uploaded CSV
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "filePath": "omaDY3RbWtTP511e/social-import/d23d68c2-82c0-1db6e2.csv",
			 *       "rowsCount": 6,
			 *       "fileName": "sample.csv",
			 *       "fileSize": 1024,
			 *       "csvFileType": "basic"
			 *     }
			 */
			results?: components['schemas']['UploadFileResponseSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		UploadFileResponseSchema: {
			/**
			 * @description CSV file type
			 * @example basic
			 * @enum {string}
			 */
			csvFileType?: 'basic' | 'advance'
			/**
			 * @description Name of the uploaded file
			 * @example CSV Import Sample - CSV Import Sample.csv
			 */
			fileName?: string
			/**
			 * @description File path of uploaded CSV
			 * @example omaDY3RbWtTP511e/social-import/d23d68c2-82c0-1db6e2.csv
			 */
			filePath?: string
			/**
			 * @description Size of the file in bytes
			 * @example 1024
			 */
			fileSize?: number
			/**
			 * @description Number of rows in the CSV
			 * @example 6
			 */
			rowsCount?: number
		}
		ValidateUserMembershipResponseDTO: {
			/**
			 * @description Whether the contact can publish in this group. `true` only when the contact is an active member holding a role — the same condition enforced when a post is published.
			 * @example true
			 */
			isActive: boolean
			/**
			 * @description Membership details of the community member
			 * @example {
			 *       "contactId": "YBjxnYiXJKmoyV7WDjjG",
			 *       "fullName": "Jane Cooper",
			 *       "role": "admin",
			 *       "status": "Active"
			 *     }
			 */
			userDetails?: components['schemas']['CommunityMemberDTO']
		}
		ValidateUserMembershipSuccessfulResponseDTO: {
			/**
			 * @description Message
			 * @example Validated Community Member
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "isActive": true,
			 *       "userDetails": {
			 *         "contactId": "YBjxnYiXJKmoyV7WDjjG",
			 *         "fullName": "Jane Cooper",
			 *         "role": "admin",
			 *         "status": "Active"
			 *       }
			 *     }
			 */
			results?: components['schemas']['ValidateUserMembershipResponseDTO']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		VariationDTO: {
			/**
			 * @description The ID of the variation.
			 * @example 60af88475f1b2c001f5d5f4c
			 */
			_id?: string
			/**
			 * @description The text content of the variation.
			 * @example Check out our latest blog post! #marketing #socialmedia
			 */
			content?: string
			/**
			 * @description Platform-specific mentions within the content (e.g., @username references).
			 * @example [
			 *       {
			 *         "platform": "instagram",
			 *         "username": "example_user",
			 *         "offset": 10,
			 *         "length": 12
			 *       }
			 *     ]
			 */
			mentions?: Record<string, never>[]
			/**
			 * @description Open Graph tags for link previews.
			 * @example {
			 *       "metaLink": "https://example.com",
			 *       "metaImage": "https://example.com/image.png",
			 *       "ogTitle": "Example Title"
			 *     }
			 */
			ogTags?: components['schemas']['OgTagsDTO']
		}
		VariationInputDTO: {
			/**
			 * @description The text content of the variation.
			 * @example Check out our latest blog post! #marketing #socialmedia
			 */
			content?: string
			/**
			 * @description Platform-specific mentions within the content (e.g., @username references).
			 * @example [
			 *       {
			 *         "platform": "instagram",
			 *         "username": "example_user",
			 *         "offset": 10,
			 *         "length": 12
			 *       }
			 *     ]
			 */
			mentions?: Record<string, never>[]
			/**
			 * @description Open Graph tags for link previews.
			 * @example {
			 *       "metaLink": "https://example.com",
			 *       "ogTitle": "Article Title"
			 *     }
			 */
			ogTags?: components['schemas']['OgTagsInputDTO']
		}
		WatermarkTemplateListMetaSchema: {
			/**
			 * @description Total number of templates
			 * @example 1
			 */
			count: number
			/**
			 * @description Indicates if legacy watermarks exist (templates with no accounts associated)
			 * @example false
			 */
			usingLegacy: boolean
		}
		WatermarkTemplateListPayloadSchema: {
			/**
			 * @description Pagination metadata
			 * @example {
			 *       "count": 1,
			 *       "usingLegacy": false
			 *     }
			 */
			meta: components['schemas']['WatermarkTemplateListMetaSchema']
			/**
			 * @description List of watermark templates
			 * @example [
			 *       {
			 *         "_id": "665f1bac78fda9b6c5f48012",
			 *         "watermarkImageUrl": "http://example.com/watermark.png",
			 *         "position": "top-left",
			 *         "scale": 0.5,
			 *         "opacity": 0.7,
			 *         "padding": true,
			 *         "templateName": "DefaultTemplate",
			 *         "locationId": "ve9EPM428h8vShlRW1KT",
			 *         "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
			 *         "accountIds": [
			 *           "507f1f77bcf86cd799439011",
			 *           "507f1f77bcf86cd799439012"
			 *         ],
			 *         "deleted": false,
			 *         "createdAt": "2024-07-24T10:21:00.123Z",
			 *         "updatedAt": "2024-07-24T10:21:00.123Z"
			 *       }
			 *     ]
			 */
			watermarks: components['schemas']['WatermarkTemplateSchema'][]
		}
		WatermarkTemplateListResponseDTO: {
			/**
			 * @description Message
			 * @example Created Watermark Image
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "watermarks": [
			 *         {
			 *           "_id": "665f1bac78fda9b6c5f48012",
			 *           "watermarkImageUrl": "http://example.com/watermark.png",
			 *           "position": "top-left",
			 *           "scale": 0.5,
			 *           "opacity": 0.7,
			 *           "padding": true,
			 *           "templateName": "DefaultTemplate",
			 *           "locationId": "ve9EPM428h8vShlRW1KT",
			 *           "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
			 *           "accountIds": [
			 *             "507f1f77bcf86cd799439011",
			 *             "507f1f77bcf86cd799439012"
			 *           ],
			 *           "deleted": false,
			 *           "createdAt": "2024-07-24T10:21:00.123Z",
			 *           "updatedAt": "2024-07-24T10:21:00.123Z"
			 *         }
			 *       ],
			 *       "meta": {
			 *         "count": 1,
			 *         "usingLegacy": false
			 *       }
			 *     }
			 */
			results?: components['schemas']['WatermarkTemplateListPayloadSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		WatermarkTemplateResponseDTO: {
			/**
			 * @description Message
			 * @example Created Watermark Image
			 */
			message: string
			/**
			 * @description Requested Results
			 * @example {
			 *       "_id": "665f1bac78fda9b6c5f48012",
			 *       "watermarkImageUrl": "http://example.com/watermark.png",
			 *       "position": "top-left",
			 *       "scale": 0.5,
			 *       "opacity": 0.7,
			 *       "padding": true,
			 *       "templateName": "DefaultTemplate",
			 *       "locationId": "ve9EPM428h8vShlRW1KT",
			 *       "createdBy": "Lx1EI6YIgQYMQi0ytFXv",
			 *       "accountIds": [
			 *         "507f1f77bcf86cd799439011",
			 *         "507f1f77bcf86cd799439012"
			 *       ],
			 *       "deleted": false,
			 *       "createdAt": "2024-07-24T10:21:00.123Z",
			 *       "updatedAt": "2024-07-24T10:21:00.123Z"
			 *     }
			 */
			results?: components['schemas']['WatermarkTemplateSchema']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
		}
		WatermarkTemplateSchema: {
			/**
			 * @description Template Id
			 * @example 665f1bac78fda9b6c5f48012
			 */
			_id: string
			/**
			 * @description Connected account IDs the template is bound to. These IDs map user accounts to this template at post-publish time. Use the [Get Accounts](./get-account) endpoint to look up account IDs.
			 * @example [
			 *       "507f1f77bcf86cd799439011",
			 *       "507f1f77bcf86cd799439012"
			 *     ]
			 */
			accountIds: string[]
			/**
			 * Format: date-time
			 * @description Template created timestamp
			 * @example 2024-07-24T10:21:00.123Z
			 */
			createdAt?: string
			/**
			 * @description User ID that created the template
			 * @example Lx1EI6YIgQYMQi0ytFXv
			 */
			createdBy: string
			/**
			 * @description Indicates whether template is soft deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Location ID this template belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Watermark opacity. opacity value must be between 0 - 1
			 * @example 0.7
			 */
			opacity: number
			/**
			 * @description Whether padding is applied around the watermark
			 * @example true
			 */
			padding: boolean
			/**
			 * @description Watermark position. Position can be one of the following values: top-left, top-center, top-right, left-center, center, right-center, bottom-left, bottom-center, bottom-right
			 * @example top-left
			 * @enum {string}
			 */
			position:
				| 'top-left'
				| 'top-right'
				| 'bottom-left'
				| 'bottom-right'
				| 'center'
				| 'top-center'
				| 'bottom-center'
				| 'left-center'
				| 'right-center'
			/**
			 * @description Scale factor for watermark. scale value must be between 0 - 1
			 * @example 0.5
			 */
			scale: number
			/**
			 * @description Name of the watermark template
			 * @example DefaultTemplate
			 */
			templateName: string
			/**
			 * Format: date-time
			 * @description Template updated timestamp
			 * @example 2024-07-24T10:21:00.123Z
			 */
			updatedAt?: string
			/**
			 * @description Watermark Image URL
			 * @example http://example.com/watermark.png
			 */
			watermarkImageUrl: string
		}
		WrappedCloneQueueItemResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Queue item cloned successfully",
			 *       "queueItem": {
			 *         "_id": "60af88475f1b2c001f5d5f4b",
			 *         "order": 1000,
			 *         "variations": [
			 *           {
			 *             "_id": "60af88475f1b2c001f5d5f4c",
			 *             "content": "Check out our latest blog post! #marketing #socialmedia",
			 *             "mentions": [
			 *               {
			 *                 "platform": "instagram",
			 *                 "username": "example_user",
			 *                 "offset": 10,
			 *                 "length": 12
			 *               }
			 *             ],
			 *             "ogTags": {
			 *               "metaLink": "https://example.com",
			 *               "metaImage": "https://example.com/image.png",
			 *               "ogTitle": "Example Title"
			 *             }
			 *           }
			 *         ],
			 *         "primaryImage": "https://example.com/images/post-image.png",
			 *         "postId": "60af88475f1b2c001f5d5f4d",
			 *         "post": {
			 *           "_id": "60af88475f1b2c001f5d5f4d",
			 *           "summary": "Scheduled queue post",
			 *           "media": [],
			 *           "type": "post"
			 *         },
			 *         "errors": [],
			 *         "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *         "scheduledVariationIndex": 0,
			 *         "isSkipped": false,
			 *         "currentVariation": 0
			 *       }
			 *     }
			 */
			results: components['schemas']['CloneQueueItemResponseDTO']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedCreateCategoryQueueResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Queue created successfully",
			 *       "queue": {
			 *         "_id": "686ebf10c78c233e45c28d66",
			 *         "locationId": "Qp26qppJgfrTZis7jsBy",
			 *         "categoryId": "683702938b19583ce320e5eb",
			 *         "timeSlots": [
			 *           {
			 *             "_id": "686ebf10c78c23d665c28d67",
			 *             "dayOfWeek": 0,
			 *             "time": "00:00"
			 *           }
			 *         ],
			 *         "enableFuturePosts": true,
			 *         "prioritizeNewContent": true,
			 *         "status": "draft",
			 *         "startDate": "2025-07-09T19:12:16.363Z",
			 *         "skipDateTime": [],
			 *         "totalPosts": 0,
			 *         "lastScheduledTime": null,
			 *         "createdBy": "uefV3MmLHs2sjJr2KfmL",
			 *         "createdAt": "2025-07-09T19:12:16.366Z",
			 *         "updatedAt": "2025-07-09T19:12:16.366Z"
			 *       }
			 *     }
			 */
			results: components['schemas']['CreateCategoryQueueResponseDTO']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedCreateQueueItemResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Queue item created successfully",
			 *       "queueItem": {
			 *         "_id": "60af88475f1b2c001f5d5f4b",
			 *         "order": 1000,
			 *         "variations": [
			 *           {
			 *             "_id": "60af88475f1b2c001f5d5f4c",
			 *             "content": "Check out our latest blog post! #marketing #socialmedia",
			 *             "mentions": [
			 *               {
			 *                 "platform": "instagram",
			 *                 "username": "example_user",
			 *                 "offset": 10,
			 *                 "length": 12
			 *               }
			 *             ],
			 *             "ogTags": {
			 *               "metaLink": "https://example.com",
			 *               "metaImage": "https://example.com/image.png",
			 *               "ogTitle": "Example Title"
			 *             }
			 *           }
			 *         ],
			 *         "primaryImage": "https://example.com/images/post-image.png",
			 *         "postId": "60af88475f1b2c001f5d5f4d",
			 *         "post": {
			 *           "_id": "60af88475f1b2c001f5d5f4d",
			 *           "summary": "Scheduled queue post",
			 *           "media": [],
			 *           "type": "post"
			 *         },
			 *         "errors": [],
			 *         "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *         "scheduledVariationIndex": 0,
			 *         "isSkipped": false,
			 *         "currentVariation": 0
			 *       }
			 *     }
			 */
			results: components['schemas']['CreateQueueItemResponseDTO']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedDeleteActivePostResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Current post deleted and next post scheduled successfully"
			 *     }
			 */
			results: components['schemas']['DeleteActivePostResponseDTO']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedDiscardEditSessionResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Edit session discarded successfully"
			 *     }
			 */
			results: components['schemas']['DiscardEditSessionResponseDTO']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedEditSessionCalendarResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Edit session calendar fetched successfully",
			 *       "scheduledPosts": [
			 *         {
			 *           "_id": "60af88475f1b2c001f5d5f4b",
			 *           "order": 1000,
			 *           "variations": [
			 *             {
			 *               "_id": "60af88475f1b2c001f5d5f4c",
			 *               "content": "Check out our latest blog post! #marketing #socialmedia",
			 *               "mentions": [
			 *                 {
			 *                   "platform": "instagram",
			 *                   "username": "example_user",
			 *                   "offset": 10,
			 *                   "length": 12
			 *                 }
			 *               ],
			 *               "ogTags": {
			 *                 "metaLink": "https://example.com",
			 *                 "metaImage": "https://example.com/image.png",
			 *                 "ogTitle": "Example Title"
			 *               }
			 *             }
			 *           ],
			 *           "primaryImage": "https://example.com/images/post-image.png",
			 *           "postId": "60af88475f1b2c001f5d5f4d",
			 *           "post": {
			 *             "_id": "60af88475f1b2c001f5d5f4d",
			 *             "summary": "Scheduled queue post",
			 *             "media": [],
			 *             "type": "post"
			 *           },
			 *           "errors": [],
			 *           "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *           "scheduledVariationIndex": 0,
			 *           "isSkipped": false,
			 *           "category": {
			 *             "_id": "6756f381be2553245b08d30c",
			 *             "name": "Category Name",
			 *             "primaryColor": "#FFFFFF",
			 *             "secondaryColor": "#000000",
			 *             "deleted": false,
			 *             "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *             "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *             "createdAt": "2024-12-09T13:41:21.385Z",
			 *             "updatedAt": "2024-12-09T13:41:21.385Z"
			 *           },
			 *           "timezone": "America/New_York",
			 *           "isDraft": true,
			 *           "originalItemId": "60af88475f1b2c001f5d5f4b"
			 *         }
			 *       ],
			 *       "total": 25,
			 *       "timezone": "America/New_York"
			 *     }
			 */
			results: components['schemas']['EditSessionCalendarResponseDTO']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedFetchAvailableCategoriesResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Available categories fetched successfully",
			 *       "categories": [
			 *         {
			 *           "_id": "6756f381be2553245b08d30c",
			 *           "name": "Category Name",
			 *           "primaryColor": "#FFFFFF",
			 *           "secondaryColor": "#000000",
			 *           "deleted": false,
			 *           "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *           "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *           "createdAt": "2024-12-09T13:41:21.385Z",
			 *           "updatedAt": "2024-12-09T13:41:21.385Z",
			 *           "publishedPostsCount": 80,
			 *           "status": "in_queue",
			 *           "queueDetails": {
			 *             "queueId": "67fc07c6d7657c9aee764762",
			 *             "prioritizeNewContent": false,
			 *             "enableFuturePosts": true
			 *           }
			 *         }
			 *       ],
			 *       "meta": {
			 *         "count": "100"
			 *       }
			 *     }
			 */
			results: components['schemas']['FetchAvailableCategoriesResponseDTO']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedFetchCalendarListResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Calendar list fetched successfully",
			 *       "scheduledPosts": [
			 *         {
			 *           "_id": "60af88475f1b2c001f5d5f4b",
			 *           "order": 1000,
			 *           "variations": [
			 *             {
			 *               "_id": "60af88475f1b2c001f5d5f4c",
			 *               "content": "Check out our latest blog post! #marketing #socialmedia",
			 *               "mentions": [
			 *                 {
			 *                   "platform": "instagram",
			 *                   "username": "example_user",
			 *                   "offset": 10,
			 *                   "length": 12
			 *                 }
			 *               ],
			 *               "ogTags": {
			 *                 "metaLink": "https://example.com",
			 *                 "metaImage": "https://example.com/image.png",
			 *                 "ogTitle": "Example Title"
			 *               }
			 *             }
			 *           ],
			 *           "primaryImage": "https://example.com/images/post-image.png",
			 *           "postId": "60af88475f1b2c001f5d5f4d",
			 *           "post": {
			 *             "_id": "60af88475f1b2c001f5d5f4d",
			 *             "summary": "Scheduled queue post",
			 *             "media": [],
			 *             "type": "post"
			 *           },
			 *           "errors": [],
			 *           "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *           "scheduledVariationIndex": 0,
			 *           "isSkipped": false,
			 *           "category": {
			 *             "_id": "6756f381be2553245b08d30c",
			 *             "name": "Category Name",
			 *             "primaryColor": "#FFFFFF",
			 *             "secondaryColor": "#000000",
			 *             "deleted": false,
			 *             "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *             "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *             "createdAt": "2024-12-09T13:41:21.385Z",
			 *             "updatedAt": "2024-12-09T13:41:21.385Z"
			 *           },
			 *           "timezone": "America/New_York"
			 *         }
			 *       ],
			 *       "total": 25,
			 *       "timezone": "America/New_York"
			 *     }
			 */
			results: components['schemas']['FetchCalendarListResponseDTO']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedFetchCategoryQueuesResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Queues fetched successfully",
			 *       "queues": [
			 *         {
			 *           "_id": "60af88475f1b2c001f5d5f4b",
			 *           "locationId": "location-123",
			 *           "categoryId": "6756f381be2553245b08d30c",
			 *           "timeSlots": [
			 *             {
			 *               "_id": "65f1a4e1b1d7f0b8d5a7d6a5",
			 *               "dayOfWeek": 1,
			 *               "time": "10:00"
			 *             }
			 *           ],
			 *           "enableFuturePosts": false,
			 *           "prioritizeNewContent": false,
			 *           "status": "active",
			 *           "startDate": "2023-01-01T12:00:00Z",
			 *           "totalPosts": 10,
			 *           "lastScheduledTime": "2023-01-01T12:00:00Z",
			 *           "createdBy": "user-123",
			 *           "createdAt": "2023-01-01T00:00:00Z",
			 *           "updatedAt": "2023-01-01T00:00:00Z",
			 *           "category": {
			 *             "_id": "6756f381be2553245b08d30c",
			 *             "name": "Category Name",
			 *             "primaryColor": "#FFFFFF",
			 *             "secondaryColor": "#000000",
			 *             "deleted": false,
			 *             "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *             "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *             "createdAt": "2024-12-09T13:41:21.385Z",
			 *             "updatedAt": "2024-12-09T13:41:21.385Z"
			 *           }
			 *         }
			 *       ],
			 *       "meta": {
			 *         "count": "100"
			 *       }
			 *     }
			 */
			results: components['schemas']['FetchCategoryQueuesResponseDTO']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedFetchQueueByIdResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Queue fetched successfully",
			 *       "queue": {
			 *         "_id": "60af88475f1b2c001f5d5f4b",
			 *         "locationId": "location-123",
			 *         "categoryId": "6756f381be2553245b08d30c",
			 *         "timeSlots": [
			 *           {
			 *             "_id": "65f1a4e1b1d7f0b8d5a7d6a5",
			 *             "dayOfWeek": 1,
			 *             "time": "10:00"
			 *           }
			 *         ],
			 *         "enableFuturePosts": false,
			 *         "prioritizeNewContent": false,
			 *         "status": "active",
			 *         "startDate": "2023-01-01T12:00:00Z",
			 *         "totalPosts": 10,
			 *         "lastScheduledTime": "2023-01-01T12:00:00Z",
			 *         "createdBy": "user-123",
			 *         "createdAt": "2023-01-01T00:00:00Z",
			 *         "updatedAt": "2023-01-01T00:00:00Z",
			 *         "category": {
			 *           "_id": "6756f381be2553245b08d30c",
			 *           "name": "Category Name",
			 *           "primaryColor": "#FFFFFF",
			 *           "secondaryColor": "#000000",
			 *           "deleted": false,
			 *           "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *           "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *           "createdAt": "2024-12-09T13:41:21.385Z",
			 *           "updatedAt": "2024-12-09T13:41:21.385Z"
			 *         }
			 *       }
			 *     }
			 */
			results: components['schemas']['FetchQueueByIdResponseDTO']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedFetchQueueItemsResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Queue items fetched successfully",
			 *       "items": [
			 *         {
			 *           "_id": "60af88475f1b2c001f5d5f4b",
			 *           "order": 1000,
			 *           "variations": [
			 *             {
			 *               "_id": "60af88475f1b2c001f5d5f4c",
			 *               "content": "Check out our latest blog post! #marketing #socialmedia",
			 *               "mentions": [
			 *                 {
			 *                   "platform": "instagram",
			 *                   "username": "example_user",
			 *                   "offset": 10,
			 *                   "length": 12
			 *                 }
			 *               ],
			 *               "ogTags": {
			 *                 "metaLink": "https://example.com",
			 *                 "metaImage": "https://example.com/image.png",
			 *                 "ogTitle": "Example Title"
			 *               }
			 *             }
			 *           ],
			 *           "primaryImage": "https://example.com/images/post-image.png",
			 *           "postId": "60af88475f1b2c001f5d5f4d",
			 *           "post": {
			 *             "_id": "60af88475f1b2c001f5d5f4d",
			 *             "summary": "Scheduled queue post",
			 *             "media": [],
			 *             "type": "post"
			 *           },
			 *           "errors": [],
			 *           "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *           "scheduledVariationIndex": 0,
			 *           "isSkipped": false
			 *         }
			 *       ],
			 *       "meta": {
			 *         "count": "100",
			 *         "skip": 0,
			 *         "limit": 10
			 *       }
			 *     }
			 */
			results: components['schemas']['FetchQueueItemsResponseDTO']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedFetchSlotsResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Slots fetched successfully",
			 *       "slots": [
			 *         {
			 *           "itemId": "60af88475f1b2c001f5d5f4b",
			 *           "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *           "isSkipped": false,
			 *           "order": 18000
			 *         }
			 *       ],
			 *       "total": 100,
			 *       "skip": 0,
			 *       "limit": 20,
			 *       "timezone": "America/New_York"
			 *     }
			 */
			results: components['schemas']['FetchSlotsResponseDTO']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedGeneralSuccessResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "The queue item has been successfully deleted.",
			 *       "updatedSlots": [
			 *         {
			 *           "itemId": "60af88475f1b2c001f5d5f4b",
			 *           "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *           "isSkipped": false,
			 *           "order": 18000
			 *         }
			 *       ],
			 *       "totalPostsChanged": 5
			 *     }
			 */
			results: components['schemas']['GeneralSuccessResponseDTO']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedResetQueueItemResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Queue item reset successfully",
			 *       "queueItem": {
			 *         "_id": "60af88475f1b2c001f5d5f4b",
			 *         "order": 1000,
			 *         "variations": [
			 *           {
			 *             "_id": "60af88475f1b2c001f5d5f4c",
			 *             "content": "Check out our latest blog post! #marketing #socialmedia",
			 *             "mentions": [
			 *               {
			 *                 "platform": "instagram",
			 *                 "username": "example_user",
			 *                 "offset": 10,
			 *                 "length": 12
			 *               }
			 *             ],
			 *             "ogTags": {
			 *               "metaLink": "https://example.com",
			 *               "metaImage": "https://example.com/image.png",
			 *               "ogTitle": "Example Title"
			 *             }
			 *           }
			 *         ],
			 *         "primaryImage": "https://example.com/images/post-image.png",
			 *         "postId": "60af88475f1b2c001f5d5f4d",
			 *         "post": {
			 *           "_id": "60af88475f1b2c001f5d5f4d",
			 *           "summary": "Scheduled queue post",
			 *           "media": [],
			 *           "type": "post"
			 *         },
			 *         "errors": [],
			 *         "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *         "scheduledVariationIndex": 0,
			 *         "isSkipped": false,
			 *         "currentVariation": 0
			 *       }
			 *     }
			 */
			results: components['schemas']['ResetQueueItemResponseDTO']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedSaveEditSessionResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Edit session saved successfully",
			 *       "updatedSlots": [
			 *         {
			 *           "itemId": "60af88475f1b2c001f5d5f4b",
			 *           "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *           "isSkipped": false,
			 *           "order": 18000
			 *         }
			 *       ],
			 *       "totalPostsChanged": 10
			 *     }
			 */
			results: components['schemas']['SaveEditSessionResponseDTO']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedStartEditSessionResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Edit session started successfully",
			 *       "sessionId": "60af88475f1b2c001f5d5f4b",
			 *       "itemCount": 25
			 *     }
			 */
			results: components['schemas']['StartEditSessionResponseDTO']
			/**
			 * @description Status Code
			 * @example 201
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedUpdateCategoryQueueResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Queue paused successfully.",
			 *       "queue": {
			 *         "_id": "60af88475f1b2c001f5d5f4b",
			 *         "locationId": "location-123",
			 *         "categoryId": "6756f381be2553245b08d30c",
			 *         "timeSlots": [
			 *           {
			 *             "_id": "65f1a4e1b1d7f0b8d5a7d6a5",
			 *             "dayOfWeek": 1,
			 *             "time": "10:00"
			 *           }
			 *         ],
			 *         "enableFuturePosts": false,
			 *         "prioritizeNewContent": false,
			 *         "status": "active",
			 *         "startDate": "2023-01-01T12:00:00Z",
			 *         "totalPosts": 10,
			 *         "lastScheduledTime": "2023-01-01T12:00:00Z",
			 *         "createdBy": "user-123",
			 *         "createdAt": "2023-01-01T00:00:00Z",
			 *         "updatedAt": "2023-01-01T00:00:00Z",
			 *         "category": {
			 *           "_id": "6756f381be2553245b08d30c",
			 *           "name": "Category Name",
			 *           "primaryColor": "#FFFFFF",
			 *           "secondaryColor": "#000000",
			 *           "deleted": false,
			 *           "locationId": "fvg1TXIiVxGcdOaL0riG",
			 *           "createdBy": "SQ6d63Va2PUbWEZ9k0TD",
			 *           "createdAt": "2024-12-09T13:41:21.385Z",
			 *           "updatedAt": "2024-12-09T13:41:21.385Z"
			 *         }
			 *       }
			 *     }
			 */
			results: components['schemas']['UpdateCategoryQueueResponseDTO']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		WrappedUpdateQueueItemResponseDTO: {
			/**
			 * @description Response payload
			 * @example {
			 *       "message": "Queue item updated successfully",
			 *       "queueItem": {
			 *         "_id": "60af88475f1b2c001f5d5f4b",
			 *         "order": 1000,
			 *         "variations": [
			 *           {
			 *             "_id": "60af88475f1b2c001f5d5f4c",
			 *             "content": "Check out our latest blog post! #marketing #socialmedia",
			 *             "mentions": [
			 *               {
			 *                 "platform": "instagram",
			 *                 "username": "example_user",
			 *                 "offset": 10,
			 *                 "length": 12
			 *               }
			 *             ],
			 *             "ogTags": {
			 *               "metaLink": "https://example.com",
			 *               "metaImage": "https://example.com/image.png",
			 *               "ogTitle": "Example Title"
			 *             }
			 *           }
			 *         ],
			 *         "primaryImage": "https://example.com/images/post-image.png",
			 *         "postId": "60af88475f1b2c001f5d5f4d",
			 *         "post": {
			 *           "_id": "60af88475f1b2c001f5d5f4d",
			 *           "summary": "Scheduled queue post",
			 *           "media": [],
			 *           "type": "post"
			 *         },
			 *         "errors": [],
			 *         "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *         "scheduledVariationIndex": 0,
			 *         "isSkipped": false,
			 *         "currentVariation": 0
			 *       },
			 *       "updatedSlots": [
			 *         {
			 *           "itemId": "60af88475f1b2c001f5d5f4b",
			 *           "scheduledDateTime": "2023-10-15T10:00:00.000Z",
			 *           "isSkipped": false,
			 *           "order": 18000
			 *         }
			 *       ],
			 *       "totalPostsChanged": 5
			 *     }
			 */
			results: components['schemas']['UpdateQueueItemResponseDTO']
			/**
			 * @description Status Code
			 * @example 200
			 */
			statusCode: number
			/**
			 * @description Success or Failure
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID for debugging
			 * @example TRACE-abc123-def456
			 */
			traceId?: string
		}
		YoutubePostSchema: {
			/**
			 * @description Video visibility/privacy setting.
			 *
			 *     **Available Values:**
			 *     - `public` - Anyone can search and view
			 *     - `unlisted` - Only people with the link can view
			 *     - `private` - Only you can view
			 * @example public
			 * @enum {string}
			 */
			privacyLevel?: 'private' | 'public' | 'unlisted'
			/**
			 * @description Video title displayed on YouTube.
			 *
			 *     **Max length:** 100 characters
			 *
			 *     **Best Practices:**
			 *     - Include relevant keywords
			 *     - Be descriptive but concise
			 *     - Avoid clickbait
			 * @example How to Build a Successful Marketing Strategy in 2024
			 */
			title?: string
			/**
			 * @description YouTube video format type.
			 *
			 *     **Available Types:**
			 *     - `video` - Standard YouTube video (landscape, any duration)
			 *     - `short` - YouTube Shorts (square or vertical aspect ratio, up to 3 minutes)
			 *
			 *     **Required field.**
			 * @example video
			 * @enum {string}
			 */
			type: 'video' | 'short'
		}
		YoutubeProfileSchema: {
			/**
			 * @description URL of the channel's thumbnail image (medium size, falling back to default).
			 * @example https://yt3.ggpht.com/sample-channel-avatar=s240-c-k-c0x00ffffff-no-rj
			 */
			avatar?: string
			/**
			 * @description The YouTube channel ID for the authenticated user's channel.
			 * @example UC_x5XG1OV2P6uZZ5FSM9Ttw
			 */
			id?: string
			/**
			 * @description True when this channel is already attached to the location as a connected account.
			 * @example true
			 */
			isConnected?: boolean
			/**
			 * @description Display title of the YouTube channel.
			 * @example Account Name
			 */
			name?: string
			/**
			 * @description Always 'profile' — YouTube only supports connecting a channel as a personal profile account.
			 * @example profile
			 * @enum {string}
			 */
			type?: 'profile'
			/**
			 * @description The channel's custom URL handle, or undefined when the channel has not set one.
			 * @example @username
			 */
			username?: string
			/**
			 * @description True when the channel is eligible for long uploads (YouTube's status.longUploadsStatus === 'allowed'). Used as a proxy for account standing — it is not a general verification badge.
			 * @example true
			 */
			verified?: boolean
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
	'get-account': {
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
					'application/json': components['schemas']['AccountsListResponseDTO']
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
	'delete-account': {
		parameters: {
			query?: {
				/** @description ID of the user performing the disconnect. Recorded for auditing only; omit it and the account is still deleted. */
				userId?: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Id */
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
					'application/json': components['schemas']['LocationAndAccountDeleteResponseDTO']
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
	'get-categories-location-id': {
		parameters: {
			query?: {
				/** @description Limit */
				limit?: string
				/** @description Search text string */
				searchText?: string
				/** @description Skip */
				skip?: string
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
					'application/json': components['schemas']['GetByLocationIdResponseDTO']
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
	'get-categories-id': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Category Id */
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
					'application/json': components['schemas']['GetByIdResponseDTO']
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
	'get-community-users': {
		parameters: {
			query?: {
				/** @description Number of members per page. Defaults to 10, max 100. */
				limit?: number
				/** @description Page number for pagination. Defaults to 1. */
				pageNo?: number
				/** @description Filter members by name. Communities matches on 2 or more characters; a less than 2 characters value returns no members. */
				searchText?: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Community account Id, from the Get Accounts API */
				accountId: string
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
					'application/json': components['schemas']['GetCommunityUsersSuccessfulResponseDTO']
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
			/** @description Community account not found: no active Community account with this `accountId` in the location */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['NotFoundDTO']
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
	'validate-community-user-membership': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Contact Id of the community member */
				contactId: string
				/** @description Community group Id */
				groupId: string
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
					'application/json': components['schemas']['ValidateUserMembershipSuccessfulResponseDTO']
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
			/** @description Community group not found: no connected Community account in the location belongs to this `groupId` */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['NotFoundDTO']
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
	'get-upload-status': {
		parameters: {
			query: {
				/** @description Include user data in response */
				includeUsers?: string
				/** @description Filter CSVs imported from template library */
				isFromTemplate?: string
				/** @description Maximum number of records to return */
				limit?: string
				/** @description Number of records to skip */
				skip?: string
				/** @description User ID */
				userId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID (also known as Sub-Account ID) for the business location. */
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
					'application/json': components['schemas']['GetUploadStatusResponseDTO']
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
	'upload-csv': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID (also known as Sub-Account ID) for the business location. */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'multipart/form-data': {
					/**
					 * Format: binary
					 * @description CSV file to upload containing social media posts
					 * @example sample.csv
					 */
					file: string
				}
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UploadFileResponseDTO']
				}
			}
			/** @description Bad Request - File is required or CSV validation error */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['CSVFileRequiredBadRequestDTO']
						| components['schemas']['CSVErrorResponseDTO']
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
			/** @description Payload Too Large - File exceeds the 50 MB upload limit */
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
	'delete-csv-post': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description CSV Id */
				csvId: string
				/** @description Location Id */
				locationId: string
				/** @description CSV Post Id */
				postId: string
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
					'application/json': components['schemas']['DeletePostResponseDTO']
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
	'get-csv-post': {
		parameters: {
			query?: {
				/** @description Maximum number of records to return */
				limit?: string
				/** @description Number of records to skip */
				skip?: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description CSV Id */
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
					'application/json': components['schemas']['GetCsvPostResponseDTO']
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
	'delete-csv': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description CSV Id */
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
					'application/json': components['schemas']['DeleteCsvResponseDTO']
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
	'start-csv-finalize': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description CSV Id */
				id: string
				/** @description Location Id */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CSVDefaultDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CsvPostStatusResponseDTO']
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
	'create-post': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID (also known as Sub-Account ID) for the business location. */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreatePostDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreatePostSuccessfulResponseDTO']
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
	'get-post': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Post Id. Accepts either a 24-character post id or a native platform post id (24-hex). */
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
					'application/json': components['schemas']['GetPostSuccessfulResponseDTO']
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
	'edit-post': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Post ID of the post to retrieve, update, or delete.
				 *
				 *     **Get Post IDs from:** [List Posts API](/social-media-posting/{locationId}/posts/list) — use the `_id` field from each post.
				 */
				id: string
				/** @description Location ID (also known as Sub-Account ID) for the business location. */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreatePostDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UpdatePostSuccessfulResponseDTO']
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
	'delete-post': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Post ID of the post to retrieve, update, or delete.
				 *
				 *     **Get Post IDs from:** [List Posts API](/social-media-posting/{locationId}/posts/list) — use the `_id` field from each post.
				 */
				id: string
				/** @description Location ID (also known as Sub-Account ID) for the business location. */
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
					'application/json': components['schemas']['DeletePostSuccessfulResponseDTO']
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
	'bulk-delete-social-planner-posts': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID (also known as Sub-Account ID) for the business location. */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['DeletePostsDto']
			}
		}
		responses: {
			/** @description Posts deleted successfully */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BulkDeleteResponseDto']
				}
			}
			/** @description Cannot delete more than 50 posts at a time. */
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
			/** @description No posts found with the given IDs. */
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
			/** @description An error occurred while trying to delete the posts. Please try again later. */
			500: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'get-posts': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID (also known as Sub-Account ID) for the business location. */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['SearchPostDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['PostSuccessfulResponseDTO']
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
	'set-accounts': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID (also known as Sub-Account ID) for the business location. */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['SetAccountsDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['SetAccountsResponseDTO']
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
			/** @description Validation error */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['SetAccountsUnprocessableDTO']
				}
			}
		}
	}
	'get-tags-location-id': {
		parameters: {
			query?: {
				/** @description Limit */
				limit?: string
				/** @description Search text string */
				searchText?: string
				/** @description Skip */
				skip?: string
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
					'application/json': components['schemas']['GetTagsByLocationIdResponseDTO']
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
	'get-tags-by-ids': {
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
				'application/json': components['schemas']['UpdateTagDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetTagsByIdResponseDTO']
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
	getAllWatermarks: {
		parameters: {
			query?: {
				/** @description Maximum number of records to return */
				limit?: string
				/** @description Search by template name */
				name?: string
				/** @description Number of records to skip for pagination */
				skip?: string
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
			/** @description List of watermark templates. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WatermarkTemplateListResponseDTO']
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
	createWatermark: {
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
				'application/json': components['schemas']['CreateWatermarkTemplateRequestDTO']
			}
		}
		responses: {
			/** @description Watermark template successfully created. */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WatermarkTemplateResponseDTO']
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
	getWatermark: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
				locationId: string
				/** @description Watermark template ID */
				templateId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Watermark template details. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WatermarkTemplateResponseDTO']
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
	updateWatermark: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
				locationId: string
				/** @description Watermark template ID */
				templateId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateWatermarkTemplateRequestDTO']
			}
		}
		responses: {
			/** @description Watermark template successfully updated. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WatermarkTemplateResponseDTO']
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
	deleteWatermark: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
				locationId: string
				/** @description Watermark template ID */
				templateId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Watermark template successfully marked as deleted. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WatermarkTemplateResponseDTO']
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
	addWatermarkOnImage: {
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
				'application/json': components['schemas']['AddImageWatermarkRequestDTO']
			}
		}
		responses: {
			/** @description Watermark processing initiated or cached result returned. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['AsyncWatermarkPreviewResponseDTO']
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
	createQueue: {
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
				'application/json': components['schemas']['CreateCategoryQueueDTO']
			}
		}
		responses: {
			/** @description Queue created successfully. */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedCreateCategoryQueueResponseDTO']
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
	deleteCurrentActivePostAndScheduleNext: {
		parameters: {
			query: {
				/** @description Location ID */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Post ID */
				postId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Successfully deleted the active post and scheduled the next one. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedDeleteActivePostResponseDTO']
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
	fetchQueueById: {
		parameters: {
			query: {
				/** @description Location ID */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Category queue ID */
				queueId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Successfully retrieved the category queue. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedFetchQueueByIdResponseDTO']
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
	updateQueue: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Category queue ID */
				queueId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateCategoryQueueDTO']
			}
		}
		responses: {
			/** @description Queue updated successfully. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedUpdateCategoryQueueResponseDTO']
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
	createQueueItem: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Category queue ID */
				queueId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateQueueItemDTO']
			}
		}
		responses: {
			/** @description Queue item created successfully. */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedCreateQueueItemResponseDTO']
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
	fetchEditSessionCalendar: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Category queue ID */
				queueId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['EditSessionCalendarDTO']
			}
		}
		responses: {
			/** @description Edit session calendar fetched successfully. */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedEditSessionCalendarResponseDTO']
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
	discardEditSession: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Category queue ID */
				queueId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['DiscardEditSessionDTO']
			}
		}
		responses: {
			/** @description Edit session discarded successfully. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedDiscardEditSessionResponseDTO']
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
	saveEditSession: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Category queue ID */
				queueId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['SaveEditSessionDTO']
			}
		}
		responses: {
			/** @description Edit session saved successfully. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedSaveEditSessionResponseDTO']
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
	startEditSession: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Category queue ID */
				queueId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['StartEditSessionDTO']
			}
		}
		responses: {
			/** @description Edit session started successfully. */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedStartEditSessionResponseDTO']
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
	fetchQueueItems: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Category queue ID */
				queueId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['FetchQueueItemsDTO']
			}
		}
		responses: {
			/** @description Queue items fetched successfully. */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedFetchQueueItemsResponseDTO']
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
	updateQueueItem: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Queue item ID */
				itemId: string
				/** @description Category queue ID */
				queueId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateQueueItemDTO']
			}
		}
		responses: {
			/** @description The queue item has been successfully updated. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedUpdateQueueItemResponseDTO']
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
	deleteQueueItem: {
		parameters: {
			query: {
				/** @description Location ID */
				locationId: string
				/** @description Edit session ID */
				sessionId?: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Queue item ID */
				itemId: string
				/** @description Category queue ID */
				queueId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description The queue item has been successfully deleted. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedGeneralSuccessResponseDTO']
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
	cloneQueueItem: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Queue item ID */
				itemId: string
				/** @description Category queue ID */
				queueId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CloneQueueItemDTO']
			}
		}
		responses: {
			/** @description Queue item cloned successfully. */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedCloneQueueItemResponseDTO']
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
	resetQueueItem: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Queue item ID */
				itemId: string
				/** @description Category queue ID */
				queueId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['ResetQueueItemDTO']
			}
		}
		responses: {
			/** @description The queue item has been successfully reset. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedResetQueueItemResponseDTO']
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
	fetchSlots: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Category queue ID */
				queueId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['FetchSlotsDTO']
			}
		}
		responses: {
			/** @description Slots fetched successfully. */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedFetchSlotsResponseDTO']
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
	fetchAvailableCategories: {
		parameters: {
			query: {
				/** @description Maximum number of items to return */
				limit?: string
				/** @description Location ID */
				locationId: string
				/** @description Search query */
				q?: string
				/** @description Number of items to skip */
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
			/** @description Available categories fetched successfully. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedFetchAvailableCategoriesResponseDTO']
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
	fetchQueues: {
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
				'application/json': components['schemas']['FetchCategoryQueuesDTO']
			}
		}
		responses: {
			/** @description Successfully retrieved category queues. */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedFetchCategoryQueuesResponseDTO']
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
	fetchCalendarList: {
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
				'application/json': components['schemas']['CalendarListDTO']
			}
		}
		responses: {
			/** @description Calendar list fetched successfully. */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['WrappedFetchCalendarListResponseDTO']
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
	'create-comment': {
		parameters: {
			query: {
				/** @description Location ID */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Supported Comments Platforms */
				platform:
					| 'facebook'
					| 'instagram'
					| 'linkedin'
					| 'community'
					| 'tiktok'
					| 'bluesky'
					| 'youtube'
					| 'threads'
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CommentsCreateBodyDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CommentsCreateResponseDTO']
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
	'create-like': {
		parameters: {
			query: {
				/** @description Location ID */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Internal comment ID — the `_id` returned by the list-comments endpoint (`POST /comments/{platform}/list`). Not the native platform comment ID. Works for any comment level: top-level comments, replies, and replies-to-replies. */
				id: string
				/** @description Platform that supports liking / unliking comments (Instagram is not supported) */
				platform:
					| 'facebook'
					| 'linkedin'
					| 'community'
					| 'tiktok'
					| 'bluesky'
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
					'application/json': components['schemas']['CommentsLikeResponseDTO']
				}
			}
			/** @description State conflict (already liked) or unsupported platform (Instagram) */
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
	'delete-like': {
		parameters: {
			query: {
				/** @description Location ID */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Internal comment ID — the `_id` returned by the list-comments endpoint (`POST /comments/{platform}/list`). Not the native platform comment ID. Works for any comment level: top-level comments, replies, and replies-to-replies. */
				id: string
				/** @description Platform that supports liking / unliking comments (Instagram is not supported) */
				platform:
					| 'facebook'
					| 'linkedin'
					| 'community'
					| 'tiktok'
					| 'bluesky'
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
					'application/json': components['schemas']['DeleteLikeResponseDTO']
				}
			}
			/** @description State conflict (not currently liked) or unsupported platform (Instagram) */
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
	'get-comment-list': {
		parameters: {
			query: {
				/** @description Location ID */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Supported Comments Platforms */
				platform:
					| 'facebook'
					| 'instagram'
					| 'linkedin'
					| 'community'
					| 'tiktok'
					| 'bluesky'
					| 'youtube'
					| 'threads'
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CommentsGetListBodyDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CommentsGetListResponseDTO']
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
	'get-oauth-accounts': {
		parameters: {
			query?: {
				/** @description Search term to filter accounts/pages by name. Useful when the user has many pages to choose from. */
				search?: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description The OAuth Account ID received from Step 1 (Start OAuth) via the window message event */
				accountId: string
				/** @description The Location ID where you want to connect this social account */
				locationId: string
				/** @description Social media platform. Must match the platform used in the preceding steps of the OAuth flow. */
				platform:
					| 'google'
					| 'facebook'
					| 'instagram'
					| 'threads'
					| 'bluesky'
					| 'linkedin'
					| 'tiktok'
					| 'tiktok-business'
					| 'youtube'
					| 'pinterest'
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Returns available accounts/pages/channels that can be connected. Response structure varies by platform - see examples below. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['GetFacebookAccountsResponseDTO']
						| components['schemas']['GetTiktokBusinessAccountResponseDTO']
						| components['schemas']['GetGoogleLocationResponseDTO']
						| components['schemas']['GetLinkedInAccountsResponseDTO']
						| components['schemas']['GetInstagramAccountsResponseDTO']
						| components['schemas']['GetThreadsAccountsResponseDTO']
						| components['schemas']['GetYoutubeAccountResponseDTO']
						| components['schemas']['GetBlueskyAccountsResponseDTO']
						| components['schemas']['GetTiktokBusinessAccountResponseDTO']
						| components['schemas']['GetPinterestAccountResponseDTO']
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
	'attach-oauth-accounts': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description The OAuth Account ID received from Step 1 (Start OAuth) via the window message event */
				accountId: string
				/** @description The Location ID where you want to connect this social account */
				locationId: string
				/** @description Social media platform. Must match the platform used in the preceding steps of the OAuth flow. */
				platform:
					| 'google'
					| 'facebook'
					| 'instagram'
					| 'threads'
					| 'bluesky'
					| 'linkedin'
					| 'tiktok'
					| 'tiktok-business'
					| 'youtube'
					| 'pinterest'
			}
			cookie?: never
		}
		/** @description The account to connect. The accepted fields depend on the `platform` path parameter. */
		requestBody: {
			content: {
				'application/json':
					| components['schemas']['AttachFBAccountDTO']
					| components['schemas']['AttachIGAccountDTO']
					| components['schemas']['AttachLinkedinAccountDTO']
					| components['schemas']['AttachGMBLocationDTO']
					| components['schemas']['AttachPinterestAccountDTO']
					| components['schemas']['AttachThreadsAccountDTO']
					| components['schemas']['AttachBlueskyAccountDTO']
					| components['schemas']['AttachTiktokAccountDTO']
					| components['schemas']['AttachYoutubeAccountResponseDTO']
			}
		}
		responses: {
			/** @description Successful response - Account attached. Response structure varies by platform. */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['SocialMediaFBAccountResponseDTO']
						| components['schemas']['SocialMediaTiktokAccountResponseDTO']
						| components['schemas']['SocialMediaGmbAccountResponseDTO']
						| components['schemas']['SocialMediaLinkedInAccountResponseDTO']
						| components['schemas']['SocialMediaInstagramAccountResponseDTO']
						| components['schemas']['SocialMediaThreadsAccountResponseDTO']
						| components['schemas']['SocialMediaYoutubeAccountResponseDTO']
						| components['schemas']['SocialMediaTiktokAccountResponseDTO']
						| components['schemas']['SocialMediaBlueskyAccountResponseDTO']
						| components['schemas']['AttachPinterestAccountResponseDTO']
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
	'start-oauth': {
		parameters: {
			query: {
				/** @description Location Id */
				locationId: string
				/**
				 * @description **Instagram only.** Selects which Instagram connection flow to run. Ignored by every other platform.
				 *     - `instagram` — Direct Instagram Login: the user signs in with their Instagram credentials on instagram.com and no Facebook Page is required.
				 *     - `facebook` — Instagram via Facebook: the user signs in with Facebook and the Instagram account must be linked to a Page they manage.
				 *
				 *     Omitted defaults to the Facebook flow, so `loginType=instagram` must be sent explicitly to offer Direct Instagram Login.
				 */
				loginType?: 'facebook' | 'instagram'
				/** @description Page */
				page?: string
				/** @description Reconnect */
				reconnect?: string
				/** @description User Id */
				userId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/**
				 * @description Social media platform to connect. Each platform has specific account types:
				 *     - **google**: Google Business Profile locations
				 *     - **facebook**: Facebook Pages
				 *     - **instagram**: Instagram Professional Accounts (Business/Creator)
				 *     - **linkedin**: LinkedIn Pages and Profiles
				 *     - **tiktok**: TikTok Creator Accounts
				 *     - **tiktok-business**: TikTok Business Center Accounts
				 *     - **youtube**: YouTube Channels
				 *     - **pinterest**: Pinterest Business Accounts
				 *     - **threads**: Threads Profiles
				 *     - **bluesky**: Bluesky Accounts (currently not supported)
				 */
				platform: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Redirect to the platform OAuth consent screen */
			302: {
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
	'get-statistics': {
		parameters: {
			query: {
				/** @description Location ID (also known as Sub-Account ID) for the business location. */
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
				'application/json': components['schemas']['GetAnalyticsBodyDTOV2']
			}
		}
		responses: {
			/** @description Successfully retrieved analytics data */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['StatisticsResponseDTO']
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
	'get-latest-trends': {
		parameters: {
			query: {
				/** @description Two-letter country code (ISO 3166-1), such as `AU`: reads the region that covers the country, or worldwide if none does. Ignored when `region` is sent. */
				country?: string
				/** @description Day to read, as `YYYY-MM-DD` in UTC: each list comes from its latest scan on or before that day. Omit for the latest scan. */
				date?: string
				/** @description Location ID (also known as Sub-Account ID). */
				locationId: string
				/** @description One source to return. Omit for every source. When both are sent, `platform` wins over `platforms`. */
				platform?:
					| 'youtube_trends'
					| 'google_trends'
					| 'wikipedia'
					| 'pinterest'
				/** @description Sources to return; repeat the parameter for each (`platforms=youtube_trends&platforms=pinterest`). Omit for every source. */
				platforms?: (
					| 'youtube_trends'
					| 'google_trends'
					| 'wikipedia'
					| 'pinterest'
				)[]
				/** @description Region to read: each list comes from that region's version, and a source with no list for the region is left out. Omit for worldwide. */
				region?:
					| 'us'
					| 'ca'
					| 'uk-ie'
					| 'anz'
					| 'latam'
					| 'europe'
					| 'asia-me'
					| 'africa'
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
			/** @description Latest trends fetched successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetLatestTrendsResponseDTO']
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
