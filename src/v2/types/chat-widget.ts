export interface paths {
	'/chat-widget/': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create a new chat widget
		 * @description Creates a new chat widget for a specific location
		 */
		post: operations['create-chat-widget']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/chat-widget/{locationId}/{id}': {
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
		 * Delete a Chat Widget
		 * @description Deletes a chat widget by ID
		 */
		delete: operations['delete-chat-widget']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/chat-widget/clone': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Clone a Chat Widget
		 * @description Clones an existing chat widget into a new widget
		 */
		post: operations['clone-chat-widget']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/chat-widget/data/{locationId}/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Chat Widget by ID
		 * @description Returns the full chat widget configuration for the given location and widget ID
		 */
		get: operations['get-chat-widget-by-id']
		/**
		 * Update Chat Widget
		 * @description Replaces an existing chat widget with the provided configuration
		 */
		put: operations['update-chat-widget']
		post?: never
		delete?: never
		options?: never
		head?: never
		/**
		 * Patch Chat Widget
		 * @description Applies a partial update to an existing chat widget
		 */
		patch: operations['patch-chat-widget']
		trace?: never
	}
	'/chat-widget/list': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List Chat Widgets
		 * @description Retrieves a list of chat widgets for a specific location
		 */
		get: operations['list-chat-widgets']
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
		AcknowledgementDetailsDTO: {
			/**
			 * @description Acknowledgement icon. Either a preset name (`Check`, `CheckCircle`, `MessageDotsCircle`, `MessageSmileSquare`) or an absolute URL to a custom uploaded image.
			 * @example Check
			 */
			icon?:
				| (
						| 'Check'
						| 'CheckCircle'
						| 'MessageDotsCircle'
						| 'MessageSmileSquare'
				  )
				| string
			/**
			 * @description Live-chat acknowledgement icon. Either a preset name (`Check`, `CheckCircle`, `MessageDotsCircle`, `MessageSmileSquare`) or an absolute URL to a custom uploaded image.
			 * @example MessageDotsCircle
			 */
			liveChatIcon?:
				| (
						| 'Check'
						| 'CheckCircle'
						| 'MessageDotsCircle'
						| 'MessageSmileSquare'
				  )
				| string
			/**
			 * @description Placeholder color for live chat
			 * @example #000
			 */
			liveChatPlaceholderColor?: string
			/**
			 * @description Placeholder color
			 * @example #000
			 */
			placeholderColor?: string
		}
		AdvanceSettingsDTO: {
			/**
			 * @description Add Supporting Text
			 * @example true
			 */
			addSupportingText?: boolean
			/**
			 * @description All In One Chat Type
			 * @example [
			 *       "liveChat",
			 *       "emailChat",
			 *       "voiceAiChat"
			 *     ]
			 */
			allInOneChatTypes?: string[]
			/**
			 * @description All In One Initial Msg
			 * @example Choose a chat option to get started.
			 */
			allInOneInitialMsg?: string
			/**
			 * @description Allow visitors to send attachments (images, PDFs, files) alongside their messages
			 * @example true
			 */
			allowAttachments?: boolean
			/**
			 * @description Allow visitors to record and send voice notes from the chat window
			 * @example true
			 */
			allowVoiceNotes?: boolean
			/**
			 * @description Branding Title
			 * @example Agency
			 */
			brandingTitle?: string
			/**
			 * @description Business Office Hours
			 * @example {
			 *       "enableBusinessHours": false,
			 *       "openHours": [],
			 *       "timezone": "Asia/Calcutta",
			 *       "outsideOfficeHoursWelcomeMsg": "We are currently offline."
			 *     }
			 */
			businessOfficeHours?: components['schemas']['BusinessOfficeHoursDTO']
			/**
			 * @description Contact Form Intro Message
			 * @example Please share contact details
			 */
			contactFormIntroMessage?: string
			/**
			 * @description Ordered list of fields shown on the chat-widget contact form. Standard fields are identified by `value` = `name | phone | email | message`; custom fields use the contact custom-field id.
			 * @example [
			 *       {
			 *         "label": "Name",
			 *         "value": "name",
			 *         "dataType": "TEXT",
			 *         "fieldKey": "contact.name",
			 *         "required": true
			 *       },
			 *       {
			 *         "label": "Email",
			 *         "value": "email",
			 *         "dataType": "EMAIL",
			 *         "fieldKey": "contact.email",
			 *         "required": true
			 *       },
			 *       {
			 *         "label": "Phone",
			 *         "value": "phone",
			 *         "dataType": "PHONE",
			 *         "fieldKey": "contact.phone",
			 *         "required": false
			 *       }
			 *     ]
			 */
			contactFormOptions?: components['schemas']['ContactFormOptionsDTO'][]
			/**
			 * @description Contact Form System Message
			 * @example Please share contact details
			 */
			contactFormSystemMessage?: string
			/**
			 * @description By default consent check for contact form
			 * @example true
			 */
			defaultConsentCheck?: boolean
			/**
			 * @description Boolean for showing contact form at start
			 * @example true
			 */
			enableContactForm?: boolean
			/**
			 * @description Facebook Page
			 * @example {
			 *       "facebookPageId": "1234567890",
			 *       "facebookPageName": "Facebook Page Name"
			 *     }
			 */
			fbPage?: components['schemas']['FBPageDTO']
			/**
			 * @description Instagram Page
			 * @example {
			 *       "instagramPageId": "1234567890",
			 *       "instagramUsername": "Instagram UserName",
			 *       "facebookPageId": "1234567890",
			 *       "facebookPageName": "Facebook Page Name"
			 *     }
			 */
			instagramPage?: components['schemas']['InstagramPageDTO']
			/**
			 * @description Play Notification Sound
			 * @example false
			 */
			playNotificationSound?: boolean
			/**
			 * @description Prefilled Message Text
			 * @example I want to know more
			 */
			prefilledMessageText?: string
			/**
			 * @description Redirect Object
			 * @example {
			 *       "redirectAction": false,
			 *       "redirectText": "For more details, please visit our website"
			 *     }
			 */
			redirect?: components['schemas']['RedirectDTO']
			/**
			 * @description Per-widget spam protection settings. The volume anomaly detection itself and the hard-reject path (anomaly + suspicious request) run unconditionally as platform-level abuse defense — these settings only control the "ambiguous lead" path: when a location is in anomaly but the request itself looks human, what happens to the captured contact.
			 * @example {
			 *       "enabled": true,
			 *       "action": "pause_both"
			 *     }
			 */
			spamProtection?: components['schemas']['SpamProtectionDTO']
			/**
			 * @description Supporting Text
			 * @example We are here to help you
			 */
			supportingText?: string
			/**
			 * @description Voice AI Agent
			 * @example {
			 *       "agentId": "694a755c0197f4ad4978647e",
			 *       "agentName": "My Agent 475",
			 *       "description": "Support Agent"
			 *     }
			 */
			voiceAiAgent?: Record<string, never>
			/**
			 * @description Voice AI Animation ID. Only "1" is supported for now.
			 * @example 1
			 * @enum {string}
			 */
			voiceAiAnimation?: '1'
			/**
			 * @description Voice AI animation visualiser color
			 * @example #155EEF
			 */
			voiceAiAnimationColor?: string
			/**
			 * @description Voice AI animation size for the embedded visualiser orb
			 * @example md
			 * @enum {string}
			 */
			voiceAiAnimationSize?: 'sm' | 'md' | 'lg'
			/**
			 * @description Voice AI display mode
			 * @example avatar
			 * @enum {string}
			 */
			voiceAiDisplayMode?: 'avatar' | 'visualiser'
			/**
			 * @description Voice Ai Send Action Text
			 * @example Call Now
			 */
			voiceAiSendActionText?: string
		}
		BadRequestDTO: {
			/** @example Bad Request */
			message?: string
			/** @example 400 */
			statusCode?: number
		}
		BusinessOfficeHoursDTO: {
			/**
			 * @description Enable Business Hours
			 * @example false
			 */
			enableBusinessHours?: boolean
			/**
			 * @description Open Hours
			 * @example [
			 *       {
			 *         "daysOfTheWeek": [
			 *           1,
			 *           2,
			 *           3,
			 *           4,
			 *           5
			 *         ],
			 *         "hours": [
			 *           {
			 *             "openHour": "09",
			 *             "openMinute": "00",
			 *             "closeHour": "16",
			 *             "closeMinute": "30"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			openHours?: components['schemas']['OpenHoursDTO'][]
			/**
			 * @description Welcome message shown when the widget is opened outside business hours
			 * @example We are currently offline.
			 */
			outsideOfficeHoursWelcomeMsg?: string
			/**
			 * @description Time Zone
			 * @example UTC
			 */
			timezone?: string
		}
		ChatWidgetDTO: {
			/**
			 * @description Chat widget ID
			 * @example ve9EPM428h8vShlRWsss
			 */
			_id: string
			/**
			 * @description Chat Type. Reads are not restricted to the public-API write allow-list, so any stored chat type can be returned here.
			 * @example emailChat
			 * @enum {string}
			 */
			chatType:
				| 'liveChat'
				| 'waChat'
				| 'emailChat'
				| 'allInOneChat'
				| 'voiceAiChat'
				| 'facebookChat'
				| 'instagramChat'
			/**
			 * @description Creation timestamp (ISO 8601)
			 * @example 2026-08-17T09:24:11.123Z
			 */
			createdAt: string
			/**
			 * @description How the widget was created
			 * @example chat-widget
			 * @enum {string}
			 */
			creationSource?:
				| 'chat-widget'
				| 'a2pCompliance'
				| 'public-api'
				| 'snapshot'
				| 'funnels'
				| 'website'
				| 'blogs'
				| 'client-portal'
				| 'voice-ai'
				| 'wordpress'
				| 'conversation-ai'
				| 'agent-studio'
				| 'webinar'
			/**
			 * @description Whether this is the default widget for the location
			 * @example false
			 */
			default: boolean
			/**
			 * @description Whether the widget is soft-deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description The location ID that owns this widget
			 * @example ve9EPM428h8vShlRWsss
			 */
			locationId: string
			/**
			 * @description Widget name
			 * @example Chat Widget 1
			 */
			name: string
			/**
			 * @description ID of the widget this one was cloned or imported from
			 * @example ve9EPM428h8vShlRWsss
			 */
			originId?: string
			/** @description Widget settings */
			settings?: components['schemas']['WidgetSettingsDTO']
			/**
			 * @description Last update timestamp (ISO 8601)
			 * @example 2026-08-17T09:24:11.123Z
			 */
			updatedAt: string
			/**
			 * @description ID of the user who last updated the widget
			 * @example oHJiAh0wDG3BzmzACVD6
			 */
			updatedBy?: string
			/**
			 * @description Schema version of the widget
			 * @example 2
			 */
			version: number
		}
		ChatWidgetListItemDTO: {
			/**
			 * @description Chat widget ID
			 * @example ve9EPM428h8vShlRWsss
			 */
			_id: string
			/**
			 * @description Chat Type. Reads are not restricted to the public-API write allow-list, so any stored chat type can be returned here.
			 * @example emailChat
			 * @enum {string}
			 */
			chatType:
				| 'liveChat'
				| 'waChat'
				| 'emailChat'
				| 'allInOneChat'
				| 'voiceAiChat'
				| 'facebookChat'
				| 'instagramChat'
			/**
			 * @description Creation timestamp (ISO 8601)
			 * @example 2026-08-17T09:24:11.123Z
			 */
			createdAt: string
			/**
			 * @description How the widget was created
			 * @example chat-widget
			 * @enum {string}
			 */
			creationSource?:
				| 'chat-widget'
				| 'a2pCompliance'
				| 'public-api'
				| 'snapshot'
				| 'funnels'
				| 'website'
				| 'blogs'
				| 'client-portal'
				| 'voice-ai'
				| 'wordpress'
				| 'conversation-ai'
				| 'agent-studio'
				| 'webinar'
			/**
			 * @description Whether this is the default widget for the location
			 * @example false
			 */
			default: boolean
			/**
			 * @description Widget name
			 * @example Chat Widget 1
			 */
			name: string
			/**
			 * @description Projected subset of settings returned for list rows
			 * @example {
			 *       "legalMsg": "By submitting you agree to our terms.",
			 *       "advanceSettings": {
			 *         "voiceAiAgent": null,
			 *         "fbPage": null,
			 *         "instagramPage": null
			 *       }
			 *     }
			 */
			settings?: Record<string, never>
			/**
			 * @description Last update timestamp (ISO 8601)
			 * @example 2026-08-17T09:24:11.123Z
			 */
			updatedAt: string
		}
		ChatWidgetListResponseDTO: {
			/**
			 * @description Matching chat widgets for this page
			 * @example [
			 *       {
			 *         "_id": "ve9EPM428h8vShlRWsss",
			 *         "name": "Chat Widget 1",
			 *         "chatType": "emailChat",
			 *         "default": false,
			 *         "creationSource": "chat-widget",
			 *         "settings": {
			 *           "legalMsg": "By submitting you agree to our terms.",
			 *           "advanceSettings": {}
			 *         },
			 *         "createdAt": "2026-08-14T02:37:09.128Z",
			 *         "updatedAt": "2026-08-18T07:21:26.939Z"
			 *       }
			 *     ]
			 */
			chatWidgets: components['schemas']['ChatWidgetListItemDTO'][]
			/**
			 * @description Total widgets matching the filters, ignoring limit and offset
			 * @example 42
			 */
			totalCount: number
		}
		CloneChatWidgetDTO: {
			/**
			 * @description ID of the widget to clone. Cloning is rejected with a 422 when the source widget’s stored chatType is outside liveChat and emailChat — the restriction is evaluated against the persisted widget, not against this request body.
			 * @example oHJiAh0wDG3BzmzACVD6
			 */
			chatWidgetId: string
			/**
			 * @description locationId
			 * @example oHJiAh0wDG3BzmzACVD6
			 */
			locationId: string
			/**
			 * @description Name for the cloned widget
			 * @example Chat Widget 1 (copy)
			 */
			name?: string
		}
		ContactFormOptionsDTO: {
			/**
			 * @description Data type of the field, used to pick the input control and validation.
			 * @example EMAIL
			 * @enum {string}
			 */
			dataType?:
				| 'TEXT'
				| 'LARGE_TEXT'
				| 'TEXTAREA'
				| 'EMAIL'
				| 'PHONE'
				| 'DATE'
				| 'NUMERICAL'
				| 'MONETORY'
				| 'SINGLE_OPTIONS'
			/**
			 * @description Whether the field is shown but disabled in the form editor.
			 * @example false
			 */
			disabled?: boolean
			/**
			 * @description Dotted field key used to write the value onto the contact (e.g. `contact.email`).
			 * @example contact.email
			 */
			fieldKey?: string
			/**
			 * @description Client-assigned field identifier; the chat-widget UI round-trips this on save.
			 * @example 1
			 */
			id?: string
			/**
			 * @description Display label shown next to the field in the form.
			 * @example Email
			 */
			label?: string
			/**
			 * @description Choices for option-type custom fields (SINGLE_OPTIONS, MULTIPLE_OPTIONS, RADIO, CHECKBOX).
			 * @example [
			 *       "Option 1",
			 *       "Option 2"
			 *     ]
			 */
			picklistOptions?: string[]
			/**
			 * @description Placeholder text rendered inside the input.
			 * @example Email
			 */
			placeholder?: string
			/**
			 * @description Whether the field must be filled in to submit the form.
			 * @example true
			 */
			required?: boolean
			/**
			 * @description Field identifier. For standard fields use one of: `name`, `phone`, `email`, `message`. For custom fields use the contact custom-field id.
			 * @example email
			 */
			value?: string
		}
		CreateWidgetDTO: {
			/**
			 * @description Chat Type. The public API supports only liveChat and emailChat; any other value is rejected with a 422.
			 * @example emailChat
			 * @enum {string}
			 */
			chatType: 'liveChat' | 'emailChat'
			/**
			 * @description Default
			 * @example false
			 */
			default?: boolean
			/**
			 * @description Deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Location ID
			 * @example oHJiAh0wDG3BzmzACVD6
			 */
			locationId: string
			/**
			 * @description Name
			 * @example Chat Widget 1
			 */
			name: string
			/**
			 * @description Settings
			 * @example {
			 *       "promptType": "avatar",
			 *       "locale": "en-us",
			 *       "heading": "Welcome to Acme",
			 *       "widgetPrimaryColor": "#4285F4",
			 *       "theme": {
			 *         "name": "blue"
			 *       }
			 *     }
			 */
			settings?: components['schemas']['WidgetSettingsDTO']
			/**
			 * @description Version
			 * @example 2
			 */
			version: number
		}
		FBPageDTO: {
			/**
			 * @description Facebook Page ID
			 * @example 1234567890
			 */
			facebookPageId?: string
			/**
			 * @description Facebook Page Name
			 * @example Facebook Page Name
			 */
			facebookPageName?: string
		}
		InstagramPageDTO: {
			/**
			 * @description Facebook Page ID
			 * @example 1234567890
			 */
			facebookPageId?: string
			/**
			 * @description Facebook Page Name
			 * @example Facebook Page Name
			 */
			facebookPageName?: string
			/**
			 * @description Instagram Page ID
			 * @example 1234567890
			 */
			instagramPageId?: string
			/**
			 * @description Instagram UserName
			 * @example Instagram UserName
			 */
			instagramUsername?: string
		}
		InvalidLocationDTO: {
			/**
			 * @description Error message describing the location access failure
			 * @example The token does not have access to this location
			 */
			message?: string
			/**
			 * @description HTTP status code for invalid location access
			 * @example 403
			 */
			statusCode?: number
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
		OpenHoursDTO: {
			/**
			 * @description Day of week
			 * @example [
			 *       1
			 *     ]
			 */
			daysOfTheWeek?: string[]
			/**
			 * @description Hours
			 * @example [
			 *       {
			 *         "openHour": "09",
			 *         "openMinute": "00",
			 *         "closeHour": "16",
			 *         "closeMinute": "30"
			 *       }
			 *     ]
			 */
			hours?: string[]
		}
		RedirectDTO: {
			/**
			 * @description Redirect Action
			 * @example false
			 */
			redirectAction?: boolean
			/**
			 * @description Redirect Text
			 * @example Click here
			 */
			redirectText?: string
			/**
			 * @description Redirect Website
			 * @example www.example.com
			 */
			redirectWebsite?: string
		}
		SpamProtectionDTO: {
			/**
			 * @description Action applied to ambiguous leads during a volume anomaly.
			 * @example pause_both
			 * @enum {string}
			 */
			action?: 'tag_only' | 'pause_sms' | 'pause_email' | 'pause_both'
			/**
			 * @description Master toggle. Off by default.
			 * @example false
			 */
			enabled?: boolean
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
		UpdateWidgetDTO: {
			/**
			 * @description Chat Type. The public API supports only liveChat and emailChat; any other value is rejected with a 422.
			 * @example emailChat
			 * @enum {string}
			 */
			chatType?: 'liveChat' | 'emailChat'
			/**
			 * @description Default
			 * @example false
			 */
			default?: boolean
			/**
			 * @description Name
			 * @example Chat Widget 1
			 */
			name?: string
			/**
			 * @description Settings
			 * @example {
			 *       "promptType": "avatar",
			 *       "locale": "en-us",
			 *       "heading": "Welcome to Acme",
			 *       "widgetPrimaryColor": "#4285F4",
			 *       "theme": {
			 *         "name": "blue"
			 *       }
			 *     }
			 */
			settings?: components['schemas']['WidgetSettingsDTO']
			/**
			 * @description Version
			 * @example 2
			 */
			version?: number
		}
		WidgetSettingsCustomizationDTO: {
			/**
			 * @description Widget anchor position on the host page (kebab-case).
			 * @example bottom-right
			 * @enum {string}
			 */
			position?:
				| 'top-left'
				| 'top-right'
				| 'middle-left'
				| 'middle-right'
				| 'bottom-left'
				| 'bottom-right'
			/**
			 * @description Widget dimensions (width/height)
			 * @example {
			 *       "width": 360,
			 *       "height": 640
			 *     }
			 */
			sizes?: components['schemas']['WidgetSettingsCustomizationSizeDTO']
		}
		WidgetSettingsCustomizationSizeDTO: {
			/**
			 * @description Height in pixels. Accepts a number (640), a CSS length ("600px"), or "" for auto.
			 * @example 640
			 */
			height?: number | string
			/**
			 * @description Width in pixels. Accepts a number (360), a CSS length ("600px"), or "" for auto.
			 * @example 360
			 */
			width?: number | string
		}
		WidgetSettingsDTO: {
			/**
			 * @description Acknowledgement Details
			 * @example {
			 *       "icon": "Check",
			 *       "placeholderColor": "#12b76a",
			 *       "liveChatIcon": "MessageDotsCircle",
			 *       "liveChatPlaceholderColor": "#12b76a"
			 *     }
			 */
			acknowledgementDetails?: components['schemas']['AcknowledgementDetailsDTO']
			/**
			 * @description Advance Settings
			 * @example {
			 *       "brandingTitle": "Powered by",
			 *       "redirect": {
			 *         "redirectAction": false,
			 *         "redirectText": "For more details, please visit our website"
			 *       },
			 *       "enableContactForm": true,
			 *       "defaultConsentCheck": true,
			 *       "allInOneChatTypes": [
			 *         "liveChat",
			 *         "emailChat",
			 *         "voiceAiChat"
			 *       ],
			 *       "prefilledMessageText": "I want to know more",
			 *       "voiceAiAnimation": null,
			 *       "voiceAiAnimationColor": "#155EEF",
			 *       "voiceAiAnimationSize": "md",
			 *       "voiceAiDisplayMode": "avatar"
			 *     }
			 */
			advanceSettings?: components['schemas']['AdvanceSettingsDTO']
			/**
			 * @description Name of the agency
			 * @example Example Agency
			 */
			agencyName?: string
			/**
			 * @description Website URL of the agency
			 * @example https://example.com
			 */
			agencyWebsite?: string
			/**
			 * @description Allow avatar image
			 * @example true
			 */
			allowAvatarImage?: boolean
			/**
			 * @description Boolean indicating whether to automatically detect country code
			 * @example true
			 */
			autoCountryCode?: boolean
			/**
			 * @description Icon shown on the closed chat bubble. Either a preset name (`messageChatCircle`, `messageChatSquare`, `messageSquare`, `messageDotsCircle`, `messageWhatsApp`, `phoneCall01`, `phone`, `phoneOutgoing02`, `fbMessenger`, `instagram`) or an absolute URL to a custom uploaded image.
			 * @example messageChatCircle
			 */
			chatIcon?:
				| (
						| 'messageChatCircle'
						| 'messageChatSquare'
						| 'messageSquare'
						| 'messageDotsCircle'
						| 'messageWhatsApp'
						| 'phoneCall01'
						| 'phone'
						| 'phoneOutgoing02'
						| 'fbMessenger'
						| 'instagram'
				  )
				| string
			/**
			 * @description Chat Type. The public API supports only liveChat and emailChat; any other value is rejected with a 422.
			 * @example emailChat
			 * @enum {string}
			 */
			chatType?: 'liveChat' | 'emailChat'
			/**
			 * @description Boolean indicating whether the compliance notice & consent group is enabled
			 * @example true
			 */
			complianceEnabled?: boolean
			/**
			 * @description Boolean indicating whether the visitor must tick the consent checkbox before submitting
			 * @example false
			 */
			consentRequired?: boolean
			/**
			 * @description Country code
			 * @example US
			 */
			countryCode?: string
			/**
			 * @description Customizations
			 * @example {
			 *       "position": "bottom-right",
			 *       "sizes": {
			 *         "width": 360,
			 *         "height": 640
			 *       }
			 *     }
			 */
			dimensions?: components['schemas']['WidgetSettingsCustomizationDTO']
			/**
			 * @description Boolean indicating whether to enable a revisit message
			 * @example true
			 */
			enableRevisitMessage?: boolean
			/**
			 * @description Heading text
			 * @example Welcome to Our Website
			 */
			heading?: string
			/**
			 * @description Avatar Image Optimization
			 * @example false
			 */
			isPromptAvatarImageOptimize?: boolean
			/**
			 * @description Legal message
			 * @example By using this website, you agree to our terms and conditions.
			 */
			legalMsg?: string
			/**
			 * @description Display-only legal notice text shown under the contact form
			 * @example We collect the details you provide to respond to your inquiry.
			 */
			legalNoticeText?: string
			/**
			 * @description Message acknowledging a live chat
			 * @example Thank you for reaching out. How may I assist you today?
			 */
			liveChatAckMsg?: string
			/**
			 * @description Message indicating the end of a live chat
			 * @example Thank you for chatting with us. Have a great day!
			 */
			liveChatEndedMsg?: string
			/**
			 * @description Message asking for feedback after a live chat
			 * @example We would appreciate your feedback. Please rate your experience.
			 */
			liveChatFeedbackMsg?: string
			/**
			 * @description Note regarding live chat feedback
			 * @example Your feedback helps us improve our services.
			 */
			liveChatFeedbackNote?: string
			/**
			 * @description Introduction message for a live chat
			 * @example Hello! Welcome to our live chat support. How can I assist you today?
			 */
			liveChatIntroMsg?: string
			/**
			 * @description Message for inactive users during a live chat
			 * @example Are you still there? Please let us know if you need assistance.
			 */
			liveChatUserInactiveMsg?: string
			/**
			 * @description Time for considering a user inactive during a live chat
			 * @example 5 minutes
			 */
			liveChatUserInactiveTime?: string
			/**
			 * @description Message for inactive visitors during a live chat
			 * @example Looks like you stepped away. Feel free to return whenever you need help.
			 */
			liveChatVisitorInactiveMsg?: string
			/**
			 * @description Time for considering a visitor inactive during a live chat
			 * @example 10 minutes
			 */
			liveChatVisitorInactiveTime?: string
			/**
			 * @description Load strategy for the embed script: "immediate" loads on page load (default), "interaction" defers until user interacts.
			 * @example interaction
			 * @enum {string}
			 */
			loadStrategy?: 'immediate' | 'interaction'
			/**
			 * @description Locale setting. Use "location" to inherit from the location's locale, or "auto" to detect from the visitor's browser. Otherwise pick a BCP 47 tag in hyphen-lowercase form.
			 * @example en-us
			 * @enum {string}
			 */
			locale?:
				| 'location'
				| 'auto'
				| 'en-us'
				| 'en-gb'
				| 'de'
				| 'fr-fr'
				| 'nl'
				| 'hu'
				| 'pt-pt'
				| 'pt-br'
				| 'es'
				| 'fr-ca'
				| 'hr'
				| 'it'
				| 'sv-se'
				| 'da-dk'
				| 'fi'
				| 'no'
			/**
			 * @description Location Country Code
			 * @example US
			 */
			locationCountryCode?: string
			/**
			 * @description Prefilled Message Text
			 * @example I want to know more
			 */
			prefilledMessageText?: string
			/**
			 * @description Avatar for prompts
			 * @example avatar.jpg
			 */
			promptAvatar?: string
			/**
			 * @description Prompt Avatar Alt Text
			 * @example company logo
			 */
			promptAvatarAltText?: string
			/**
			 * @description Prompt message
			 * @example Need assistance? Feel free to ask us anything!
			 */
			promptMsg?: string
			/**
			 * @description Chat bubble style — "avatar" shows the agent avatar, "normal" shows a plain bubble.
			 * @example avatar
			 * @enum {string}
			 */
			promptType?: 'avatar' | 'normal'
			/**
			 * @description Representative Assigned Message
			 * @example A representative has been assigned and will be with you shortly.
			 */
			representativeAssignedMessage?: string
			/**
			 * @description Message for revisiting prompts
			 * @example Welcome back! How can we help you today?
			 */
			revisitPromptMsg?: string
			/**
			 * @description Text for send action
			 * @example Send
			 */
			sendActionText?: string
			/**
			 * @description Boolean indicating whether to show agency branding
			 * @example true
			 */
			showAgencyBranding?: boolean
			/**
			 * @description Boolean indicating whether to show a consent checkbox
			 * @example true
			 */
			showConsentCheckbox?: boolean
			/**
			 * @description Boolean indicating whether to show the display-only legal notice
			 * @example true
			 */
			showLegalNotice?: boolean
			/**
			 * @description Boolean indicating whether to show a welcome message for live chat
			 * @example true
			 */
			showLiveChatWelcomeMsg?: boolean
			/**
			 * @description Boolean indicating whether to show prompts
			 * @example true
			 */
			showPrompt?: boolean
			/**
			 * @description Subheading text
			 * @example We are here to help you!
			 */
			subHeading?: string
			/**
			 * @description Success message
			 * @example Your message has been sent successfully.
			 */
			successMsg?: string
			/**
			 * @description Contact information for support
			 * @example support@example.com
			 */
			supportContact?: string
			/**
			 * @description Thank you message
			 * @example Thank you for visiting our website!
			 */
			thankYouMsg?: string
			/**
			 * @description Theme
			 * @example {
			 *       "name": "blue",
			 *       "value": "blue",
			 *       "colors": {
			 *         "chatBubbleColor": "#155EEF",
			 *         "backgroundColor": "#ffffff",
			 *         "headerColor": "#0040C1",
			 *         "buttonColor": "#155EEF",
			 *         "avatarBackgroundColor": "#ffffff",
			 *         "avatarBorderColor": "#155EEF",
			 *         "senderMessageColor": "#155EEF",
			 *         "receivedMessageColor": "#F2F4F7"
			 *       },
			 *       "typography": {
			 *         "fontFamily": "Roboto",
			 *         "colors": {
			 *           "senderMessageTextColor": "#ffffff",
			 *           "receivedMessageTextColor": "#111828",
			 *           "headerMessageTextColor": "#ffffff",
			 *           "welcomeMessageTextColor": "#344054",
			 *           "systemMessageTextColor": "#344054"
			 *         }
			 *       }
			 *     }
			 */
			theme?: components['schemas']['WidgetSettingsThemeDTO']
			/**
			 * @description WhatsApp number
			 * @example +1234567890
			 */
			waNumber?: string
			/**
			 * @description Widget Id
			 * @example 92929283937922
			 */
			widgetId?: string
			/**
			 * @description Widget Placement. "sticky" keeps the widget pinned to a page corner; "embedded" renders inline within the host page.
			 * @example embedded
			 * @enum {string}
			 */
			widgetPlacement?: 'sticky' | 'embedded'
			/**
			 * @description Primary color for the widget
			 * @example #4285F4
			 */
			widgetPrimaryColor?: string
		}
		WidgetSettingsThemeCustomColorDTO: {
			/**
			 * @description Avatar Background Color
			 * @example #fffff
			 */
			avatarBackgroundColor?: string
			/**
			 * @description Avatar Border Color
			 * @example #fffff
			 */
			avatarBorderColor?: string
			/**
			 * @description Background Color
			 * @example #fffff
			 */
			backgroundColor?: string
			/**
			 * @description Button Color
			 * @example #fffff
			 */
			buttonColor?: string
			/**
			 * @description Chat Bubble Color
			 * @example #fffff
			 */
			chatBubbleColor?: string
			/**
			 * @description Header Color
			 * @example #fffff
			 */
			headerColor?: string
			/**
			 * @description Received Message Color
			 * @example #fffff
			 */
			receivedMessageColor?: string
			/**
			 * @description Sender Message Color
			 * @example #fffff
			 */
			senderMessageColor?: string
		}
		WidgetSettingsThemeDTO: {
			/**
			 * @description Custom Color Options
			 * @example {
			 *       "chatBubbleColor": "#155EEF",
			 *       "backgroundColor": "#ffffff",
			 *       "headerColor": "#0040C1",
			 *       "buttonColor": "#155EEF",
			 *       "avatarBackgroundColor": "#ffffff",
			 *       "avatarBorderColor": "#155EEF",
			 *       "senderMessageColor": "#155EEF",
			 *       "receivedMessageColor": "#F2F4F7"
			 *     }
			 */
			colors?: components['schemas']['WidgetSettingsThemeCustomColorDTO']
			/**
			 * @description Theme preset name. Use "custom" together with a colors/typography object to override.
			 * @example blue
			 * @enum {string}
			 */
			name?:
				| 'blue'
				| 'teal'
				| 'tan'
				| 'lavender'
				| 'golden'
				| 'instagram'
				| 'facebook'
				| 'custom'
			/**
			 * @description Typography Options
			 * @example {
			 *       "fontFamily": "Roboto",
			 *       "colors": {
			 *         "senderMessageTextColor": "#ffffff",
			 *         "receivedMessageTextColor": "#111828",
			 *         "headerMessageTextColor": "#ffffff",
			 *         "welcomeMessageTextColor": "#344054",
			 *         "systemMessageTextColor": "#344054"
			 *       }
			 *     }
			 */
			typography?: components['schemas']['WidgetSettingsTypographyDTO']
			/**
			 * @description Resolved theme value / preset identifier persisted alongside the preset name.
			 * @example blue
			 */
			value?: string
		}
		WidgetSettingsTypographyColorDTO: {
			/**
			 * @description Header Message Text Color
			 * @example #fffff
			 */
			headerMessageTextColor?: string
			/**
			 * @description Received Message Text Color
			 * @example #fffff
			 */
			receivedMessageTextColor?: string
			/**
			 * @description Sender Message Text Color
			 * @example #fffff
			 */
			senderMessageTextColor?: string
			/**
			 * @description System Message Text Color
			 * @example #fffff
			 */
			systemMessageTextColor?: string
			/**
			 * @description Welcome Message Text Color
			 * @example #fffff
			 */
			welcomeMessageTextColor?: string
		}
		WidgetSettingsTypographyDTO: {
			/**
			 * @description Typography Color Options
			 * @example {
			 *       "senderMessageTextColor": "#ffffff",
			 *       "receivedMessageTextColor": "#111828",
			 *       "headerMessageTextColor": "#ffffff",
			 *       "welcomeMessageTextColor": "#344054",
			 *       "systemMessageTextColor": "#344054"
			 *     }
			 */
			colors?: components['schemas']['WidgetSettingsTypographyColorDTO']
			/**
			 * @description Font Family
			 * @example inter
			 */
			fontFamily?: string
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
	'create-chat-widget': {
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
				'application/json': components['schemas']['CreateWidgetDTO']
			}
		}
		responses: {
			/** @description Created */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ChatWidgetDTO']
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
			/** @description The token does not have access to this location */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InvalidLocationDTO']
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
	'delete-chat-widget': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description The chat widget ID */
				id: string
				/** @description The location ID */
				locationId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Success */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ChatWidgetDTO']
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
			/** @description The token does not have access to this location */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InvalidLocationDTO']
				}
			}
			/** @description Not Found */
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
	'clone-chat-widget': {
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
				'application/json': components['schemas']['CloneChatWidgetDTO']
			}
		}
		responses: {
			/** @description Created */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ChatWidgetDTO']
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
			/** @description The token does not have access to this location */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InvalidLocationDTO']
				}
			}
			/** @description Not Found */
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
	'get-chat-widget-by-id': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description The chat widget ID */
				id: string
				/** @description The location ID */
				locationId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Success */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ChatWidgetDTO']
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
			/** @description The token does not have access to this location */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InvalidLocationDTO']
				}
			}
			/** @description Not Found */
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
	'update-chat-widget': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description The chat widget ID */
				id: string
				/** @description The location ID */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateWidgetDTO']
			}
		}
		responses: {
			/** @description Success */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ChatWidgetDTO']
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
			/** @description The token does not have access to this location */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InvalidLocationDTO']
				}
			}
			/** @description Not Found */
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
	'patch-chat-widget': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description The chat widget ID */
				id: string
				/** @description The location ID */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateWidgetDTO']
			}
		}
		responses: {
			/** @description Success */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ChatWidgetDTO']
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
			/** @description The token does not have access to this location */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InvalidLocationDTO']
				}
			}
			/** @description Not Found */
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
	'list-chat-widgets': {
		parameters: {
			query: {
				/** @description The type of chat widget. Supports normal ChatType values, plus the virtual umbrella "webChat" (maps to facebookChat/emailChat/instagramChat/waChat). */
				chatType?:
					| 'liveChat'
					| 'waChat'
					| 'emailChat'
					| 'allInOneChat'
					| 'voiceAiChat'
					| 'facebookChat'
					| 'instagramChat'
					| 'webChat'
				/** @description The source that created the widget */
				creationSource?:
					| 'chat-widget'
					| 'a2pCompliance'
					| 'public-api'
					| 'snapshot'
					| 'funnels'
					| 'website'
					| 'blogs'
					| 'client-portal'
					| 'voice-ai'
					| 'wordpress'
					| 'conversation-ai'
					| 'agent-studio'
					| 'webinar'
				/** @description The type of chat widget */
				excludeChatType?:
					| 'liveChat'
					| 'waChat'
					| 'emailChat'
					| 'allInOneChat'
					| 'voiceAiChat'
					| 'facebookChat'
					| 'instagramChat'
				/** @description Exclude widgets with this creation source */
				excludeCreationSource?:
					| 'chat-widget'
					| 'a2pCompliance'
					| 'public-api'
					| 'snapshot'
					| 'funnels'
					| 'website'
					| 'blogs'
					| 'client-portal'
					| 'voice-ai'
					| 'wordpress'
					| 'conversation-ai'
					| 'agent-studio'
					| 'webinar'
				/** @description Page size. Must be greater than 0, capped at 100. */
				limit: string
				/** @description The location ID */
				locationId: string
				/** @description Row offset. Defaults to 0, capped at 10000. */
				offset: string
				/** @description The voice AI agent ID */
				voiceAiAgentId?: string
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
			/** @description Success */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ChatWidgetListResponseDTO']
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
			/** @description The token does not have access to this location */
			403: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InvalidLocationDTO']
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
