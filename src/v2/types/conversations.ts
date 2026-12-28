export interface paths {
	'/conversations/': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create Conversation
		 * @description Creates a new conversation with the data provided
		 */
		post: operations['create-conversation']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/{conversationId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Conversation
		 * @description Get the conversation details based on the conversation ID
		 */
		get: operations['get-conversation']
		/**
		 * Update Conversation
		 * @description Update the conversation details based on the conversation ID
		 */
		put: operations['update-conversation']
		post?: never
		/**
		 * Delete Conversation
		 * @description Delete the conversation details based on the conversation ID. Deleting a conversation does not delete its messages: they are kept so the conversation can be restored with its contact.
		 */
		delete: operations['delete-conversation']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/{conversationId}/messages': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get messages by conversation id
		 * @description Get messages by conversation id.
		 */
		get: operations['get-messages']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/locations/{locationId}/messages/{messageId}/transcription': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get transcription by Message ID
		 * @description Get the recording transcription for a message by passing the message id
		 */
		get: operations['get-message-transcription']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/locations/{locationId}/messages/{messageId}/transcription/download': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Download transcription by Message ID
		 * @description Download the recording transcription for a message by passing the message id
		 */
		get: operations['download-message-transcription']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/messages': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Send a new message
		 * @description Post the necessary fields for the API to send a new message.
		 */
		post: operations['send-a-new-message']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/messages/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get message by message id
		 * @description Get message by message id.
		 */
		get: operations['get-message']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/messages/{messageId}/attachments': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Add message attachments
		 * @description Set attachments on an existing message (replaces existing). Maximum 5 URLs. Supported for TYPE_CUSTOM_CALL (34) and TYPE_CALL (1) with subType EXTERNAL_CALL.
		 */
		put: operations['add-message-attachments']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/messages/{messageId}/locations/{locationId}/recording': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Recording by Message ID
		 * @description Get the recording for a message by passing the message id
		 */
		get: operations['get-message-recording']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/messages/{messageId}/schedule': {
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
		 * Cancel a scheduled message.
		 * @description Cancel a scheduled message using its message ID.
		 */
		delete: operations['cancel-scheduled-message']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/messages/{messageId}/status': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update message status
		 * @description Update the delivery or call status of a message. For `failed`, include an `error` object.
		 */
		put: operations['update-message-status']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/messages/email/{emailMessageId}/schedule': {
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
		 * Cancel a scheduled email message.
		 * @description Cancel a scheduled email using its email message ID.
		 */
		delete: operations['cancel-scheduled-email-message']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/messages/email/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get email by Id
		 * @description Get email by Id
		 */
		get: operations['get-email-by-id']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/messages/email/{id}/status': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update email message status
		 * @description Update delivery events, recipient statuses or the overall status of an email sent through a custom conversation provider or external SMTP.
		 *
		 *     ### Authorization
		 *     Requires the `conversations/message.write` OAuth scope and access to the location. For custom provider emails, the calling OAuth app must own the provider. For external SMTP emails, location access is sufficient with this scope.
		 *
		 *     ### Updatable fields
		 *     `status`, `events` and `recipients` are optional. Supply the fields relevant to the update.
		 *
		 *     - `status` sets the overall delivery status.
		 *     - `recipients` updates individual recipients by email address. Use `failReason` for a failed delivery.
		 *     - `events` updates delivery counters. Non-zero event counters replace the corresponding stored values. Omitted counters are preserved unless inferred from another event. Sending zero does not reset a stored counter.
		 *
		 *     ### Event inference
		 *     - `clicked`, `complained`, `unsubscribed` or `replied` sets `delivered` to 1. If open tracking is enabled and no non-zero `opened` count was supplied, it also sets `opened` to 1.
		 *     - `opened` sets `delivered` to 1 if no non-zero delivery count was supplied.
		 *     - `delivered`, `permanent_fail` or `temporary_fail` sets `accepted` to 1 if no non-zero acceptance count was supplied.
		 *
		 *     The first `delivered`, `opened` and `clicked` timestamps are preserved on subsequent updates.
		 */
		put: operations['update-email-message-status']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/messages/export': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Export messages by location ID
		 * @description Export messages for a location using cursor-based pagination.
		 *
		 *     Omit `channel` to export supported non-email messages. Set `channel=Email` to export emails. For conversation activity, use `GET /conversations/{conversationId}/messages`. Other channel filters return only messages from the selected channel.
		 *
		 *     Group Chat and SMS Review Request messages are unsupported. Each cursor expires two minutes after it is issued.
		 */
		get: operations['export-messages-by-location']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/messages/inbound': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Add an inbound message
		 * @description Post the necessary fields for the API to add a new inbound message. <br /><br />**Note:** Either `conversationId` or `contactId` is required
		 */
		post: operations['add-an-inbound-message']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/messages/outbound': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Add an external outbound call
		 * @description Record an outbound call. Provide `conversationId` or `contactId` together with `conversationProviderId`. OAuth apps must also provide the `call` object. If the contact has no conversation yet, `call.to` must match one of the contact’s phone numbers.
		 */
		post: operations['add-an-outbound-message']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/messages/upload': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Upload file attachments
		 * @description Upload multipart files in `fileAttachment` or provide `attachmentUrls`. Supply `conversationId` or `contactId`. For supported workflow or campaign uploads, you can instead supply `workflowId` or `campaignId` together with `locationId`.
		 *
		 *     <b>File Size Limits:</b><ul><li>Maximum file size: 5 MB</li><li>Maximum files per upload: 5</li></ul> <br /> <b>Allowed file types:</b> <br /><br /> <b>Images:</b> JPG, JPEG, PNG, GIF, SVG, HEIC, AI <br /><br /> <b>Videos:</b> MP4, MPEG, 3GP <br /><br /> <b>Audio:</b> MP3, WAV, WAVE, AIFF, AIF, AIFC, GSM, ULAW, OGG, AAC, M4A, AMR <br /><br /> <b>Documents:</b> PDF, DOC, DOCX, TXT, CSV, XLS, XLSX, PPT, PPTX, ODT <br /><br /> <b>Archives:</b> ZIP, RAR <br /><br /> <b>Other:</b> VCF, VCARD (contact files), ICS (calendar files) <br /><br />
		 *
		 *     For email attachments, set `isSecureAttachment` to `true` to request secure storage. Before 20 January 2027, uploads without secure storage return permanently accessible URLs. From that date all uploads use secure storage and the flag is ignored. In production, anyone with a secure attachment link can access it for one hour after upload. After that, use the slug from `/files/d/{slug}` to call [`GET /files/d/{slug}`](https://marketplace.gohighlevel.com/docs/ghl/files/get-file-by-slug) with a bearer token carrying the `files.readonly` scope. The Files API returns a short-lived signed download URL.
		 */
		post: operations['upload-file-attachments']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/providers/live-chat/typing': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Agent/Ai-Bot is typing a message indicator for live chat
		 * @description Agent/AI-Bot will call this when they are typing a message in live chat message
		 */
		post: operations['live-chat-agent-typing']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/conversations/search': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Search Conversations
		 * @description Search conversations by location or contact. Provide at least one of `locationId` or `contactId`. If you supply both, the contact must belong to that location.
		 */
		get: operations['search-conversation']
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
		AddMessageAttachmentsDto: {
			/**
			 * @description One to five attachment URLs. Replaces the existing attachments. Use HTTP or HTTPS URLs.
			 * @example [
			 *       "https://provider.com/recordings/call-123.mp3"
			 *     ]
			 */
			attachments: string[]
		}
		AddMessageAttachmentsResponseDto: {
			/**
			 * @description Updated attachment URLs
			 * @example [
			 *       "https://provider.com/recordings/call-123.mp3"
			 *     ]
			 */
			attachments: string[]
			/**
			 * @description Message Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			messageId: string
			/**
			 * @description Whether the attachments were updated successfully
			 * @example true
			 */
			success: boolean
		}
		BadRequestDTO: {
			/** @example Bad Request */
			message?: string
			/** @example 400 */
			statusCode?: number
		}
		CallDataDTO: {
			/**
			 * @description Phone number of the dialer
			 * @example +15037081210
			 */
			from?: string
			/**
			 * @description Call status
			 * @example completed
			 * @enum {string}
			 */
			status?:
				| 'pending'
				| 'initiated'
				| 'ringing'
				| 'in-progress'
				| 'completed'
				| 'answered'
				| 'busy'
				| 'no-answer'
				| 'failed'
				| 'canceled'
				| 'voicemail'
			/**
			 * @description Phone number of the receiver
			 * @example +15037081210
			 */
			to?: string
		}
		CancelScheduledEmailResponseDto: {
			/**
			 * @description Result of the request
			 * @example Cancelled the scheduled email successfully!
			 */
			message: string
			/**
			 * @description Always 200 when the email was cancelled
			 * @example 200
			 */
			status: number
		}
		CancelScheduledResponseDto: {
			/**
			 * @description Result of the request. When the message was already sent, the status is still 200 and this says it could not be cancelled
			 * @example Cancelled the scheduled message successfully!
			 */
			message: string
			/**
			 * @description HTTP status code of the result. 200 when the request is handled
			 * @example 200
			 */
			status: number
		}
		ConversationCreateResponseDto: {
			/**
			 * @description Unique identifier of the team member assigned to this conversation
			 * @example ve9EPM428kjkvShlRW1KT
			 */
			assignedTo?: string
			/**
			 * @description Unique identifier of the contact associated with this conversation
			 * @example ve9EPM428kjkvShlRW1KT
			 */
			contactId: string
			/**
			 * @description Date when the conversation was created
			 * @example 2023-10-01T12:00:00Z
			 */
			dateAdded: string
			/**
			 * @description Date when the conversation was last updated
			 * @example 2023-10-01T12:00:00Z
			 */
			dateUpdated: string
			/**
			 * @description Flag indicating if this conversation has been deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Unique identifier for the conversation
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			id: string
			/**
			 * @description Date of the last message in the conversation
			 * @example 2023-10-01T12:00:00Z
			 */
			lastMessageDate: string
			/**
			 * @description Unique identifier of the business location where this conversation takes place
			 * @example ve9EPM428kjkvShlRW1KT
			 */
			locationId: string
		}
		ConversationDto: {
			/**
			 * @description Assigned User ID as string
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			assignedTo?: string
			/**
			 * @description Contact ID as string
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			contactId: string
			/**
			 * @description Deleted status of the conversation.
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Contact ID as string
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			id?: string
			/**
			 * @description Inbox status of the conversation.
			 * @example true
			 */
			inbox?: boolean
			/**
			 * @description Last message body as string
			 * @example Hello, this is the message body
			 */
			lastMessageBody?: string
			/**
			 * @description Last message date as UTC
			 * @example 1628008053263
			 */
			lastMessageDate?: string
			/**
			 * @description Type of the last message sent/received in the conversation.
			 * @example TYPE_CALL
			 * @enum {string}
			 */
			lastMessageType?:
				| 'TYPE_CALL'
				| 'TYPE_SMS'
				| 'TYPE_EMAIL'
				| 'TYPE_SMS_REVIEW_REQUEST'
				| 'TYPE_WEBCHAT'
				| 'TYPE_SMS_NO_SHOW_REQUEST'
				| 'TYPE_CAMPAIGN_SMS'
				| 'TYPE_CAMPAIGN_CALL'
				| 'TYPE_CAMPAIGN_EMAIL'
				| 'TYPE_CAMPAIGN_VOICEMAIL'
				| 'TYPE_FACEBOOK'
				| 'TYPE_CAMPAIGN_FACEBOOK'
				| 'TYPE_CAMPAIGN_MANUAL_CALL'
				| 'TYPE_CAMPAIGN_MANUAL_SMS'
				| 'TYPE_GMB'
				| 'TYPE_CAMPAIGN_GMB'
				| 'TYPE_REVIEW'
				| 'TYPE_INSTAGRAM'
				| 'TYPE_WHATSAPP'
				| 'TYPE_CUSTOM_SMS'
				| 'TYPE_CUSTOM_EMAIL'
				| 'TYPE_CUSTOM_PROVIDER_SMS'
				| 'TYPE_CUSTOM_PROVIDER_EMAIL'
				| 'TYPE_IVR_CALL'
				| 'TYPE_ACTIVITY_CONTACT'
				| 'TYPE_ACTIVITY_INVOICE'
				| 'TYPE_ACTIVITY_PAYMENT'
				| 'TYPE_ACTIVITY_OPPORTUNITY'
				| 'TYPE_LIVE_CHAT'
				| 'TYPE_LIVE_CHAT_INFO_MESSAGE'
				| 'TYPE_ACTIVITY_APPOINTMENT'
				| 'TYPE_FACEBOOK_COMMENT'
				| 'TYPE_INSTAGRAM_COMMENT'
				| 'TYPE_CUSTOM_CALL'
				| 'TYPE_INTERNAL_COMMENT'
				| 'TYPE_ACTIVITY_EMPLOYEE_ACTION_LOG'
				| 'TYPE_EXTERNAL_HUBSPOT_EMAIL'
				| 'TYPE_TIKTOK'
				| 'TYPE_TIKTOK_COMMENT'
				| 'TYPE_RCS'
				| 'TYPE_ACTIVITY_WHATSAPP'
				| 'TYPE_FACEBOOK_MARKETING_MESSAGE'
				| 'TYPE_FACEBOOK_INFO_MESSAGE'
				| 'TYPE_SMS_REACTION'
				| 'TYPE_FORM_SUBMISSION'
				| 'TYPE_ACTIVITY_SLA'
			/**
			 * @description Location ID as string
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			locationId: string
			/**
			 * @description Starred status of the conversation.
			 * @example true
			 */
			starred?: boolean
			/**
			 * @description Count of unread messages in the conversation
			 * @example 1
			 */
			unreadCount?: number
			/**
			 * @description User ID as string
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			userId?: string
		}
		ConversationSchema: {
			/**
			 * @description Id of the user the conversation is assigned to. Mirrors the assigned user of the contact
			 * @example fGiae4CHkzoskh8thsik
			 */
			assignedTo?: string
			/**
			 * @description Company name of the contact
			 * @example John Doe Company
			 */
			companyName?: string
			/**
			 * @description Contact Id
			 * @example ABCHkzuJQ8ZMd4Te84GK
			 */
			contactId: string
			/**
			 * @description Alternative display name for the contact - used when full name is not available
			 * @example John Doe Company
			 */
			contactName: string
			/**
			 * @description When the conversation was created (Unix timestamp in milliseconds)
			 * @example 1727000000000
			 */
			dateAdded?: number
			/**
			 * @description When the conversation was last updated (Unix timestamp in milliseconds)
			 * @example 1727000500000
			 */
			dateUpdated?: number
			/**
			 * @description Primary email address of the contact
			 * @example contact@example.com
			 */
			email: string
			/**
			 * @description Ids of the users following the conversation. Mirrors the followers of the contact
			 * @example [
			 *       "fGiae4CHkzoskh8thsik"
			 *     ]
			 */
			followers?: string[]
			/**
			 * @description Complete name of the contact (first and last name)
			 * @example John Doe
			 */
			fullName: string
			/**
			 * @description Conversation Id
			 * @example ABCHkzuJQ8ZMd4Te84GK
			 */
			id: string
			/**
			 * @description false when the conversation is archived
			 * @example true
			 */
			inbox?: boolean
			/**
			 * @description When the most recent manually sent message was added (Unix timestamp in milliseconds)
			 * @example 1727000400000
			 */
			lastManualMessageDate?: number
			/**
			 * @description Content of the most recent message in the conversation
			 * @example This is a sample message body
			 */
			lastMessageBody: string
			/**
			 * @description When the most recent message was added (Unix timestamp in milliseconds). This is the default sort key
			 * @example 1727000500000
			 */
			lastMessageDate?: number
			/**
			 * @description Direction of the most recent message
			 * @example inbound
			 * @enum {string}
			 */
			lastMessageDirection?: 'inbound' | 'outbound'
			/**
			 * @description Channel/type of the most recent message (SMS, Email, Call, etc)
			 * @example TYPE_SMS
			 * @enum {string}
			 */
			lastMessageType:
				| 'TYPE_CALL'
				| 'TYPE_SMS'
				| 'TYPE_EMAIL'
				| 'TYPE_SMS_REVIEW_REQUEST'
				| 'TYPE_WEBCHAT'
				| 'TYPE_SMS_NO_SHOW_REQUEST'
				| 'TYPE_CAMPAIGN_SMS'
				| 'TYPE_CAMPAIGN_CALL'
				| 'TYPE_CAMPAIGN_EMAIL'
				| 'TYPE_CAMPAIGN_VOICEMAIL'
				| 'TYPE_FACEBOOK'
				| 'TYPE_CAMPAIGN_FACEBOOK'
				| 'TYPE_CAMPAIGN_MANUAL_CALL'
				| 'TYPE_CAMPAIGN_MANUAL_SMS'
				| 'TYPE_GMB'
				| 'TYPE_CAMPAIGN_GMB'
				| 'TYPE_REVIEW'
				| 'TYPE_INSTAGRAM'
				| 'TYPE_WHATSAPP'
				| 'TYPE_CUSTOM_SMS'
				| 'TYPE_CUSTOM_EMAIL'
				| 'TYPE_CUSTOM_PROVIDER_SMS'
				| 'TYPE_CUSTOM_PROVIDER_EMAIL'
				| 'TYPE_IVR_CALL'
				| 'TYPE_ACTIVITY_CONTACT'
				| 'TYPE_ACTIVITY_INVOICE'
				| 'TYPE_ACTIVITY_PAYMENT'
				| 'TYPE_ACTIVITY_OPPORTUNITY'
				| 'TYPE_LIVE_CHAT'
				| 'TYPE_LIVE_CHAT_INFO_MESSAGE'
				| 'TYPE_ACTIVITY_APPOINTMENT'
				| 'TYPE_FACEBOOK_COMMENT'
				| 'TYPE_INSTAGRAM_COMMENT'
				| 'TYPE_CUSTOM_CALL'
				| 'TYPE_INTERNAL_COMMENT'
				| 'TYPE_ACTIVITY_EMPLOYEE_ACTION_LOG'
				| 'TYPE_EXTERNAL_HUBSPOT_EMAIL'
				| 'TYPE_TIKTOK'
				| 'TYPE_TIKTOK_COMMENT'
				| 'TYPE_RCS'
				| 'TYPE_ACTIVITY_WHATSAPP'
				| 'TYPE_FACEBOOK_MARKETING_MESSAGE'
				| 'TYPE_FACEBOOK_INFO_MESSAGE'
				| 'TYPE_SMS_REACTION'
				| 'TYPE_FORM_SUBMISSION'
				| 'TYPE_ACTIVITY_SLA'
			/**
			 * @description Whether the most recent outbound message was sent manually or by automation. Filter on it with the lastMessageAction query parameter
			 * @example manual
			 * @enum {string}
			 */
			lastOutboundMessageAction?: 'automated' | 'manual'
			/**
			 * @description Location Id
			 * @example ABCHkzuJQ8ZMd4Te84GK
			 */
			locationId: string
			/**
			 * @description Primary phone number of the contact
			 * @example +15550001234
			 */
			phone: string
			/**
			 * @description Profile photo URL of the contact
			 * @example https://example.com/photo.png
			 */
			profilePhoto?: string
			/**
			 * @description Scores of the contact, one entry per score profile
			 * @example [
			 *       {
			 *         "id": "ABCHkzuJQ8ZMd4Te84GK",
			 *         "score": 42
			 *       }
			 *     ]
			 */
			scoring?: components['schemas']['ConversationScoreSchema'][]
			/**
			 * @description Sort values of this conversation. Pass the sort value of the last conversation of a page as startAfterDate to fetch the next page
			 * @example [
			 *       1727000500000
			 *     ]
			 */
			sort?: number[]
			/**
			 * @description Whether the conversation is starred
			 * @example false
			 */
			starred?: boolean
			/**
			 * @description Subject of the conversation, when it has one
			 * @example Order #1234
			 */
			subject?: string
			/**
			 * @description Tags of the contact
			 * @example [
			 *       "lead",
			 *       "newsletter"
			 *     ]
			 */
			tags?: string[]
			/**
			 * @description Primary channel/type of the conversation (Phone, Email, etc)
			 * @example TYPE_PHONE
			 * @enum {string}
			 */
			type:
				| 'TYPE_PHONE'
				| 'TYPE_EMAIL'
				| 'TYPE_FB_MESSENGER'
				| 'TYPE_REVIEW'
				| 'TYPE_GROUP_SMS'
			/**
			 * @description Number of unread messages in this conversation
			 * @example 1
			 */
			unreadCount: number
		}
		ConversationScoreSchema: {
			/**
			 * @description Score profile Id
			 * @example ABCHkzuJQ8ZMd4Te84GK
			 */
			id: string
			/**
			 * @description Score of the contact on that profile
			 * @example 42
			 */
			score: number
		}
		ConversationUnprocessableEntityDto: {
			/** @example Unprocessable Entity */
			error?: string
			message?: string | string[]
			/** @example 422 */
			statusCode?: number
		}
		CreateConversationDto: {
			/**
			 * @description Contact ID as string
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			contactId: string
			/**
			 * @description Location ID as string
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			locationId: string
		}
		CreateConversationSuccessResponse: {
			/**
			 * @description Conversation data of the provided conversation ID.
			 * @example {
			 *       "id": "tDtDnQdgm2LXpyiqYvZ6",
			 *       "dateUpdated": "2023-10-01T12:00:00Z",
			 *       "dateAdded": "2023-10-01T12:00:00Z",
			 *       "deleted": false,
			 *       "contactId": "ve9EPM428kjkvShlRW1KT",
			 *       "locationId": "ve9EPM428kjkvShlRW1KT",
			 *       "lastMessageDate": "2023-10-01T12:00:00Z",
			 *       "assignedTo": "ve9EPM428kjkvShlRW1KT"
			 *     }
			 */
			conversation: components['schemas']['ConversationCreateResponseDto']
			/**
			 * @description Indicates whether the API request was successful.
			 * @example true
			 */
			success: boolean
		}
		CreateLiveChatMessageFeedbackResponse: {
			/** @description Confirmation that the typing event was sent. */
			message: string
			/**
			 * @description Whether the typing event was sent successfully.
			 * @example true
			 */
			success: boolean
		}
		DeleteConversationSuccessfulResponse: {
			/**
			 * @description Boolean value as the API response.
			 * @example true
			 */
			success: boolean
		}
		EmailEventsDto: {
			/**
			 * @description Number of messages accepted for delivery. Delivery or a permanent or temporary failure sets this to 1 if no non-zero acceptance count was supplied.
			 * @example 1
			 */
			accepted?: number
			/**
			 * @description Number of link clicks. A non-zero value sets `delivered` to 1 and infers `opened` when open tracking is enabled and no non-zero open count was supplied.
			 * @example 1
			 */
			clicked?: number
			/**
			 * @description Number of spam complaints. A non-zero value sets `delivered` to 1 and infers `opened` when open tracking is enabled and no non-zero open count was supplied.
			 * @example 0
			 */
			complained?: number
			/**
			 * @description Number of successful deliveries. An open implies delivery if no non-zero delivery count was supplied. A click, reply, unsubscribe or complaint sets this value to 1.
			 * @example 1
			 */
			delivered?: number
			/**
			 * @description Total number of delivery failures (includes both permanent and temporary). For more granular failure tracking, use `permanent_fail` and `temporary_fail` instead.
			 * @example 0
			 */
			failed?: number
			/**
			 * @description Number of opens. When open tracking is enabled, a click, reply, unsubscribe or complaint sets this to 1 if no non-zero open count was supplied.
			 * @example 3
			 */
			opened?: number
			/**
			 * @description Number of messages rejected outright by the receiving mail server (before acceptance).
			 * @example 0
			 */
			rejected?: number
			/**
			 * @description Number of replies. A non-zero value sets `delivered` to 1 and infers `opened` when open tracking is enabled and no non-zero open count was supplied.
			 * @example 1
			 */
			replied?: number
			/**
			 * @description Number of messages stored by the email service provider (ESP-specific event).
			 * @example 0
			 */
			stored?: number
			/**
			 * @description Number of unsubscribes. A non-zero value sets `delivered` to 1 and infers `opened` when open tracking is enabled and no non-zero open count was supplied.
			 * @example 0
			 */
			unsubscribed?: number
		}
		ErrorDto: {
			/**
			 * @description Error Code
			 * @example 1
			 */
			code?: string
			/**
			 * @description Error Message
			 * @example There was an error from the provider
			 */
			message?: string
			/**
			 * @description Error Type
			 * @example saas
			 */
			type?: string
		}
		ExportMessagesResponseDto: {
			/**
			 * @description Array of messages
			 * @example []
			 */
			messages: components['schemas']['GetMessageResponseDto'][]
			/**
			 * @description Cursor for fetching next page. Null if no more results.
			 * @example a748514c-f49e-4fa8-9954-b53afc78d81d
			 */
			nextCursor?: string | null
			/**
			 * @description Total number of messages matching the query
			 * @example 1234
			 */
			total: number
		}
		ForbiddenDTO: {
			/** @example Forbidden */
			error?: string
			/** @example You do not have permission to access this resource */
			message?: string
			/** @example 403 */
			statusCode?: number
		}
		ForwardConfigDto: {
			/**
			 * @description Email Message ID of the specific email being forwarded (source) - Required for single email forward, ignored for thread forward
			 * @example rnGyqh2F6uBrIkfhFo9A
			 */
			emailMessageId?: string
			/**
			 * @description Specify if forwarding the whole thread or just a single email
			 * @example false
			 */
			forwardWholeThread?: boolean
			/**
			 * @description Specify if this is a forwarded email
			 * @example true
			 */
			isForwarded: boolean
			/**
			 * @description Message ID of the email thread being forwarded (source) - REQUIRED for forwarding
			 * @example t22c6DQcTDf3MjRhwf77
			 */
			messageId?: string
			/**
			 * @description Contact ID of recipient when forwarding (destination)
			 * @example DEF56h2F6uBrIkfXYacd
			 */
			recipientContactId?: string
			/**
			 * @description Conversation ID of recipient when forwarding (destination)
			 * @example GHI78h2F6uBrIkfXYefg
			 */
			recipientConversationId?: string
			/**
			 * @description Contact ID where the forwarded email originated from (source) - Auto-populated if not provided
			 * @example ABC12h2F6uBrIkfXYazb
			 */
			sourceContactId?: string
			/**
			 * @description Conversation ID where the forwarded email originated from (source) - Auto-populated if not provided
			 * @example XYZ12h2F6uBrIkfXYacd
			 */
			sourceConversationId?: string
			/**
			 * @description Email address to forward to (destination)
			 * @example forward@example.com
			 */
			toEmail?: string
		}
		ForwardResponseDto: {
			/**
			 * @description Email Message ID of the forwarded email (source)
			 * @example rnGyqh2F6uBrIkfhFo9A
			 */
			emailMessageId?: string
			/**
			 * @description Email address the message was forwarded to (destination)
			 * @example recipient@example.com
			 */
			forwardToEmail?: string
			/**
			 * @description Whether the entire thread was forwarded
			 * @example false
			 */
			forwardWholeThread?: boolean
			/**
			 * @description Message ID of the forwarded message (source)
			 * @example t22c6DQcTDf3MjRhwf77
			 */
			messageId?: string
			/**
			 * @description Contact ID of the recipient of the forwarded email (destination)
			 * @example DEF56h2F6uBrIkfXYacd
			 */
			recipientContactId?: string
			/**
			 * @description Conversation ID of the recipient of the forwarded email (destination)
			 * @example GHI78h2F6uBrIkfXYefg
			 */
			recipientConversationId?: string
			/**
			 * @description Contact ID where the forwarded email originated from (source)
			 * @example ABC12h2F6uBrIkfXYazb
			 */
			sourceContactId?: string
			/**
			 * @description Conversation ID where the forwarded email originated from (source)
			 * @example XYZ12h2F6uBrIkfXYacd
			 */
			sourceConversationId?: string
		}
		GetConversationByIdResponse: {
			/**
			 * @description Unique identifier of the team member currently responsible for handling this conversation
			 * @example ve9EPM428kjkvShlRW1KT
			 */
			assignedTo?: string
			/**
			 * @description Unique identifier of the contact associated with this conversation
			 * @example ve9EPM428kjkvShlRW1KT
			 */
			contactId: string
			/**
			 * @description Flag indicating if this conversation has been moved to trash/deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Id of the oldest unread inbound message. Absent when the conversation has no unread messages
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			firstUnreadInboundMessageId?: string
			/**
			 * @description Unique identifier for this specific conversation thread
			 * @example ve9EPM428kjkvShlRW1KT
			 */
			id: string
			/**
			 * @description Flag indicating if this conversation is currently in the main inbox view
			 * @example true
			 */
			inbox: boolean
			/**
			 * @description Content of the most recent message in the conversation
			 * @example This is a sample message body
			 */
			lastMessageBody?: string
			/**
			 * @description Direction of the most recent message
			 * @example inbound
			 * @enum {string}
			 */
			lastMessageDirection?: 'inbound' | 'outbound'
			/**
			 * @description Numeric type of the most recent message, for example 1 (Call), 2 (SMS), 3 (Email). GET /conversations/search returns the same value as a TYPE_* name
			 * @example 2
			 */
			lastMessageType?: number
			/**
			 * @description Unique identifier of the business location where this conversation takes place
			 * @example ve9EPM428kjkvShlRW1KT
			 */
			locationId: string
			/**
			 * @description Flag indicating if this conversation has been marked as important/starred by the user
			 * @example true
			 */
			starred?: boolean
			/**
			 * @description Subject of the conversation, when it has one
			 * @example Order #1234
			 */
			subject?: string
			/**
			 * @description Communication channel type for this conversation: 1 (Phone), 2 (Email), 3 (Facebook Messenger), 4 (Review), 5 (Group SMS), 6 (Internal Chat - coming soon)
			 * @example 2
			 */
			type: number
			/**
			 * @description Number of messages in this conversation that have not been read by the user
			 * @example 1
			 */
			unreadCount: number
		}
		GetConversationSuccessfulResponse: {
			/**
			 * @description Conversation data of the provided conversation ID.
			 * @example {
			 *       "id": "tDtDnQdgm2LXpyiqYvZ6",
			 *       "locationId": "tDtDnQdgm2LXpyiqYvZ6",
			 *       "contactId": "tDtDnQdgm2LXpyiqYvZ6",
			 *       "assignedTo": "tDtDnQdgm2LXpyiqYvZ6",
			 *       "userId": "tDtDnQdgm2LXpyiqYvZ6",
			 *       "lastMessageBody": "Hello, this is the message body",
			 *       "lastMessageDate": "1628008053263",
			 *       "lastMessageType": "TYPE_CALL",
			 *       "unreadCount": 1,
			 *       "inbox": true,
			 *       "starred": true,
			 *       "deleted": false
			 *     }
			 */
			conversation: components['schemas']['ConversationDto']
			/**
			 * @description Boolean value as the API response.
			 * @example true
			 */
			success: boolean
		}
		GetEmailMessageEnvelopeDto: {
			/**
			 * @description The email message
			 * @example {
			 *       "id": "ve9EPM428h8vShlRW1KT",
			 *       "altId": "ve9EPM428h8vShlRW1KT",
			 *       "threadId": "ve9EPM428h8vShlRW1KT",
			 *       "locationId": "ve9EPM428h8vShlRW1KT",
			 *       "contactId": "ve9EPM428h8vShlRW1KT",
			 *       "conversationId": "ve9EPM428h8vShlRW1KT"
			 *     }
			 */
			emailMessage: components['schemas']['GetEmailMessageResponseDto']
		}
		GetEmailMessageResponseDto: {
			/**
			 * @description External Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			altId?: string
			/**
			 * @description An array of attachment URLs.
			 * @example [
			 *       "https://example.com/files/invoice.pdf"
			 *     ]
			 */
			attachments?: string[]
			/**
			 * @description List of email IDs of the people in the bcc field
			 * @example [
			 *       "audit@example.com"
			 *     ]
			 */
			bcc?: string[]
			/**
			 * @description Body content of the email message
			 * @example Hi there
			 */
			body: string
			/**
			 * @description List of email IDs of the people in the cc field
			 * @example [
			 *       "manager@example.com"
			 *     ]
			 */
			cc?: string[]
			/**
			 * @description Contact ID associated with the email message
			 * @example ve9EPM428h8vShlRW1KT
			 */
			contactId: string
			/**
			 * @description Content type of the email body
			 * @example text/plain
			 */
			contentType: string
			/**
			 * @description Conversation ID associated with the email message
			 * @example ve9EPM428h8vShlRW1KT
			 */
			conversationId: string
			/**
			 * @description Conversation provider ID
			 * @example cI08i1Bls3iTB9bKgF01
			 */
			conversationProviderId?: string
			/**
			 * @description Timestamp when the email message was created
			 * @example 2024-03-27T18:13:49.000Z
			 */
			dateAdded: string
			/**
			 * @description Date and time when the email was last updated
			 * @example 2024-03-27T18:14:25.000Z
			 */
			dateUpdated?: string
			/**
			 * @description Direction of the email message
			 * @example outbound
			 * @enum {string}
			 */
			direction: 'inbound' | 'outbound'
			/**
			 * @description Why the email failed, in words. Present only on emails that have an error
			 * @example The recipient address was rejected by the mail server
			 */
			error?: string
			/**
			 * @description Name and email ID of the sender
			 * @example Support Team <support@example.com>
			 */
			from: string
			/**
			 * @description Unique identifier for the email message
			 * @example ve9EPM428h8vShlRW1KT
			 */
			id: string
			/**
			 * @description Location ID associated with the email message
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Email provider used to send or receive the message
			 * @example Leadconnector Gmail
			 */
			provider?: string
			/**
			 * @description In case of reply, email message ID of the replied-to email
			 * @example rnGyqh2F6uBrIkfhFo9A
			 */
			replyToMessageId?: string
			/**
			 * @description Email source
			 * @example api
			 * @enum {string}
			 */
			source?:
				| 'workflow'
				| 'bulk_actions'
				| 'campaign'
				| 'api'
				| 'app'
				| 'mobile'
				| 'ai'
			/**
			 * @description Delivery status of the email message
			 * @example delivered
			 * @enum {string}
			 */
			status?:
				| 'pending'
				| 'scheduled'
				| 'sent'
				| 'delivered'
				| 'read'
				| 'undelivered'
				| 'connected'
				| 'failed'
				| 'opened'
				| 'clicked'
			/**
			 * @description Subject line of the email message
			 * @example Order confirm
			 */
			subject?: string
			/**
			 * @description Message Id or thread Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			threadId: string
			/**
			 * @description List of email IDs of the receivers
			 * @example [
			 *       "customer@example.com"
			 *     ]
			 */
			to: string[]
			/**
			 * @description Id of the user who sent the email
			 * @example ve9EPM428kjkvShlRW1KT
			 */
			userId?: string
		}
		GetMessageByIdEnvelopeDto: {
			/**
			 * @description The message
			 * @example {
			 *       "id": "ve9EPM428h8vShlRW1KT",
			 *       "type": 1,
			 *       "messageType": "TYPE_SMS",
			 *       "locationId": "ve9EPM428h8vShlRW1KT",
			 *       "contactId": "ve9EPM428h8vShlRW1KT",
			 *       "conversationId": "ve9EPM428h8vShlRW1KT"
			 *     }
			 */
			message: components['schemas']['GetMessageResponseDto']
		}
		GetMessageResponseDto: {
			/**
			 * @description Id of the message in the system that delivered it (the provider message id)
			 * @example SM8a1b2c3d4e5f60718293a4b5c6d7e8f9
			 */
			altId?: string
			/**
			 * @description An array of attachment URLs. Attachments will be empty for Call and Voicemails, type 1 and 10. Please use get call recording API to fetch call recording and voicemails.
			 * @example [
			 *       "https://example.com/files/recording.mp3"
			 *     ]
			 */
			attachments?: string[]
			/**
			 * @description Body content of the message
			 * @example Hi there
			 */
			body?: string
			/**
			 * @description Chat Widget Id
			 * @example 67b0cc8cf14b19d85ace7s35
			 */
			chatWidgetId?: string
			/**
			 * @description Contact ID associated with the message
			 * @example ve9EPM428h8vShlRW1KT
			 */
			contactId: string
			/**
			 * @description Content type of the message body
			 * @example text/plain
			 */
			contentType: string
			/**
			 * @description Conversation ID associated with the message
			 * @example ve9EPM428h8vShlRW1KT
			 */
			conversationId: string
			/**
			 * @description Conversation Provider Id
			 * @example ve9EPM428kjkvShlRW1KT
			 */
			conversationProviderId?: string
			/**
			 * @description Timestamp when the message was created
			 * @example 2024-03-27T18:13:49.000Z
			 */
			dateAdded: string
			/**
			 * @description Date and time when the message was last updated
			 * @example 2024-03-27T18:14:25.000Z
			 */
			dateUpdated?: string
			/**
			 * @description Direction of the message
			 * @example outbound
			 * @enum {string}
			 */
			direction: 'inbound' | 'outbound'
			/**
			 * @description Why the message failed, in words. Present only on messages that have an error
			 * @example The recipient has opted out of receiving messages
			 */
			error?: string
			/**
			 * @description Sender of the message: a phone number, or a page or account id for social channels. Not set for email, where it is meta.email.from
			 * @example +15550001234
			 */
			from?: string
			/**
			 * @description Unique identifier for the message
			 * @example ve9EPM428h8vShlRW1KT
			 */
			id: string
			/**
			 * @description Location ID associated with the message
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Type of the message as a string
			 * @example TYPE_SMS
			 * @enum {string}
			 */
			messageType:
				| 'TYPE_CALL'
				| 'TYPE_SMS'
				| 'TYPE_EMAIL'
				| 'TYPE_SMS_REVIEW_REQUEST'
				| 'TYPE_WEBCHAT'
				| 'TYPE_SMS_NO_SHOW_REQUEST'
				| 'TYPE_CAMPAIGN_SMS'
				| 'TYPE_CAMPAIGN_CALL'
				| 'TYPE_CAMPAIGN_EMAIL'
				| 'TYPE_CAMPAIGN_VOICEMAIL'
				| 'TYPE_FACEBOOK'
				| 'TYPE_CAMPAIGN_FACEBOOK'
				| 'TYPE_CAMPAIGN_MANUAL_CALL'
				| 'TYPE_CAMPAIGN_MANUAL_SMS'
				| 'TYPE_GMB'
				| 'TYPE_CAMPAIGN_GMB'
				| 'TYPE_REVIEW'
				| 'TYPE_INSTAGRAM'
				| 'TYPE_WHATSAPP'
				| 'TYPE_CUSTOM_SMS'
				| 'TYPE_CUSTOM_EMAIL'
				| 'TYPE_CUSTOM_PROVIDER_SMS'
				| 'TYPE_CUSTOM_PROVIDER_EMAIL'
				| 'TYPE_IVR_CALL'
				| 'TYPE_ACTIVITY_CONTACT'
				| 'TYPE_ACTIVITY_INVOICE'
				| 'TYPE_ACTIVITY_PAYMENT'
				| 'TYPE_ACTIVITY_OPPORTUNITY'
				| 'TYPE_LIVE_CHAT'
				| 'TYPE_LIVE_CHAT_INFO_MESSAGE'
				| 'TYPE_ACTIVITY_APPOINTMENT'
				| 'TYPE_FACEBOOK_COMMENT'
				| 'TYPE_INSTAGRAM_COMMENT'
				| 'TYPE_CUSTOM_CALL'
				| 'TYPE_INTERNAL_COMMENT'
				| 'TYPE_ACTIVITY_EMPLOYEE_ACTION_LOG'
				| 'TYPE_EXTERNAL_HUBSPOT_EMAIL'
				| 'TYPE_TIKTOK'
				| 'TYPE_TIKTOK_COMMENT'
				| 'TYPE_RCS'
				| 'TYPE_ACTIVITY_WHATSAPP'
				| 'TYPE_FACEBOOK_MARKETING_MESSAGE'
				| 'TYPE_FACEBOOK_INFO_MESSAGE'
				| 'TYPE_SMS_REACTION'
				| 'TYPE_FORM_SUBMISSION'
				| 'TYPE_ACTIVITY_SLA'
			/**
			 * @description Additional metadata associated with the message
			 * @example {
			 *       "email": {
			 *         "messageIds": [
			 *           "ve9EPM428kjkvShlRW1KT"
			 *         ]
			 *       }
			 *     }
			 */
			meta?: components['schemas']['MessageMeta']
			/**
			 * @description How an outbound message was created: `workflow`, `campaign` or `bulk_actions` for automations, `api` for messages sent through a custom conversation provider, and `app` for all other outbound messages, including messages sent via POST /conversations/messages on the default provider. Not returned for inbound messages. Do not use this field to tell API-sent messages from messages sent by users.
			 * @example app
			 * @enum {string}
			 */
			source?:
				| 'workflow'
				| 'bulk_actions'
				| 'campaign'
				| 'api'
				| 'app'
				| 'mobile'
				| 'ai'
			/**
			 * @description Delivery status of the message
			 * @example delivered
			 * @enum {string}
			 */
			status?:
				| 'connected'
				| 'delivered'
				| 'failed'
				| 'opened'
				| 'pending'
				| 'read'
				| 'scheduled'
				| 'sent'
				| 'undelivered'
				| 'clicked'
				| 'opt_out'
				| 'queued'
				| 'submitted'
				| 'initiated'
				| 'ringing'
				| 'in-progress'
				| 'ai-review-pending'
			/**
			 * @description Sub type of a call message as a string. Not set for other message types
			 * @example EXTERNAL_CALL
			 */
			subType?: string
			/**
			 * @description Recipient of the message: a phone number, or a page or account id for social channels. Not set for email, where it is meta.email.to
			 * @example +15550005678
			 */
			to?: string
			/**
			 * @description Numeric message type code
			 * @example 1
			 */
			type: number
			/**
			 * @description User associated with the message. For messages sent via the API this may be the user passed in the request or the contact's assigned user, so it does not indicate who or what sent the message.
			 * @example ve9EPM428kjkvShlRW1KT
			 */
			userId?: string
		}
		GetMessagesByConversationEnvelopeDto: {
			/**
			 * @description One page of messages for the conversation
			 * @example {
			 *       "lastMessageId": "p1mRSHeLDhAms5q0LMr4",
			 *       "nextPage": true,
			 *       "messages": []
			 *     }
			 */
			messages: components['schemas']['GetMessagesByConversationResponseDto']
		}
		GetMessagesByConversationResponseDto: {
			/**
			 * @description Pagination cursor for this page. May be null when no messages are returned.
			 * @example p1mRSHeLDhAms5q0LMr4
			 */
			lastMessageId: string | null
			/**
			 * @description Array of messages
			 * @example []
			 */
			messages: components['schemas']['GetMessageResponseDto'][]
			/**
			 * @description True when this page is full (it holds `limit` messages, default 20), so more messages may exist. Pass lastMessageId as the `lastMessageId` query parameter to get the next page.
			 * @example true
			 */
			nextPage: boolean
		}
		GetMessageTranscriptionResponseDto: {
			/**
			 * @description Confidence of the transcription
			 * @example 0.5
			 */
			confidence: number
			/**
			 * @description End time of the sentence in milliseconds
			 * @example 45
			 */
			endTime: number
			/**
			 * @description Media channel describes the user interaction channel
			 * @example 1
			 */
			mediaChannel: number
			/**
			 * @description Index of the sentence in the transcription
			 * @example 1
			 */
			sentenceIndex: number
			/**
			 * @description Start time of the sentence in milliseconds
			 * @example 34
			 */
			startTime: number
			/**
			 * @description Transcript of the sentence
			 * @example This call may be recorded for quality assurance purposes.
			 */
			transcript: string
		}
		MessageMeta: {
			/**
			 * @description Present on call messages
			 * @example {
			 *       "duration": 120,
			 *       "status": "completed"
			 *     }
			 */
			call?: components['schemas']['MessageMetaCall']
			/**
			 * @deprecated
			 * @description Not returned. Call duration is returned as meta.call.duration
			 * @example 120
			 */
			callDuration?: string
			/**
			 * @deprecated
			 * @description Not returned. Call status is returned as meta.call.status
			 * @example completed
			 * @enum {string}
			 */
			callStatus?:
				| 'pending'
				| 'initiated'
				| 'ringing'
				| 'in-progress'
				| 'completed'
				| 'answered'
				| 'busy'
				| 'no-answer'
				| 'failed'
				| 'canceled'
				| 'voicemail'
			/**
			 * @description Present on email messages (message type 3)
			 * @example {
			 *       "messageIds": [
			 *         "ve9EPM428kjkvShlRW1KT",
			 *         "ve9EPs1028kjkvShlRW1KT"
			 *       ],
			 *       "subject": "Order confirmed",
			 *       "from": "support@example.com",
			 *       "to": [
			 *         "john@example.com"
			 *       ],
			 *       "cc": [
			 *         "jane@example.com"
			 *       ],
			 *       "bcc": [
			 *         "audit@example.com"
			 *       ]
			 *     }
			 */
			email?: components['schemas']['MessageMetaEmail']
			/**
			 * @description Present on Facebook messages and comments
			 * @example {
			 *       "postUrl": "https://www.facebook.com/1234/posts/5678",
			 *       "pageId": "104857362514",
			 *       "pageName": "Acme Dental"
			 *     }
			 */
			fb?: components['schemas']['MessageMetaSocial']
			/**
			 * @description Present on Instagram messages and comments
			 * @example {
			 *       "postUrl": "https://www.instagram.com/p/C1a2B3c4D5e/",
			 *       "pageId": "17841400000000000",
			 *       "pageName": "Acme Dental"
			 *     }
			 */
			ig?: components['schemas']['MessageMetaSocial']
			/**
			 * @description Present when the message was sent by a marketplace app
			 * @example {
			 *       "appId": "66a0cc8cf14b19d85ace7s35",
			 *       "appName": "Acme Dialer"
			 *     }
			 */
			marketplace?: components['schemas']['MessageMetaMarketplace']
		}
		MessageMetaCall: {
			/**
			 * @description Call duration in seconds
			 * @example 120
			 */
			duration?: number
			/**
			 * @description Call status - can be pending, completed, answered, busy, no-answer, failed, canceled, or voicemail
			 * @example completed
			 * @enum {string}
			 */
			status?:
				| 'pending'
				| 'initiated'
				| 'ringing'
				| 'in-progress'
				| 'completed'
				| 'answered'
				| 'busy'
				| 'no-answer'
				| 'failed'
				| 'canceled'
				| 'voicemail'
		}
		MessageMetaEmail: {
			/**
			 * @description Bcc recipients of the email
			 * @example [
			 *       "audit@example.com"
			 *     ]
			 */
			bcc?: string[]
			/**
			 * @description Cc recipients of the email
			 * @example [
			 *       "jane@example.com"
			 *     ]
			 */
			cc?: string[]
			/**
			 * @description Direction of the email
			 * @example outbound
			 * @enum {string}
			 */
			direction?: 'inbound' | 'outbound'
			/**
			 * @description Sender of the email
			 * @example support@example.com
			 */
			from?: string
			/**
			 * @description Ids of all email messages under the message thread. Read each one with GET /conversations/messages/email/:id
			 * @example [
			 *       "ve9EPM428kjkvShlRW1KT",
			 *       "ve9EPs1028kjkvShlRW1KT"
			 *     ]
			 */
			messageIds?: string[]
			/**
			 * @description Subject of the email
			 * @example Order confirmed
			 */
			subject?: string
			/**
			 * @description Recipients of the email
			 * @example [
			 *       "john@example.com"
			 *     ]
			 */
			to?: string[]
		}
		MessageMetaMarketplace: {
			/**
			 * @description Id of the marketplace app that sent the message
			 * @example 66a0cc8cf14b19d85ace7s35
			 */
			appId?: string
			/**
			 * @description Name of the marketplace app that sent the message
			 * @example Acme Dialer
			 */
			appName?: string
		}
		MessageMetaSocial: {
			/**
			 * @description Id of the page the message was sent to or from
			 * @example 104857362514
			 */
			pageId?: string
			/**
			 * @description Name of the page the message was sent to or from
			 * @example Acme Dental
			 */
			pageName?: string
			/**
			 * @description URL of the post the message relates to
			 * @example https://www.facebook.com/1234/posts/5678
			 */
			postUrl?: string
		}
		NotFoundDTO: {
			/** @example Conversation id, contact id, workflow id, or campaign id not given */
			message?: string
			/** @example 404 */
			statusCode?: number
		}
		ProcessMessageBodyDto: {
			/**
			 * @description external mail provider's message id
			 * @example 61d6d1f9cdac7612faf80753
			 */
			altId?: string
			/**
			 * @description If supplied, provide at least one attachment URL. Use HTTP or HTTPS URLs.
			 * @example [
			 *       "https://example.com/files/image.png"
			 *     ]
			 */
			attachments?: string[]
			/**
			 * @description Call details. Required for OAuth apps submitting a `Call` message. Use the outbound message endpoint for outbound calls.
			 * @example {
			 *       "to": "+15037081210",
			 *       "from": "+15037081211",
			 *       "status": "completed"
			 *     }
			 */
			call?: components['schemas']['CallDataDTO']
			/**
			 * @description Contact Id. Either conversationId or contactId is required
			 * @example ve9EPM428h8vShlRW1KT
			 */
			contactId?: string
			/**
			 * @description Conversation Id. Either conversationId or contactId is required
			 * @example ve9EPM428h8vShlRW1KT
			 */
			conversationId?: string
			/**
			 * @description Required for `Custom` messages and for `Call` messages submitted by OAuth apps. The provider must exist and be connected to the conversation’s location. OAuth apps must own the provider. Use a custom provider for `Custom` and a matching non-custom provider for other message types.
			 * @example 61d6d1f9cdac7612faf80753
			 */
			conversationProviderId?: string
			/**
			 * Format: date-time
			 * @description Date of the inbound message
			 * @example 2024-03-27T18:13:49.000Z
			 */
			date?: string
			/**
			 * @description Message direction, if required can be set manually, default is outbound
			 * @default outbound
			 * @example inbound
			 * @enum {string}
			 */
			direction: 'inbound' | 'outbound'
			/**
			 * @description List of email address to BCC
			 * @example [
			 *       "bcc1@example.com",
			 *       "bcc2@example.com"
			 *     ]
			 */
			emailBcc?: string[]
			/**
			 * @description List of email address to CC
			 * @example [
			 *       "cc1@example.com",
			 *       "cc2@example.com"
			 *     ]
			 */
			emailCc?: string[]
			/**
			 * @description Sender email address of the inbound email.
			 * @example sender@example.com
			 */
			emailFrom?: string
			/**
			 * @description Send the email message ID for which this email should be threaded. This is for replying to a specific email
			 * @example rnGyqh2F6uBrIkfhFo9A
			 */
			emailMessageId?: string
			/**
			 * @description Recipient email address. Required for Email messages and custom email providers. Omitting it returns HTTP 400.
			 * @example recipient@example.com
			 */
			emailTo?: string
			/**
			 * @description HTML body of the email
			 * @example <p>Hello from the contact.</p>
			 */
			html?: string
			/**
			 * @description Message body
			 * @example Hello from the contact.
			 */
			message?: string
			/**
			 * @description Subject of the email
			 * @example Welcome email
			 */
			subject?: string
			/**
			 * @description Message Type
			 * @example SMS
			 * @enum {string}
			 */
			type:
				| 'SMS'
				| 'RCS'
				| 'Email'
				| 'WhatsApp'
				| 'GMB'
				| 'IG'
				| 'FB'
				| 'Custom'
				| 'WebChat'
				| 'Live_Chat'
				| 'Call'
				| 'IVR_Call'
				| 'Campaign_Call'
				| 'Campaign_VoiceMail'
				| 'TIKTOK'
				| 'ALL_IN_ONE_CHAT'
				| 'FORM_SUBMISSION'
		}
		ProcessMessageResponseDto: {
			/**
			 * @description Contact ID associated with the processed message
			 * @example ABC12h2F6uBrIkfXYazb
			 */
			contactId?: string
			/**
			 * @description Conversation ID.
			 * @example ABC12h2F6uBrIkfXYazb
			 */
			conversationId: string
			/**
			 * Format: date-time
			 * @description Timestamp when the processed message was created
			 * @example 2024-03-27T18:13:49.000Z
			 */
			dateAdded?: string
			/**
			 * @description Email message ID created for email conversations
			 * @example rnGyqh2F6uBrIkfhFo9A
			 */
			emailMessageId?: string
			/**
			 * @description Result message. Returned when processing failed
			 * @example Contact not found
			 */
			message?: string
			/**
			 * @description This is the main Message ID
			 * @example t22c6DQcTDf3MjRhwf77
			 */
			messageId: string
			/**
			 * @description Whether the message processing succeeded
			 * @example true
			 */
			success: boolean
		}
		ProcessOutboundMessageBodyDto: {
			/**
			 * @description external mail provider's message id
			 * @example 61d6d1f9cdac7612faf80753
			 */
			altId?: string
			/**
			 * @description If supplied, provide at least one attachment URL. Use HTTP or HTTPS URLs.
			 * @example [
			 *       "https://example.com/files/recording.mp3"
			 *     ]
			 */
			attachments?: string[]
			/**
			 * @description Call details. Required for OAuth apps recording an outbound call.
			 * @example {
			 *       "to": "+15037081210",
			 *       "from": "+15037081211",
			 *       "status": "completed"
			 *     }
			 */
			call?: components['schemas']['CallDataDTO']
			/**
			 * @description Contact Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			contactId?: string
			/**
			 * @description Conversation Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			conversationId?: string
			/**
			 * @description Conversation Provider Id
			 * @example 61d6d1f9cdac7612faf80753
			 */
			conversationProviderId: string
			/**
			 * Format: date-time
			 * @description Date of the outbound message
			 * @example 2024-03-27T18:13:49.000Z
			 */
			date?: string
			/**
			 * @description Message Type
			 * @example Call
			 * @enum {string}
			 */
			type: 'Call'
		}
		SendConversationResponseDto: {
			/**
			 * @description The list of all conversations found for the given query
			 * @example [
			 *       {
			 *         "id": "ABCHkzuJQ8ZMd4Te84GK",
			 *         "contactId": "ABCHkzuJQ8ZMd4Te84GK",
			 *         "locationId": "ABCHkzuJQ8ZMd4Te84GK",
			 *         "lastMessageBody": "This is a sample message body",
			 *         "lastMessageType": "TYPE_SMS",
			 *         "type": "TYPE_PHONE"
			 *       }
			 *     ]
			 */
			conversations: components['schemas']['ConversationSchema'][]
			/**
			 * @description Total number of results found for the given query, capped at 10000 (a value of 10000 means 10,000 or more)
			 * @example 100
			 */
			total: number
		}
		SendMessageBodyDto: {
			/**
			 * @description ID of the associated appointment
			 * @example appt123
			 */
			appointmentId?: string
			/**
			 * @description Array of attachment URLs
			 * @example [
			 *       "https://storage.com/file1.pdf",
			 *       "https://storage.com/file2.jpg"
			 *     ]
			 */
			attachments?: string[]
			/**
			 * @description Controls whether sending this message marks the conversation as read for SMS, WhatsApp, RCS, Email, Live Chat, Custom Provider SMS/Email, Instagram, Facebook, and TikTok. For those channels, omitted/true clears unread (existing default); set to false to preserve existing unread inbound messages so the conversation stays in the Unread view. Other channel types only clear unread when this is explicitly true.
			 * @example true
			 */
			autoMarkAsRead?: boolean
			/**
			 * @description ID of the contact receiving the message
			 * @example abc123def456
			 */
			contactId: string
			/**
			 * @description Required for `Custom` messages. For SMS, supply this ID to select a custom SMS provider. The provider must be connected to the contact’s location.
			 * @example provider123
			 */
			conversationProviderId?: string
			/**
			 * @description Custom subtype ID for email unsubscription preferences. Only applies to email messages.
			 * @example 507f1f77bcf86cd799439011
			 */
			customSubtypeId?: string
			/**
			 * @description Array of BCC email addresses
			 * @example [
			 *       "bcc1@example.com",
			 *       "bcc2@example.com"
			 *     ]
			 */
			emailBcc?: string[]
			/**
			 * @description Array of CC email addresses
			 * @example [
			 *       "cc1@example.com",
			 *       "cc2@example.com"
			 *     ]
			 */
			emailCc?: string[]
			/**
			 * @description Email address to send from
			 * @example sender@example.com
			 */
			emailFrom?: string
			/**
			 * @description Mode for email replies
			 * @example reply_all
			 * @enum {string}
			 */
			emailReplyMode?: 'reply' | 'reply_all'
			/**
			 * @description Email address to send to, if different from contact's primary email. This should be a valid email address associated with the contact.
			 * @example recipient@example.com
			 */
			emailTo?: string
			/**
			 * @description Instagram follow ID received from the follow webhook, used for Follow-to-DM private reply
			 * @example 17841405822304914
			 */
			followId?: string
			/**
			 * @description Forwarding configuration for emails
			 * @example {
			 *       "isForwarded": true,
			 *       "forwardWholeThread": false,
			 *       "messageId": "t22c6DQcTDf3MjRhwf77",
			 *       "emailMessageId": "rnGyqh2F6uBrIkfhFo9A",
			 *       "toEmail": "forward@example.com",
			 *       "recipientContactId": "DEF56h2F6uBrIkfXYacd"
			 *     }
			 */
			forward?: components['schemas']['ForwardConfigDto']
			/**
			 * @description Phone number used as the sender number for outbound messages
			 * @example +1499499299
			 */
			fromNumber?: string
			/**
			 * @description HTML body of an email. Provide content through `html`, attachments, a template, or a forwarded email containing content. An email with no sendable content can return HTTP 422.
			 * @example <p>Hello World</p>
			 */
			html?: string
			/**
			 * @description Array of user IDs mentioned in the message. Required for InternalComment type. User IDs correspond to team members tagged with `@username<userId>id</userId>` format in the message text.
			 * @example [
			 *       "userId123",
			 *       "userId456"
			 *     ]
			 */
			mentions?: string[]
			/**
			 * @description Text content of the message. For Email, provide the body using `html`.
			 * @example Hello, how can I help you today?
			 */
			message?: string
			/**
			 * @description ID of the associated opportunity
			 * @example opp123
			 */
			opportunityId?: string
			/**
			 * @description ID of message being replied to
			 * @example msg123
			 */
			replyMessageId?: string
			/** @description Unix timestamp in seconds. Omit to send immediately. Schedule at most 730 days ahead. */
			scheduledTimestamp?: number
			/**
			 * @description Message status. Only OAuth callers can supply this field.
			 * @example delivered
			 * @enum {string}
			 */
			status?: 'delivered' | 'failed' | 'pending' | 'read'
			/**
			 * @description Subject line for email messages
			 * @example Important Update
			 */
			subject?: string
			/**
			 * @description Type of message being sent
			 * @example Email
			 */
			subType?: string
			/**
			 * @description ID of message template
			 * @example template123
			 */
			templateId?: string
			/**
			 * @description ID of message thread. For email messages, this is the message ID that contains multiple email messages in the thread
			 * @example thread123
			 */
			threadId?: string
			/**
			 * @description Recipient phone number for outbound messages
			 * @example +1439499299
			 */
			toNumber?: string
			/**
			 * @description Type of message being sent
			 * @example Email
			 * @enum {string}
			 */
			type:
				| 'SMS'
				| 'RCS'
				| 'Email'
				| 'WhatsApp'
				| 'IG'
				| 'FB'
				| 'Custom'
				| 'Live_Chat'
				| 'TIKTOK'
			/**
			 * @description Use this field to specify the user who is making the internal comment when type is 'InternalComment'. If not provided, the comment will be attributed to the system or default user.
			 * @example user123
			 */
			userId?: string
			/**
			 * @description WhatsApp specific payload. Use this to send media (image, video, audio, document) on a WhatsApp message. Only applies when `type` is `WhatsApp`.
			 * @example {
			 *       "type": "media",
			 *       "media": {
			 *         "type": "image",
			 *         "url": "https://static-assets.internal.usercontent.site/conversations-assets/location/<locationId>/conversations/contact/<contactId>/<uuid>.png",
			 *         "name": "sample.png"
			 *       }
			 *     }
			 */
			whatsapp?: components['schemas']['WhatsappPayloadDto']
		}
		SendMessageResponseDto: {
			/**
			 * @description Conversation ID.
			 * @example ABC12h2F6uBrIkfXYazb
			 */
			conversationId: string
			/**
			 * @description This contains the email message ID (only for Email type). Use this ID to send inbound replies through this API to create a threaded email.
			 * @example m8R4yFg3Qn7Kp2Xw9Ls6
			 */
			emailMessageId?: string
			/**
			 * @description Optional metadata for forwarded email
			 * @example {
			 *       "forwardWholeThread": false,
			 *       "messageId": "t22c6DQcTDf3MjRhwf77",
			 *       "emailMessageId": "rnGyqh2F6uBrIkfhFo9A",
			 *       "forwardToEmail": "recipient@example.com",
			 *       "recipientContactId": "DEF56h2F6uBrIkfXYacd"
			 *     }
			 */
			forwardData?: components['schemas']['ForwardResponseDto']
			/**
			 * @description Message ID. For Email, this is the same as `emailMessageId`. Use `threadId` for the parent message ID.
			 * @example m8R4yFg3Qn7Kp2Xw9Ls6
			 */
			messageId: string
			/**
			 * @description When sending via the GMB channel, we will be returning list of `messageIds` instead of single `messageId`.
			 * @example [
			 *       "t22c6DQcTDf3MjRhwf77"
			 *     ]
			 */
			messageIds?: string[]
			/**
			 * @description Additional response message when sending a workflow message
			 * @example Message queued successfully.
			 */
			msg?: string
			/**
			 * @description Message status
			 * @example delivered
			 * @enum {string}
			 */
			status?: 'delivered' | 'failed' | 'pending' | 'read'
			/**
			 * @description Returned for Email only. The main Message ID of the message that holds this email in the conversation.
			 * @example t22c6DQcTDf3MjRhwf77
			 */
			threadId?: string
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
		UpdateConversationDto: {
			/**
			 * @description Live chat feedback value for the conversation
			 * @example positive
			 * @enum {string}
			 */
			feedback?: 'positive' | 'negative'
			/**
			 * @description Set to false to archive the conversation, true to move it back to the inbox.
			 * @example false
			 */
			inbox?: boolean
			/**
			 * @description Location ID as string
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			locationId?: string
			/**
			 * @description Starred status of the conversation.
			 * @example true
			 */
			starred?: boolean
			/**
			 * @description Count of unread messages in the conversation
			 * @example 1
			 */
			unreadCount?: number
		}
		UpdateEmailMessageStatusDto: {
			/**
			 * @description Non-zero event counters replace the corresponding stored values. Omitted counters are preserved unless inferred from another event. Sending zero does not reset a stored counter. Related delivery events may be inferred automatically.
			 * @example {
			 *       "delivered": 1,
			 *       "opened": 1
			 *     }
			 */
			events?: components['schemas']['EmailEventsDto']
			/**
			 * @description Per-recipient delivery statuses. Each entry maps a recipient email address to a delivery status. Entries are upserted — if a recipient already has a status, it will be overwritten with the new value.
			 * @example [
			 *       {
			 *         "emailId": "recipient@example.com",
			 *         "status": "delivered"
			 *       }
			 *     ]
			 */
			recipients?: components['schemas']['UpdateRecipientMessageStatusDto'][]
			/**
			 * @description Optional overall delivery status of the email. For individual recipient statuses, use `recipients`.
			 * @example delivered
			 * @enum {string}
			 */
			status?:
				| 'pending'
				| 'scheduled'
				| 'sent'
				| 'delivered'
				| 'read'
				| 'undelivered'
				| 'connected'
				| 'failed'
				| 'opened'
				| 'clicked'
		}
		UpdateEmailMessageStatusFailureDto: {
			/** @description Reason the update failed. */
			message: string
			/**
			 * @description Error status returned in the response body.
			 * @example 400
			 */
			status: number
		}
		UpdateEmailMessageStatusResponseDto: {
			/**
			 * @description Human-readable result message.
			 * @example Updated email message successfully
			 */
			message: string
			/**
			 * @description Whether the status update was persisted successfully.
			 * @example true
			 */
			success: boolean
		}
		UpdateMessageRecipientStatusDto: {
			/**
			 * @description Email address of the recipient
			 * @example recipient@example.com
			 */
			emailId: string
			/**
			 * @description Reason the email could not be delivered to this recipient. Stored only when `status` is `failed`.
			 * @example Failed to deliver the email to the recipient.
			 */
			failReason?: string
			/**
			 * @description Delivery status of the email for this recipient
			 * @example delivered
			 * @enum {string}
			 */
			status:
				| 'connected'
				| 'delivered'
				| 'failed'
				| 'opened'
				| 'pending'
				| 'read'
				| 'scheduled'
				| 'sent'
				| 'undelivered'
				| 'clicked'
				| 'opt_out'
				| 'queued'
				| 'submitted'
				| 'initiated'
				| 'ringing'
				| 'in-progress'
				| 'ai-review-pending'
		}
		UpdateMessageStatusDto:
			| {
					/**
					 * @description Email message Id
					 * @example ve9EPM428h8vShlRW1KT
					 */
					emailMessageId?: string
					/**
					 * @description Error details from the conversation provider. Required when `status` is `failed`. The object may include `code`, `type` and `message`.
					 * @example {
					 *       "type": "saas",
					 *       "message": "There was an error from the provider"
					 *     }
					 */
					error?: components['schemas']['ErrorDto']
					/**
					 * @description Email delivery status for additional email recipients. Applied only together with an `emailMessageId` that belongs to this message; otherwise ignored.
					 * @example [
					 *       {
					 *         "emailId": "recipient@example.com",
					 *         "status": "delivered"
					 *       }
					 *     ]
					 */
					recipients?: components['schemas']['UpdateMessageRecipientStatusDto'][]
					/**
					 * @description Message or call status. Examples include `delivered`, `failed`, `pending`, `read`.
					 * @example read
					 */
					status: string
			  }
			| unknown
			| unknown
		UpdateMessageStatusResponseDto: {
			/**
			 * @description true when the status was updated. A failed update also returns HTTP 200, with `success: false`.
			 * @example true
			 */
			success: boolean
		}
		UpdateRecipientMessageStatusDto: {
			/**
			 * @description The recipient's email address. This is used as the key to store and update the per-recipient status. Must match one of the original recipients of the email.
			 * @example recipient@example.com
			 */
			emailId: string
			/**
			 * @description Human-readable reason for the delivery failure. Only applicable when `status` is `failed`. Examples: "Mailbox not found", "Quota exceeded", "Blocked by recipient server".
			 * @example Mailbox not found
			 */
			failReason?: string
			/**
			 * @description The delivery status for this specific recipient. Common values for status updates: `delivered` (successfully delivered), `failed` (delivery failed — provide `failReason`), `opened` (recipient opened the email), `clicked` (recipient clicked a link).
			 * @example delivered
			 * @enum {string}
			 */
			status:
				| 'pending'
				| 'scheduled'
				| 'sent'
				| 'delivered'
				| 'read'
				| 'undelivered'
				| 'connected'
				| 'failed'
				| 'opened'
				| 'clicked'
		}
		UploadedFileDetailDto: {
			/**
			 * @description Asset identifier — stable reference to the underlying asset
			 * @example 9f1c2a3b-7d4e-4a8b-9c1f-2e3d4a5b6c7d
			 */
			assetId: string
			/**
			 * @description Original filename of the uploaded file
			 * @example report.pdf
			 */
			name: string
			/**
			 * @description File size in bytes
			 * @example 184320
			 */
			size?: number
			/**
			 * @description Public URL to access the uploaded file
			 * @example https://services.leadconnectorhq.com/files/d/k3Jq9XwP2vLm
			 */
			url: string
		}
		UploadFilesDto: {
			/**
			 * @description Array of attachment URLs to upload for the conversation
			 * @example [
			 *       "https://example.com/files/invoice.pdf"
			 *     ]
			 */
			attachmentUrls?: string[]
			/**
			 * @description Campaign Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			campaignId?: string
			/**
			 * @description Twilio chat service SID for group SMS uploads
			 * @example ISxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
			 */
			chatServiceSid?: string
			/**
			 * @description Contact Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			contactId?: string
			/**
			 * @description Conversation Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			conversationId?: string
			/** @description The file(s) to upload, as multipart file parts. Send either files or attachmentUrls. The location is taken from the contact or conversation when locationId is not given. */
			fileAttachment?: string[]
			/**
			 * @description Flag to indicate group SMS upload flow. When true, only 1 file upload is allowed per request.
			 * @example true
			 */
			isGroupSms?: string
			/**
			 * @description Set to `true` to request secure storage for email attachments. Defaults to `false`. From 20 January 2027 all uploads use secure storage and this flag is ignored. In production, anyone with a secure attachment link can access it for one hour after upload. After that, use the slug from `/files/d/{slug}` to call [`GET /files/d/{slug}`](https://marketplace.gohighlevel.com/docs/ghl/files/get-file-by-slug) with a bearer token carrying the `files.readonly` scope. The Files API returns a short-lived signed download URL.
			 * @default false
			 * @example false
			 */
			isSecureAttachment: string
			/**
			 * @description Location ID associated with the upload request
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId?: string
			/**
			 * @description ID of the message associated with the uploaded attachment.
			 * @example ve9EPM428h8vShlRW1KT
			 */
			messageId?: string
			/**
			 * @description Workflow Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			workflowId?: string
		}
		UploadFilesErrorResponseDto: {
			/**
			 * @description Error message of the request
			 * @example Failed to upload the files
			 */
			message: string
			/**
			 * @description HTTP Status code of the request
			 * @example 413
			 * @enum {number}
			 */
			status: 400 | 413 | 415
		}
		UploadFilesResponseDto: {
			/**
			 * @description Twilio media SIDs for group SMS (when isGroupSms=true)
			 * @example [
			 *       "MExxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
			 *     ]
			 */
			twilioMediaSids?: string[]
			/**
			 * @description Per-file metadata for secure attachment uploads. Before 20 January 2027, set `isSecureAttachment` to `true` to request secure storage. Other uploads omit this field. From that date all uploads use secure storage.
			 * @example [
			 *       {
			 *         "name": "report.pdf",
			 *         "url": "https://services.leadconnectorhq.com/files/d/k3Jq9XwP2vLm",
			 *         "assetId": "9f1c2a3b-7d4e-4a8b-9c1f-2e3d4a5b6c7d",
			 *         "size": 184320
			 *       }
			 *     ]
			 */
			uploadedFileDetails?: components['schemas']['UploadedFileDetailDto'][]
			/**
			 * @description Map of uploaded file names to their accessible URLs
			 * @example {
			 *       "invoice.pdf": "https://example.com/files/invoice.pdf"
			 *     }
			 */
			uploadedFiles: Record<string, never>
		}
		UserTypingBody: {
			/**
			 * @description Conversation Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			conversationId: string
			/**
			 * @description Typing status
			 * @example true
			 */
			isTyping: string
			/**
			 * @description Location Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Unique ID assigned to each live chat visitor.
			 * @example ve9EPM428h8vShlRW1KT
			 */
			visitorId: string
		}
		WhatsAppAttachment: {
			/**
			 * @description File name shown to the recipient.
			 * @example sample.png
			 */
			name: string
			/**
			 * @description Kind of media being sent.
			 * @example image
			 * @enum {string}
			 */
			type: 'image' | 'video' | 'audio' | 'document'
			/**
			 * @description Publicly reachable URL of the file. Upload via POST /conversations/messages/upload and use the returned URL.
			 * @example https://static-assets.internal.usercontent.site/conversations-assets/location/<locationId>/conversations/contact/<contactId>/<uuid>.png
			 */
			url: string
		}
		WhatsappPayloadDto: {
			/** @description Media to send. Required when `type` is `media`. */
			media?: components['schemas']['WhatsAppAttachment']
			/**
			 * @description Send `media` to deliver an image, video, audio or document. Omit the `whatsapp` object entirely for a text-only message.
			 * @example media
			 * @enum {string}
			 */
			type: 'media'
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
	'create-conversation': {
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
				'application/json': components['schemas']['CreateConversationDto']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateConversationSuccessResponse']
				}
			}
			/** @description The contact ID is missing or invalid, the contact does not exist, the location ID is invalid, or the conversation already exists. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Access denied or the contact does not belong to the specified location. */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description The request body failed validation. For example, `locationId` is missing from a request with a valid, accessible contact. */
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
	'get-conversation': {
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
				/** @description Conversation ID as string */
				conversationId: string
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
					'application/json': components['schemas']['GetConversationByIdResponse']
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
	'update-conversation': {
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
				/** @description Conversation ID as string */
				conversationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateConversationDto']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetConversationSuccessfulResponse']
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
			/** @description Unprocessable Entity - the body failed validation, for example an unknown field or an `unreadCount` outside 0-1000 */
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
	'delete-conversation': {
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
				/** @description Conversation ID as string */
				conversationId: string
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
					'application/json': components['schemas']['DeleteConversationSuccessfulResponse']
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
	'get-messages': {
		parameters: {
			query?: {
				/** @description Message ID to fetch messages after (newer than). Use to load messages including and above a given message (first unread). Mutually exclusive with lastMessageId. */
				afterMessageId?: string
				/** @description Message ID to fetch messages before (older than). Use for "load more" when scrolling up. Mutually exclusive with afterMessageId. */
				lastMessageId?: string
				/** @description Number of messages to be fetched from the conversation. Default limit is 20 */
				limit?: number
				/** @description Types of message to fetched separated with comma */
				type?:
					| 'TYPE_CALL'
					| 'TYPE_SMS'
					| 'TYPE_EMAIL'
					| 'TYPE_EXTERNAL_HUBSPOT_EMAIL'
					| 'TYPE_FACEBOOK'
					| 'TYPE_FACEBOOK_COMMENT'
					| 'TYPE_GMB'
					| 'TYPE_INSTAGRAM'
					| 'TYPE_INSTAGRAM_COMMENT'
					| 'TYPE_WHATSAPP'
					| 'TYPE_ACTIVITY_APPOINTMENT'
					| 'TYPE_ACTIVITY_CONTACT'
					| 'TYPE_ACTIVITY_INVOICE'
					| 'TYPE_ACTIVITY_PAYMENT'
					| 'TYPE_ACTIVITY_OPPORTUNITY'
					| 'TYPE_LIVE_CHAT'
					| 'TYPE_INTERNAL_COMMENTS'
					| 'TYPE_ACTIVITY_EMPLOYEE_ACTION_LOG'
					| 'TYPE_TIKTOK'
					| 'TYPE_TIKTOK_COMMENT'
					| 'TYPE_RCS'
					| 'TYPE_ACTIVITY_WHATSAPP'
					| 'TYPE_FORM_SUBMISSION'
					| 'TYPE_ACTIVITY_SLA'
			}
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Conversation ID as string */
				conversationId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description List of messages for the conversation id of the given type. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetMessagesByConversationEnvelopeDto']
				}
			}
			/** @description The conversation ID is invalid, the conversation is missing or deleted, the message type is unsupported, or both `lastMessageId` and `afterMessageId` were supplied. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Unprocessable Entity - a query parameter failed validation, for example `limit` outside 1-300 */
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
	'get-message-transcription': {
		parameters: {
			query?: {
				/** @description Zero-based position of the recording associated with the message. Defaults to the first recording. */
				index?: number
			}
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID as string */
				locationId: string
				/** @description Message ID as string */
				messageId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Transcription entries for the selected recording. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetMessageTranscriptionResponseDto'][]
				}
			}
			/** @description Bad Request - the message does not exist, or it has no recording with a transcription at `index` */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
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
	'download-message-transcription': {
		parameters: {
			query?: {
				/** @description Zero-based position of the recording associated with the message. Defaults to the first recording. */
				index?: number
			}
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID as string */
				locationId: string
				/** @description Message ID as string */
				messageId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Downloads the attached transcription of the message */
			200: {
				headers: {
					/** @description Attachment filename for the transcription download. */
					'Content-Disposition'?: string
					[name: string]: unknown
				}
				content: {
					'text/plain': string
				}
			}
			/** @description Bad Request - the message does not exist, or it has no recording with a transcription at `index` */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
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
	'send-a-new-message': {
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
				'application/json': components['schemas']['SendMessageBodyDto']
			}
		}
		responses: {
			/** @description Created the message */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['SendMessageResponseDto']
				}
			}
			/** @description The contact ID is invalid, the contact does not exist, a `Custom` message is missing `conversationProviderId`, or a non-OAuth caller supplied `status`. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description The specified custom or SMS provider is unavailable for this location. Omitting `contactId` also returns HTTP 404. */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['NotFoundDTO']
				}
			}
			/** @description The request failed validation, for example because `scheduledTimestamp` is negative. Other causes include scheduling more than 730 days ahead, an email with no sendable content, a missing template, no phone number for SMS, or no supported WhatsApp destination. `message` can be a string or an array of validation messages. */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ConversationUnprocessableEntityDto']
				}
			}
			/** @description Too many requests. You exceeded the sending rate limit or the service is handling concurrent requests for this contact. If the response includes `Retry-After`, wait the specified number of seconds before retrying. Otherwise, retry after a few seconds. */
			429: {
				headers: {
					/** @description When present, the number of seconds to wait before retrying. */
					'Retry-After'?: number
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'get-message': {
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
				/** @description Message Id */
				id: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Message object for the id given. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetMessageByIdEnvelopeDto']
				}
			}
			/** @description The message ID is invalid or the message is missing or deleted. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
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
	'add-message-attachments': {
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
				/** @description Message Id */
				messageId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['AddMessageAttachmentsDto']
			}
		}
		responses: {
			/** @description Successfully set message attachments */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['AddMessageAttachmentsResponseDto']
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
			/** @description Unauthorized - also returned when the message does not exist */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description The message type does not support attachment updates or a custom call has no associated conversation provider. */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ForbiddenDTO']
				}
			}
			/** @description Provide one to five valid URLs in `attachments`. Use HTTP or HTTPS URLs. */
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
	'get-message-recording': {
		parameters: {
			query?: {
				/** @description Zero-based position of the recording associated with the message. Defaults to the first recording. */
				index?: number
			}
			header: {
				/**
				 * @description API Version. Send `2021-07-28`.
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID as string */
				locationId: string
				/** @description Message ID as string */
				messageId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Audio for the selected recording. The media type depends on the recording and defaults to `audio/x-wav`. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'audio/*': string
				}
			}
			/** @description The location or message ID is invalid. A missing message also returns HTTP 400. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description The recording index could not be parsed as an integer, the requested recording is unavailable, or its stored reference is invalid. `message` can be a string or an array of validation messages. */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ConversationUnprocessableEntityDto']
				}
			}
		}
	}
	'cancel-scheduled-message': {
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
				/** @description Message Id */
				messageId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Check `message` to see whether cancellation succeeded. An already sent message also returns HTTP 200 and cannot be cancelled. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CancelScheduledResponseDto']
				}
			}
			/** @description The message ID is invalid or the message is missing or deleted. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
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
	'update-message-status': {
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
				/** @description Message Id */
				messageId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateMessageStatusDto']
			}
		}
		responses: {
			/** @description The status update was processed. Check `success`: a failed update also returns 200, with `success: false`. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UpdateMessageStatusResponseDto']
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
			/** @description Access denied, the associated provider could not be found, or the OAuth app does not own the provider. A missing message also returns HTTP 401. */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description The message has no associated conversation provider. */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ForbiddenDTO']
				}
			}
			/** @description Unprocessable Entity - the body failed validation, for example `error` missing when `status` is `failed`, or a `recipients` entry that is not an object with `emailId` and `status` */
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
	'cancel-scheduled-email-message': {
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
				/** @description Email Message Id */
				emailMessageId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description The scheduled email message was cancelled successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CancelScheduledEmailResponseDto']
				}
			}
			/** @description The email is no longer scheduled for a future time, was never scheduled, or was already cancelled. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Not Found - no email exists with this id */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['NotFoundDTO']
				}
			}
		}
	}
	'get-email-by-id': {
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
				/** @description Email message Id */
				id: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Email object for the id given. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetEmailMessageEnvelopeDto']
				}
			}
			/** @description No email exists with the supplied ID. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description You do not have permission to read this email or the account’s data access policy restricts access. */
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
	'update-email-message-status': {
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
				/** @description Email message id */
				id: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateEmailMessageStatusDto']
			}
		}
		responses: {
			/** @description A successful update returns `success: true` and a confirmation message. A failed update can also return HTTP 200 with `status` and `message` in the response body. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json':
						| components['schemas']['UpdateEmailMessageStatusResponseDto']
						| components['schemas']['UpdateEmailMessageStatusFailureDto']
				}
			}
			/** @description The email was deleted or the request is invalid. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description The caller lacks location access, the provider could not be found, or the OAuth app does not own the applicable provider. */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description OAuth status updates are supported only for custom conversation provider emails and external SMTP emails. */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ForbiddenDTO']
				}
			}
			/** @description No email exists with the supplied ID. */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['NotFoundDTO']
				}
			}
			/** @description Unprocessable Entity - the body failed validation */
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
	'export-messages-by-location': {
		parameters: {
			query: {
				/** @description Omit `channel` to export supported non-email messages. Set `channel=Email` to export emails. For conversation activity, use `GET /conversations/{conversationId}/messages`. */
				channel?:
					| 'Call'
					| 'SMS'
					| 'Email'
					| 'WhatsApp'
					| 'Instagram'
					| 'Facebook'
				/** @description Filter messages by contact ID */
				contactId?: string
				/** @description Filter messages by conversation ID */
				conversationId?: string
				/** @description Cursor for pagination. Pass the nextCursor from previous response to get next page. */
				cursor?: string
				/** @description End date to filter messages by */
				endDate?: string
				/** @description Number of messages to return per page */
				limit?: number
				/** @description Location ID to filter messages by */
				locationId: string
				/** @description Field to sort by */
				sortBy?: 'createdAt' | 'updatedAt'
				/** @description Sort order */
				sortOrder?: 'asc' | 'desc'
				/** @description Start date to filter messages by */
				startDate?: string
				/** @description Filter messages by one or more user IDs */
				userIds?: string[]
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
			/** @description List of messages for the location with pagination details. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ExportMessagesResponseDto']
				}
			}
			/** @description The location ID is missing or invalid, a filter or date range is invalid, the cursor expired, or `limit` exceeds 1000. This also applies when the specified conversation does not exist. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description You do not have permission to export messages for this location. */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Unprocessable Entity - a query parameter failed validation, for example `limit` below 10 or an unsupported `sortBy` or `sortOrder` */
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
	'add-an-inbound-message': {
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
				'application/json': components['schemas']['ProcessMessageBodyDto']
			}
		}
		responses: {
			/** @description Created the message */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProcessMessageResponseDto']
				}
			}
			/** @description Check the conversation or contact ID, required provider ID, recipient email address and call details. An invalid provider or a provider that does not match the message type also returns HTTP 400. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Access denied. Check location access, OAuth app ownership of the provider and the provider’s connection to the location. These checks precede provider type matching. */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description One or more fields failed validation. When provided, `attachments` must be a non-empty array of valid URLs. Use HTTP or HTTPS URLs. */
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
	'add-an-outbound-message': {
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
				'application/json': components['schemas']['ProcessOutboundMessageBodyDto']
			}
		}
		responses: {
			/** @description Created the message */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ProcessMessageResponseDto']
				}
			}
			/** @description A required identifier or call detail is missing or invalid, or the conversation or contact could not be found. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Access denied. Check location access, OAuth app ownership of the provider and the provider’s connection to the location. */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description No active provider exists with the supplied ID, or the specified conversation was deleted. */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['NotFoundDTO']
				}
			}
			/** @description One or more fields failed validation. When provided, `attachments` must be a non-empty array of valid URLs. Use HTTP or HTTPS URLs. */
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
	'upload-file-attachments': {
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
				'multipart/form-data': components['schemas']['UploadFilesDto']
			}
		}
		responses: {
			/** @description Uploaded the file successfully */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UploadFilesResponseDto']
				}
			}
			/** @description The upload request is invalid or a required location ID is missing. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description A required upload context identifier was not provided. */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['NotFoundDTO']
				}
			}
			/** @description Payload Too Large */
			413: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UploadFilesErrorResponseDto']
				}
			}
			/** @description Unsupported Media Type */
			415: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UploadFilesErrorResponseDto']
				}
			}
			/** @description Unprocessable Entity - the form fields failed validation */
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
	'live-chat-agent-typing': {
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
				'application/json': components['schemas']['UserTypingBody']
			}
		}
		responses: {
			/** @description Show typing indicator for live chat */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateLiveChatMessageFeedbackResponse']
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
	'search-conversation': {
		parameters: {
			query?: {
				/** @description User IDs that conversations are assigned to. Multiple IDs can be provided as comma-separated values. Use "unassigned" to fetch conversations not assigned to any user. */
				assignedTo?: string
				/** @description Contact ID. Required when `locationId` is omitted. */
				contactId?: string
				/** @description End date filter for dateAdded field (Unix timestamp in milliseconds) */
				endDate?: number
				/** @description User IDs of followers to filter conversations by. Multiple IDs can be provided as comma-separated values. */
				followers?: string
				/** @description Id of the conversation */
				id?: string
				/** @description Action of the last outbound message in the conversation as string. */
				lastMessageAction?: 'automated' | 'manual'
				/** @description Filter conversations whose last message was sent on or before this time (Unix timestamp in milliseconds) */
				lastMessageDateEnd?: number
				/** @description Filter conversations whose last message was sent on or after this time (Unix timestamp in milliseconds) */
				lastMessageDateStart?: number
				/** @description Direction of the last message in the conversation as string. */
				lastMessageDirection?: 'inbound' | 'outbound'
				/** @description Type of the last message in the conversation as a string */
				lastMessageType?:
					| 'TYPE_CALL'
					| 'TYPE_SMS'
					| 'TYPE_EMAIL'
					| 'TYPE_SMS_REVIEW_REQUEST'
					| 'TYPE_WEBCHAT'
					| 'TYPE_SMS_NO_SHOW_REQUEST'
					| 'TYPE_CAMPAIGN_SMS'
					| 'TYPE_CAMPAIGN_CALL'
					| 'TYPE_CAMPAIGN_EMAIL'
					| 'TYPE_CAMPAIGN_VOICEMAIL'
					| 'TYPE_FACEBOOK'
					| 'TYPE_CAMPAIGN_FACEBOOK'
					| 'TYPE_CAMPAIGN_MANUAL_CALL'
					| 'TYPE_CAMPAIGN_MANUAL_SMS'
					| 'TYPE_GMB'
					| 'TYPE_CAMPAIGN_GMB'
					| 'TYPE_REVIEW'
					| 'TYPE_INSTAGRAM'
					| 'TYPE_WHATSAPP'
					| 'TYPE_CUSTOM_SMS'
					| 'TYPE_CUSTOM_EMAIL'
					| 'TYPE_CUSTOM_PROVIDER_SMS'
					| 'TYPE_CUSTOM_PROVIDER_EMAIL'
					| 'TYPE_IVR_CALL'
					| 'TYPE_ACTIVITY_CONTACT'
					| 'TYPE_ACTIVITY_INVOICE'
					| 'TYPE_ACTIVITY_PAYMENT'
					| 'TYPE_ACTIVITY_OPPORTUNITY'
					| 'TYPE_LIVE_CHAT'
					| 'TYPE_LIVE_CHAT_INFO_MESSAGE'
					| 'TYPE_ACTIVITY_APPOINTMENT'
					| 'TYPE_FACEBOOK_COMMENT'
					| 'TYPE_INSTAGRAM_COMMENT'
					| 'TYPE_CUSTOM_CALL'
					| 'TYPE_INTERNAL_COMMENT'
					| 'TYPE_ACTIVITY_EMPLOYEE_ACTION_LOG'
					| 'TYPE_EXTERNAL_HUBSPOT_EMAIL'
					| 'TYPE_TIKTOK'
					| 'TYPE_TIKTOK_COMMENT'
					| 'TYPE_RCS'
					| 'TYPE_ACTIVITY_WHATSAPP'
					| 'TYPE_FACEBOOK_MARKETING_MESSAGE'
					| 'TYPE_FACEBOOK_INFO_MESSAGE'
					| 'TYPE_SMS_REACTION'
					| 'TYPE_FORM_SUBMISSION'
					| 'TYPE_ACTIVITY_SLA'
				/** @description Limit of conversations - Default is 20 */
				limit?: number
				/** @description Location ID. Required when `contactId` is omitted. */
				locationId?: string
				/** @description User Id of the mention. Multiple values are comma separated. */
				mentions?: string
				/** @description Search paramater as a string */
				query?: string
				/** @description Id of score profile on which conversations should get filtered out, works with scoreProfileMin & scoreProfileMax */
				scoreProfile?: string
				/** @description Maximum value for score */
				scoreProfileMax?: number
				/** @description Minimum value for score */
				scoreProfileMin?: number
				/** @description Sort paramater - asc or desc */
				sort?: 'asc' | 'desc'
				/** @description The sorting of the conversation to be filtered as - manual messages or all messages */
				sortBy?:
					| 'last_manual_message_date'
					| 'last_message_date'
					| 'score_profile'
					| 'overdue_at'
					| 'due_at'
				/** @description Id of score profile on which sortBy.ScoreProfile should sort on */
				sortScoreProfile?: string
				/** @description Pass the last conversation’s `sort` value from the previous page. For multiple sort fields, pass the full array in the same order, with one non-null value per field. */
				startAfterDate?: number | number[]
				/** @description Start date filter for dateAdded field (Unix timestamp in milliseconds) */
				startDate?: number
				/** @description The status of the conversation to be filtered - all, read, unread, starred, recents (conversations that are not archived) */
				status?: 'all' | 'read' | 'unread' | 'starred' | 'recents'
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
			/** @description Successfully fetched the conversations */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['SendConversationResponseDto']
				}
			}
			/** @description Provide a valid location or contact ID. If you supply a cursor, its values must match the selected sort fields. */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Access denied or the contact does not belong to the specified location. */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description A query parameter failed validation, for example a `limit` outside 1–100. */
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
