export interface paths {
	'/projects/folders/{folderId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Folder
		 * @description Fetches one folder by id.
		 */
		get: operations['get-projects-folder']
		put?: never
		post?: never
		/**
		 * Delete Folder
		 * @description Deletes a folder and its nested lists. Response: `{ "success": true }` (no `id`).
		 */
		delete: operations['delete-projects-folder']
		options?: never
		head?: never
		/**
		 * Update Folder
		 * @description Updates folder fields such as name, color, or privacy. `color` must be a palette swatch. `userIds` when making the folder private adds grants and does not revoke omitted users — use `DELETE /projects/folders/{folderId}/users/{userId}`. Setting `isPrivate: false` makes the folder public; existing direct grants remain but no longer gate access while public.
		 */
		patch: operations['update-projects-folder']
		trace?: never
	}
	'/projects/folders/{folderId}/lists': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Lists In Folder
		 * @description Pages lists under a folder (`lists[]`, not `items`). Same paging as space children. Example: open a folder view, then Create List In Folder for a client project.
		 */
		get: operations['get-projects-folder-lists']
		put?: never
		/**
		 * Create List In Folder
		 * @description Creates a list inside a folder so tasks can be organized under that folder.
		 */
		post: operations['create-projects-folder-list']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/folders/{folderId}/users': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Users With Folder Access
		 * @description Lists users with access to the folder as one unified `users` page (`source`: `direct` | `inherited`). `skip` / `limit` / `total` apply to the combined list. No PII and no `query` filter. Revoke with `DELETE /projects/folders/{folderId}/users/{userId}`.
		 */
		get: operations['get-projects-folder-users']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/folders/{folderId}/users/{userId}': {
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
		 * Revoke Folder Member
		 * @description Revokes a direct user grant on the folder. Idempotent if the grant is already absent. Does not change `isPrivate`. Inherited access from ancestors is unchanged.
		 */
		delete: operations['delete-projects-folder-user']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/lists/{listId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get List
		 * @description Fetches one list by id. `parentId` is the parent folder or space. Statuses: `GET /projects/lists/{listId}/statuses`.
		 */
		get: operations['get-projects-list']
		put?: never
		post?: never
		/**
		 * Delete List
		 * @description Deletes a list. Response: `{ "success": true }` (no `id`). Tasks that used it as home list follow product delete rules.
		 */
		delete: operations['delete-projects-list']
		options?: never
		head?: never
		/**
		 * Update List
		 * @description Updates list fields such as name, color, or privacy. `color` must be a palette swatch. `userIds` when making the list private adds grants and does not revoke omitted users — use `DELETE /projects/lists/{listId}/users/{userId}`. Setting `isPrivate: false` makes the list public; existing direct grants remain but no longer gate access while public.
		 */
		patch: operations['update-projects-list']
		trace?: never
	}
	'/projects/lists/{listId}/statuses': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get List Statuses
		 * @description Returns the effective status groups for a list — the same set as the owning space, resolved server-side. Prefer this over walking `parentId` up to the space.
		 */
		get: operations['get-projects-list-statuses']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/lists/{listId}/tasks': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Tasks
		 * @description Pages tasks whose primary (home) list is this list. Use `limit` and query `searchAfter` from the previous response `searchAfter` (opaque base64url string). Prefer Search Tasks with `parentTaskId` / `subtaskViewMode` for subtask-focused views.
		 */
		get: operations['list-projects-list-tasks']
		put?: never
		/**
		 * Create Task
		 * @description Creates a task in this list as its home list. `title` and `dueDate` are required. `dueDate` accepts ISO 8601 or a Unix timestamp string; responses return ISO 8601. Optional TipTap `body` — see [TipTap documentation](https://tiptap.dev/docs/editor/introduction). To create a **subtask**, set `parentTaskId`. Response is `{ "task": { … } }` without embedded `subtasks`.
		 */
		post: operations['create-projects-list-task']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/lists/{listId}/tasks/{taskId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Add A Task To An Additional List
		 * @description Adds an existing task to this list as an additional (non-home) membership. `POST` is not idempotent — adding a task that is already on the list conflicts. Response: `{ "success": true }`. This path does not delete the task. Delete the task with `DELETE /projects/tasks/{taskId}`. Use Move Task to change the home list.
		 */
		post: operations['add-projects-list-task']
		/**
		 * Remove A Task From Additional List
		 * @description Removes an additional-list membership. Response: `{ "success": true }`. Cannot remove the task’s home list — move the home list first. This does not delete the task.
		 */
		delete: operations['remove-projects-list-task']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/lists/{listId}/users': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Users With List Access
		 * @description Lists users with access to the list as one unified `users` page (`source`: `direct` | `inherited`). `skip` / `limit` / `total` apply to the combined list. No PII and no `query` filter. Revoke with `DELETE /projects/lists/{listId}/users/{userId}`.
		 */
		get: operations['get-projects-list-users']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/lists/{listId}/users/{userId}': {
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
		 * Revoke List Member
		 * @description Revokes a direct user grant on the list. Idempotent if the grant is already absent. Does not change `isPrivate`. Inherited access from ancestors is unchanged.
		 */
		delete: operations['delete-projects-list-user']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/recurring-tasks': {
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
		 * @description Creates one recurring task definition. There is no list endpoint and no list binding. The schedule uses `rruleOptions` (`intervalType`, not a raw RRULE string). `owners` and `contactIds` are the recurring fields — task create uses `assignees` and `contactId`. Requires `projects/tasks.recurring.write`.
		 */
		post: operations['create-projects-recurring-task']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/recurring-tasks/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Recurring Task By Id
		 * @description Fetches one recurring task definition by id.
		 */
		get: operations['get-projects-recurring-task']
		/**
		 * Update Recurring Task
		 * @description Updates schedule or template fields on an existing recurring task definition.
		 */
		put: operations['update-projects-recurring-task']
		post?: never
		/**
		 * Delete Recurring Task
		 * @description Deletes a recurring task definition so future occurrences stop being created.
		 */
		delete: operations['delete-projects-recurring-task']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/spaces': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get All Spaces
		 * @description Returns the location workspace (`id`, `name`) and every space the token can access. Marketplace example: bootstrap a Projects UI by listing spaces, then create a folder/list under one space.
		 */
		get: operations['get-projects-spaces']
		put?: never
		/**
		 * Create Space
		 * @description Creates a top-level space (optional privacy + `userIds` when private). A default list is seeded server-side but is not returned on the public response.
		 */
		post: operations['create-projects-space']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/spaces/{spaceId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Space
		 * @description Fetches one space by id, including name, privacy, and color.
		 */
		get: operations['get-projects-space']
		put?: never
		post?: never
		/**
		 * Delete Space
		 * @description Deletes a space. Response: `{ "success": true }` (no `id`). Nested folders, lists, and related data follow the product delete rules for that space.
		 */
		delete: operations['delete-projects-space']
		options?: never
		head?: never
		/**
		 * Update Space
		 * @description Updates space fields such as name, color, or privacy. `color` must be one of the 16 palette swatches. When setting `isPrivate: true`, `userIds` is required and those users are granted access (add-only — omitting a user does not revoke). Revoke with `DELETE /projects/spaces/{spaceId}/users/{userId}`. Setting `isPrivate: false` makes the space public for the location; existing direct grants remain but no longer gate access while public.
		 */
		patch: operations['update-projects-space']
		trace?: never
	}
	'/projects/spaces/{spaceId}/folders': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Folders
		 * @description Pages folders under a space (`folders[]`, not `items`). Simple: `?limit=20` then `?limit=20&cursor={nextCursor}`. Deep-link: add `anchorId` of a known folder to load a window centered on it. Location comes from the token.
		 */
		get: operations['get-projects-space-folders']
		put?: never
		/**
		 * Create Folder
		 * @description Creates a folder inside a space. Folders group lists; a default list is seeded server-side but omitted from the public response.
		 */
		post: operations['create-projects-space-folder']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/spaces/{spaceId}/lists': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Lists In Space
		 * @description Pages lists directly under a space (`lists[]`, not `items`; excludes lists inside folders). Same `limit`/`cursor` paging as folders; optional `anchorId` for centered windows. Location comes from the token.
		 */
		get: operations['get-projects-space-lists']
		put?: never
		/**
		 * Create List In Space
		 * @description Creates a list directly under a space. Prefer Create List In Folder when the list should live inside a folder.
		 */
		post: operations['create-projects-space-list']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/spaces/{spaceId}/statuses': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Space Statuses
		 * @description Returns effective status groups for the space (`groups[].statuses[]` with `key`, `label`, `color`, `position`). Use when rendering a board or mapping task `status` values. A task is complete when `properties.statusGroup` is `done`.
		 */
		get: operations['get-projects-space-statuses']
		/**
		 * Update Statuses
		 * @description Replaces the whole space status set. Send every group you want to keep — omitted groups and statuses are removed. There is no `If-Match` and no per-status route. A task that still uses a removed status `key` keeps that key until you update the task. `key` is the stable id; `label` is display text. Status `color` is any hex. Space, folder, and list `color` must be one of the 16 palette swatches. A task is complete when `properties.statusGroup` is `done`.
		 */
		put: operations['upsert-projects-space-statuses']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/spaces/{spaceId}/users': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Users With Space Access
		 * @description Lists users with access as one unified `users` page (`source`: `direct` | `inherited`). `skip` / `limit` / `total` apply to the combined list (direct first). No name/email/photo and no `query` filter. Revoke a direct grant with `DELETE /projects/spaces/{spaceId}/users/{userId}`. PATCH `userIds` only adds grants.
		 */
		get: operations['get-projects-space-users']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/spaces/{spaceId}/users/{userId}': {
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
		 * Revoke Space Member
		 * @description Revokes a direct user grant on the space. Idempotent if the grant is already absent. Does not change `isPrivate`. Inherited access from ancestors is unchanged.
		 */
		delete: operations['delete-projects-space-user']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/tasks/{taskId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get A Task By ID
		 * @description Fetches one task or subtask by id. Fields are returned under `task`. A subtask’s parent id is `task.properties.parentTaskId`. TipTap content is `task.properties.body`. `properties.statusGroup` is server-derived and read-only; a task is complete when it is `done`. The home list is `properties.primaryListId`. Embedded `subtasks` are not returned — use Search Tasks with `subtaskViewMode=expanded`.
		 */
		get: operations['get-projects-task']
		put?: never
		post?: never
		/**
		 * Delete A Task Or Subtask
		 * @description Deletes a task or subtask by id. Response: `{ "success": true, "id": "<taskId>" }`. A second delete on the same id returns not found.
		 */
		delete: operations['delete-projects-task']
		options?: never
		head?: never
		/**
		 * Update A Task Or Subtask
		 * @description Updates a task or subtask by id (title, TipTap `body`, status, dates, assignees, priority, `parentTaskId`, custom fields, etc.). Response is `{ "task": { … } }` without embedded `subtasks`.
		 */
		patch: operations['update-projects-task']
		trace?: never
	}
	'/projects/tasks/{taskId}/comments': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Task Comments
		 * @description Pages comments on a task. Deleted comments are omitted. Replies are returned as sibling rows in `comments` with `parentCommentId` set — there is no nested `replies` array. `skip` must be a multiple of `limit`. `total` counts top-level comments only.
		 */
		get: operations['list-projects-task-comments']
		put?: never
		/**
		 * Create Comment
		 * @description Creates a top-level comment or a one-level reply (`parentCommentId`). Field is TipTap `body` — see [TipTap documentation](https://tiptap.dev/docs/editor/introduction). Sanitised to a published allowlist before storage. Response: `{ "comment": { … } }`.
		 */
		post: operations['create-projects-task-comment']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/tasks/{taskId}/comments/{commentId}': {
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
		 * Delete A Comment
		 * @description Deletes a comment. Deleted comments do not appear in Get Task Comments. Response: `{ "success": true }` (no `id`). **403** unless the caller is the comment author.
		 */
		delete: operations['delete-projects-task-comment']
		options?: never
		head?: never
		/**
		 * Update A Comment
		 * @description Updates TipTap `body` and, when sent, `mentionedUserIds` — see [TipTap documentation](https://tiptap.dev/docs/editor/introduction). **403** unless the caller is the comment author. Response: `{ "comment": { … } }`.
		 */
		patch: operations['update-projects-task-comment']
		trace?: never
	}
	'/projects/tasks/{taskId}/home-list': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Move Task
		 * @description Moves the task’s home list to another list. Response: `{ "success": true }`. **409** has two causes and one status: the task is already on the destination list (including as an additional list), or it is not on the current home list. If it is already an additional member of the destination, `DELETE /projects/lists/{listId}/tasks/{taskId}` on that list, then call Move Task. There is no separate error code for the two causes.
		 */
		put: operations['set-projects-task-home-list']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/tasks/{taskId}/lists': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Lists For A Task
		 * @description Returns every list the task belongs to. The home list is the one with `isHome: true` (same id as `properties.primaryListId`). Other rows are additional lists. Move Task (`PUT .../home-list`) changes the home list.
		 */
		get: operations['get-projects-task-lists']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/tasks/batch': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Fetch Tasks By IDs
		 * @description Fetches multiple tasks by id in one call. Results are RBAC-filtered — inaccessible ids are omitted rather than erroring. Does not return embedded `subtasks`.
		 */
		post: operations['batch-projects-tasks']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/projects/tasks/search': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Search Tasks
		 * @description Searches tasks across the location with filters, sort, free-text `query`, and optional `subtaskViewMode`. Requires `limit`; pass body `searchAfter` from the previous response `searchAfter` (opaque base64url string) for the next page. Scope to lists with `listIds` (max 10) — do not send a separate `graph` filter when using `listIds`. Filter subtasks with `parentTaskId` (Tasks V2 locations only; otherwise 422). `subtaskViewMode=expanded` returns embedded `subtasks[]`; `separate` may include `parentName`. Neither field appears on Get/Create/Update/List/Batch. `total` is the hit count after filters and access scope.
		 */
		post: operations['search-projects-tasks']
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
			 * @description Day of week for weekly recurrence. Allowed: `MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`.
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
			/**
			 * @description Recurrence interval count
			 * @example 2
			 */
			interval: number
			/**
			 * @description Recurrence interval unit. Allowed: `yearly`, `monthly`, `weekly`, `daily`, `hourly`.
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
		ProjectsBatchTasksBodyDto: {
			/**
			 * @description Task IDs to fetch (1–100)
			 * @example [
			 *       "7bl3Bl5tSiAAdzWfI2gc"
			 *     ]
			 */
			ids: string[]
		}
		/** @description Paginated child resources. Prefer `ProjectsFoldersResponseDto` / `ProjectsListsChildrenResponseDto` — kept for compatibility references. */
		ProjectsChildrenResponseDto: {
			/**
			 * @description Echoed when the request used `anchorId`
			 * @example 6a102435124ecfb348bd5506
			 */
			anchorId?: string | null
			/**
			 * @description Index of the anchor item in the window
			 * @example 0
			 */
			anchorIndex?: number
			/**
			 * @description Page of child resources
			 * @example [
			 *       {
			 *         "id": "6a102435124ecfb348bd5508",
			 *         "type": "folder",
			 *         "name": "Client work",
			 *         "locationId": "ve9EPM428h8b87FE9C12Kg",
			 *         "color": "#3B82F6",
			 *         "isPrivate": false,
			 *         "position": "a0",
			 *         "createdAt": "2026-09-20T10:00:00.000Z",
			 *         "updatedAt": "2026-09-21T12:00:00.000Z",
			 *         "parentId": "6a102435124ecfb348bd5506"
			 *       }
			 *     ]
			 */
			items: components['schemas']['ProjectsWrapperResponseDto'][]
			/**
			 * @description Cursor for the next page — pass back as `cursor`
			 * @example eyJvZmZzZXQiOjIwfQ==
			 */
			nextCursor?: string | null
			/**
			 * @description Cursor for the previous page (anchor windows only)
			 * @example eyJvZmZzZXQiOjB9
			 */
			prevCursor?: string | null
			/**
			 * @description Start offset of the current window
			 * @example 0
			 */
			windowStart?: number
		}
		/** @description Task comment. Text is TipTap `body` — see [TipTap documentation](https://tiptap.dev/docs/editor/introduction). Deleted comments are omitted from listings. */
		ProjectsCommentDto: {
			/**
			 * @description Author user id
			 * @example user_1
			 */
			authorId: string
			/**
			 * @description Comment text (`body` field). TipTap HTML or JSON, sanitised on write. See [TipTap documentation](https://tiptap.dev/docs/editor/introduction).
			 * @example Looks good — shipping next.
			 */
			body: string
			/**
			 * @description Created at (ISO-8601)
			 * @example 2026-09-20T17:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Comment id
			 * @example 6a102435124ecfb348bd5510
			 */
			id: string
			/**
			 * @description Mentioned user ids
			 * @example [
			 *       "user_2"
			 *     ]
			 */
			mentionedUserIds?: string[]
			/**
			 * @description Parent comment id for one-level replies; omit or `null` for top-level comments
			 * @example 6a102435124ecfb348bd5510
			 */
			parentCommentId?: string | null
			/**
			 * @description Task id
			 * @example 6a102435124ecfb348bd5509
			 */
			taskId: string
			/**
			 * @description Updated at (ISO-8601)
			 * @example 2026-09-20T17:00:00.000Z
			 */
			updatedAt?: string
		}
		/** @description Single comment create/update response */
		ProjectsCommentResponseDto: {
			/**
			 * @description Comment
			 * @example null
			 */
			comment: components['schemas']['ProjectsCommentDto']
		}
		ProjectsCreateCommentBodyDto: {
			/**
			 * @description Comment text as TipTap HTML or TipTap JSON string. See [TipTap documentation](https://tiptap.dev/docs/editor/introduction). Sanitised server-side to a published HTML allowlist (basic formatting + links). Max 32,000 characters.
			 * @example <p>Looks good — shipping next.</p>
			 */
			body: string
			/**
			 * @description User IDs mentioned in the comment
			 * @example [
			 *       "user_2"
			 *     ]
			 */
			mentionedUserIds?: string[]
			/**
			 * @description Parent comment ID for threaded replies. Omit for top-level comments.
			 * @example 6a102435124ecfb348bd5510
			 */
			parentCommentId?: string | null
		}
		ProjectsCreateTaskBodyDto: {
			/**
			 * @description User IDs to assign. Only one assignee is supported today — send a single-element array (extra ids are rejected with 422).
			 * @example [
			 *       "hxHGVRb1YJUscrCB8eXK"
			 *     ]
			 */
			assignees?: string[]
			/**
			 * @description Task body as TipTap HTML or TipTap JSON string (same field as comment `body`). See [TipTap documentation](https://tiptap.dev/docs/editor/introduction). Sanitised server-side to a published HTML allowlist (basic formatting + links). Max 32,000 characters.
			 * @example <p>Call the client about renewal</p>
			 */
			body?: string
			/**
			 * @description Business to associate with the task
			 * @example 8fK3mN2pQ7rT1vW9xY4z
			 */
			businessId?: string
			/**
			 * @description Contact to associate with the task
			 * @example sx6wyHhbFdRXh302Lunr
			 */
			contactId?: string
			/**
			 * @description Location-defined custom field values keyed by the task field key (without the `task.` prefix). Values are validated against the location task schema — use the Custom Fields API (`objectKey: "task"`) to discover available keys and types. Example: definition `task.project_phase` → `{ "project_phase": "discovery" }`.
			 * @example {
			 *       "connections": 42,
			 *       "project_phase": "discovery"
			 *     }
			 */
			customFields?: {
				[key: string]: (string | null) | number | boolean | string[]
			}
			/**
			 * @description Due date. Required. Accepted input: ISO 8601 (`YYYY-MM-DDTHH:mm:ss.sssZ`) or a Unix timestamp string. Responses always return ISO 8601.
			 * @example 2026-09-17T12:00:00.000Z
			 */
			dueDate: string
			/**
			 * @description Parent task id when creating a subtask. Must not be the task being created.
			 * @example 6a102435124ecfb348bd5520
			 */
			parentTaskId?: string
			/**
			 * @description Priority level. Allowed: `1` (highest), `2`, `3`, `4` (lowest).
			 * @example 2
			 * @enum {number}
			 */
			priority?: 1 | 2 | 3 | 4
			/**
			 * @description Start date in ISO 8601 format or Unix timestamp
			 * @example 2026-09-17T09:00:00.000Z
			 */
			startDate?: string
			/**
			 * @description Status key from the list effective workflow. Do not send `statusGroup` — the server derives it from `status`.
			 * @example to_do
			 */
			status?: string
			/**
			 * @description Task title
			 * @example API test task
			 */
			title: string
		}
		/** @description Created task response */
		ProjectsCreateTaskResponseDto: {
			/**
			 * @description Created task
			 * @example {
			 *       "id": "6a102435124ecfb348bd5509",
			 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
			 *       "objectKey": "task",
			 *       "assignees": [],
			 *       "properties": {
			 *         "title": "API test task",
			 *         "dueDate": "2026-09-17T12:00:00.000Z",
			 *         "status": "to_do",
			 *         "primaryListId": "6a102435124ecfb348bd5507"
			 *       }
			 *     }
			 */
			task: components['schemas']['ProjectsTaskRecordDto']
		}
		/** @description Create body for a space, folder, or list. `name` is required. When `isPrivate` is true, send a non-empty `userIds` array (add-only grants). `icon` and `description` are not accepted on the public API. */
		ProjectsCreateWrapperBody: {
			/**
			 * @description Hierarchy palette swatch (one of 16 values). Status `color` on status groups is unrestricted hex — not this enum. Allowed: `#3B82F6`, `#6366F1`, `#8B5CF6`, `#A855F7`, `#EC4899`, `#EF4444`, `#F97316`, `#F59E0B`, `#EAB308`, `#84CC16`, `#22C55E`, `#10B981`, `#14B8A6`, `#06B6D4`, `#0EA5E9`, `#6B7280`.
			 * @example #3B82F6
			 * @enum {string}
			 */
			color?:
				| '#3B82F6'
				| '#6366F1'
				| '#8B5CF6'
				| '#A855F7'
				| '#EC4899'
				| '#EF4444'
				| '#F97316'
				| '#F59E0B'
				| '#EAB308'
				| '#84CC16'
				| '#22C55E'
				| '#10B981'
				| '#14B8A6'
				| '#06B6D4'
				| '#0EA5E9'
				| '#6B7280'
			/**
			 * @description Whether the resource is private. `true` requires non-empty `userIds` (add-only grants). `false` makes it public for the location; existing direct grants remain but no longer gate access while public.
			 * @example false
			 */
			isPrivate?: boolean
			/**
			 * @description Display name of the space, folder, or list
			 * @example Marketing
			 */
			name: string
			/**
			 * @description User IDs to grant when `isPrivate` is true (add-only). Omitting a user does not revoke — use `DELETE /projects/{spaces|folders|lists}/{id}/users/{userId}`.
			 * @example [
			 *       "user_1"
			 *     ]
			 */
			userIds?: string[]
		}
		/**
		 * @description Error payload for non-2xx responses. Same shape on every Projects operation.
		 *
		 *     `message` is a string, or a string array for validation failures.
		 *
		 *     `error` is usually the HTTP reason phrase (`Bad Request`, `Unprocessable Entity`, …). Known domain values include `graph_scope_invalid` (Search list-scope failures).
		 *
		 *     When `error` is `graph_scope_invalid`, `reason` discriminates the failure: `too_many_ids` | `non_list_type` | `duplicate_graph_scope`.
		 * @example {
		 *       "statusCode": 422,
		 *       "message": "graph.id scope may not exceed 10 list IDs",
		 *       "error": "graph_scope_invalid",
		 *       "reason": "too_many_ids"
		 *     }
		 */
		ProjectsErrorResponseDto: {
			/**
			 * @description HTTP reason phrase or domain code when present. Domain codes seen today: `graph_scope_invalid`. Otherwise Nest’s reason phrase.
			 * @example graph_scope_invalid
			 */
			error?: string
			/**
			 * @description Human-readable message, or a list of validation messages
			 * @example null
			 */
			message: string | string[]
			/**
			 * @description Present when `error` is `graph_scope_invalid`. Discriminates Search list-scope failures. Allowed: `too_many_ids`, `non_list_type`, `duplicate_graph_scope`.
			 * @example too_many_ids
			 * @enum {string}
			 */
			reason?: 'too_many_ids' | 'non_list_type' | 'duplicate_graph_scope'
			/**
			 * @description HTTP status code
			 * @example 422
			 */
			statusCode: number
		}
		/** @description Paginated folders under a space. Simple paging: pass `limit` and reuse `nextCursor` as `cursor`. Optional `anchorId` returns a window centered on that folder. */
		ProjectsFoldersResponseDto: {
			/**
			 * @description Echoed when the request used `anchorId`
			 * @example 6a102435124ecfb348bd5506
			 */
			anchorId?: string | null
			/**
			 * @description Index of the anchor folder in the window
			 * @example 0
			 */
			anchorIndex?: number
			/**
			 * @description Page of folders
			 * @example [
			 *       {
			 *         "id": "6a102435124ecfb348bd5508",
			 *         "type": "folder",
			 *         "name": "Client work",
			 *         "locationId": "ve9EPM428h8b87FE9C12Kg",
			 *         "color": "#3B82F6",
			 *         "isPrivate": false,
			 *         "position": "a0",
			 *         "createdAt": "2026-09-20T10:00:00.000Z",
			 *         "updatedAt": "2026-09-21T12:00:00.000Z",
			 *         "parentId": "6a102435124ecfb348bd5506"
			 *       }
			 *     ]
			 */
			folders: components['schemas']['ProjectsWrapperResponseDto'][]
			/**
			 * @description Cursor for the next page — pass back as `cursor`
			 * @example eyJvZmZzZXQiOjIwfQ==
			 */
			nextCursor?: string | null
			/**
			 * @description Cursor for the previous page (anchor windows only)
			 * @example eyJvZmZzZXQiOjB9
			 */
			prevCursor?: string | null
			/**
			 * @description Start offset of the current window
			 * @example 0
			 */
			windowStart?: number
		}
		ProjectsHomeListBodyDto: {
			/**
			 * @description Destination home list ID
			 * @example 6a58be26653cd983b7d3d437
			 */
			listId: string
		}
		/** @description Comments on a task. Deleted rows are omitted. Replies appear as sibling items with `parentCommentId` (no nested `replies`). */
		ProjectsListCommentsResponseDto: {
			/**
			 * @description Comment rows for this page (top-level and replies flattened)
			 * @example [
			 *       {
			 *         "id": "6a102435124ecfb348bd5510",
			 *         "taskId": "6a102435124ecfb348bd5509",
			 *         "body": "Looks good — shipping next.",
			 *         "authorId": "user_1",
			 *         "createdAt": "2026-09-20T17:00:00.000Z",
			 *         "updatedAt": "2026-09-20T17:00:00.000Z"
			 *       },
			 *       {
			 *         "id": "6a102435124ecfb348bd5511",
			 *         "taskId": "6a102435124ecfb348bd5509",
			 *         "body": "Agreed — ship it.",
			 *         "authorId": "user_2",
			 *         "parentCommentId": "6a102435124ecfb348bd5510",
			 *         "createdAt": "2026-09-20T17:05:00.000Z",
			 *         "updatedAt": "2026-09-20T17:05:00.000Z"
			 *       }
			 *     ]
			 */
			comments: components['schemas']['ProjectsCommentDto'][]
			/**
			 * @description Page size (echo of the request)
			 * @example 50
			 */
			limit?: number
			/**
			 * @description Number of top-level comments skipped (echo of the request)
			 * @example 0
			 */
			skip?: number
			/**
			 * @description Count of top-level comments (replies are not included in total)
			 * @example 1
			 */
			total: number
		}
		/** @description Paginated lists under a space or folder. Simple paging: pass `limit` and reuse `nextCursor` as `cursor`. Optional `anchorId` returns a window centered on that list. */
		ProjectsListsChildrenResponseDto: {
			/**
			 * @description Echoed when the request used `anchorId`
			 * @example 6a102435124ecfb348bd5507
			 */
			anchorId?: string | null
			/**
			 * @description Index of the anchor list in the window
			 * @example 0
			 */
			anchorIndex?: number
			/**
			 * @description Page of lists
			 * @example [
			 *       {
			 *         "id": "6a102435124ecfb348bd5507",
			 *         "type": "list",
			 *         "name": "Inbox",
			 *         "locationId": "ve9EPM428h8b87FE9C12Kg",
			 *         "color": "#3B82F6",
			 *         "isPrivate": false,
			 *         "position": "a0",
			 *         "createdAt": "2026-09-20T10:00:00.000Z",
			 *         "updatedAt": "2026-09-21T12:00:00.000Z",
			 *         "parentId": "6a102435124ecfb348bd5508"
			 *       }
			 *     ]
			 */
			lists: components['schemas']['ProjectsWrapperResponseDto'][]
			/**
			 * @description Cursor for the next page — pass back as `cursor`
			 * @example eyJvZmZzZXQiOjIwfQ==
			 */
			nextCursor?: string | null
			/**
			 * @description Cursor for the previous page (anchor windows only)
			 * @example eyJvZmZzZXQiOjB9
			 */
			prevCursor?: string | null
			/**
			 * @description Start offset of the current window
			 * @example 0
			 */
			windowStart?: number
		}
		/**
		 * @description A user grant on this space, folder, or list. Same shape for direct and inherited access. No name/email/profilePhoto — resolve `userId` via the Users API if needed. `inheritedFrom` is set only when `source` is `inherited`.
		 * @example {
		 *       "userId": "user_1",
		 *       "principalType": "user",
		 *       "mode": "allow",
		 *       "source": "direct",
		 *       "inheritedFrom": null
		 *     }
		 */
		ProjectsMemberDto: {
			/**
			 * @description Closest private ancestor that conferred access. `null` when `source` is `direct`.
			 * @example {
			 *       "id": "6a102435124ecfb348bd5506",
			 *       "name": "Marketing",
			 *       "type": "space"
			 *     }
			 */
			inheritedFrom?: {
				/**
				 * @description Ancestor id
				 * @example 6a102435124ecfb348bd5506
				 */
				id: string
				/**
				 * @description Ancestor display name
				 * @example Marketing
				 */
				name?: string
				/**
				 * @description Ancestor type. Allowed: `space`, `folder`, `list`.
				 * @example space
				 * @enum {string}
				 */
				type: 'space' | 'folder' | 'list'
			} | null
			/**
			 * @description Access mode. This endpoint returns allow grants — it is not an effective ACL (deny grants are not listed). Allowed: `allow`.
			 * @example allow
			 * @enum {string}
			 */
			mode: 'allow'
			/**
			 * @description Who the grant applies to. Public users responses only return `user` grants. Allowed: `user`.
			 * @example user
			 * @enum {string}
			 */
			principalType: 'user'
			/**
			 * @description Whether the grant is on this resource (`direct`) or conferred by a private ancestor (`inherited`). Allowed: `direct`, `inherited`.
			 * @example direct
			 * @enum {string}
			 */
			source: 'direct' | 'inherited'
			/**
			 * @description Granted user id
			 * @example user_1
			 */
			userId: string
		}
		/**
		 * Membership Success
		 * @description Acknowledgement with no resource id. Used for delete of spaces, folders, and lists; comment delete; additional-list add/remove; and Move Task. `{ "success": true }`. Task and recurring-task deletes use `ProjectsSuccessResponseDto` (`success` + `id`).
		 * @example {
		 *       "success": true
		 *     }
		 */
		ProjectsMembershipSuccessDto: {
			/**
			 * @description Always `true` when the HTTP status is 200. Allowed: `true`.
			 * @example true
			 * @enum {boolean}
			 */
			success: true
		}
		/** @description Recurring task definition */
		ProjectsRecurringTaskResponseDto: {
			/**
			 * @description Recurring task record
			 * @example {
			 *       "id": "6a102435124ecfb348bd5511",
			 *       "title": "Daily standup prep",
			 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
			 *       "deleted": false,
			 *       "dueAfterSeconds": 3600,
			 *       "rruleOptions": {
			 *         "intervalType": "daily",
			 *         "interval": 1,
			 *         "startDate": "2026-09-20T10:00:00.000Z",
			 *         "dueAfterSeconds": 3600
			 *       }
			 *     }
			 */
			recurringTask?: {
				/**
				 * @description Whether the recurring task is deleted
				 * @example false
				 */
				deleted?: boolean
				/**
				 * @description Seconds after occurrence start until due
				 * @example 3600
				 */
				dueAfterSeconds?: number
				/**
				 * @description Recurring task id
				 * @example 6a102435124ecfb348bd5511
				 */
				id?: string
				/**
				 * @description Location id
				 * @example ve9EPM428h8b87FE9C12Kg
				 */
				locationId?: string
				/**
				 * @description Recurrence rule fields: `intervalType` (`yearly` | `monthly` | `weekly` | `daily` | `hourly`), `interval`, `startDate`, optional `endDate` or `count` (not both), `dayOfWeek` (`MO`…`SU`), `dayOfMonth` (1–31; short months clamp or skip per product calendar rules), and `dueAfterSeconds` on the rule. Prefer `dueAfterSeconds` on the recurring task root when both are present.
				 * @example {
				 *       "intervalType": "daily",
				 *       "interval": 1,
				 *       "startDate": "2026-09-20T10:00:00.000Z"
				 *     }
				 */
				rruleOptions?: components['schemas']['CustomRRulesOptions']
				/**
				 * @description Title used for spawned occurrence tasks
				 * @example Daily standup prep
				 */
				title?: string
			}
		}
		ProjectsSearchFilterDto: {
			/**
			 * @description Field to filter. Task properties use their public names (`status`, `dueDate`, `assignees`, …). Record timestamps: `createdAt`, `updatedAt`.
			 * @example status
			 */
			field: string
			/**
			 * @description Comparison operator. `exists` / `not_exists` take no value. List scope uses `nested` on field `graph` (see Search Tasks). Date ranges use `gte`/`lte` or `range`. Allowed: `eq`, `not_eq`, `gt`, `gte`, `lt`, `lte`, `contains`, `not_contains`, `contains_set`, `range`, `nested`, `exists`, `not_exists`.
			 * @example eq
			 * @enum {string}
			 */
			operator:
				| 'eq'
				| 'not_eq'
				| 'gt'
				| 'gte'
				| 'lt'
				| 'lte'
				| 'contains'
				| 'not_contains'
				| 'contains_set'
				| 'range'
				| 'nested'
				| 'exists'
				| 'not_exists'
			/**
			 * @description Comparison value. Omitted for `exists` / `not_exists`. Arrays for `contains_set`. Nested filters when `operator` is `nested`.
			 * @example to_do
			 */
			value?:
				| string
				| number
				| boolean
				| unknown[]
				| {
						[key: string]:
							| (string | null)
							| number
							| boolean
							| string[]
				  }
		}
		ProjectsSearchFilterGroupDto: {
			/**
			 * @description Child filters or nested groups (max nesting depth 3).
			 * @example []
			 */
			filters: Record<string, never>[]
			/**
			 * @description How child filters combine. Allowed: `AND`, `OR`. Groups may nest up to 3 levels deep.
			 * @example AND
			 * @enum {string}
			 */
			group: 'AND' | 'OR'
		}
		ProjectsSearchTasksBodyDto: {
			/**
			 * @description Prefer `listIds` to scope a query to lists. Otherwise each item is a Filter (`field`, `operator`, `value`) or a GroupFilter (`group`: `AND` | `OR`, nested `filters`). Operators: `eq`, `not_eq`, `gt`, `gte`, `lt`, `lte`, `contains`, `not_contains`, `contains_set`, `range`, `nested`, `exists`, `not_exists`. Task fields: `status`, `assignees`, `parentTaskId`, `dueDate`, `startDate`, `createdAt`, `updatedAt`, `contactId`, `businessId`, plus custom-field keys. Unknown field or operator is rejected by search (422). Groups may nest. Do not combine `listIds` with a `graph` filter.
			 * @example [
			 *       {
			 *         "group": "AND",
			 *         "filters": [
			 *           {
			 *             "field": "status",
			 *             "operator": "eq",
			 *             "value": "to_do"
			 *           }
			 *         ]
			 *       },
			 *       {
			 *         "field": "updatedAt",
			 *         "operator": "gte",
			 *         "value": "2026-09-01T00:00:00.000Z"
			 *       }
			 *     ]
			 */
			filters?: (
				| components['schemas']['ProjectsSearchFilterDto']
				| components['schemas']['ProjectsSearchFilterGroupDto']
			)[]
			/**
			 * @description Maximum number of tasks per page
			 * @example 25
			 */
			limit: number
			/**
			 * @description List ids to scope the search (max 10). Equivalent to one nested `graph` filter (`type=list`, `id` eq or `contains_set`). More than 10 ids, a non-list target, or a second graph scope returns **422** (`error`: `graph_scope_invalid`).
			 * @example [
			 *       "6a58be26653cd983b7d3d437"
			 *     ]
			 */
			listIds?: string[]
			/**
			 * @description Free-text search across searchable task properties (max 75 characters)
			 * @example follow up
			 */
			query?: string
			/**
			 * @description Opaque searchAfter from the previous response `searchAfter` (base64url-encoded JSON array). Pass the string back verbatim. A legacy decoded JSON array is also accepted.
			 * @example WzE3Mzg2ODM4MjgzNzIsIjY3YTIzNWI0OWIyODk0MzFiY2Y2NTdmOCJd
			 */
			searchAfter?: components['schemas']['ProjectsTaskCursor']
			/**
			 * @description Sort order applied before pagination
			 * @example [
			 *       {
			 *         "field": "dueDate",
			 *         "direction": "asc"
			 *       }
			 *     ]
			 */
			sort?: components['schemas']['ProjectsSearchTasksSortDto'][]
			/**
			 * @description How subtasks appear. Allowed: `collapsed` (parents only), `expanded` (parents with embedded `subtasks[]`), `separate` (subtasks as their own records with `parentTaskId` / `parentName`). Requires a Tasks V2 / Kanban location. On any other location this field, or a `parentTaskId` filter, returns **422**. `parentName` and `subtasks` are search-only — Get Task By ID, Get Tasks, and Fetch Tasks By IDs do not populate them. `total` is the hit count after filters and access scope (post-RBAC). Page with `searchAfter` until it is null.
			 * @example collapsed
			 * @enum {string}
			 */
			subtaskViewMode?: 'collapsed' | 'expanded' | 'separate'
		}
		ProjectsSearchTasksSortDto: {
			/**
			 * @description Sort direction. Allowed: `asc`, `desc`. Defaults to `asc`.
			 * @default asc
			 * @example asc
			 * @enum {string}
			 */
			direction: 'asc' | 'desc'
			/**
			 * @description Field to sort by. Allowed: `dueDate`, `startDate`, `createdAt`, `updatedAt`. These tie-break safely with the `[sortValue, taskId]` searchAfter tuple.
			 * @example updatedAt
			 * @enum {string}
			 */
			field: 'dueDate' | 'startDate' | 'createdAt' | 'updatedAt'
		}
		/** @description Workspace plus accessible spaces */
		ProjectsSpacesResponseDto: {
			/**
			 * @description Accessible spaces under the workspace
			 * @example [
			 *       {
			 *         "id": "6a102435124ecfb348bd5506",
			 *         "type": "space",
			 *         "name": "Marketing",
			 *         "locationId": "ve9EPM428h8b87FE9C12Kg",
			 *         "color": "#3B82F6",
			 *         "isPrivate": false,
			 *         "position": "a0",
			 *         "createdAt": "2026-09-20T10:00:00.000Z",
			 *         "updatedAt": "2026-09-21T12:00:00.000Z"
			 *       }
			 *     ]
			 */
			spaces: components['schemas']['ProjectsWrapperResponseDto'][]
			/**
			 * @description Location workspace
			 * @example {
			 *       "id": "6a102435124ecfb348bd5505",
			 *       "name": "Workspace"
			 *     }
			 */
			workspace: components['schemas']['ProjectsWorkspaceDto']
		}
		/**
		 * @description Status group in a workflow (board column)
		 * @example {
		 *       "key": "todo",
		 *       "label": "To Do",
		 *       "color": "#E2E8F0",
		 *       "position": 0,
		 *       "statuses": [
		 *         {
		 *           "key": "to_do",
		 *           "label": "To Do",
		 *           "color": "#94A3B8",
		 *           "position": 0
		 *         }
		 *       ]
		 *     }
		 */
		ProjectsStatusGroupDto: {
			/**
			 * @description Hex color. Not limited to the 16-swatch space/folder/list palette.
			 * @example #3B82F6
			 */
			color?: string | null
			/**
			 * @description Stable status group key
			 * @example todo
			 */
			key: string
			/**
			 * @description Human-readable label
			 * @example To Do
			 */
			label: string
			/**
			 * @description Sort position
			 * @example 0
			 */
			position?: number
			/**
			 * @description Statuses within the group
			 * @example [
			 *       {
			 *         "key": "to_do",
			 *         "label": "To Do",
			 *         "color": "#94A3B8",
			 *         "position": 0
			 *       }
			 *     ]
			 */
			statuses: components['schemas']['ProjectsStatusItemDto'][]
		}
		/** @description Status groups for a space (effective / after upsert) */
		ProjectsStatusGroupsResponseDto: {
			/**
			 * @description Status groups with nested statuses (`key`, `label`, `color`, `position`)
			 * @example [
			 *       {
			 *         "key": "todo",
			 *         "label": "To Do",
			 *         "color": "#E2E8F0",
			 *         "position": 0,
			 *         "statuses": [
			 *           {
			 *             "key": "to_do",
			 *             "label": "To Do",
			 *             "color": "#94A3B8",
			 *             "position": 0
			 *           }
			 *         ]
			 *       },
			 *       {
			 *         "key": "done",
			 *         "label": "Done",
			 *         "color": "#BBF7D0",
			 *         "position": 2,
			 *         "statuses": [
			 *           {
			 *             "key": "completed",
			 *             "label": "Completed",
			 *             "color": "#22C55E",
			 *             "position": 0
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			groups: components['schemas']['ProjectsStatusGroupDto'][]
		}
		/** @description Single status within a group */
		ProjectsStatusItemDto: {
			/**
			 * @description Hex color. Not limited to the 16-swatch space/folder/list palette.
			 * @example #3B82F6
			 */
			color?: string | null
			/**
			 * @description Stable status key. This is what tasks store in `properties.status`. `label` is display text.
			 * @example to_do
			 */
			key: string
			/**
			 * @description Human-readable label
			 * @example To Do
			 */
			label: string
			/**
			 * @description Sort position within the group
			 * @example 0
			 */
			position?: number
		}
		/**
		 * Success Response
		 * @description Delete acknowledgement. `{ "success": true, "id": "<deletedId>" }`.
		 *
		 *     `success` is always `true` on HTTP 200. Failures use standard error responses (4xx) with `statusCode` / `message` / `error` — never `{ "success": false }`.
		 * @example {
		 *       "success": true,
		 *       "id": "6a102435124ecfb348bd5509"
		 *     }
		 */
		ProjectsSuccessResponseDto: {
			/**
			 * @description Id of the deleted resource
			 * @example 6a102435124ecfb348bd5509
			 */
			id: string
			/**
			 * @description Always `true` when the HTTP status is 200. Allowed: `true`.
			 * @example true
			 * @enum {boolean}
			 */
			success: true
		}
		/** @description Batch task fetch results — flat tasks (1–100 ids) */
		ProjectsTaskBatchResponseDto: {
			/**
			 * @description Tasks for the requested ids (RBAC-filtered)
			 * @example [
			 *       {
			 *         "id": "6a102435124ecfb348bd5509",
			 *         "locationId": "ve9EPM428h8b87FE9C12Kg",
			 *         "objectKey": "task",
			 *         "assignees": [
			 *           "user_1"
			 *         ],
			 *         "properties": {
			 *           "title": "Follow up with client",
			 *           "status": "to_do",
			 *           "dueDate": "2026-09-20T17:00:00.000Z",
			 *           "priority": 2,
			 *           "primaryListId": "6a102435124ecfb348bd5507"
			 *         }
			 *       }
			 *     ]
			 */
			tasks: components['schemas']['ProjectsTaskRecordDto'][]
		}
		/**
		 * ProjectsTaskCursor
		 * @description Opaque searchAfter (base64url-encoded JSON array, typically `[sortValue, taskId]`). Pass back verbatim as Get Tasks query `searchAfter` or Search Tasks body `searchAfter`.
		 * @example WzE3Mzg2ODM4MjgzNzIsIjY3YTIzNWI0OWIyODk0MzFiY2Y2NTdmOCJd
		 */
		ProjectsTaskCursor: string
		/** @description Home and additional list memberships for a task */
		ProjectsTaskListsResponseDto: {
			/**
			 * @description Accessible lists for the task (`isHome` marks the home list)
			 * @example [
			 *       {
			 *         "id": "6a102435124ecfb348bd5507",
			 *         "type": "list",
			 *         "name": "Inbox",
			 *         "isHome": true
			 *       }
			 *     ]
			 */
			lists: {
				/**
				 * @description Hex color
				 * @example #3B82F6
				 */
				color?: string | null
				/**
				 * @description List id
				 * @example 6a102435124ecfb348bd5507
				 */
				id: string
				/**
				 * @description Whether this list is the task home list
				 * @example true
				 */
				isHome: boolean
				/**
				 * @description Whether the list is private
				 * @example false
				 */
				isPrivate?: boolean
				/**
				 * @description List name
				 * @example Inbox
				 */
				name?: string
				/**
				 * @description Always `list` for these items. Allowed: `list`.
				 * @example list
				 * @enum {string}
				 */
				type: 'list'
			}[]
		}
		/** @description Public task record. Assignees are `assignees` (never CO `owners`). Priority is `properties.priority` 1–4 (never `priorityN`). Location custom-field values appear as extra keys under `properties`. `graph` and `listPositions` are not returned — use Get Lists For A Task and `properties.primaryListId` for membership. */
		ProjectsTaskRecordDto: {
			/**
			 * @description Assignee user ids (same values accepted on create/update as `assignees`)
			 * @example [
			 *       "user_1"
			 *     ]
			 */
			assignees?: string[]
			/**
			 * @description When the task was created (ISO-8601)
			 * @example 2026-09-20T10:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Who created the task
			 * @example {
			 *       "sourceId": "user_1",
			 *       "source": "PUBLIC_API",
			 *       "channel": "OAUTH",
			 *       "createdAt": "2026-09-20T10:00:00.000Z"
			 *     }
			 */
			createdBy?: {
				/**
				 * @description Creation channel. Common values: `OAUTH`, `APP`, `IST`.
				 * @example OAUTH
				 */
				channel?: string
				/**
				 * @description Stamp time (ISO-8601)
				 * @example 2026-09-20T10:00:00.000Z
				 */
				createdAt?: string
				/**
				 * @description Creation source. Common values: `PUBLIC_API`, `USER`.
				 * @example PUBLIC_API
				 */
				source?: string
				/**
				 * @description User or resource id
				 * @example user_1
				 */
				sourceId?: string
			}
			/**
			 * @description Task id
			 * @example 6a102435124ecfb348bd5509
			 */
			id: string
			/**
			 * @description Location id
			 * @example ve9EPM428h8b87FE9C12Kg
			 */
			locationId?: string
			/**
			 * @description Always `task` for Project Management tasks when present. Optional for forward compatibility. Allowed: `task`.
			 * @example task
			 * @enum {string}
			 */
			objectKey?: 'task'
			/**
			 * @description Parent task title. Populated only by Search Tasks with `subtaskViewMode=separate`. Not returned by Get Task By ID, Get Tasks, or Fetch Tasks By IDs.
			 * @example Parent task
			 */
			parentName?: string
			/**
			 * @description Task fields plus location custom-field values as extra keys (no `task.` prefix). Reserved keys, do not use these names for custom fields: `title`, `body`, `status`, `statusGroup`, `dueDate`, `startDate`, `priority`, `primaryListId`, `parentTaskId`, `contactId`, `businessId`. `statusGroup` is read-only.
			 * @example {
			 *       "title": "Follow up with client",
			 *       "status": "to_do",
			 *       "dueDate": "2026-09-20T17:00:00.000Z",
			 *       "priority": 2,
			 *       "primaryListId": "6a102435124ecfb348bd5507",
			 *       "project_phase": "discovery"
			 *     }
			 */
			properties: {
				/**
				 * @description Task body as TipTap HTML or TipTap JSON (same field as comment `body`). See [TipTap documentation](https://tiptap.dev/docs/editor/introduction).
				 * @example <p>Call the client about renewal</p>
				 */
				body?: string
				/**
				 * @description Linked business id
				 * @example biz_1
				 */
				businessId?: string
				/**
				 * @description Linked contact id
				 * @example sx6wyHhbFdRXh302Lunr
				 */
				contactId?: string
				/**
				 * @description Due date (ISO-8601)
				 * @example 2026-09-20T17:00:00.000Z
				 */
				dueDate?: string
				/**
				 * @description Parent task id when this task is a subtask. This is the field to read.
				 * @example 6a102435124ecfb348bd5508
				 */
				parentTaskId?: string
				/**
				 * @description Home list id
				 * @example 6a102435124ecfb348bd5507
				 */
				primaryListId?: string
				/**
				 * @description Priority level. Allowed: `1` (highest), `2`, `3`, `4` (lowest).
				 * @example 2
				 * @enum {number}
				 */
				priority?: 1 | 2 | 3 | 4
				/**
				 * @description Start date (ISO-8601)
				 * @example 2026-09-20T10:00:00.000Z
				 */
				startDate?: string
				/**
				 * @description Status **key** from the space workflow (not the label). Location-defined — discover via Get Statuses or Get List Statuses.
				 * @example to_do
				 */
				status?: string
				/**
				 * @description Server-derived group key for `status`. Read-only — do not send on create or update. A task is complete when this is `done`.
				 * @example to_do
				 */
				statusGroup?: string
				/**
				 * @description Task title
				 * @example Follow up with client
				 */
				title: string
			} & {
				[key: string]: (string | null) | number | boolean | string[]
			}
			/**
			 * @description Embedded child tasks — **Search Tasks only**, when `subtaskViewMode=expanded`. Never returned by Get Task, Create Task, Update Task, Get Tasks (list), or Fetch Tasks By IDs.
			 * @example [
			 *       {
			 *         "id": "6a102435124ecfb348bd5510",
			 *         "locationId": "ve9EPM428h8b87FE9C12Kg",
			 *         "objectKey": "task",
			 *         "assignees": [
			 *           "user_1"
			 *         ],
			 *         "properties": {
			 *           "title": "Call notes",
			 *           "status": "to_do",
			 *           "dueDate": "2026-09-20T17:00:00.000Z",
			 *           "priority": 3,
			 *           "primaryListId": "6a102435124ecfb348bd5507",
			 *           "parentTaskId": "6a102435124ecfb348bd5509"
			 *         }
			 *       }
			 *     ]
			 */
			subtasks?: components['schemas']['ProjectsTaskRecordDto'][]
			/**
			 * @description When the task was last updated (ISO-8601). Use as a Search filter (`gte`) and sort field for incremental sync.
			 * @example 2026-09-21T12:00:00.000Z
			 */
			updatedAt?: string
		}
		/** @description Single task fetch/create/update response */
		ProjectsTaskResponseDto: {
			/**
			 * @description Task
			 * @example {
			 *       "id": "6a102435124ecfb348bd5509",
			 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
			 *       "objectKey": "task",
			 *       "assignees": [
			 *         "user_1"
			 *       ],
			 *       "properties": {
			 *         "title": "Follow up with client",
			 *         "status": "to_do",
			 *         "dueDate": "2026-09-20T17:00:00.000Z",
			 *         "priority": 2,
			 *         "primaryListId": "6a102435124ecfb348bd5507"
			 *       }
			 *     }
			 */
			task: components['schemas']['ProjectsTaskRecordDto']
		}
		/** @description Task search / list-tasks results. `searchAfter` is an opaque base64url string when more pages exist. Pass it back verbatim as Search Tasks body `searchAfter` or Get Tasks query `searchAfter`. */
		ProjectsTaskSearchResponseDto: {
			/**
			 * @description Opaque searchAfter (base64url-encoded JSON array, typically `[sortValue, taskId]`). Pass back verbatim as Search Tasks body `searchAfter` or Get Tasks query `searchAfter`. `null` when there is no further page.
			 * @example WzE3Mzg2ODM4MjgzNzIsIjY3YTIzNWI0OWIyODk0MzFiY2Y2NTdmOCJd
			 */
			searchAfter?: string | null
			/**
			 * @description Matching tasks
			 * @example [
			 *       {
			 *         "id": "6a102435124ecfb348bd5509",
			 *         "locationId": "ve9EPM428h8b87FE9C12Kg",
			 *         "objectKey": "task",
			 *         "assignees": [
			 *           "user_1"
			 *         ],
			 *         "properties": {
			 *           "title": "Follow up with client",
			 *           "status": "to_do",
			 *           "dueDate": "2026-09-20T17:00:00.000Z",
			 *           "priority": 2,
			 *           "primaryListId": "6a102435124ecfb348bd5507"
			 *         }
			 *       }
			 *     ]
			 */
			tasks: components['schemas']['ProjectsTaskRecordDto'][]
			/**
			 * @description Total matching count
			 * @example 1
			 */
			total: number
		}
		ProjectsUpdateTaskBodyDto: {
			/**
			 * @description Assignee user IDs. Only one assignee is supported today — send a single-element array (extra ids are rejected with 422).
			 * @example [
			 *       "user_1"
			 *     ]
			 */
			assignees?: string[]
			/**
			 * @description Task body as TipTap HTML or TipTap JSON string (same field as comment `body`). See [TipTap documentation](https://tiptap.dev/docs/editor/introduction). Sanitised server-side to a published HTML allowlist (basic formatting + links). Max 32,000 characters.
			 * @example <p>Updated notes</p>
			 */
			body?: string
			/**
			 * @description Linked business id
			 * @example 8fK3mN2pQ7rT1vW9xY4z
			 */
			businessId?: string
			/**
			 * @description Linked contact id
			 * @example sx6wyHhbFdRXh302Lunr
			 */
			contactId?: string
			/**
			 * @description Location-defined custom field values keyed by the task field key (without the `task.` prefix). Discover keys via the Custom Fields API (`objectKey: "task"`). Example: definition `task.project_phase` → `{ "project_phase": "discovery" }`.
			 * @example {
			 *       "connections": 42,
			 *       "project_phase": "discovery"
			 *     }
			 */
			customFields?: {
				[key: string]: (string | null) | number | boolean | string[]
			}
			/**
			 * @description Due date in ISO 8601 format or Unix timestamp
			 * @example 2026-09-20T12:00:00.000Z
			 */
			dueDate?: string
			/**
			 * @description Parent task id when this task should become a subtask. Do not send this task’s own id.
			 * @example 6a102435124ecfb348bd5520
			 */
			parentTaskId?: string
			/**
			 * @description Priority level. Allowed: `1` (highest), `2`, `3`, `4` (lowest).
			 * @example 2
			 * @enum {number}
			 */
			priority?: 1 | 2 | 3 | 4
			/**
			 * @description Start date
			 * @example 2026-09-20T10:00:00.000Z
			 */
			startDate?: string
			/**
			 * @description Status key from the list effective workflow. Do not send statusGroup.
			 * @example to_do
			 */
			status?: string
			/**
			 * @description Task title
			 * @example Updated title
			 */
			title?: string
		}
		ProjectsUpsertStatusesBodyDto: {
			/**
			 * @description Complete status groups for the space (full replace — not a partial merge). Tasks that still reference a removed status key keep that key until updated; clients should migrate those tasks before removing keys.
			 * @example [
			 *       {
			 *         "key": "todo",
			 *         "label": "To Do",
			 *         "color": "#E2E8F0",
			 *         "position": 0,
			 *         "statuses": [
			 *           {
			 *             "key": "to_do",
			 *             "label": "To Do",
			 *             "color": "#94A3B8",
			 *             "position": 0
			 *           }
			 *         ]
			 *       },
			 *       {
			 *         "key": "done",
			 *         "label": "Done",
			 *         "color": "#DCFCE7",
			 *         "position": 1,
			 *         "statuses": [
			 *           {
			 *             "key": "complete",
			 *             "label": "Complete",
			 *             "color": "#22C55E",
			 *             "position": 0
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			groups: components['schemas']['StatusGroupDto'][]
		}
		/** @description Users with access as one unified `users` page. Direct grants are listed first, then inherited. `skip` / `limit` / `total` apply to the combined list. No PII (name/email/photo). There is no `query` filter. */
		ProjectsUsersResponseDto: {
			/**
			 * @description Echoed page size (max 50)
			 * @example 50
			 */
			limit: number
			/**
			 * @description Echoed page offset into the unified users list
			 * @example 0
			 */
			skip: number
			/**
			 * @description Total users after merge (direct + inherited), before pagination
			 * @example 2
			 */
			total: number
			/**
			 * @description One page of grants (direct first, then inherited)
			 * @example [
			 *       {
			 *         "userId": "user_1",
			 *         "principalType": "user",
			 *         "mode": "allow",
			 *         "source": "direct",
			 *         "inheritedFrom": null
			 *       },
			 *       {
			 *         "userId": "user_2",
			 *         "principalType": "user",
			 *         "mode": "allow",
			 *         "source": "inherited",
			 *         "inheritedFrom": {
			 *           "id": "6a102435124ecfb348bd5506",
			 *           "name": "Marketing",
			 *           "type": "space"
			 *         }
			 *       }
			 *     ]
			 */
			users: components['schemas']['ProjectsMemberDto'][]
		}
		/** @description Location workspace (id + name only) */
		ProjectsWorkspaceDto: {
			/**
			 * @description Workspace id
			 * @example 6a102435124ecfb348bd5505
			 */
			id: string
			/**
			 * @description Workspace name
			 * @example Workspace
			 */
			name: string
		}
		/**
		 * @description Space, folder, or list (`id` only — no `_id`)
		 * @example {
		 *       "id": "6a102435124ecfb348bd5506",
		 *       "type": "space",
		 *       "name": "Marketing",
		 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
		 *       "color": "#3B82F6",
		 *       "isPrivate": false,
		 *       "position": "a0",
		 *       "createdAt": "2026-09-20T10:00:00.000Z",
		 *       "updatedAt": "2026-09-21T12:00:00.000Z"
		 *     }
		 */
		ProjectsWrapperResponseDto: {
			/**
			 * @description Hierarchy palette swatch (same 16 values accepted on create/update). Status `color` on status groups is unrestricted hex — not this enum. Allowed: `#3B82F6`, `#6366F1`, `#8B5CF6`, `#A855F7`, `#EC4899`, `#EF4444`, `#F97316`, `#F59E0B`, `#EAB308`, `#84CC16`, `#22C55E`, `#10B981`, `#14B8A6`, `#06B6D4`, `#0EA5E9`, `#6B7280`.
			 * @example #3B82F6
			 * @enum {string|null}
			 */
			color?:
				| '#3B82F6'
				| '#6366F1'
				| '#8B5CF6'
				| '#A855F7'
				| '#EC4899'
				| '#EF4444'
				| '#F97316'
				| '#F59E0B'
				| '#EAB308'
				| '#84CC16'
				| '#22C55E'
				| '#10B981'
				| '#14B8A6'
				| '#06B6D4'
				| '#0EA5E9'
				| '#6B7280'
				| null
			/**
			 * @description When the space, folder, or list was created (ISO-8601)
			 * @example 2026-09-20T10:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Id of the space whose status set applies. Null when the default set applies. Prefer Get List Statuses.
			 * @example 6a102435124ecfb348bd5506
			 */
			effectiveStatusSourceId?: string | null
			/**
			 * @description Resource id
			 * @example 6a102435124ecfb348bd5506
			 */
			id: string
			/**
			 * @description Whether the resource is private. When true, access is gated by direct grants (and ancestors). When false, the resource is public for the location; existing direct grants remain but do not gate access while public.
			 * @example false
			 */
			isPrivate?: boolean
			/**
			 * @description Location id
			 * @example ve9EPM428h8b87FE9C12Kg
			 */
			locationId?: string
			/**
			 * @description Display name
			 * @example Marketing
			 */
			name: string
			/**
			 * @description Parent id. A folder’s parent is a space. A list’s parent is a space when the list was created directly under that space, otherwise a folder. Spaces omit this. Statuses: call Get List Statuses — do not walk parents.
			 * @example 6a102435124ecfb348bd5505
			 */
			parentId?: string | null
			/**
			 * @description Opaque sibling sort key (lexorank). Compare as strings; do not parse as a number. Server-assigned — there is no public reorder endpoint.
			 * @example a0
			 */
			position?: string | null
			/**
			 * @description Resource type. Allowed: `space`, `folder`, `list`.
			 * @example list
			 * @enum {string}
			 */
			type: 'space' | 'folder' | 'list'
			/**
			 * @description When the space, folder, or list was last updated (ISO-8601)
			 * @example 2026-09-21T12:00:00.000Z
			 */
			updatedAt?: string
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
		StatusGroupDto: {
			/**
			 * @description Hex color
			 * @example #E2E8F0
			 */
			color?: string
			/**
			 * @description Unique key for the group. Letters, digits, and underscores only (no spaces or special characters).
			 * @example to_do
			 */
			key: string
			/**
			 * @description Display label
			 * @example To Do
			 */
			label: string
			/**
			 * @description Sort position
			 * @default 0
			 * @example 0
			 */
			position: number
			/**
			 * @description Statuses within this group
			 * @example [
			 *       {
			 *         "key": "to_do",
			 *         "label": "To Do",
			 *         "color": "#94A3B8",
			 *         "position": 0
			 *       }
			 *     ]
			 */
			statuses: components['schemas']['StatusItemDto'][]
		}
		StatusItemDto: {
			/**
			 * @description Hex color
			 * @example #94A3B8
			 */
			color?: string
			/**
			 * @description Unique key for the status. Letters, digits, and underscores only (no spaces or special characters).
			 * @example to_do
			 */
			key: string
			/**
			 * @description Display label (max 20 characters)
			 * @example To Do
			 */
			label: string
			/**
			 * @description Sort position
			 * @default 0
			 * @example 0
			 */
			position: number
		}
		UpdateCommentDto: {
			/**
			 * @description Updated TipTap comment body (HTML or JSON). See [TipTap documentation](https://tiptap.dev/docs/editor/introduction).
			 * @example Looks good — shipping next.
			 */
			body: string
			/**
			 * @description Updated mentioned user IDs
			 * @example [
			 *       "user_2"
			 *     ]
			 */
			mentionedUserIds?: string[]
		}
		/** @description Partial update body for a space, folder, or list (not tasks). All fields optional. When setting `isPrivate: true`, send a non-empty `userIds` array (add-only). Revoke with `DELETE .../users/{userId}`. Setting `isPrivate: false` makes the resource public; existing direct grants remain but no longer gate access while public. `icon` and `description` are not accepted on the public API. */
		UpdateTaskWrapperDto: {
			/**
			 * @description Hierarchy palette swatch (one of 16 values). Status `color` on status groups is unrestricted hex — not this enum. Allowed: `#3B82F6`, `#6366F1`, `#8B5CF6`, `#A855F7`, `#EC4899`, `#EF4444`, `#F97316`, `#F59E0B`, `#EAB308`, `#84CC16`, `#22C55E`, `#10B981`, `#14B8A6`, `#06B6D4`, `#0EA5E9`, `#6B7280`.
			 * @example #3B82F6
			 * @enum {string}
			 */
			color?:
				| '#3B82F6'
				| '#6366F1'
				| '#8B5CF6'
				| '#A855F7'
				| '#EC4899'
				| '#EF4444'
				| '#F97316'
				| '#F59E0B'
				| '#EAB308'
				| '#84CC16'
				| '#22C55E'
				| '#10B981'
				| '#14B8A6'
				| '#06B6D4'
				| '#0EA5E9'
				| '#6B7280'
			/**
			 * @description Whether the resource is private. `true` requires non-empty `userIds` (add-only grants). `false` makes it public for the location; existing direct grants remain but no longer gate access while public.
			 * @example false
			 */
			isPrivate?: boolean
			/**
			 * @description Display name
			 * @example Marketing
			 */
			name?: string
			/**
			 * @description User IDs to grant when `isPrivate` is true (add-only). Omitting a user does not revoke — use `DELETE /projects/{spaces|folders|lists}/{id}/users/{userId}`.
			 * @example [
			 *       "user_1"
			 *     ]
			 */
			userIds?: string[]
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
	'get-projects-folder': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Folder id */
				folderId: string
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
					/**
					 * @example {
					 *       "id": "6a102435124ecfb348bd5508",
					 *       "type": "folder",
					 *       "name": "Client work",
					 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
					 *       "color": "#3B82F6",
					 *       "isPrivate": false,
					 *       "position": "a0",
					 *       "createdAt": "2026-09-20T10:00:00.000Z",
					 *       "updatedAt": "2026-09-21T12:00:00.000Z",
					 *       "parentId": "6a102435124ecfb348bd5506"
					 *     }
					 */
					'application/json': components['schemas']['ProjectsWrapperResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'delete-projects-folder': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Folder id */
				folderId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Deleted */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsMembershipSuccessDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'update-projects-folder': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Folder id */
				folderId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateTaskWrapperDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "id": "6a102435124ecfb348bd5508",
					 *       "type": "folder",
					 *       "name": "Client work",
					 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
					 *       "color": "#3B82F6",
					 *       "isPrivate": false,
					 *       "position": "a0",
					 *       "createdAt": "2026-09-20T10:00:00.000Z",
					 *       "updatedAt": "2026-09-21T12:00:00.000Z",
					 *       "parentId": "6a102435124ecfb348bd5506"
					 *     }
					 */
					'application/json': components['schemas']['ProjectsWrapperResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'get-projects-folder-lists': {
		parameters: {
			query?: {
				/** @description Optional. Center the page on this child (for example a list inside a long folder). When set, the response includes `anchorId`, `anchorIndex`, `windowStart`, and may include `prevCursor` / `nextCursor`. For simple forward paging, omit `anchorId` and use `limit` + `cursor` from `nextCursor` only. */
				anchorId?: string
				/** @description Opaque base64-encoded position cursor for forward pagination */
				cursor?: string
				/** @description Maximum number of items per page */
				limit?: number
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Folder id */
				folderId: string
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
					'application/json': components['schemas']['ProjectsListsChildrenResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'create-projects-folder-list': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Folder id */
				folderId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['ProjectsCreateWrapperBody']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "id": "6a102435124ecfb348bd5508",
					 *       "type": "folder",
					 *       "name": "Client work",
					 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
					 *       "color": "#3B82F6",
					 *       "isPrivate": false,
					 *       "position": "a0",
					 *       "createdAt": "2026-09-20T10:00:00.000Z",
					 *       "updatedAt": "2026-09-21T12:00:00.000Z",
					 *       "parentId": "6a102435124ecfb348bd5506"
					 *     }
					 */
					'application/json': components['schemas']['ProjectsWrapperResponseDto']
				}
			}
			/** @description Created */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "id": "6a102435124ecfb348bd5508",
					 *       "type": "folder",
					 *       "name": "Client work",
					 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
					 *       "color": "#3B82F6",
					 *       "isPrivate": false,
					 *       "position": "a0",
					 *       "createdAt": "2026-09-20T10:00:00.000Z",
					 *       "updatedAt": "2026-09-21T12:00:00.000Z",
					 *       "parentId": "6a102435124ecfb348bd5506"
					 *     }
					 */
					'application/json': components['schemas']['ProjectsWrapperResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'get-projects-folder-users': {
		parameters: {
			query?: {
				/** @description Page size for the unified `users` list. Defaults to 50; capped server-side at 50. */
				limit?: number
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
				/** @description Number of users to skip in the unified `users` page (direct grants first, then inherited). Defaults to 0. */
				skip?: number
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Folder id */
				folderId: string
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
					'application/json': components['schemas']['ProjectsUsersResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'delete-projects-folder-user': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Folder id */
				folderId: string
				/** @description User id */
				userId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Revoked */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsMembershipSuccessDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'get-projects-list': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description List id */
				listId: string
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
					/**
					 * @example {
					 *       "id": "6a102435124ecfb348bd5507",
					 *       "type": "list",
					 *       "name": "Inbox",
					 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
					 *       "color": "#3B82F6",
					 *       "isPrivate": false,
					 *       "position": "a0",
					 *       "createdAt": "2026-09-20T10:00:00.000Z",
					 *       "updatedAt": "2026-09-21T12:00:00.000Z",
					 *       "parentId": "6a102435124ecfb348bd5508"
					 *     }
					 */
					'application/json': components['schemas']['ProjectsWrapperResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'delete-projects-list': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description List id */
				listId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Deleted */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsMembershipSuccessDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'update-projects-list': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description List id */
				listId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateTaskWrapperDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "id": "6a102435124ecfb348bd5507",
					 *       "type": "list",
					 *       "name": "Inbox",
					 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
					 *       "color": "#3B82F6",
					 *       "isPrivate": false,
					 *       "position": "a0",
					 *       "createdAt": "2026-09-20T10:00:00.000Z",
					 *       "updatedAt": "2026-09-21T12:00:00.000Z",
					 *       "parentId": "6a102435124ecfb348bd5508"
					 *     }
					 */
					'application/json': components['schemas']['ProjectsWrapperResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'get-projects-list-statuses': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description List id */
				listId: string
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
					'application/json': components['schemas']['ProjectsStatusGroupsResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'list-projects-list-tasks': {
		parameters: {
			query?: {
				/** @description Maximum number of tasks per page. Defaults to 50. */
				limit?: number
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
				/** @description Opaque searchAfter from the previous response `searchAfter` (base64url-encoded JSON array). Pass the string back verbatim. Legacy JSON array strings (e.g. `[1738683828372,"taskId"]`) are also accepted. */
				searchAfter?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description List id */
				listId: string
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
					'application/json': components['schemas']['ProjectsTaskSearchResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'create-projects-list-task': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description List id */
				listId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['ProjectsCreateTaskBodyDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsCreateTaskResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'add-projects-list-task': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description List id */
				listId: string
				/** @description Task id */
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
					'application/json': components['schemas']['ProjectsMembershipSuccessDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'remove-projects-list-task': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description List id */
				listId: string
				/** @description Task id */
				taskId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Deleted */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsMembershipSuccessDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'get-projects-list-users': {
		parameters: {
			query?: {
				/** @description Page size for the unified `users` list. Defaults to 50; capped server-side at 50. */
				limit?: number
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
				/** @description Number of users to skip in the unified `users` page (direct grants first, then inherited). Defaults to 0. */
				skip?: number
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description List id */
				listId: string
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
					'application/json': components['schemas']['ProjectsUsersResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'delete-projects-list-user': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description List id */
				listId: string
				/** @description User id */
				userId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Revoked */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsMembershipSuccessDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'create-projects-recurring-task': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['RecurringTaskCreateDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsRecurringTaskResponseDto']
				}
			}
			/** @description Created */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsRecurringTaskResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'get-projects-recurring-task': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Resource id */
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
					'application/json': components['schemas']['ProjectsRecurringTaskResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'update-projects-recurring-task': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Resource id */
				id: string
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
					'application/json': components['schemas']['ProjectsRecurringTaskResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'delete-projects-recurring-task': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Resource id */
				id: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Deleted */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsSuccessResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'get-projects-spaces': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path?: never
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Workspace and spaces returned */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsSpacesResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'create-projects-space': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['ProjectsCreateWrapperBody']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "id": "6a102435124ecfb348bd5506",
					 *       "type": "space",
					 *       "name": "Marketing",
					 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
					 *       "color": "#3B82F6",
					 *       "isPrivate": false,
					 *       "position": "a0",
					 *       "createdAt": "2026-09-20T10:00:00.000Z",
					 *       "updatedAt": "2026-09-21T12:00:00.000Z"
					 *     }
					 */
					'application/json': components['schemas']['ProjectsWrapperResponseDto']
				}
			}
			/** @description Created */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "id": "6a102435124ecfb348bd5506",
					 *       "type": "space",
					 *       "name": "Marketing",
					 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
					 *       "color": "#3B82F6",
					 *       "isPrivate": false,
					 *       "position": "a0",
					 *       "createdAt": "2026-09-20T10:00:00.000Z",
					 *       "updatedAt": "2026-09-21T12:00:00.000Z"
					 *     }
					 */
					'application/json': components['schemas']['ProjectsWrapperResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'get-projects-space': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Space id */
				spaceId: string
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
					/**
					 * @example {
					 *       "id": "6a102435124ecfb348bd5506",
					 *       "type": "space",
					 *       "name": "Marketing",
					 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
					 *       "color": "#3B82F6",
					 *       "isPrivate": false,
					 *       "position": "a0",
					 *       "createdAt": "2026-09-20T10:00:00.000Z",
					 *       "updatedAt": "2026-09-21T12:00:00.000Z"
					 *     }
					 */
					'application/json': components['schemas']['ProjectsWrapperResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'delete-projects-space': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Space id */
				spaceId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Deleted */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsMembershipSuccessDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'update-projects-space': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Space id */
				spaceId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateTaskWrapperDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "id": "6a102435124ecfb348bd5506",
					 *       "type": "space",
					 *       "name": "Marketing",
					 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
					 *       "color": "#3B82F6",
					 *       "isPrivate": false,
					 *       "position": "a0",
					 *       "createdAt": "2026-09-20T10:00:00.000Z",
					 *       "updatedAt": "2026-09-21T12:00:00.000Z"
					 *     }
					 */
					'application/json': components['schemas']['ProjectsWrapperResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'get-projects-space-folders': {
		parameters: {
			query?: {
				/** @description Optional. Center the page on this child (for example a list inside a long folder). When set, the response includes `anchorId`, `anchorIndex`, `windowStart`, and may include `prevCursor` / `nextCursor`. For simple forward paging, omit `anchorId` and use `limit` + `cursor` from `nextCursor` only. */
				anchorId?: string
				/** @description Opaque base64-encoded position cursor for forward pagination */
				cursor?: string
				/** @description Maximum number of items per page */
				limit?: number
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Space id */
				spaceId: string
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
					'application/json': components['schemas']['ProjectsFoldersResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'create-projects-space-folder': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Space id */
				spaceId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['ProjectsCreateWrapperBody']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "id": "6a102435124ecfb348bd5508",
					 *       "type": "folder",
					 *       "name": "Client work",
					 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
					 *       "color": "#3B82F6",
					 *       "isPrivate": false,
					 *       "position": "a0",
					 *       "createdAt": "2026-09-20T10:00:00.000Z",
					 *       "updatedAt": "2026-09-21T12:00:00.000Z",
					 *       "parentId": "6a102435124ecfb348bd5506"
					 *     }
					 */
					'application/json': components['schemas']['ProjectsWrapperResponseDto']
				}
			}
			/** @description Created */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "id": "6a102435124ecfb348bd5508",
					 *       "type": "folder",
					 *       "name": "Client work",
					 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
					 *       "color": "#3B82F6",
					 *       "isPrivate": false,
					 *       "position": "a0",
					 *       "createdAt": "2026-09-20T10:00:00.000Z",
					 *       "updatedAt": "2026-09-21T12:00:00.000Z",
					 *       "parentId": "6a102435124ecfb348bd5506"
					 *     }
					 */
					'application/json': components['schemas']['ProjectsWrapperResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'get-projects-space-lists': {
		parameters: {
			query?: {
				/** @description Optional. Center the page on this child (for example a list inside a long folder). When set, the response includes `anchorId`, `anchorIndex`, `windowStart`, and may include `prevCursor` / `nextCursor`. For simple forward paging, omit `anchorId` and use `limit` + `cursor` from `nextCursor` only. */
				anchorId?: string
				/** @description Opaque base64-encoded position cursor for forward pagination */
				cursor?: string
				/** @description Maximum number of items per page */
				limit?: number
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Space id */
				spaceId: string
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
					'application/json': components['schemas']['ProjectsListsChildrenResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'create-projects-space-list': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Space id */
				spaceId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['ProjectsCreateWrapperBody']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "id": "6a102435124ecfb348bd5507",
					 *       "type": "list",
					 *       "name": "Inbox",
					 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
					 *       "color": "#3B82F6",
					 *       "isPrivate": false,
					 *       "position": "a0",
					 *       "createdAt": "2026-09-20T10:00:00.000Z",
					 *       "updatedAt": "2026-09-21T12:00:00.000Z",
					 *       "parentId": "6a102435124ecfb348bd5508"
					 *     }
					 */
					'application/json': components['schemas']['ProjectsWrapperResponseDto']
				}
			}
			/** @description Created */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					/**
					 * @example {
					 *       "id": "6a102435124ecfb348bd5507",
					 *       "type": "list",
					 *       "name": "Inbox",
					 *       "locationId": "ve9EPM428h8b87FE9C12Kg",
					 *       "color": "#3B82F6",
					 *       "isPrivate": false,
					 *       "position": "a0",
					 *       "createdAt": "2026-09-20T10:00:00.000Z",
					 *       "updatedAt": "2026-09-21T12:00:00.000Z",
					 *       "parentId": "6a102435124ecfb348bd5508"
					 *     }
					 */
					'application/json': components['schemas']['ProjectsWrapperResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'get-projects-space-statuses': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Space id */
				spaceId: string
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
					'application/json': components['schemas']['ProjectsStatusGroupsResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'upsert-projects-space-statuses': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Space id */
				spaceId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['ProjectsUpsertStatusesBodyDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsStatusGroupsResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'get-projects-space-users': {
		parameters: {
			query?: {
				/** @description Page size for the unified `users` list. Defaults to 50; capped server-side at 50. */
				limit?: number
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
				/** @description Number of users to skip in the unified `users` page (direct grants first, then inherited). Defaults to 0. */
				skip?: number
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Space id */
				spaceId: string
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
					'application/json': components['schemas']['ProjectsUsersResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'delete-projects-space-user': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Space id */
				spaceId: string
				/** @description User id */
				userId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Revoked */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsMembershipSuccessDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'get-projects-task': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Task id */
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
					'application/json': components['schemas']['ProjectsTaskResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'delete-projects-task': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Task id */
				taskId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Deleted */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsSuccessResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'update-projects-task': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Task id */
				taskId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['ProjectsUpdateTaskBodyDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsTaskResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'list-projects-task-comments': {
		parameters: {
			query?: {
				/** @description Items per page. Defaults to 50. */
				limit?: number
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
				/** @description Number of top-level comments to skip for paging. Use page offsets only: `0`, `limit`, `2*limit`, … (`skip` must be a multiple of `limit`). Defaults to 0. Arbitrary offsets (e.g. `skip=10&limit=50`) return 400. */
				skip?: number
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Task id */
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
					'application/json': components['schemas']['ProjectsListCommentsResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'create-projects-task-comment': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Task id */
				taskId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['ProjectsCreateCommentBodyDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsCommentResponseDto']
				}
			}
			/** @description Created */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsCommentResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'delete-projects-task-comment': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Comment id */
				commentId: string
				/** @description Task id */
				taskId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Deleted */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsMembershipSuccessDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'update-projects-task-comment': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Comment id */
				commentId: string
				/** @description Task id */
				taskId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateCommentDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsCommentResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'set-projects-task-home-list': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Task id */
				taskId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['ProjectsHomeListBodyDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsMembershipSuccessDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Conflict — invalid home-list transition. Typical causes: the task is already on the destination list, or it is not currently a member of the source (home) list. */
			409: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'get-projects-task-lists': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path: {
				/** @description Task id */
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
					'application/json': components['schemas']['ProjectsTaskListsResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'batch-projects-tasks': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['ProjectsBatchTasksBodyDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsTaskBatchResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
	'search-projects-tasks': {
		parameters: {
			query?: {
				/** @description Location id. **Required for `channel: APP`.** Ignored for OAuth/PIT — those use the location on the auth token. Do not send in path, body, or headers. */
				locationId?: string
			}
			header: {
				/** @description API Version */
				Version: 'v3'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['ProjectsSearchTasksBodyDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsTaskSearchResponseDto']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Forbidden — missing scope or no access to this space, folder, list, or task */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Not Found — space, folder, list, task, comment, or recurring task missing */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
			/** @description Rate limit exceeded */
			429: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProjectsErrorResponseDto']
				}
			}
		}
	}
}
