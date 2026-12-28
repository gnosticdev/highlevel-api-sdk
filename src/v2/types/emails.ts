export interface paths {
	'/emails/builder': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Fetch email templates
		 * @deprecated
		 * @description Fetch email templates by location id
		 */
		get: operations['fetch-template']
		put?: never
		/**
		 * Create a new template
		 * @deprecated
		 * @description Create a new template
		 */
		post: operations['create-template']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/builder/{locationId}/{templateId}': {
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
		 * Delete a template
		 * @deprecated
		 * @description Delete a template
		 */
		delete: operations['delete-template']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/builder/{templateId}': {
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
		 * Update a template with settings
		 * @deprecated
		 * @description Update a template with settings
		 */
		patch: operations['patch-template']
		trace?: never
	}
	'/emails/builder/data': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Update a template
		 * @deprecated
		 * @description Update a template
		 */
		post: operations['update-template']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/campaigns/bulk-actions': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Bulk Action Campaigns
		 * @deprecated
		 * @description Get list of bulk action campaigns for a location
		 */
		get: operations['fetch-bulk-action-campaigns']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/campaigns/workflows': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Workflow Campaigns
		 * @deprecated
		 * @description Get list of workflow campaigns for a location
		 */
		get: operations['fetch-workflow-campaigns']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/public/v2/locations/{locationId}/campaigns/{campaignId}': {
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
		 * Delete Campaign
		 * @deprecated
		 * @description Delete a campaign
		 */
		delete: operations['delete-campaign-v2']
		options?: never
		head?: never
		/**
		 * Update Email Campaign
		 * @deprecated
		 * @description Update an email campaign draft
		 */
		patch: operations['update-email-campaign-v2']
		trace?: never
	}
	'/emails/public/v2/locations/{locationId}/campaigns/{campaignId}/schedule': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Schedule Campaign
		 * @deprecated
		 * @description Schedule or start an email campaign. The campaign must be in draft, cancelled, or paused status.
		 */
		post: operations['schedule-campaign-v2']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/public/v2/locations/{locationId}/campaigns/bulk-actions': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List Bulk Action Campaigns
		 * @deprecated
		 * @description Get list of bulk action campaigns for a location
		 */
		get: operations['list-bulk-action-campaigns-v2']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/public/v2/locations/{locationId}/campaigns/bulk-actions/{campaignId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Bulk Action Campaign by ID
		 * @deprecated
		 * @description Get a single bulk action campaign by its ID
		 */
		get: operations['get-bulk-action-campaign-v2']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/public/v2/locations/{locationId}/campaigns/email-campaign': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create Email Campaign
		 * @deprecated
		 * @description Create a new email campaign
		 */
		post: operations['create-email-campaign-v2']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/public/v2/locations/{locationId}/campaigns/emails': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List Email Campaigns
		 * @deprecated
		 * @description Get list of email campaigns for a location
		 */
		get: operations['list-email-campaigns-v2']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/public/v2/locations/{locationId}/campaigns/emails/{campaignId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Email Campaign by ID
		 * @deprecated
		 * @description Get a single email campaign by its ID
		 */
		get: operations['get-email-campaign-v2']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/public/v2/locations/{locationId}/campaigns/stats/{source}/{sourceId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Campaign Statistics
		 * @deprecated
		 * @description Get statistics for email campaigns, workflows, or bulk actions
		 */
		get: operations['get-campaign-stats-under-campaigns-v2']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/public/v2/locations/{locationId}/campaigns/workflows': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List Workflow Campaigns
		 * @deprecated
		 * @description Get list of workflow campaigns for a location
		 */
		get: operations['list-workflow-campaigns-v2']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/public/v2/locations/{locationId}/campaigns/workflows/{campaignId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Workflow Campaign by ID
		 * @deprecated
		 * @description Get a single workflow campaign by its ID
		 */
		get: operations['get-workflow-campaign-v2']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/public/v2/locations/{locationId}/templates': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List templates
		 * @deprecated
		 * @description Get list of templates by location
		 */
		get: operations['list-email-templates-v2']
		put?: never
		/**
		 * Create an email template
		 * @deprecated
		 * @description Create a new email template
		 */
		post: operations['create-email-template-v2']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/public/v2/locations/{locationId}/templates/{templateId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Email Template by ID
		 * @deprecated
		 * @description Get a single email template by its ID
		 */
		get: operations['get-email-template-v2']
		put?: never
		post?: never
		/**
		 * Delete a template
		 * @deprecated
		 * @description Delete a template
		 */
		delete: operations['delete-email-template-v2']
		options?: never
		head?: never
		/**
		 * Update an email template
		 * @deprecated
		 * @description Update email template
		 */
		patch: operations['update-email-template-v2']
		trace?: never
	}
	'/emails/public/v2/locations/{locationId}/templates/folders': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create a template folder
		 * @deprecated
		 * @description Create a new template folder
		 */
		post: operations['create-template-folder-v2']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/public/v2/locations/{locationId}/templates/import': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Import an email template
		 * @deprecated
		 * @description Import a template from a provider URL
		 */
		post: operations['import-email-template-v2']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/schedule': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Campaigns
		 * @deprecated
		 * @description Get Campaigns
		 */
		get: operations['fetch-campaigns']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/emails/stats/location/{locationId}/{source}/{sourceId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Campaign Statistics
		 * @deprecated
		 * @description Get statistics for email campaigns, workflows, or bulk actions
		 */
		get: operations['get-campaign-stats']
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
		AudienceConditionDto: {
			/**
			 * @description Operator joining this row to the previous one
			 * @example and
			 * @enum {string}
			 */
			join?: 'and' | 'or'
			/**
			 * @description What this row matches on
			 * @example tag
			 * @enum {string}
			 */
			kind?: 'contact' | 'tag' | 'smart_list' | 'segment'
			/**
			 * @description `is-not`. Unsupported for smart lists.
			 * @example false
			 */
			negate?: boolean
			/**
			 * @description Contact ids, tag ids, smart list ids, or one segment type
			 * @example [
			 *       "6YMlGPn0LHi5OmJaXdLB"
			 *     ]
			 */
			values?: string[]
		}
		BadRequestDTO: {
			/** @example Bad Request */
			message?: string
			/** @example 400 */
			statusCode?: number
		}
		BuilderAttributePublicV2Dto: {
			/**
			 * @description Attribute default value
			 * @example 10px
			 */
			default?: Record<string, never>
			/**
			 * @description Attribute name
			 * @example padding
			 */
			name: string
			/**
			 * @description Attribute unit
			 * @example px
			 */
			unit?: string
		}
		BuilderCustomFlagsPublicV2Dto: {
			/**
			 * @description Layout ID
			 * @example hero-layout
			 */
			layoutId?: Record<string, never>
			/**
			 * @description Social element rendering type
			 * @enum {string}
			 */
			socialElementType?: 'icon' | 'icon-text' | 'text'
			/**
			 * @description Theme name
			 * @example clean
			 */
			theme?: string
		}
		BuilderEditorContentPublicV2Dto: {
			/**
			 * @description Attributes map keyed by element ID. Every node in `elements` needs an entry.
			 * @example {
			 *       "mj-section-1": {
			 *         "tagName": "mj-section",
			 *         "attributes": [
			 *           {
			 *             "name": "enable-padding",
			 *             "default": true
			 *           },
			 *           {
			 *             "name": "padding-top",
			 *             "default": 20,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-right",
			 *             "default": 20,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-bottom",
			 *             "default": 20,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-left",
			 *             "default": 20,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "background-color",
			 *             "default": "#fdf6ec"
			 *           },
			 *           {
			 *             "name": "background-url",
			 *             "default": ""
			 *           },
			 *           {
			 *             "name": "background-size",
			 *             "default": "auto"
			 *           },
			 *           {
			 *             "name": "background-repeat",
			 *             "default": "repeat"
			 *           },
			 *           {
			 *             "name": "full-width",
			 *             "default": false
			 *           },
			 *           {
			 *             "name": "text-align",
			 *             "default": "center"
			 *           },
			 *           {
			 *             "name": "border-radius",
			 *             "default": 0,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "border-width",
			 *             "default": 0,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "border-color",
			 *             "default": ""
			 *           }
			 *         ]
			 *       },
			 *       "mj-column-1": {
			 *         "tagName": "mj-column",
			 *         "attributes": [
			 *           {
			 *             "name": "enable-padding",
			 *             "default": true
			 *           },
			 *           {
			 *             "name": "padding-top",
			 *             "default": 0,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-right",
			 *             "default": 0,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-bottom",
			 *             "default": 0,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-left",
			 *             "default": 0,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "is-unstacked",
			 *             "default": false
			 *           }
			 *         ]
			 *       },
			 *       "mj-image-1": {
			 *         "tagName": "mj-image",
			 *         "attributes": [
			 *           {
			 *             "name": "enable-padding",
			 *             "default": true
			 *           },
			 *           {
			 *             "name": "padding-top",
			 *             "default": 10,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-right",
			 *             "default": 20,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-bottom",
			 *             "default": 10,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-left",
			 *             "default": 20,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "src",
			 *             "default": "https://example.com/banner.png"
			 *           },
			 *           {
			 *             "name": "alt",
			 *             "default": "Holiday sale banner"
			 *           },
			 *           {
			 *             "name": "href",
			 *             "default": ""
			 *           },
			 *           {
			 *             "name": "width",
			 *             "default": null,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "height",
			 *             "default": null,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "align",
			 *             "default": "center"
			 *           },
			 *           {
			 *             "name": "border-radius",
			 *             "default": 0,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "container-background-color",
			 *             "default": ""
			 *           }
			 *         ]
			 *       },
			 *       "mj-text-1": {
			 *         "tagName": "mj-text",
			 *         "content": "<h1><span style=\"font-family: 'Playfair Display', georgia, palatino, serif; font-size: 32px\">Welcome</span></h1><p>Hello {{contact.first_name}}, thanks for subscribing!</p>",
			 *         "attributes": [
			 *           {
			 *             "name": "enable-padding",
			 *             "default": true
			 *           },
			 *           {
			 *             "name": "padding-top",
			 *             "default": 12,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-right",
			 *             "default": 24,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-bottom",
			 *             "default": 12,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-left",
			 *             "default": 24,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "font-family",
			 *             "default": "arial, helvetica, sans-serif"
			 *           },
			 *           {
			 *             "name": "font-size",
			 *             "default": 16,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "line-height",
			 *             "default": 1.5
			 *           },
			 *           {
			 *             "name": "container-background-color",
			 *             "default": ""
			 *           }
			 *         ]
			 *       },
			 *       "mj-button-1": {
			 *         "tagName": "mj-button",
			 *         "content": "Shop now",
			 *         "attributes": [
			 *           {
			 *             "name": "enable-padding",
			 *             "default": true
			 *           },
			 *           {
			 *             "name": "padding-top",
			 *             "default": 10,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-right",
			 *             "default": 20,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-bottom",
			 *             "default": 10,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "padding-left",
			 *             "default": 20,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "background-color",
			 *             "default": "#188bf6"
			 *           },
			 *           {
			 *             "name": "color",
			 *             "default": "#ffffff"
			 *           },
			 *           {
			 *             "name": "font-family",
			 *             "default": "Ubuntu, Helvetica, Arial, sans-serif"
			 *           },
			 *           {
			 *             "name": "font-size",
			 *             "default": 14,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "align",
			 *             "default": "center"
			 *           },
			 *           {
			 *             "name": "border-radius",
			 *             "default": 6,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "border-width",
			 *             "default": 0,
			 *             "unit": "px"
			 *           },
			 *           {
			 *             "name": "border-color",
			 *             "default": "#188bf6"
			 *           },
			 *           {
			 *             "name": "redirectAction",
			 *             "default": "url"
			 *           },
			 *           {
			 *             "name": "url",
			 *             "default": "https://example.com"
			 *           },
			 *           {
			 *             "name": "href",
			 *             "default": "https://example.com"
			 *           }
			 *         ]
			 *       }
			 *     }
			 */
			attrs?: {
				[key: string]: components['schemas']['BuilderNodeAttrsPublicV2Dto']
			}
			/**
			 * @description Layout tree: `mj-section` > `mj-column` > leaf elements. Design-editor (`builder`) JSON. `elements` is the layout tree: `mj-section` > `mj-column` > leaf elements. Every node has a unique `id` and a `tagName`. `attrs` is a flat map keyed by node `id` (one entry for every node in the tree, sections and columns included): `{ tagName, content, attributes: [{ name, default, unit? }] }`. `content` holds the text/HTML of leaf elements such as `mj-text` and `mj-button`. Each attribute is `{ name, default, unit? }`: `default` is the value, and sizes are a number plus `unit` (`px` or `%`), e.g. `{ name: "font-size", default: 16, unit: "px" }`. Padding is split into `padding-top`, `padding-right`, `padding-bottom` and `padding-left` with `enable-padding` set to `true`; the `padding` shorthand and inline `style` are not read by the editor. Send the full attribute set below for every element, changing only the values you need. When an element is selected in the editor, every listed attribute missing from the JSON is written in with the default shown here, so a partial list changes the design (background, padding, font) on first click. Text and image backgrounds use `container-background-color`; section and button backgrounds use `background-color`. Element attributes and the editor defaults: `mj-section`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, background-color=#ffffff, background-url="", background-size=auto, background-repeat=repeat, full-width=false, text-align=center, border-radius=0px, border-width=0px, border-color="". `mj-column`: enable-padding=true, padding-top=0px, padding-right=0px, padding-bottom=0px, padding-left=0px, is-unstacked=false. `mj-text`: enable-padding=true, padding-top=12px, padding-right=24px, padding-bottom=12px, padding-left=24px, font-family=arial, helvetica, sans-serif, font-size=14px, line-height=1.5, container-background-color="". `mj-image`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, src=https://..., alt="", href="", width=null, height=null, align=center, border-radius=0px, container-background-color="". `mj-button`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, background-color=#00a4bd, color=#ffffff, font-family=Ubuntu, Helvetica, Arial, sans-serif, font-size=14px, align=center, border-radius=6px, border-width=0px, border-color=#00a4bd, redirectAction=url, url="". `mj-divider`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, border-width=2px, border-color=#99acc2, border-style=solid, width=100%, align=center. `mj-spacer`: height=20px, container-background-color="". Buttons are `mj-button` elements (text in `content`, colors and link in `attributes`). `mj-text` content is edited as rich text and keeps only paragraphs, headings `<h1>`-`<h6>`, `text-align`, `<span style>` font/size/color, `<strong>`, `<em>`, `<u>`, `<s>`, links `<a href>`, lists and `<br>`; other markup (a link styled as a button with background or padding, tables, `<div>`, block styles) renders in the email but the editor drops it on edit, so the canvas shows something different from what is sent. Images: `mj-image` needs `src` set to a public https URL of the image (upload a file first with the Medias API and use its URL); without `src` the editor shows a placeholder. Set `alt` for accessibility and `href` to make the image a link. Leave `width` and `height` as `null` for the natural size (capped to the column) or set a number with `unit: "px"`; never omit them or send `""`. `templateSettings` holds template-wide theme settings as lists of `{ name, default, unit? }` grouped by `body` (width, background-color, body-color, border, background image), `button`, `divider`, `text` (fonts, line-height, link styles) and `header` (`customCss`). To keep the current theme, send back the `templateSettings` that Get returned. Text fonts: inside `mj-text` content set `font-family`, `font-size` and `color` on a `<span style="...">` around the text (e.g. `<h1><span style="font-family: georgia, palatino, serif; font-size: 32px">Title</span></h1>`); the editor toolbar reads fonts only from these spans, so styles on `<h1>`/`<p>` themselves show as the default font and size. Use one of these exact `font-family` values: `arial, helvetica, sans-serif`, `helvetica, arial, sans-serif`, `verdana, geneva, sans-serif`, `georgia, palatino, serif`, `'times new roman', times, serif`, `'trebuchet ms', geneva, sans-serif`, `'arial black', sans-serif`, `'andale mono', monospace`, `Ubuntu, Helvetica, Arial, sans-serif`. Google fonts: use `'Font Name', <fallback from the list above>` (quotes only when the name has a space) and list every Google font used in `templateSettings.text` as `{ name: "custom-fonts", default: "Font One;Font Two" }`; fonts not listed there are not loaded and fall back. Brand-board fonts: use `'Brand Font Name', <fallback>` and list their brand font ids in `{ name: "brand-custom-fonts", default: "id1;id2" }`. Keep both entries when sending back `templateSettings`. Supported leaf tags: `mj-text`, `mj-image`, `mj-logo`, `mj-button`, `mj-divider`, `mj-spacer`, `mj-social`, `mj-video`, `mj-raw`, `mj-footer`, `mj-accordion`, `mj-carousel`, `mj-countdown-timer`, `mj-form`, `mj-product`, `mj-shopping-cart`, `mj-review-link`, `mj-rss-header`, `mj-rss-item`, `mj-preview-url`. For tags not listed above, copy an existing element of that tag from a Get response. Buttons link through `redirectAction` (`url`, `mail`, `telephone`, `sms`, `skype`, `other`, `file`) plus the attribute it names, e.g. `{ name: "redirectAction", default: "url" }` with `{ name: "url", default: "https://..." }`; `href` alone renders no link. Nodes without an `attrs` entry are skipped when rendering. Merge fields are Handlebars: `{{contact.first_name}}`, a fallback is `{{default contact.first_name "there"}}`, a condition is `{{#if contact.city}}...{{/if}}`. Liquid filters such as `{{contact.first_name | default: "there"}}` are not supported and block the send.
			 * @example [
			 *       {
			 *         "id": "mj-section-1",
			 *         "tagName": "mj-section",
			 *         "children": [
			 *           {
			 *             "id": "mj-column-1",
			 *             "tagName": "mj-column",
			 *             "children": [
			 *               {
			 *                 "id": "mj-image-1",
			 *                 "tagName": "mj-image"
			 *               },
			 *               {
			 *                 "id": "mj-text-1",
			 *                 "tagName": "mj-text"
			 *               },
			 *               {
			 *                 "id": "mj-button-1",
			 *                 "tagName": "mj-button"
			 *               }
			 *             ]
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			elements?: components['schemas']['BuilderElementNodePublicV2Dto'][]
			/**
			 * @description Template-wide theme settings keyed by group: `body`, `button`, `divider`, `text`, `header`. Each group is a list of `{ name, default, unit? }`.
			 * @example {
			 *       "body": [
			 *         {
			 *           "name": "width",
			 *           "default": 600,
			 *           "unit": "px"
			 *         },
			 *         {
			 *           "name": "background-color",
			 *           "default": "#EAF0F6"
			 *         },
			 *         {
			 *           "name": "body-color",
			 *           "default": "#ffffff"
			 *         }
			 *       ],
			 *       "button": [
			 *         {
			 *           "name": "background-color",
			 *           "default": "#2196F3"
			 *         },
			 *         {
			 *           "name": "border-radius",
			 *           "default": "10",
			 *           "unit": "px"
			 *         },
			 *         {
			 *           "name": "font-family",
			 *           "default": "arial, helvetica, sans-serif"
			 *         },
			 *         {
			 *           "name": "font-size",
			 *           "default": 16,
			 *           "unit": "px"
			 *         },
			 *         {
			 *           "name": "color",
			 *           "default": "#ffffff"
			 *         }
			 *       ],
			 *       "divider": [
			 *         {
			 *           "name": "border-width",
			 *           "default": 2,
			 *           "unit": "px"
			 *         },
			 *         {
			 *           "name": "border-color",
			 *           "default": "#FED7E2"
			 *         },
			 *         {
			 *           "name": "border-style",
			 *           "default": "solid"
			 *         }
			 *       ],
			 *       "text": [
			 *         {
			 *           "name": "font-family-paragraph",
			 *           "default": "arial, helvetica, sans-serif"
			 *         },
			 *         {
			 *           "name": "line-height",
			 *           "default": 1.25
			 *         },
			 *         {
			 *           "name": "text-link-color",
			 *           "default": "#00a4bd"
			 *         },
			 *         {
			 *           "name": "custom-fonts",
			 *           "default": "Playfair Display"
			 *         },
			 *         {
			 *           "name": "brand-custom-fonts",
			 *           "default": ""
			 *         }
			 *       ],
			 *       "header": [
			 *         {
			 *           "name": "customCss",
			 *           "default": "<style> /* custom styles *\/ </style>"
			 *         }
			 *       ]
			 *     }
			 */
			templateSettings?: {
				[key: string]: components['schemas']['BuilderAttributePublicV2Dto'][]
			}
		}
		BuilderElementNodePublicV2Dto: {
			/**
			 * @description Child elements, each with the same shape: `{ id, tagName, children? }`
			 * @example [
			 *       {
			 *         "id": "mj-column-1",
			 *         "tagName": "mj-column"
			 *       }
			 *     ]
			 */
			children?: Record<string, never>[]
			/**
			 * @description Element ID
			 * @example mj-text-123
			 */
			id: string
			/**
			 * @description Tag name
			 * @example mj-text
			 */
			tagName: string
		}
		BuilderNodeAttrsPublicV2Dto: {
			/** @description Element attributes */
			attributes: components['schemas']['BuilderAttributePublicV2Dto'][]
			/**
			 * @description Element content
			 * @example Hello world
			 */
			content?: string
			/** @description Custom flags */
			customFlags?: components['schemas']['BuilderCustomFlagsPublicV2Dto']
			/**
			 * @description Tag name: `mj-section`, `mj-column` or a leaf tag (mj-text, mj-image, mj-logo, mj-button, mj-divider, mj-spacer, mj-social, mj-video, mj-raw, mj-footer, mj-accordion, mj-carousel, mj-countdown-timer, mj-form, mj-product, mj-shopping-cart, mj-review-link, mj-rss-header, mj-rss-item, mj-preview-url)
			 * @example mj-text
			 */
			tagName: string
		}
		BuilderUpdateSuccessfulDTO: {
			/**
			 * @description ok
			 * @example true
			 */
			ok?: string
			/**
			 * @description preview url
			 * @example https://example.com
			 */
			previewUrl?: string
			/**
			 * @description template data download url
			 * @example https://example.com
			 */
			templateDownloadUrl?: string
			/**
			 * @description trace id
			 * @example 0c52e980-41f6-4be7-8c4b-32332ss
			 */
			traceId?: string
			/**
			 * @description version id of the saved template
			 * @example 507f1f77bcf86cd799439011
			 */
			versionId?: string
		}
		BulkActionCampaignDto: {
			/**
			 * @description Processing completion timestamp
			 * @example 2025-07-24T11:55:48.000Z
			 */
			completedAt?: string
			/**
			 * @description Created at timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			createdAt: string
			/**
			 * @description User who created the campaign
			 * @example John Doe
			 */
			createdBy: string
			/**
			 * @description Whether the campaign is deleted
			 * @example false
			 */
			deleted: boolean
			/** @description Email metadata */
			emailMetadata?: components['schemas']['BulkActionCampaignEmailDetailsDto']
			/**
			 * @description Campaign ID
			 * @example OI72xYec4Mho6VBykTvj
			 */
			id: string
			/**
			 * @description Campaign name
			 * @example Test Mail
			 */
			name: string
			/**
			 * @description Schedule type (NOW or SCHEDULED)
			 * @example NOW
			 */
			scheduleType: string
			/**
			 * @description Campaign status
			 * @example complete
			 * @enum {string}
			 */
			status:
				| 'processing'
				| 'scheduled'
				| 'paused'
				| 'complete'
				| 'cancelled'
			/**
			 * @description Last updated timestamp
			 * @example 2026-02-09T04:49:12.322Z
			 */
			updatedAt: string
		}
		BulkActionCampaignEmailDetailsDto: {
			/**
			 * @description Sender (name and email)
			 * @example John Doe <john@example.com>
			 */
			from?: string
			/**
			 * @description Sender name
			 * @example John Doe
			 */
			name?: string
			/**
			 * @description Email subject line
			 * @example Welcome to our platform
			 */
			subject?: string
			/**
			 * @description Email template ID
			 * @example 6790aeb53c8d1288f555f92b
			 */
			templateId?: string
		}
		BulkActionCampaignPublicV2Dto: {
			/**
			 * @description Processing completion timestamp
			 * @example 2025-07-24T11:55:48.000Z
			 */
			completedAt?: string
			/**
			 * @description Created at timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			createdAt: string
			/**
			 * @description Whether the campaign is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Email metadata
			 * @example {
			 *       "subject": "Welcome to our platform",
			 *       "from": "John Doe <john@example.com>",
			 *       "templateId": "6790aeb53c8d1288f555f92b"
			 *     }
			 */
			emailMetadata?: components['schemas']['BulkActionCampaignEmailDetailsDto']
			/**
			 * @description Campaign ID
			 * @example OI72xYec4Mho6VBykTvj
			 */
			id: string
			/**
			 * @description Campaign name
			 * @example Test Mail
			 */
			name?: string
			/**
			 * @description Schedule type (NOW, SCHEDULED, or DRIP)
			 * @example SCHEDULED
			 * @enum {string}
			 */
			scheduleType?: 'NOW' | 'SCHEDULED' | 'DRIP'
			/**
			 * @description Source of the campaign
			 * @example email-marketing
			 */
			source?: string
			/**
			 * @description Source ID of the campaign
			 * @example 115b9030-907c-474c-90a5-2debd838a024
			 */
			sourceId?: string
			/**
			 * @description Campaign status
			 * @example complete
			 * @enum {string}
			 */
			status:
				| 'processing'
				| 'scheduled'
				| 'paused'
				| 'complete'
				| 'cancelled'
			/**
			 * @description Last updated timestamp
			 * @example 2026-02-09T04:49:12.322Z
			 */
			updatedAt: string
		}
		CreateBuilderDto: {
			/**
			 * @default 2
			 * @enum {string}
			 */
			builderVersion: '1' | '2'
			/** @example test@abc.com */
			fromEmail?: string
			/** @example Name of sender */
			fromName?: string
			/** @enum {string} */
			importProvider:
				| 'mailchimp'
				| 'active_campaign'
				| 'kajabi'
				| 'other'
				| 'import_with_email_ai'
			/** @example https://tplshare.com/fhYJ3Mi */
			importURL?: string
			/** @example false */
			isPlainText?: boolean
			/**
			 * @description BCP-47 locale for localized default template content. Any tag is accepted and normalized server-side; unknown tags fall back to en.
			 * @example en
			 */
			language?: string
			/** @example ve9EPM428h8vShlRW1KT */
			locationId: string
			/** @example Template1 */
			name?: string
			/** @example zYy3YOUuHxgomU1uYJty */
			parentId?: string
			/** @example preview text */
			previewText?: string
			/** @example Email Subject */
			subjectLine?: string
			/** @example  */
			templateDataUrl?: string
			/** @example template_library */
			templateSource?: string
			/** @example template title */
			title?: string
			/** @enum {string} */
			type:
				| 'html'
				| 'folder'
				| 'import'
				| 'builder'
				| 'blank'
				| 'ai_template'
				| 'vibe-editor'
			/** @example zYy3YOUuHxgomU1uYJty */
			updatedBy?: string
			/**
			 * @description Whether the template was created with Email AI
			 * @example true
			 */
			usedEmailAI?: boolean
		}
		CreateBuilderSuccesfulResponseDto: {
			/**
			 * @description template id
			 * @example 66e811229245fc098765590
			 */
			redirect: string
			/**
			 * @description trace id
			 * @example 0c52e980-41f6-4be7-8c4b-e2c5a13dc3c2
			 */
			traceId: string
		}
		CreateEmailCampaignPublicV2BodyDto: {
			/**
			 * @description Optional initial editor content to persist immediately after campaign creation: an HTML or plain-text string for `html`/`text`, or design-editor JSON for `builder`. Design-editor (`builder`) JSON. `elements` is the layout tree: `mj-section` > `mj-column` > leaf elements. Every node has a unique `id` and a `tagName`. `attrs` is a flat map keyed by node `id` (one entry for every node in the tree, sections and columns included): `{ tagName, content, attributes: [{ name, default, unit? }] }`. `content` holds the text/HTML of leaf elements such as `mj-text` and `mj-button`. Each attribute is `{ name, default, unit? }`: `default` is the value, and sizes are a number plus `unit` (`px` or `%`), e.g. `{ name: "font-size", default: 16, unit: "px" }`. Padding is split into `padding-top`, `padding-right`, `padding-bottom` and `padding-left` with `enable-padding` set to `true`; the `padding` shorthand and inline `style` are not read by the editor. Send the full attribute set below for every element, changing only the values you need. When an element is selected in the editor, every listed attribute missing from the JSON is written in with the default shown here, so a partial list changes the design (background, padding, font) on first click. Text and image backgrounds use `container-background-color`; section and button backgrounds use `background-color`. Element attributes and the editor defaults: `mj-section`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, background-color=#ffffff, background-url="", background-size=auto, background-repeat=repeat, full-width=false, text-align=center, border-radius=0px, border-width=0px, border-color="". `mj-column`: enable-padding=true, padding-top=0px, padding-right=0px, padding-bottom=0px, padding-left=0px, is-unstacked=false. `mj-text`: enable-padding=true, padding-top=12px, padding-right=24px, padding-bottom=12px, padding-left=24px, font-family=arial, helvetica, sans-serif, font-size=14px, line-height=1.5, container-background-color="". `mj-image`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, src=https://..., alt="", href="", width=null, height=null, align=center, border-radius=0px, container-background-color="". `mj-button`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, background-color=#00a4bd, color=#ffffff, font-family=Ubuntu, Helvetica, Arial, sans-serif, font-size=14px, align=center, border-radius=6px, border-width=0px, border-color=#00a4bd, redirectAction=url, url="". `mj-divider`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, border-width=2px, border-color=#99acc2, border-style=solid, width=100%, align=center. `mj-spacer`: height=20px, container-background-color="". Buttons are `mj-button` elements (text in `content`, colors and link in `attributes`). `mj-text` content is edited as rich text and keeps only paragraphs, headings `<h1>`-`<h6>`, `text-align`, `<span style>` font/size/color, `<strong>`, `<em>`, `<u>`, `<s>`, links `<a href>`, lists and `<br>`; other markup (a link styled as a button with background or padding, tables, `<div>`, block styles) renders in the email but the editor drops it on edit, so the canvas shows something different from what is sent. Images: `mj-image` needs `src` set to a public https URL of the image (upload a file first with the Medias API and use its URL); without `src` the editor shows a placeholder. Set `alt` for accessibility and `href` to make the image a link. Leave `width` and `height` as `null` for the natural size (capped to the column) or set a number with `unit: "px"`; never omit them or send `""`. `templateSettings` holds template-wide theme settings as lists of `{ name, default, unit? }` grouped by `body` (width, background-color, body-color, border, background image), `button`, `divider`, `text` (fonts, line-height, link styles) and `header` (`customCss`). To keep the current theme, send back the `templateSettings` that Get returned. Text fonts: inside `mj-text` content set `font-family`, `font-size` and `color` on a `<span style="...">` around the text (e.g. `<h1><span style="font-family: georgia, palatino, serif; font-size: 32px">Title</span></h1>`); the editor toolbar reads fonts only from these spans, so styles on `<h1>`/`<p>` themselves show as the default font and size. Use one of these exact `font-family` values: `arial, helvetica, sans-serif`, `helvetica, arial, sans-serif`, `verdana, geneva, sans-serif`, `georgia, palatino, serif`, `'times new roman', times, serif`, `'trebuchet ms', geneva, sans-serif`, `'arial black', sans-serif`, `'andale mono', monospace`, `Ubuntu, Helvetica, Arial, sans-serif`. Google fonts: use `'Font Name', <fallback from the list above>` (quotes only when the name has a space) and list every Google font used in `templateSettings.text` as `{ name: "custom-fonts", default: "Font One;Font Two" }`; fonts not listed there are not loaded and fall back. Brand-board fonts: use `'Brand Font Name', <fallback>` and list their brand font ids in `{ name: "brand-custom-fonts", default: "id1;id2" }`. Keep both entries when sending back `templateSettings`. Supported leaf tags: `mj-text`, `mj-image`, `mj-logo`, `mj-button`, `mj-divider`, `mj-spacer`, `mj-social`, `mj-video`, `mj-raw`, `mj-footer`, `mj-accordion`, `mj-carousel`, `mj-countdown-timer`, `mj-form`, `mj-product`, `mj-shopping-cart`, `mj-review-link`, `mj-rss-header`, `mj-rss-item`, `mj-preview-url`. For tags not listed above, copy an existing element of that tag from a Get response. Buttons link through `redirectAction` (`url`, `mail`, `telephone`, `sms`, `skype`, `other`, `file`) plus the attribute it names, e.g. `{ name: "redirectAction", default: "url" }` with `{ name: "url", default: "https://..." }`; `href` alone renders no link. Nodes without an `attrs` entry are skipped when rendering. Merge fields are Handlebars: `{{contact.first_name}}`, a fallback is `{{default contact.first_name "there"}}`, a condition is `{{#if contact.city}}...{{/if}}`. Liquid filters such as `{{contact.first_name | default: "there"}}` are not supported and block the send.
			 * @example <html><body>Hello World</body></html>
			 */
			editorContent?:
				| string
				| components['schemas']['BuilderEditorContentPublicV2Dto']
			/**
			 * @description Editor type for the campaign content. `html` = code editor (raw HTML string), `text` = plain-text email (string), `builder` = design (drag-and-drop) editor (JSON, see BuilderEditorContentPublicV2Dto). Merge fields are Handlebars: `{{contact.first_name}}`, a fallback is `{{default contact.first_name "there"}}`, a condition is `{{#if contact.city}}...{{/if}}`. Liquid filters such as `{{contact.first_name | default: "there"}}` are not supported and block the send. Send editorType alone (optionally with templateId) to create a blank or from-template campaign.
			 * @example html
			 * @enum {string}
			 */
			editorType: 'html' | 'builder' | 'text'
			/**
			 * @description Campaign name
			 * @example Untitled campaign name
			 */
			name: string
			/**
			 * @description Parent folder ID
			 * @example 67f15c2ae99226d5bcccb8f0
			 */
			parentFolderId?: string
			/**
			 * @description Existing template ID to create the campaign from. Omit this field to create a blank campaign.
			 * @example 507f1f77bcf86cd799439011
			 */
			templateId?: string
			/**
			 * @description Timezone for the campaign
			 * @example Asia/Kolkata
			 */
			timeZone: string
			/**
			 * @description ID of the user performing this action
			 * @example 507f1f77bcf86cd799439099
			 */
			userId: string
			/**
			 * @description Name of the user performing this action
			 * @example John Doe
			 */
			userName?: string
		}
		CreateEmailCampaignPublicV2ResponseDto: {
			/**
			 * @description Campaign category
			 * @example email-campaign
			 */
			campaignCategory?: string
			/**
			 * @description Campaign type
			 * @example bulk-email
			 */
			campaignType?: string
			/**
			 * @description Created at timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			createdAt: string
			/**
			 * @description Whether the campaign is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description URL of the rendered campaign HTML after this write. Issue a GET against it to see the result; a new URL is issued on every content save.
			 * @example https://firebasestorage.googleapis.com/v0/b/bucket/o/index.html?alt=media&token=abc
			 */
			editorContentUrl?: string
			/**
			 * @description Campaign ID
			 * @example 67f15c2ae99226d5bcccb8f3
			 */
			id: string
			/**
			 * @description Campaign name
			 * @example February Newsletter
			 */
			name?: string
			/**
			 * @description Source of the campaign
			 * @example email-campaign
			 */
			source?: string
			/**
			 * @description Source ID of the campaign
			 * @example bulkRequest_abc123
			 */
			sourceId?: string
			/**
			 * @description Campaign status. Status lifecycle: `draft` (created, editable) → Schedule Campaign → `scheduled` (waiting for `sendAt` or the next batch) → `processing` (sending) → `sent`. RSS campaigns have no `scheduled` state: while active, including between feed checks, they report `processing` or the status of their latest send. `failed` = sending errored. Pause Email Campaign: `scheduled`/`processing` → `paused`; Resume Email Campaign: `paused` → `processing`. Cancel Email Campaign: `scheduled`/`processing`/`paused` → `cancelled`. `draft`, `paused` and `cancelled` campaigns can be (re)scheduled with Schedule Campaign. `archived` = archived campaign (any underlying status).
			 * @example sent
			 * @enum {string}
			 */
			status?:
				| 'all'
				| 'sent'
				| 'failed'
				| 'archived'
				| 'draft'
				| 'processing'
				| 'scheduled'
				| 'cancelled'
				| 'paused'
			/**
			 * @description Trace ID of request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
			/**
			 * @description Last updated timestamp
			 * @example 2026-02-09T04:49:12.322Z
			 */
			updatedAt: string
			/**
			 * @description AB test variation identifiers (available only for AB test campaigns)
			 * @example [
			 *       {
			 *         "sourceId": "9MhVcU7dTdLI7XOU1Vdt",
			 *         "isWinner": true
			 *       }
			 *     ]
			 */
			variations?: components['schemas']['EmailCampaignVariationPublicV2Dto'][]
		}
		CreateTemplateFolderPublicV2BodyDto: {
			/**
			 * @description Folder name
			 * @example Spring Campaigns
			 */
			name: string
			/**
			 * @description ID of the user performing this action
			 * @example 507f1f77bcf86cd799439011
			 */
			userId?: string
		}
		CreateTemplateFolderPublicV2ResponseDto: {
			/**
			 * @description Created timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			createdAt?: string
			/**
			 * @description Folder ID
			 * @example 67f15c2ae99226d5bcccb8f3
			 */
			id: string
			/**
			 * @description Folder name
			 * @example Spring Campaigns
			 */
			name: string
			/**
			 * @description Trace ID of request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
			/**
			 * @description Updated timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			updatedAt?: string
		}
		CreateTemplatePublicV2BodyDto: {
			/**
			 * @description Optional initial editor content: an HTML or plain-text string for `html`/`text`, or design-editor JSON for `builder`. Design-editor (`builder`) JSON. `elements` is the layout tree: `mj-section` > `mj-column` > leaf elements. Every node has a unique `id` and a `tagName`. `attrs` is a flat map keyed by node `id` (one entry for every node in the tree, sections and columns included): `{ tagName, content, attributes: [{ name, default, unit? }] }`. `content` holds the text/HTML of leaf elements such as `mj-text` and `mj-button`. Each attribute is `{ name, default, unit? }`: `default` is the value, and sizes are a number plus `unit` (`px` or `%`), e.g. `{ name: "font-size", default: 16, unit: "px" }`. Padding is split into `padding-top`, `padding-right`, `padding-bottom` and `padding-left` with `enable-padding` set to `true`; the `padding` shorthand and inline `style` are not read by the editor. Send the full attribute set below for every element, changing only the values you need. When an element is selected in the editor, every listed attribute missing from the JSON is written in with the default shown here, so a partial list changes the design (background, padding, font) on first click. Text and image backgrounds use `container-background-color`; section and button backgrounds use `background-color`. Element attributes and the editor defaults: `mj-section`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, background-color=#ffffff, background-url="", background-size=auto, background-repeat=repeat, full-width=false, text-align=center, border-radius=0px, border-width=0px, border-color="". `mj-column`: enable-padding=true, padding-top=0px, padding-right=0px, padding-bottom=0px, padding-left=0px, is-unstacked=false. `mj-text`: enable-padding=true, padding-top=12px, padding-right=24px, padding-bottom=12px, padding-left=24px, font-family=arial, helvetica, sans-serif, font-size=14px, line-height=1.5, container-background-color="". `mj-image`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, src=https://..., alt="", href="", width=null, height=null, align=center, border-radius=0px, container-background-color="". `mj-button`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, background-color=#00a4bd, color=#ffffff, font-family=Ubuntu, Helvetica, Arial, sans-serif, font-size=14px, align=center, border-radius=6px, border-width=0px, border-color=#00a4bd, redirectAction=url, url="". `mj-divider`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, border-width=2px, border-color=#99acc2, border-style=solid, width=100%, align=center. `mj-spacer`: height=20px, container-background-color="". Buttons are `mj-button` elements (text in `content`, colors and link in `attributes`). `mj-text` content is edited as rich text and keeps only paragraphs, headings `<h1>`-`<h6>`, `text-align`, `<span style>` font/size/color, `<strong>`, `<em>`, `<u>`, `<s>`, links `<a href>`, lists and `<br>`; other markup (a link styled as a button with background or padding, tables, `<div>`, block styles) renders in the email but the editor drops it on edit, so the canvas shows something different from what is sent. Images: `mj-image` needs `src` set to a public https URL of the image (upload a file first with the Medias API and use its URL); without `src` the editor shows a placeholder. Set `alt` for accessibility and `href` to make the image a link. Leave `width` and `height` as `null` for the natural size (capped to the column) or set a number with `unit: "px"`; never omit them or send `""`. `templateSettings` holds template-wide theme settings as lists of `{ name, default, unit? }` grouped by `body` (width, background-color, body-color, border, background image), `button`, `divider`, `text` (fonts, line-height, link styles) and `header` (`customCss`). To keep the current theme, send back the `templateSettings` that Get returned. Text fonts: inside `mj-text` content set `font-family`, `font-size` and `color` on a `<span style="...">` around the text (e.g. `<h1><span style="font-family: georgia, palatino, serif; font-size: 32px">Title</span></h1>`); the editor toolbar reads fonts only from these spans, so styles on `<h1>`/`<p>` themselves show as the default font and size. Use one of these exact `font-family` values: `arial, helvetica, sans-serif`, `helvetica, arial, sans-serif`, `verdana, geneva, sans-serif`, `georgia, palatino, serif`, `'times new roman', times, serif`, `'trebuchet ms', geneva, sans-serif`, `'arial black', sans-serif`, `'andale mono', monospace`, `Ubuntu, Helvetica, Arial, sans-serif`. Google fonts: use `'Font Name', <fallback from the list above>` (quotes only when the name has a space) and list every Google font used in `templateSettings.text` as `{ name: "custom-fonts", default: "Font One;Font Two" }`; fonts not listed there are not loaded and fall back. Brand-board fonts: use `'Brand Font Name', <fallback>` and list their brand font ids in `{ name: "brand-custom-fonts", default: "id1;id2" }`. Keep both entries when sending back `templateSettings`. Supported leaf tags: `mj-text`, `mj-image`, `mj-logo`, `mj-button`, `mj-divider`, `mj-spacer`, `mj-social`, `mj-video`, `mj-raw`, `mj-footer`, `mj-accordion`, `mj-carousel`, `mj-countdown-timer`, `mj-form`, `mj-product`, `mj-shopping-cart`, `mj-review-link`, `mj-rss-header`, `mj-rss-item`, `mj-preview-url`. For tags not listed above, copy an existing element of that tag from a Get response. Buttons link through `redirectAction` (`url`, `mail`, `telephone`, `sms`, `skype`, `other`, `file`) plus the attribute it names, e.g. `{ name: "redirectAction", default: "url" }` with `{ name: "url", default: "https://..." }`; `href` alone renders no link. Nodes without an `attrs` entry are skipped when rendering. Merge fields are Handlebars: `{{contact.first_name}}`, a fallback is `{{default contact.first_name "there"}}`, a condition is `{{#if contact.city}}...{{/if}}`. Liquid filters such as `{{contact.first_name | default: "there"}}` are not supported and block the send.
			 * @example <html><body>Hello World</body></html>
			 */
			editorContent?:
				| string
				| components['schemas']['BuilderEditorContentPublicV2Dto']
			/**
			 * @description Editor type for the new template. `html` = code editor (raw HTML string), `text` = plain-text email (string), `builder` = design (drag-and-drop) editor (JSON, see BuilderEditorContentPublicV2Dto). Merge fields are Handlebars: `{{contact.first_name}}`, a fallback is `{{default contact.first_name "there"}}`, a condition is `{{#if contact.city}}...{{/if}}`. Liquid filters such as `{{contact.first_name | default: "there"}}` are not supported and block the send. Send editorType alone to create a blank template.
			 * @example html
			 * @enum {string}
			 */
			editorType: 'html' | 'builder' | 'text'
			/**
			 * @description Sender email address
			 * @example john@example.com
			 */
			fromEmail?: string
			/**
			 * @description Sender name
			 * @example John Doe
			 */
			fromName?: string
			/**
			 * @description Template name
			 * @example Newsletter Template
			 */
			name: string
			/**
			 * @description Parent folder ID
			 * @example 67f15c2ae99226d5bcccb8f0
			 */
			parentFolderId?: string
			/**
			 * @description Preview text
			 * @example Email preview text
			 */
			previewText?: string
			/**
			 * @description Email subject line
			 * @example Welcome to our newsletter
			 */
			subjectLine?: string
			/**
			 * @description ID of the user performing this action
			 * @example 507f1f77bcf86cd799439011
			 */
			userId?: string
		}
		CreateTemplatePublicV2ResponseDto: {
			/**
			 * @description Created timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			createdAt?: string
			/**
			 * @description Editor type. `html` = code editor (raw HTML string), `text` = plain-text email (string), `builder` = design (drag-and-drop) editor (JSON, see BuilderEditorContentPublicV2Dto). Merge fields are Handlebars: `{{contact.first_name}}`, a fallback is `{{default contact.first_name "there"}}`, a condition is `{{#if contact.city}}...{{/if}}`. Liquid filters such as `{{contact.first_name | default: "there"}}` are not supported and block the send.
			 * @example html
			 * @enum {string}
			 */
			editorType: 'html' | 'builder' | 'text'
			/**
			 * @description Sender email address
			 * @example john@example.com
			 */
			fromEmail?: string
			/**
			 * @description Sender name
			 * @example John Doe
			 */
			fromName?: string
			/**
			 * @description Template ID
			 * @example 507f1f77bcf86cd799439011
			 */
			id: string
			/**
			 * @description Whether template is plain text
			 * @example false
			 */
			isPlainText: boolean
			/**
			 * @description Template name
			 * @example Newsletter Template
			 */
			name: string
			/**
			 * @description Parent folder ID
			 * @example 67f15c2ae99226d5bcccb8f0
			 */
			parentFolderId?: string
			/**
			 * @description Preview text
			 * @example Email preview text
			 */
			previewText?: string
			/**
			 * @description Preview URL
			 * @example https://example.com/preview/template123
			 */
			previewUrl?: string
			/**
			 * @description Email subject line
			 * @example Welcome to our newsletter
			 */
			subjectLine?: string
			/**
			 * @description Trace ID of request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
			/**
			 * @description Updated timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			updatedAt?: string
		}
		DeleteBuilderSuccesfulResponseDto: {
			/**
			 * @description ok
			 * @example true
			 */
			ok?: string
			/**
			 * @description trace id
			 * @example 0c52e980-41f6-4be7-8c4b-32332ss
			 */
			traceId?: string
		}
		DeleteCampaignPublicV2ResponseDto: {
			/**
			 * @description Whether the campaign was deleted successfully
			 * @example true
			 */
			deleted: boolean
			/**
			 * @description Trace ID of the request
			 * @example 0c52e980-41f6-4be7-8c4b-32332ss
			 */
			traceId?: string
		}
		DeleteTemplatePublicV2ResponseDto: {
			/**
			 * @description Whether the template was deleted successfully
			 * @example true
			 */
			deleted: boolean
			/**
			 * @description Trace ID of the request
			 * @example 0c52e980-41f6-4be7-8c4b-32332ss
			 */
			traceId?: string
		}
		EmailCampaignAbVersionPublicV3Dto: {
			/**
			 * @description Document holding this version’s content (email-content tests). Pass it as `abTestConfig.variations[variationIndex].documentId` in Schedule Campaign.
			 * @example 67f15c2ae99226d5bcccb8f6
			 */
			documentId?: string
			/**
			 * @description This version’s subject (subject-line tests)
			 * @example Last chance: 25% off
			 */
			subject?: string
			/**
			 * @description Version position: 1 = version B, 2 = version C, ...
			 * @example 1
			 */
			variationIndex: number
			/**
			 * @description Version letter
			 * @example B
			 */
			version: string
		}
		EmailCampaignPublicV2Dto: {
			/**
			 * @description Campaign category
			 * @example email-campaign
			 */
			campaignCategory?: string
			/**
			 * @description Campaign type
			 * @example bulk-email
			 */
			campaignType?: string
			/**
			 * @description Created at timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			createdAt: string
			/**
			 * @description Whether the campaign is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Campaign ID
			 * @example 67f15c2ae99226d5bcccb8f3
			 */
			id: string
			/**
			 * @description Campaign name
			 * @example February Newsletter
			 */
			name?: string
			/**
			 * @description Source of the campaign
			 * @example email-campaign
			 */
			source?: string
			/**
			 * @description Source ID of the campaign
			 * @example bulkRequest_abc123
			 */
			sourceId?: string
			/**
			 * @description Campaign status. Status lifecycle: `draft` (created, editable) → Schedule Campaign → `scheduled` (waiting for `sendAt` or the next batch) → `processing` (sending) → `sent`. RSS campaigns have no `scheduled` state: while active, including between feed checks, they report `processing` or the status of their latest send. `failed` = sending errored. Pause Email Campaign: `scheduled`/`processing` → `paused`; Resume Email Campaign: `paused` → `processing`. Cancel Email Campaign: `scheduled`/`processing`/`paused` → `cancelled`. `draft`, `paused` and `cancelled` campaigns can be (re)scheduled with Schedule Campaign. `archived` = archived campaign (any underlying status).
			 * @example sent
			 * @enum {string}
			 */
			status?:
				| 'all'
				| 'sent'
				| 'failed'
				| 'archived'
				| 'draft'
				| 'processing'
				| 'scheduled'
				| 'cancelled'
				| 'paused'
			/**
			 * @description Last updated timestamp
			 * @example 2026-02-09T04:49:12.322Z
			 */
			updatedAt: string
			/**
			 * @description AB test variation identifiers (available only for AB test campaigns)
			 * @example [
			 *       {
			 *         "sourceId": "9MhVcU7dTdLI7XOU1Vdt",
			 *         "isWinner": true
			 *       }
			 *     ]
			 */
			variations?: components['schemas']['EmailCampaignVariationPublicV2Dto'][]
		}
		EmailCampaignVariationPublicV2Dto: {
			/**
			 * @description Whether this is the winning variation
			 * @example true
			 */
			isWinner: boolean
			/**
			 * @description Variation source ID for stats lookup
			 * @example 9MhVcU7dTdLI7XOU1Vdt
			 */
			sourceId: string
		}
		EmailStatsNumbersDto: {
			/**
			 * @description Links clicked
			 * @example 120
			 */
			clicked: number
			/**
			 * @description Spam complaints
			 * @example 2
			 */
			complained: number
			/**
			 * @description Emails delivered
			 * @example 1000
			 */
			delivered: number
			/**
			 * @description Failed emails
			 * @example 5
			 */
			failed: number
			/**
			 * @description Emails opened
			 * @example 450
			 */
			opened: number
			/**
			 * @description Hard bounces
			 * @example 15
			 */
			permanentFail: number
			/**
			 * @description Rejected emails
			 * @example 10
			 */
			rejected: number
			/**
			 * @description Replies received
			 * @example 25
			 */
			replied: number
			/**
			 * @description Soft bounces
			 * @example 3
			 */
			temporaryFail: number
			/**
			 * @description Unsubscribes
			 * @example 5
			 */
			unsubscribed: number
		}
		EmailStatsNumbersPublicV2Dto: {
			/**
			 * @description Emails accepted by the mail server
			 * @example 5
			 */
			accepted: number
			/**
			 * @description Bounce rate as percentage of sent
			 * @example 1.76
			 */
			bounceRate: number
			/**
			 * @description Links clicked
			 * @example 120
			 */
			clicked: number
			/**
			 * @description Click rate as percentage of delivered
			 * @example 12
			 */
			clickRate: number
			/**
			 * @description Spam complaints
			 * @example 2
			 */
			complained: number
			/**
			 * @description Complaint rate as percentage of delivered
			 * @example 0.2
			 */
			complaintRate: number
			/**
			 * @description Emails delivered to inbox
			 * @example 1000
			 */
			delivered: number
			/**
			 * @description Failed emails
			 * @example 5
			 */
			failed: number
			/**
			 * @description Emails opened
			 * @example 450
			 */
			opened: number
			/**
			 * @description Open rate as percentage of delivered
			 * @example 45
			 */
			openRate: number
			/**
			 * @description Hard bounces
			 * @example 15
			 */
			permanentFail: number
			/**
			 * @description Rejected emails
			 * @example 10
			 */
			rejected: number
			/**
			 * @description Replies received
			 * @example 25
			 */
			replied: number
			/**
			 * @description Reply rate as percentage of delivered
			 * @example 2.5
			 */
			replyRate: number
			/**
			 * @description Total emails sent (delivered + accepted + bounced)
			 * @example 1020
			 */
			sent: number
			/**
			 * @description Soft bounces
			 * @example 3
			 */
			temporaryFail: number
			/**
			 * @description Unsubscribes
			 * @example 5
			 */
			unsubscribed: number
			/**
			 * @description Unsubscribe rate as percentage of delivered
			 * @example 0.5
			 */
			unsubscribeRate: number
		}
		FetchBuilderSuccesfulResponseDto: {
			/**
			 * @description date added
			 * @example 2024-11-12T12:34:36.070Z
			 */
			dateAdded?: string
			/**
			 * @description Snapshots dependency map (opt-in via `includeDependentAssets=true`). Canonical-asset-type-key -> referenced identifiers. Omitted when the template references nothing.
			 * @example {
			 *       "custom_values": [
			 *         "my_value"
			 *       ],
			 *       "custom_fields": [
			 *         "contact.custom_field"
			 *       ]
			 *     }
			 */
			dependentAssets?: Record<string, never>
			/**
			 * @description id
			 * @example 67334b231f2fad724062f52b5
			 */
			id?: string
			/**
			 * @description plain text based template
			 * @example false
			 */
			isPlainText?: boolean
			/**
			 * @description last updated
			 * @example 2024-11-12T12:34:36.070Z
			 */
			lastUpdated?: string
			/**
			 * @description template name
			 * @example New Template
			 */
			name?: string
			/**
			 * @description preview url
			 * @example https://example.com
			 */
			previewUrl?: string
			/**
			 * @description type
			 * @example builder
			 */
			templateType?: string
			/**
			 * @description updated by
			 * @example John Doe
			 */
			updatedBy?: string
			/**
			 * @description version
			 * @example 1
			 */
			version?: string
		}
		GetBulkActionCampaignPublicV2ResponseDto: {
			/**
			 * @description Processing completion timestamp
			 * @example 2025-07-24T11:55:48.000Z
			 */
			completedAt?: string
			/**
			 * @description Created at timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			createdAt: string
			/**
			 * @description Whether the campaign is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description URL to fetch the rendered campaign content as HTML. Issue a GET against this URL to retrieve the body.
			 * @example https://storage.googleapis.com/email-templates/abc123.html
			 */
			editorContentUrl?: string
			/**
			 * @description Editor type for this campaign
			 * @example html
			 * @enum {string}
			 */
			editorType?: 'html' | 'builder' | 'text'
			/**
			 * @description Sender email address
			 * @example john@example.com
			 */
			fromEmail?: string
			/**
			 * @description Sender name
			 * @example John Doe
			 */
			fromName?: string
			/**
			 * @description Campaign ID
			 * @example OI72xYec4Mho6VBykTvj
			 */
			id: string
			/**
			 * @description Whether the campaign uses plain text
			 * @example false
			 */
			isPlainText?: boolean
			/**
			 * @description Campaign name
			 * @example Test Mail
			 */
			name?: string
			/**
			 * @description Preview text
			 * @example Check out our latest updates
			 */
			previewText?: string
			/**
			 * @description Reply-to email address
			 * @example reply@example.com
			 */
			replyToAddress?: string
			/**
			 * @description Schedule type (NOW, SCHEDULED, or DRIP)
			 * @example SCHEDULED
			 * @enum {string}
			 */
			scheduleType?: 'NOW' | 'SCHEDULED' | 'DRIP'
			/**
			 * @description Source of the campaign
			 * @example email-marketing
			 */
			source?: string
			/**
			 * @description Source ID of the campaign
			 * @example 115b9030-907c-474c-90a5-2debd838a024
			 */
			sourceId?: string
			/**
			 * @description Campaign status
			 * @example complete
			 * @enum {string}
			 */
			status:
				| 'processing'
				| 'scheduled'
				| 'paused'
				| 'complete'
				| 'cancelled'
			/**
			 * @description Email subject line
			 * @example Welcome to our newsletter
			 */
			subject?: string
			/**
			 * @description Trace ID of the request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
			/**
			 * @description Last updated timestamp
			 * @example 2026-02-09T04:49:12.322Z
			 */
			updatedAt: string
		}
		GetBulkActionCampaignsResponseDto: {
			/** @description List of bulk action campaigns */
			campaigns: components['schemas']['BulkActionCampaignDto'][]
			/**
			 * @description Total count of bulk action campaigns
			 * @example 25
			 */
			total: number
		}
		GetCampaignStatsPublicV2ResponseDto: {
			/**
			 * @description Location ID
			 * @example abc123
			 */
			locationId: string
			/**
			 * @description Source type
			 * @example email-campaigns
			 * @enum {string}
			 */
			source: 'email-campaigns' | 'workflow-campaigns' | 'bulk-actions'
			/**
			 * @description Source ID
			 * @example campaign123
			 */
			sourceId: string
			/**
			 * @description Email performance metrics
			 * @example {
			 *       "sent": 1020,
			 *       "accepted": 5,
			 *       "delivered": 1000,
			 *       "opened": 450,
			 *       "clicked": 120,
			 *       "unsubscribed": 5,
			 *       "complained": 2,
			 *       "permanentFail": 15,
			 *       "temporaryFail": 3,
			 *       "rejected": 10,
			 *       "failed": 5,
			 *       "replied": 25,
			 *       "openRate": 45,
			 *       "clickRate": 12,
			 *       "unsubscribeRate": 0.5,
			 *       "complaintRate": 0.2,
			 *       "bounceRate": 1.76,
			 *       "replyRate": 2.5
			 *     }
			 */
			stats: components['schemas']['EmailStatsNumbersPublicV2Dto']
			/**
			 * @description Workflow action ID
			 * @example step001
			 */
			subSourceId?: string
			/**
			 * @description Trace ID of the request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
		}
		GetCampaignStatsResponseDto: {
			/**
			 * @description Location ID
			 * @example abc123
			 */
			locationId: string
			/**
			 * @description Source type
			 * @example email-campaigns
			 * @enum {string}
			 */
			source: 'email-campaigns' | 'workflow-campaigns' | 'bulk-actions'
			/**
			 * @description Source ID
			 * @example campaign123
			 */
			sourceId: string
			/** @description Email performance metrics */
			stats: components['schemas']['EmailStatsNumbersDto']
			/**
			 * @description Workflow action ID
			 * @example step001
			 */
			subSourceId?: string
		}
		GetEmailCampaignPublicV2ResponseDto: {
			/**
			 * @description A/B versions after version A (the campaign itself), made with Upsert A/B Variation. Present before the test is scheduled; omitted when the campaign has none.
			 * @example [
			 *       {
			 *         "variationIndex": 1,
			 *         "version": "B",
			 *         "documentId": "67f15c2ae99226d5bcccb8f6"
			 *       }
			 *     ]
			 */
			abVersions?: components['schemas']['EmailCampaignAbVersionPublicV3Dto'][]
			/**
			 * @description Campaign category
			 * @example normal
			 */
			campaignCategory?: string
			/**
			 * @description Campaign delivery type
			 * @example bulk-email
			 */
			campaignType?: string
			/**
			 * @description Created at timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			createdAt: string
			/**
			 * @description Whether the campaign is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Returned as `true` with `includeContent=true` when the latest version was saved in the new design editor (DnD 2.0, block format). `editorContent` is then omitted: this API reads and writes only the classic design-editor JSON, and the stored classic version is older. A builder update through this API replaces the DnD 2.0 design.
			 * @example true
			 */
			designEditorV2?: boolean
			/** @description Current editor content, returned only when `includeContent=true`. A string (HTML or plain text) when editorType is `html` or `text`; the design-editor JSON (`elements`, `attrs`, `templateSettings`) when editorType is `builder`. Same shape the Update endpoint accepts, so it can be edited and sent back. */
			editorContent?:
				| string
				| components['schemas']['BuilderEditorContentPublicV2Dto']
			/**
			 * @description URL to fetch the rendered campaign content as HTML. Issue a GET against this URL to retrieve the body.
			 * @example https://storage.googleapis.com/email-templates/abc123.html
			 */
			editorContentUrl?: string
			/**
			 * @description Original editor type the campaign was created with
			 * @example html
			 * @enum {string}
			 */
			editorType?: 'html' | 'builder' | 'text'
			/**
			 * @description Sender email address
			 * @example john@example.com
			 */
			fromEmail?: string
			/**
			 * @description Sender name
			 * @example John Doe
			 */
			fromName?: string
			/**
			 * @description Campaign ID
			 * @example 67f15c2ae99226d5bcccb8f3
			 */
			id: string
			/**
			 * @description Whether the campaign uses plain text
			 * @example false
			 */
			isPlainText?: boolean
			/**
			 * @description Campaign name
			 * @example February Newsletter
			 */
			name?: string
			/**
			 * @description Preview text
			 * @example Check out our latest updates
			 */
			previewText?: string
			/**
			 * @description Reply-to email address
			 * @example reply@example.com
			 */
			replyToAddress?: string
			/**
			 * @description Source of the campaign
			 * @example email-campaign
			 */
			source?: string
			/**
			 * @description Source ID of the campaign
			 * @example bulkRequest_abc123
			 */
			sourceId?: string
			/**
			 * @description Campaign status
			 * @example sent
			 * @enum {string}
			 */
			status?:
				| 'all'
				| 'sent'
				| 'failed'
				| 'archived'
				| 'draft'
				| 'processing'
				| 'scheduled'
				| 'cancelled'
				| 'paused'
			/**
			 * @description Email subject line
			 * @example Welcome to our newsletter
			 */
			subject?: string
			/**
			 * @description Trace ID of the request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
			/**
			 * @description Last updated timestamp
			 * @example 2026-02-09T04:49:12.322Z
			 */
			updatedAt: string
			/**
			 * @description AB test variation identifiers (available only for AB test campaigns)
			 * @example [
			 *       {
			 *         "sourceId": "9MhVcU7dTdLI7XOU1Vdt",
			 *         "isWinner": true
			 *       }
			 *     ]
			 */
			variations?: components['schemas']['EmailCampaignVariationPublicV2Dto'][]
		}
		GetTemplatePublicV2ResponseDto: {
			/**
			 * @description Created timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			createdAt?: string
			/**
			 * @description Whether the template is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Returned as `true` with `includeContent=true` when the latest version was saved in the new design editor (DnD 2.0, block format). `editorContent` is then omitted: this API reads and writes only the classic design-editor JSON, and the stored classic version is older. A builder update through this API replaces the DnD 2.0 design.
			 * @example true
			 */
			designEditorV2?: boolean
			/** @description Current editor content, returned only when `includeContent=true`. A string (HTML or plain text) when editorType is `html` or `text`; the design-editor JSON (`elements`, `attrs`, `templateSettings`) when editorType is `builder`. Same shape the Update endpoint accepts, so it can be edited and sent back. */
			editorContent?:
				| string
				| components['schemas']['BuilderEditorContentPublicV2Dto']
			/**
			 * @description URL to fetch the rendered template content as HTML. Issue a GET against this URL to retrieve the body.
			 * @example https://storage.googleapis.com/email-templates/abc123.html
			 */
			editorContentUrl?: string
			/**
			 * @description Editor type
			 * @example html
			 * @enum {string}
			 */
			editorType: 'html' | 'builder' | 'text'
			/**
			 * @description Sender email address
			 * @example john@example.com
			 */
			fromEmail?: string
			/**
			 * @description Sender name
			 * @example John Doe
			 */
			fromName?: string
			/**
			 * @description Template ID
			 * @example 507f1f77bcf86cd799439011
			 */
			id: string
			/**
			 * @description Whether template is plain text
			 * @example false
			 */
			isPlainText: boolean
			/**
			 * @description Template name
			 * @example Newsletter Template
			 */
			name: string
			/**
			 * @description Parent folder ID
			 * @example 67f15c2ae99226d5bcccb8f0
			 */
			parentFolderId?: string
			/**
			 * @description Preview text
			 * @example Email preview text
			 */
			previewText?: string
			/**
			 * @description Email subject line
			 * @example Welcome to our newsletter
			 */
			subject?: string
			/**
			 * @description Trace ID of request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
			/**
			 * @description Updated timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			updatedAt?: string
		}
		GetWorkflowCampaignPublicV2ResponseDto: {
			/**
			 * @description Created at timestamp
			 * @example 2025-12-12T08:24:46.700Z
			 */
			createdAt: string
			/**
			 * @description Whether the campaign is deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Campaign ID
			 * @example 693bd14ea6b50a8df0180e9a
			 */
			id: string
			/**
			 * @description Campaign name
			 * @example sorting workflow
			 */
			name?: string
			/**
			 * @description Source of the campaign
			 * @example workflow
			 */
			source?: string
			/**
			 * @description Source ID of the campaign
			 * @example 115b9030-907c-474c-90a5-2debd838a024
			 */
			sourceId?: string
			/**
			 * @description Campaign status
			 * @example published
			 * @enum {string}
			 */
			status?: 'published' | 'draft'
			/**
			 * @description Sub-sources (email-sending steps) within this workflow. Each entry's `id` can be passed as the `subSourceId` query parameter to the campaign stats endpoint to retrieve per-step stats.
			 * @example [
			 *       {
			 *         "id": "a3f1c0e2-6d4b-4f3a-9c1e-7b2d8f5a4c01",
			 *         "name": "Send welcome email",
			 *         "subject": "Welcome to our newsletter",
			 *         "fromName": "John Doe",
			 *         "fromEmail": "john@example.com",
			 *         "previewText": "Check out our latest updates",
			 *         "editorType": "html",
			 *         "isPlainText": false,
			 *         "editorContentUrl": "https://storage.googleapis.com/email-templates/abc123.html",
			 *         "createdAt": "2025-12-12T08:24:46.700Z",
			 *         "updatedAt": "2026-01-23T05:58:48.453Z"
			 *       },
			 *       {
			 *         "id": "b7d9e4f1-2a0c-4f8e-bf2a-5e1d3c9b6a02",
			 *         "name": "Follow-up after 3 days",
			 *         "subject": "Quick follow-up",
			 *         "fromName": "John Doe",
			 *         "fromEmail": "john@example.com",
			 *         "editorType": "builder",
			 *         "isPlainText": false,
			 *         "createdAt": "2025-12-13T10:15:22.300Z",
			 *         "updatedAt": "2026-01-20T09:42:11.100Z"
			 *       }
			 *     ]
			 */
			subSources?: components['schemas']['WorkflowCampaignSubSourcePublicV2Dto'][]
			/**
			 * @description Trace ID of the request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
			/**
			 * @description Updated at timestamp
			 * @example 2026-01-23T05:58:48.453Z
			 */
			updatedAt: string
		}
		GetWorkflowCampaignsPublicResponseDto: {
			/** @description List of workflow campaigns */
			campaigns: components['schemas']['WorkflowCampaignPublicDto'][]
			/**
			 * @description Total count of campaigns
			 * @example 50
			 */
			total: number
		}
		IBuilderJsonMapper: {
			/** @description Object mapping element IDs to their attributes and styles */
			attrs: Record<string, never>
			/** @description Array of VNode elements representing the email structure */
			elements: string[]
			/** @description Template-level settings and configuration */
			templateSettings: components['schemas']['TemplateSettings']
		}
		ImportTemplatePublicV2BodyDto: {
			/**
			 * @description Import provider (URL-based providers only)
			 * @example mailchimp
			 * @enum {string}
			 */
			importProvider: 'mailchimp' | 'active_campaign'
			/**
			 * @description Public import URL
			 * @example https://templates.example.com/public/template-123
			 */
			importUrl: string
			/**
			 * @description Template name
			 * @example Imported Template
			 */
			name?: string
			/**
			 * @description Parent folder ID
			 * @example 67f15c2ae99226d5bcccb8f0
			 */
			parentFolderId?: string
			/**
			 * @description ID of the user performing this action
			 * @example 507f1f77bcf86cd799439011
			 */
			userId?: string
		}
		ImportTemplatePublicV2ResponseDto: {
			/**
			 * @description Created timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			createdAt?: string
			/**
			 * @description Editor type. `html` = code editor (raw HTML string), `text` = plain-text email (string), `builder` = design (drag-and-drop) editor (JSON, see BuilderEditorContentPublicV2Dto). Merge fields are Handlebars: `{{contact.first_name}}`, a fallback is `{{default contact.first_name "there"}}`, a condition is `{{#if contact.city}}...{{/if}}`. Liquid filters such as `{{contact.first_name | default: "there"}}` are not supported and block the send.
			 * @example html
			 * @enum {string}
			 */
			editorType: 'html' | 'builder' | 'text'
			/**
			 * @description Sender email address
			 * @example john@example.com
			 */
			fromEmail?: string
			/**
			 * @description Sender name
			 * @example John Doe
			 */
			fromName?: string
			/**
			 * @description Template ID
			 * @example 507f1f77bcf86cd799439011
			 */
			id: string
			/**
			 * @description Whether template is plain text
			 * @example false
			 */
			isPlainText: boolean
			/**
			 * @description Template name
			 * @example Newsletter Template
			 */
			name: string
			/**
			 * @description Parent folder ID
			 * @example 67f15c2ae99226d5bcccb8f0
			 */
			parentFolderId?: string
			/**
			 * @description Preview text
			 * @example Email preview text
			 */
			previewText?: string
			/**
			 * @description Preview URL
			 * @example https://example.com/preview/template123
			 */
			previewUrl?: string
			/**
			 * @description Email subject line
			 * @example Welcome to our newsletter
			 */
			subjectLine?: string
			/**
			 * @description Trace ID of request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
			/**
			 * @description Updated timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			updatedAt?: string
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
		ListBulkActionCampaignsPublicV2ResponseDto: {
			/**
			 * @description List of bulk action campaigns
			 * @example [
			 *       {
			 *         "id": "OI72xYec4Mho6VBykTvj",
			 *         "name": "Test Mail",
			 *         "status": "complete",
			 *         "deleted": false,
			 *         "createdAt": "2025-07-24T11:55:43.598Z",
			 *         "updatedAt": "2026-02-09T04:49:12.322Z"
			 *       }
			 *     ]
			 */
			campaigns: components['schemas']['BulkActionCampaignPublicV2Dto'][]
			/**
			 * @description Total count of bulk action campaigns
			 * @example 25
			 */
			total: number
			/**
			 * @description Trace ID of the request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
		}
		ListEmailCampaignsPublicV2ResponseDto: {
			/**
			 * @description List of email campaigns
			 * @example [
			 *       {
			 *         "id": "67f15c2ae99226d5bcccb8f3",
			 *         "name": "February Newsletter",
			 *         "status": "sent",
			 *         "deleted": false,
			 *         "createdAt": "2025-07-24T11:55:43.598Z",
			 *         "updatedAt": "2026-02-09T04:49:12.322Z"
			 *       }
			 *     ]
			 */
			campaigns: components['schemas']['EmailCampaignPublicV2Dto'][]
			/**
			 * @description Total count of email campaigns
			 * @example 25
			 */
			total: number
			/**
			 * @description Trace ID of the request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
		}
		ListTemplatesPublicV2ResponseDto: {
			/**
			 * @description List of template and folder resources
			 * @example [
			 *       {
			 *         "id": "67f15c2ae99226d5bcccb8f3",
			 *         "name": "February Newsletter",
			 *         "type": "template"
			 *       }
			 *     ]
			 */
			items: components['schemas']['TemplateListItemPublicV2Dto'][]
			/**
			 * @description Total count of templates and folders
			 * @example 25
			 */
			total: number
			/**
			 * @description Trace ID of the request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
		}
		ListWorkflowCampaignsPublicV2ResponseDto: {
			/**
			 * @description List of workflow campaigns
			 * @example [
			 *       {
			 *         "id": "693bd14ea6b50a8df0180e9a",
			 *         "name": "sorting workflow",
			 *         "status": "published",
			 *         "createdAt": "2025-12-12T08:24:46.700Z",
			 *         "updatedAt": "2026-01-23T05:58:48.453Z"
			 *       }
			 *     ]
			 */
			campaigns: components['schemas']['WorkflowCampaignPublicV2Dto'][]
			/**
			 * @description Total count of campaigns
			 * @example 50
			 */
			total: number
			/**
			 * @description Trace ID of the request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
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
		SaveBuilderDataDto: {
			/** @example {elements:[], attrs:{}, templateSettings:{}} */
			dnd: components['schemas']['IBuilderJsonMapper']
			/** @enum {string} */
			editorType: 'html' | 'builder'
			/** @example  */
			html: string
			/** @example false */
			isPlainText?: boolean
			/** @example ve9EPM428h8vShlRW1KT */
			locationId: string
			/** @example zYy3YOUuHxgomU1uYJty */
			previewText?: string
			/** @example zYy3YOUuHxgomU1uYJty */
			templateId: string
			/** @example zYy3YOUuHxgomU1uYJty */
			updatedBy: string
			/**
			 * @description Whether Email AI was used
			 * @example false
			 */
			usedEmailAI?: boolean
		}
		ScheduleCampaignABTestConfigPublicV2Dto: {
			/**
			 * @description Seconds to run the test before picking a winner
			 * @example 3600
			 */
			testDuration: number
			/**
			 * @description Percentage of the audience in the test group (0-100). Each version must get at least 10 contacts: floor(floor(audience × testSize / 100) / variationCount) must be 10 or more, or Schedule Campaign returns 400. Example: 27 contacts and 2 versions need testSize 75 or higher.
			 * @example 30
			 */
			testSize: number
			/**
			 * @description `subjectLine`: variations differ only by `subject`. `emailContent`: variations differ by content; create versions B, C, ... with Upsert A/B Variation first.
			 * @example subjectLine
			 * @enum {string}
			 */
			testType: 'emailContent' | 'subjectLine'
			/**
			 * @description Number of variations, including version A. Must match `variations.length`.
			 * @example 2
			 */
			variationCount: number
			/**
			 * @description One entry per variation; index 0 is version A (the campaign itself).
			 * @example [
			 *       {
			 *         "subject": "Subject A"
			 *       },
			 *       {
			 *         "subject": "Subject B"
			 *       }
			 *     ]
			 */
			variations: components['schemas']['ScheduleCampaignABTestVariationPublicV2Dto'][]
			/**
			 * @description How to pick the winner
			 * @example openRate
			 * @enum {string}
			 */
			winningCriteria: 'openRate' | 'clickRate'
		}
		ScheduleCampaignABTestVariationPublicV2Dto: {
			/**
			 * @description Variation document ID, for testType `emailContent` only. Index 0: omit (the campaign content is used). Index ≥ 1: the `documentId` returned by Upsert A/B Variation for that index. Never a template ID. When omitted, a variation already created with Upsert A/B Variation keeps its document; otherwise the campaign content is sent.
			 * @example 67f15c2ae99226d5bcccb8f9
			 */
			documentId?: string
			/**
			 * @description Subject line for this variation
			 * @example Subject A
			 */
			subject?: string
		}
		ScheduleCampaignBatchConfigPublicV2Dto: {
			/**
			 * @description Number of contacts to process per batch
			 * @example 100
			 */
			batchSize: number
			/**
			 * @description Delay between batches
			 * @example 2
			 */
			interval: number
			/**
			 * @description Unit for the interval
			 * @example hours
			 * @enum {string}
			 */
			intervalUnit: 'minutes' | 'hours' | 'days'
			/**
			 * @description Days to skip sending
			 * @example [
			 *       "Sat",
			 *       "Sun"
			 *     ]
			 */
			skipDays?: ('Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun')[]
			/**
			 * @description Latest time to send batches
			 * @example 05:00 PM
			 */
			windowEnd?: string
			/**
			 * @description Earliest time to send batches
			 * @example 09:00 AM
			 */
			windowStart?: string
		}
		ScheduleCampaignEmailMetaPublicV2Dto: {
			/**
			 * @description Attachment download URLs
			 * @example [
			 *       "https://example.com/file.pdf"
			 *     ]
			 */
			attachments?: string[]
			/**
			 * @description Sender email address
			 * @example john@example.com
			 */
			fromEmail: string
			/**
			 * @description Sender display name
			 * @example John Doe
			 */
			fromName: string
			/**
			 * @description Preview text shown in inbox after subject
			 * @example Check out our latest news
			 */
			previewText?: string
			/**
			 * @description Reply-to email address
			 * @example reply@example.com
			 */
			replyToAddress?: string
			/**
			 * @description Email subject line
			 * @example Our February Newsletter
			 */
			subject: string
		}
		ScheduleCampaignPublicV2BodyDto: {
			/**
			 * @description A/B test configuration. Can be combined with any scheduleType except rss.
			 * @example {
			 *       "testType": "subjectLine",
			 *       "testDuration": 3600,
			 *       "variationCount": 2,
			 *       "testSize": 30,
			 *       "winningCriteria": "openRate",
			 *       "variations": [
			 *         {
			 *           "subject": "Subject A"
			 *         },
			 *         {
			 *           "subject": "Subject B"
			 *         }
			 *       ]
			 *     }
			 */
			abTestConfig?: components['schemas']['ScheduleCampaignABTestConfigPublicV2Dto']
			/**
			 * @description Email subject, sender, and content metadata
			 * @example {
			 *       "subject": "Our February Newsletter",
			 *       "fromName": "John Doe",
			 *       "fromEmail": "john@example.com"
			 *     }
			 */
			emailMeta: components['schemas']['ScheduleCampaignEmailMetaPublicV2Dto']
			/**
			 * @description Who receives the email. Must provide either contactIds or filter.
			 * @example {
			 *       "type": "contact",
			 *       "contactIds": [
			 *         "contactId1",
			 *         "contactId2"
			 *       ]
			 *     }
			 */
			recipients: components['schemas']['ScheduleCampaignRecipientsPublicV2Dto']
			/**
			 * @description RSS feed configuration. Required when scheduleType is rss.
			 * @example {
			 *       "name": "Weekly Digest",
			 *       "rssFeedURL": "https://example.com/rss",
			 *       "repeatAfter": "every_day",
			 *       "repeatAfterTime": "09:00 AM"
			 *     }
			 */
			rssConfig?: components['schemas']['ScheduleCampaignRssConfigPublicV2Dto']
			/**
			 * @description Schedule configuration for immediate, scheduled, batch, and smart_send types. Required when scheduleType is not rss.
			 * @example {
			 *       "sendAt": "2026-04-01 09:00 AM"
			 *     }
			 */
			scheduleConfig?: components['schemas']['ScheduleCampaignScheduleConfigPublicV2Dto']
			/**
			 * @description `immediate` (send now), `scheduled` (at `sendAt`), `smart_send` (smart send from `sendAt`), `batch` (drip in batches from `sendAt`, needs `scheduleConfig.batch`), `rss` (recurring from an RSS feed, needs `rssConfig`).
			 * @example immediate
			 * @enum {string}
			 */
			scheduleType:
				| 'immediate'
				| 'scheduled'
				| 'batch'
				| 'rss'
				| 'smart_send'
			/**
			 * @description Days of the week to allow sending. Used for batch and RSS scheduleTypes.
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
			sendDays?: ('Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun')[]
			/**
			 * @description IANA timezone used to interpret `sendAt` and batch/RSS times
			 * @example America/New_York
			 */
			timeZone: string
			/**
			 * @description ID of the user performing this action
			 * @example 507f1f77bcf86cd799439099
			 */
			userId: string
			/**
			 * @description Name of the user performing this action
			 * @example John Doe
			 */
			userName?: string
		}
		ScheduleCampaignPublicV2ResponseDto: {
			/**
			 * @description Campaign ID
			 * @example 67f15c2ae99226d5bcccb8f3
			 */
			campaignId: string
			/**
			 * @description Source ID for fetching campaign statistics
			 * @example B67vyPIAfq3Bnk3FVioE
			 */
			sourceId: string | null
			/**
			 * @description Trace ID of the request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
		}
		ScheduleCampaignRecipientsPublicV2Dto: {
			/**
			 * @description Built segment rows, the Schedule page "Build segments" picker. Required when type is custom_segment.
			 * @example [
			 *       {
			 *         "kind": "tag",
			 *         "values": [
			 *           "6YMlGPn0LHi5OmJaXdLB"
			 *         ],
			 *         "negate": false
			 *       }
			 *     ]
			 */
			conditions?: components['schemas']['AudienceConditionDto'][]
			/**
			 * @description Contact IDs to send to. Required when type is contact. Every ID must be a contact in this location; if any is not, nothing is scheduled and the request returns 422. Review the number of contacts with the user before sending.
			 * @example [
			 *       "contactId1",
			 *       "contactId2"
			 *     ]
			 */
			contactIds?: string[]
			/**
			 * @description Freeze the contact list at schedule time — new matching contacts will not be added later
			 * @default true
			 * @example true
			 */
			freezeList: boolean
			/**
			 * @description Segment type for pre-built segments. Required when type is segment.
			 * @example engaged_last_7_days
			 * @enum {string}
			 */
			segment?:
				| 'engaged_last_7_days'
				| 'engaged_last_30_days'
				| 'engaged_last_60_days'
				| 'engaged_last_5_campaigns'
				| 'unengaged_last_5_campaigns'
			/**
			 * @description Smart list IDs (from List Audience Options, source smart_list). Required when type is smart_list; only the first is used.
			 * @example [
			 *       "smartListId1"
			 *     ]
			 */
			smartListIds?: string[]
			/**
			 * @description Tag IDs to filter recipients by. Required when type is tag.
			 * @example [
			 *       "tagId1",
			 *       "tagId2"
			 *     ]
			 */
			tagIds?: string[]
			/**
			 * @description Recipient selection type. smart_list, custom_segment and all resolve like the Schedule page; use Estimate Recipients first to confirm the size. all sends to every contact in the location.
			 * @example contact
			 * @enum {string}
			 */
			type:
				| 'contact'
				| 'tag'
				| 'segment'
				| 'smart_list'
				| 'custom_segment'
				| 'all'
		}
		ScheduleCampaignResendPublicV2Dto: {
			/**
			 * @description Enable resend to contacts who did not open
			 * @example false
			 */
			enabled?: boolean
			/**
			 * @description Override subject line for the resend email
			 * @example Did you miss this?
			 */
			subject?: string
			/**
			 * @description Hours to wait before resending. Required when enabled is true.
			 * @example 12
			 */
			waitHours?: number
		}
		ScheduleCampaignRssConfigPublicV2Dto: {
			/**
			 * @description Override first execution date/time
			 * @example 2026-04-01 10:00:00
			 */
			firstExecutionDate?: string
			/**
			 * @description RSS schedule name
			 * @example Weekly Digest
			 */
			name: string
			/**
			 * @description How often to check the feed
			 * @example every_day
			 * @enum {string}
			 */
			repeatAfter: 'every_day' | 'every_week' | 'every_month'
			/**
			 * @description Time of day to send, format `hh:mm A`, in the body `timeZone`
			 * @example 09:00 AM
			 */
			repeatAfterTime: string
			/**
			 * @description Max number of RSS items per email
			 * @example 10
			 */
			rssFeedLimit?: number
			/**
			 * @description RSS feed URL
			 * @example https://example.com/rss
			 */
			rssFeedURL: string
			/**
			 * @description Day of week. Use with repeatAfter `every_week`.
			 * @example Monday
			 * @enum {string}
			 */
			startAtDay?:
				| 'Monday'
				| 'Tuesday'
				| 'Wednesday'
				| 'Thursday'
				| 'Friday'
				| 'Saturday'
				| 'Sunday'
			/**
			 * @description Day of month (1-31). Use with repeatAfter `every_month`.
			 * @example 15
			 */
			startAtMonthDay?: string
		}
		ScheduleCampaignScheduleConfigPublicV2Dto: {
			/**
			 * @description Batch/drip configuration. Required when scheduleType is batch. Ignored otherwise, and not applied to A/B tests.
			 * @example {
			 *       "batchSize": 100,
			 *       "interval": 2,
			 *       "intervalUnit": "hours"
			 *     }
			 */
			batch?: components['schemas']['ScheduleCampaignBatchConfigPublicV2Dto']
			/**
			 * @description Email preference type ID for categorizing this campaign
			 * @example preference-type-id
			 */
			emailPreferenceId?: string
			/**
			 * @description Auto-resend to contacts who did not open
			 * @example {
			 *       "enabled": false
			 *     }
			 */
			resend?: components['schemas']['ScheduleCampaignResendPublicV2Dto']
			/**
			 * @description Date/time to send, format `YYYY-MM-DD hh:mm A` in the body `timeZone`. Required for scheduled, batch (first batch) and smart_send. Ignored for immediate.
			 * @example 2026-04-01 09:00 AM
			 */
			sendAt?: string
			/**
			 * @description Click and UTM tracking options
			 * @example {
			 *       "clickTracking": true,
			 *       "utmTracking": false
			 *     }
			 */
			tracking?: components['schemas']['ScheduleCampaignTrackingPublicV2Dto']
		}
		ScheduleCampaignTrackingPublicV2Dto: {
			/**
			 * @description Enable click tracking on links
			 * @example true
			 */
			clickTracking?: boolean
			/**
			 * @description Enable UTM parameters on links
			 * @example false
			 */
			utmTracking?: boolean
		}
		ScheduleDto: {
			__v: number
			_id: string
			archived: boolean
			bulkActionVersion: string
			campaignType: string
			child: string[]
			childCount: number
			createdAt: string
			deleted: boolean
			documentId: string
			downloadUrl: string
			enableResendToUnopened: boolean
			hasTracking: boolean
			hasUtmTracking: boolean
			id: string
			isPlainText: boolean
			locationId: string
			migrated: boolean
			/** @example Untitled new campaign */
			name: string
			parentId: string
			repeatAfter: string
			sendDays: string[]
			status: string
			templateDataDownloadUrl: string
			templateId: string
			templateType: string
			updatedAt: string
		}
		ScheduleFetchSuccessfulDTO: {
			/** @description The list of campaigns */
			schedules: components['schemas']['ScheduleDto'][]
			/** @description The total number of campaigns */
			total: string[]
			/** @description Trace Id */
			traceId: string
		}
		TemplateListItemPublicV2Dto: {
			/**
			 * @description Children count for folder resources
			 * @example 3
			 */
			childCount?: number
			/**
			 * @description Created timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			createdAt?: string
			/**
			 * @description Editor type for template resources
			 * @example builder
			 * @enum {string}
			 */
			editorType?: 'html' | 'builder' | 'text'
			/**
			 * @description Whether folder has child resources
			 * @example true
			 */
			hasChildren?: boolean
			/**
			 * @description Resource ID
			 * @example 67f15c2ae99226d5bcccb8f3
			 */
			id: string
			/**
			 * @description Whether template is plain text
			 * @example false
			 */
			isPlainText?: boolean
			/**
			 * @description Resource name
			 * @example February Newsletter
			 */
			name: string
			/**
			 * @description Parent folder ID
			 * @example 67f15c2ae99226d5bcccb8f0
			 */
			parentFolderId?: string
			/**
			 * @description Preview URL
			 * @example https://example.com/preview
			 */
			previewUrl?: string
			/**
			 * @description Resource type
			 * @example template
			 * @enum {string}
			 */
			type: 'template' | 'folder'
			/**
			 * @description Last updated timestamp
			 * @example 2026-02-09T04:49:12.322Z
			 */
			updatedAt?: string
		}
		TemplateSettings: Record<string, never>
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
		UpdateEmailCampaignPublicV2BodyDto: {
			/**
			 * @description Content writes must keep the email’s editor: sending `html`/`text` for a design-editor (`builder`) email, or `builder` for an HTML/text email, is refused with 409 (code 6017) so the design is not replaced by accident. Set `true` only to convert the email to the other editor on purpose. Switching between `html` and `text` is always allowed. Design JSON over an email last saved in Design Editor 2.0 is always refused (409, code 6018); edit it in the app, or convert it with `html` and `allowEditorTypeChange: true`.
			 * @default false
			 * @example false
			 */
			allowEditorTypeChange: boolean
			/**
			 * @description Editor content to update (A/B version A). Required only when updating campaign content, and must be provided together with editorType. An HTML or plain-text string for `html`/`text`, or design-editor JSON for `builder` (fetch the current JSON with Get Email Campaign `includeContent=true`). For versions B, C, ... use Upsert A/B Variation. Design-editor (`builder`) JSON. `elements` is the layout tree: `mj-section` > `mj-column` > leaf elements. Every node has a unique `id` and a `tagName`. `attrs` is a flat map keyed by node `id` (one entry for every node in the tree, sections and columns included): `{ tagName, content, attributes: [{ name, default, unit? }] }`. `content` holds the text/HTML of leaf elements such as `mj-text` and `mj-button`. Each attribute is `{ name, default, unit? }`: `default` is the value, and sizes are a number plus `unit` (`px` or `%`), e.g. `{ name: "font-size", default: 16, unit: "px" }`. Padding is split into `padding-top`, `padding-right`, `padding-bottom` and `padding-left` with `enable-padding` set to `true`; the `padding` shorthand and inline `style` are not read by the editor. Send the full attribute set below for every element, changing only the values you need. When an element is selected in the editor, every listed attribute missing from the JSON is written in with the default shown here, so a partial list changes the design (background, padding, font) on first click. Text and image backgrounds use `container-background-color`; section and button backgrounds use `background-color`. Element attributes and the editor defaults: `mj-section`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, background-color=#ffffff, background-url="", background-size=auto, background-repeat=repeat, full-width=false, text-align=center, border-radius=0px, border-width=0px, border-color="". `mj-column`: enable-padding=true, padding-top=0px, padding-right=0px, padding-bottom=0px, padding-left=0px, is-unstacked=false. `mj-text`: enable-padding=true, padding-top=12px, padding-right=24px, padding-bottom=12px, padding-left=24px, font-family=arial, helvetica, sans-serif, font-size=14px, line-height=1.5, container-background-color="". `mj-image`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, src=https://..., alt="", href="", width=null, height=null, align=center, border-radius=0px, container-background-color="". `mj-button`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, background-color=#00a4bd, color=#ffffff, font-family=Ubuntu, Helvetica, Arial, sans-serif, font-size=14px, align=center, border-radius=6px, border-width=0px, border-color=#00a4bd, redirectAction=url, url="". `mj-divider`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, border-width=2px, border-color=#99acc2, border-style=solid, width=100%, align=center. `mj-spacer`: height=20px, container-background-color="". Buttons are `mj-button` elements (text in `content`, colors and link in `attributes`). `mj-text` content is edited as rich text and keeps only paragraphs, headings `<h1>`-`<h6>`, `text-align`, `<span style>` font/size/color, `<strong>`, `<em>`, `<u>`, `<s>`, links `<a href>`, lists and `<br>`; other markup (a link styled as a button with background or padding, tables, `<div>`, block styles) renders in the email but the editor drops it on edit, so the canvas shows something different from what is sent. Images: `mj-image` needs `src` set to a public https URL of the image (upload a file first with the Medias API and use its URL); without `src` the editor shows a placeholder. Set `alt` for accessibility and `href` to make the image a link. Leave `width` and `height` as `null` for the natural size (capped to the column) or set a number with `unit: "px"`; never omit them or send `""`. `templateSettings` holds template-wide theme settings as lists of `{ name, default, unit? }` grouped by `body` (width, background-color, body-color, border, background image), `button`, `divider`, `text` (fonts, line-height, link styles) and `header` (`customCss`). To keep the current theme, send back the `templateSettings` that Get returned. Text fonts: inside `mj-text` content set `font-family`, `font-size` and `color` on a `<span style="...">` around the text (e.g. `<h1><span style="font-family: georgia, palatino, serif; font-size: 32px">Title</span></h1>`); the editor toolbar reads fonts only from these spans, so styles on `<h1>`/`<p>` themselves show as the default font and size. Use one of these exact `font-family` values: `arial, helvetica, sans-serif`, `helvetica, arial, sans-serif`, `verdana, geneva, sans-serif`, `georgia, palatino, serif`, `'times new roman', times, serif`, `'trebuchet ms', geneva, sans-serif`, `'arial black', sans-serif`, `'andale mono', monospace`, `Ubuntu, Helvetica, Arial, sans-serif`. Google fonts: use `'Font Name', <fallback from the list above>` (quotes only when the name has a space) and list every Google font used in `templateSettings.text` as `{ name: "custom-fonts", default: "Font One;Font Two" }`; fonts not listed there are not loaded and fall back. Brand-board fonts: use `'Brand Font Name', <fallback>` and list their brand font ids in `{ name: "brand-custom-fonts", default: "id1;id2" }`. Keep both entries when sending back `templateSettings`. Supported leaf tags: `mj-text`, `mj-image`, `mj-logo`, `mj-button`, `mj-divider`, `mj-spacer`, `mj-social`, `mj-video`, `mj-raw`, `mj-footer`, `mj-accordion`, `mj-carousel`, `mj-countdown-timer`, `mj-form`, `mj-product`, `mj-shopping-cart`, `mj-review-link`, `mj-rss-header`, `mj-rss-item`, `mj-preview-url`. For tags not listed above, copy an existing element of that tag from a Get response. Buttons link through `redirectAction` (`url`, `mail`, `telephone`, `sms`, `skype`, `other`, `file`) plus the attribute it names, e.g. `{ name: "redirectAction", default: "url" }` with `{ name: "url", default: "https://..." }`; `href` alone renders no link. Nodes without an `attrs` entry are skipped when rendering. Merge fields are Handlebars: `{{contact.first_name}}`, a fallback is `{{default contact.first_name "there"}}`, a condition is `{{#if contact.city}}...{{/if}}`. Liquid filters such as `{{contact.first_name | default: "there"}}` are not supported and block the send.
			 * @example <html><body>Hello World</body></html>
			 */
			editorContent?:
				| string
				| components['schemas']['BuilderEditorContentPublicV2Dto']
			/**
			 * @description Editor type for campaign content. Required only when updating campaign content, and must be provided together with editorContent. `html` = code editor (raw HTML string), `text` = plain-text email (string), `builder` = design (drag-and-drop) editor (JSON, see BuilderEditorContentPublicV2Dto). Merge fields are Handlebars: `{{contact.first_name}}`, a fallback is `{{default contact.first_name "there"}}`, a condition is `{{#if contact.city}}...{{/if}}`. Liquid filters such as `{{contact.first_name | default: "there"}}` are not supported and block the send.
			 * @example html
			 * @enum {string}
			 */
			editorType?: 'html' | 'builder' | 'text'
			/**
			 * @description Sender email address saved on the draft (same rules as `subject`). Use an address on a location sending domain (see List Sending Domains).
			 * @example hello@anzstudio.com
			 */
			fromEmail?: string
			/**
			 * @description Sender display name saved on the draft (same rules as `subject`).
			 * @example Anz Studio
			 */
			fromName?: string
			/**
			 * @description Campaign name
			 * @example Untitled campaign name
			 */
			name?: string
			/**
			 * @description Preview text (inbox snippet) saved on the draft (same rules as `subject`).
			 * @example A little something for the holidays
			 */
			previewText?: string
			/**
			 * @description Email subject saved on the campaign. Get, Preview, Validate and Test Send use it; Schedule Campaign `emailMeta` sets the subject that is sent. Send settings can change only while the campaign is draft, paused or cancelled (409 otherwise).
			 * @example Your home called. It’s feeling festive.
			 */
			subject?: string
			/**
			 * @description ID of the user performing this action
			 * @example 507f1f77bcf86cd799439011
			 */
			userId?: string
		}
		UpdateEmailCampaignPublicV2ResponseDto: {
			/**
			 * @description Campaign category
			 * @example email-campaign
			 */
			campaignCategory?: string
			/**
			 * @description Campaign type
			 * @example bulk-email
			 */
			campaignType?: string
			/**
			 * @description Created at timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			createdAt: string
			/**
			 * @description Whether the campaign is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description URL of the rendered campaign HTML after this write. Issue a GET against it to see the result; a new URL is issued on every content save.
			 * @example https://firebasestorage.googleapis.com/v0/b/bucket/o/index.html?alt=media&token=abc
			 */
			editorContentUrl?: string
			/**
			 * @description Campaign ID
			 * @example 67f15c2ae99226d5bcccb8f3
			 */
			id: string
			/**
			 * @description Campaign name
			 * @example February Newsletter
			 */
			name?: string
			/**
			 * @description Source of the campaign
			 * @example email-campaign
			 */
			source?: string
			/**
			 * @description Source ID of the campaign
			 * @example bulkRequest_abc123
			 */
			sourceId?: string
			/**
			 * @description Campaign status. Status lifecycle: `draft` (created, editable) → Schedule Campaign → `scheduled` (waiting for `sendAt` or the next batch) → `processing` (sending) → `sent`. RSS campaigns have no `scheduled` state: while active, including between feed checks, they report `processing` or the status of their latest send. `failed` = sending errored. Pause Email Campaign: `scheduled`/`processing` → `paused`; Resume Email Campaign: `paused` → `processing`. Cancel Email Campaign: `scheduled`/`processing`/`paused` → `cancelled`. `draft`, `paused` and `cancelled` campaigns can be (re)scheduled with Schedule Campaign. `archived` = archived campaign (any underlying status).
			 * @example sent
			 * @enum {string}
			 */
			status?:
				| 'all'
				| 'sent'
				| 'failed'
				| 'archived'
				| 'draft'
				| 'processing'
				| 'scheduled'
				| 'cancelled'
				| 'paused'
			/**
			 * @description Trace ID of request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
			/**
			 * @description Last updated timestamp
			 * @example 2026-02-09T04:49:12.322Z
			 */
			updatedAt: string
			/**
			 * @description AB test variation identifiers (available only for AB test campaigns)
			 * @example [
			 *       {
			 *         "sourceId": "9MhVcU7dTdLI7XOU1Vdt",
			 *         "isWinner": true
			 *       }
			 *     ]
			 */
			variations?: components['schemas']['EmailCampaignVariationPublicV2Dto'][]
		}
		UpdateEmailTemplateDto: {
			/**
			 * @description Whether the template is archived
			 * @example false
			 */
			archived?: boolean
			/** @description Editor content - can be HTML string, plain text string, or DND builder object depending on editorType. When editorType is "html" or "text", this should be a string. When editorType is "builder", this should be a DND object with elements, attrs, and templateSettings. Must be provided together with editorType. */
			editorContent?: string | components['schemas']['IBuilderJsonMapper']
			/**
			 * @description Type of editor content: "html" for HTML content, "text" for plain text content, "builder" for drag-and-drop builder content. Must be provided together with editorContent.
			 * @example html
			 * @enum {string}
			 */
			editorType?: 'html' | 'builder' | 'text'
			/**
			 * @description Field-level default values for custom variables in template fields (fromName, subjectLine, previewText)
			 * @example {
			 *       "subjectLine": {
			 *         "contact.first_name:0": "Friend"
			 *       }
			 *     }
			 */
			fieldDefaults?: Record<string, never>
			/**
			 * @description Sender email address
			 * @example john@example.com
			 */
			fromEmail?: string
			/**
			 * @description Sender name displayed in email
			 * @example John Doe
			 */
			fromName?: string
			/**
			 * @description Location ID where the template belongs
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Template name
			 * @example Newsletter Template
			 */
			name?: string
			/**
			 * @description Preview text shown in email clients before opening
			 * @example Email preview text
			 */
			previewText?: string
			/**
			 * @description Email subject line
			 * @example Welcome to our newsletter
			 */
			subjectLine?: string
			/**
			 * @description User ID who is updating the template
			 * @example zYy3YOUuHxgomU1uYJty
			 */
			updatedBy?: string
		}
		UpdateEmailTemplateResponseDto: {
			/**
			 * @description Whether the template is archived
			 * @example false
			 */
			archived: boolean
			/**
			 * @description Builder version used for the template
			 * @example 2
			 */
			builderVersion: string
			/**
			 * @description Timestamp when template was created
			 * @example 2024-01-01T08:00:00Z
			 */
			createdAt: string
			/**
			 * @description Field-level default values for custom variables in template fields
			 * @example {
			 *       "subjectLine": {
			 *         "contact.first_name:0": "Friend"
			 *       }
			 *     }
			 */
			fieldDefaults?: Record<string, never>
			/**
			 * @description Sender email address
			 * @example john@example.com
			 */
			fromEmail: string
			/**
			 * @description Sender name displayed in email
			 * @example John Doe
			 */
			fromName: string
			/**
			 * @description Unique template identifier
			 * @example 507f1f77bcf86cd799439011
			 */
			id: string
			/**
			 * @description Whether the template contains plain text content (true) or HTML content (false)
			 * @example false
			 */
			isPlainText: boolean
			/**
			 * @description Timestamp of last update
			 * @example 2024-01-15T10:30:00Z
			 */
			lastUpdated: string
			/**
			 * @description Template name
			 * @example My Email Template
			 */
			name: string
			/**
			 * @description Indicates if the update was successful
			 * @example true
			 */
			ok: boolean
			/**
			 * @description Preview text shown in email clients
			 * @example Check out our latest updates
			 */
			previewText: string
			/**
			 * @description URL to preview the rendered template
			 * @example https://example.com/preview/template123
			 */
			previewUrl: string
			/**
			 * @description Email subject line
			 * @example Welcome to our newsletter
			 */
			subjectLine: string
			/**
			 * @description Type of template editor used
			 * @example builder
			 * @enum {string}
			 */
			type: 'html' | 'builder'
		}
		UpdateTemplatePublicV2BodyDto: {
			/**
			 * @description Content writes must keep the email’s editor: sending `html`/`text` for a design-editor (`builder`) email, or `builder` for an HTML/text email, is refused with 409 (code 6017) so the design is not replaced by accident. Set `true` only to convert the email to the other editor on purpose. Switching between `html` and `text` is always allowed. Design JSON over an email last saved in Design Editor 2.0 is always refused (409, code 6018); edit it in the app, or convert it with `html` and `allowEditorTypeChange: true`.
			 * @default false
			 * @example false
			 */
			allowEditorTypeChange: boolean
			/**
			 * @description Whether template is archived
			 * @example false
			 */
			archived?: boolean
			/**
			 * @description Editor content to update. Required only when updating template content, and must be provided together with editorType. An HTML or plain-text string for `html`/`text`, or design-editor JSON for `builder` (fetch the current JSON with Get Email Template `includeContent=true`, edit it, send it back). Design-editor (`builder`) JSON. `elements` is the layout tree: `mj-section` > `mj-column` > leaf elements. Every node has a unique `id` and a `tagName`. `attrs` is a flat map keyed by node `id` (one entry for every node in the tree, sections and columns included): `{ tagName, content, attributes: [{ name, default, unit? }] }`. `content` holds the text/HTML of leaf elements such as `mj-text` and `mj-button`. Each attribute is `{ name, default, unit? }`: `default` is the value, and sizes are a number plus `unit` (`px` or `%`), e.g. `{ name: "font-size", default: 16, unit: "px" }`. Padding is split into `padding-top`, `padding-right`, `padding-bottom` and `padding-left` with `enable-padding` set to `true`; the `padding` shorthand and inline `style` are not read by the editor. Send the full attribute set below for every element, changing only the values you need. When an element is selected in the editor, every listed attribute missing from the JSON is written in with the default shown here, so a partial list changes the design (background, padding, font) on first click. Text and image backgrounds use `container-background-color`; section and button backgrounds use `background-color`. Element attributes and the editor defaults: `mj-section`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, background-color=#ffffff, background-url="", background-size=auto, background-repeat=repeat, full-width=false, text-align=center, border-radius=0px, border-width=0px, border-color="". `mj-column`: enable-padding=true, padding-top=0px, padding-right=0px, padding-bottom=0px, padding-left=0px, is-unstacked=false. `mj-text`: enable-padding=true, padding-top=12px, padding-right=24px, padding-bottom=12px, padding-left=24px, font-family=arial, helvetica, sans-serif, font-size=14px, line-height=1.5, container-background-color="". `mj-image`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, src=https://..., alt="", href="", width=null, height=null, align=center, border-radius=0px, container-background-color="". `mj-button`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, background-color=#00a4bd, color=#ffffff, font-family=Ubuntu, Helvetica, Arial, sans-serif, font-size=14px, align=center, border-radius=6px, border-width=0px, border-color=#00a4bd, redirectAction=url, url="". `mj-divider`: enable-padding=true, padding-top=10px, padding-right=20px, padding-bottom=10px, padding-left=20px, border-width=2px, border-color=#99acc2, border-style=solid, width=100%, align=center. `mj-spacer`: height=20px, container-background-color="". Buttons are `mj-button` elements (text in `content`, colors and link in `attributes`). `mj-text` content is edited as rich text and keeps only paragraphs, headings `<h1>`-`<h6>`, `text-align`, `<span style>` font/size/color, `<strong>`, `<em>`, `<u>`, `<s>`, links `<a href>`, lists and `<br>`; other markup (a link styled as a button with background or padding, tables, `<div>`, block styles) renders in the email but the editor drops it on edit, so the canvas shows something different from what is sent. Images: `mj-image` needs `src` set to a public https URL of the image (upload a file first with the Medias API and use its URL); without `src` the editor shows a placeholder. Set `alt` for accessibility and `href` to make the image a link. Leave `width` and `height` as `null` for the natural size (capped to the column) or set a number with `unit: "px"`; never omit them or send `""`. `templateSettings` holds template-wide theme settings as lists of `{ name, default, unit? }` grouped by `body` (width, background-color, body-color, border, background image), `button`, `divider`, `text` (fonts, line-height, link styles) and `header` (`customCss`). To keep the current theme, send back the `templateSettings` that Get returned. Text fonts: inside `mj-text` content set `font-family`, `font-size` and `color` on a `<span style="...">` around the text (e.g. `<h1><span style="font-family: georgia, palatino, serif; font-size: 32px">Title</span></h1>`); the editor toolbar reads fonts only from these spans, so styles on `<h1>`/`<p>` themselves show as the default font and size. Use one of these exact `font-family` values: `arial, helvetica, sans-serif`, `helvetica, arial, sans-serif`, `verdana, geneva, sans-serif`, `georgia, palatino, serif`, `'times new roman', times, serif`, `'trebuchet ms', geneva, sans-serif`, `'arial black', sans-serif`, `'andale mono', monospace`, `Ubuntu, Helvetica, Arial, sans-serif`. Google fonts: use `'Font Name', <fallback from the list above>` (quotes only when the name has a space) and list every Google font used in `templateSettings.text` as `{ name: "custom-fonts", default: "Font One;Font Two" }`; fonts not listed there are not loaded and fall back. Brand-board fonts: use `'Brand Font Name', <fallback>` and list their brand font ids in `{ name: "brand-custom-fonts", default: "id1;id2" }`. Keep both entries when sending back `templateSettings`. Supported leaf tags: `mj-text`, `mj-image`, `mj-logo`, `mj-button`, `mj-divider`, `mj-spacer`, `mj-social`, `mj-video`, `mj-raw`, `mj-footer`, `mj-accordion`, `mj-carousel`, `mj-countdown-timer`, `mj-form`, `mj-product`, `mj-shopping-cart`, `mj-review-link`, `mj-rss-header`, `mj-rss-item`, `mj-preview-url`. For tags not listed above, copy an existing element of that tag from a Get response. Buttons link through `redirectAction` (`url`, `mail`, `telephone`, `sms`, `skype`, `other`, `file`) plus the attribute it names, e.g. `{ name: "redirectAction", default: "url" }` with `{ name: "url", default: "https://..." }`; `href` alone renders no link. Nodes without an `attrs` entry are skipped when rendering. Merge fields are Handlebars: `{{contact.first_name}}`, a fallback is `{{default contact.first_name "there"}}`, a condition is `{{#if contact.city}}...{{/if}}`. Liquid filters such as `{{contact.first_name | default: "there"}}` are not supported and block the send.
			 * @example <html><body>Hello World</body></html>
			 */
			editorContent?:
				| string
				| components['schemas']['BuilderEditorContentPublicV2Dto']
			/**
			 * @description Type of editor content. Required only when updating template content, and must be provided together with editorContent. `html` = code editor (raw HTML string), `text` = plain-text email (string), `builder` = design (drag-and-drop) editor (JSON, see BuilderEditorContentPublicV2Dto). Merge fields are Handlebars: `{{contact.first_name}}`, a fallback is `{{default contact.first_name "there"}}`, a condition is `{{#if contact.city}}...{{/if}}`. Liquid filters such as `{{contact.first_name | default: "there"}}` are not supported and block the send.
			 * @example html
			 * @enum {string}
			 */
			editorType?: 'html' | 'builder' | 'text'
			/**
			 * @description Sender email address
			 * @example john@example.com
			 */
			fromEmail?: string
			/**
			 * @description Sender name
			 * @example John Doe
			 */
			fromName?: string
			/**
			 * @description Template name
			 * @example Newsletter Template
			 */
			name?: string
			/**
			 * @description Parent folder ID. Pass `null` to move template to the root level.
			 * @example 67f15c2ae99226d5bcccb8f0
			 */
			parentFolderId?: string
			/**
			 * @description Preview text
			 * @example Email preview text
			 */
			previewText?: string
			/**
			 * @description Email subject line
			 * @example Welcome to our newsletter
			 */
			subjectLine?: string
			/**
			 * @description ID of the user performing this action
			 * @example 507f1f77bcf86cd799439011
			 */
			userId?: string
		}
		UpdateTemplatePublicV2ResponseDto: {
			/**
			 * @description Whether template is archived
			 * @example false
			 */
			archived: boolean
			/**
			 * @description Created timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			createdAt?: string
			/**
			 * @description Editor type. `html` = code editor (raw HTML string), `text` = plain-text email (string), `builder` = design (drag-and-drop) editor (JSON, see BuilderEditorContentPublicV2Dto). Merge fields are Handlebars: `{{contact.first_name}}`, a fallback is `{{default contact.first_name "there"}}`, a condition is `{{#if contact.city}}...{{/if}}`. Liquid filters such as `{{contact.first_name | default: "there"}}` are not supported and block the send.
			 * @example html
			 * @enum {string}
			 */
			editorType?: 'html' | 'builder' | 'text'
			/**
			 * @description Sender email address
			 * @example john@example.com
			 */
			fromEmail: string
			/**
			 * @description Sender name
			 * @example John Doe
			 */
			fromName: string
			/**
			 * @description Template ID
			 * @example 507f1f77bcf86cd799439011
			 */
			id: string
			/**
			 * @description Whether template is plain text
			 * @example false
			 */
			isPlainText?: boolean
			/**
			 * @description Template name
			 * @example My Email Template
			 */
			name: string
			/**
			 * @description Parent folder ID
			 * @example 67f15c2ae99226d5bcccb8f0
			 */
			parentFolderId?: string
			/**
			 * @description Preview text
			 * @example Check out our latest updates
			 */
			previewText: string
			/**
			 * @description Preview URL
			 * @example https://example.com/preview/template123
			 */
			previewUrl: string
			/**
			 * @description Email subject line
			 * @example Welcome to our newsletter
			 */
			subjectLine: string
			/**
			 * @description Trace ID of request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
			/**
			 * @description Last updated timestamp
			 * @example 2025-07-24T11:55:43.598Z
			 */
			updatedAt?: string
		}
		WorkflowCampaignPublicDto: {
			/**
			 * @description Created at timestamp
			 * @example 2025-12-12T08:24:46.700Z
			 */
			createdAt: string
			/**
			 * @description Whether the campaign is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Campaign ID
			 * @example 693bd14ea6b50a8df0180e9a
			 */
			id: string
			/**
			 * @description Campaign name
			 * @example sorting workflow
			 */
			name: string
			/**
			 * @description Source ID
			 * @example 115b9030-907c-474c-90a5-2debd838a024
			 */
			sourceId: string
			/**
			 * @description Campaign status
			 * @example published
			 * @enum {string}
			 */
			status: 'published' | 'draft'
			/**
			 * @description Updated at timestamp
			 * @example 2026-01-23T05:58:48.453Z
			 */
			updatedAt: string
		}
		WorkflowCampaignPublicV2Dto: {
			/**
			 * @description Created at timestamp
			 * @example 2025-12-12T08:24:46.700Z
			 */
			createdAt: string
			/**
			 * @description Whether the campaign is deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Campaign ID
			 * @example 693bd14ea6b50a8df0180e9a
			 */
			id: string
			/**
			 * @description Campaign name
			 * @example sorting workflow
			 */
			name?: string
			/**
			 * @description Source of the campaign
			 * @example workflow
			 */
			source?: string
			/**
			 * @description Source ID of the campaign
			 * @example 115b9030-907c-474c-90a5-2debd838a024
			 */
			sourceId?: string
			/**
			 * @description Campaign status
			 * @example published
			 * @enum {string}
			 */
			status?: 'published' | 'draft'
			/**
			 * @description Updated at timestamp
			 * @example 2026-01-23T05:58:48.453Z
			 */
			updatedAt: string
		}
		WorkflowCampaignSubSourcePublicV2Dto: {
			/**
			 * @description Timestamp when this step was added to the workflow
			 * @example 2025-12-12T08:24:46.700Z
			 */
			createdAt?: string
			/**
			 * @description URL to fetch the rendered step content as HTML. Issue a GET against this URL to retrieve the body.
			 * @example https://storage.googleapis.com/email-templates/abc123.html
			 */
			editorContentUrl?: string
			/**
			 * @description Editor type for this step
			 * @example html
			 * @enum {string}
			 */
			editorType?: 'html' | 'builder' | 'text'
			/**
			 * @description Sender email address
			 * @example john@example.com
			 */
			fromEmail?: string
			/**
			 * @description Sender name
			 * @example John Doe
			 */
			fromName?: string
			/**
			 * @description Sub-source identifier (workflow step). Pass this value as the `subSourceId` query parameter on the campaign stats endpoint to retrieve stats scoped to this step.
			 * @example a3f1c0e2-6d4b-4f3a-9c1e-7b2d8f5a4c01
			 */
			id: string
			/**
			 * @description Whether this step uses plain text
			 * @example false
			 */
			isPlainText?: boolean
			/**
			 * @description Workflow step name
			 * @example Send welcome email
			 */
			name?: string
			/**
			 * @description Preview text
			 * @example Check out our latest updates
			 */
			previewText?: string
			/**
			 * @description Email subject line
			 * @example Welcome to our newsletter
			 */
			subject?: string
			/**
			 * @description Timestamp when this step was last updated
			 * @example 2026-01-23T05:58:48.453Z
			 */
			updatedAt?: string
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
	'fetch-template': {
		parameters: {
			query: {
				archived?: boolean
				builderVersion?: '1' | '2'
				editorType?: 'design' | 'code' | 'vibe' | 'text'
				/** @description Filter last-updated timestamps from this ISO-8601 instant */
				lastUpdatedFrom?: string
				/** @description Filter last-updated timestamps through this ISO-8601 instant */
				lastUpdatedTo?: string
				limit?: number
				locationId: string
				name?: string
				offset?: number
				originId?: string
				parentId?: string
				search?: string
				sortBy?:
					| 'title'
					| 'type'
					| 'lastUpdated'
					| 'updatedBy'
					| 'status'
				sortByDate?: string
				sortOrder?: 'asc' | 'desc'
				status?: 'active' | 'archived' | 'all'
				templatesOnly?: boolean
				type?: 'html' | 'builder' | 'text' | 'folder'
				/** @description Filter by updater user ID */
				updatedBy?: string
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
					'application/json': components['schemas']['FetchBuilderSuccesfulResponseDto']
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
	'create-template': {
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
				'application/json': components['schemas']['CreateBuilderDto']
			}
		}
		responses: {
			/** @description Success */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateBuilderSuccesfulResponseDto']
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
	'delete-template': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				locationId: string
				templateId: string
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
					'application/json': components['schemas']['DeleteBuilderSuccesfulResponseDto']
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
	'patch-template': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				templateId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateEmailTemplateDto']
			}
		}
		responses: {
			/** @description Success */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UpdateEmailTemplateResponseDto']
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
	'update-template': {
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
				'application/json': components['schemas']['SaveBuilderDataDto']
			}
		}
		responses: {
			/** @description Success */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BuilderUpdateSuccessfulDTO']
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
	'fetch-bulk-action-campaigns': {
		parameters: {
			query: {
				/** @description Filter by start date (ISO 8601 format) */
				dateFrom?: string
				/** @description Filter by end date (ISO 8601 format) */
				dateTo?: string
				/** @description Number of campaigns to return. Defaults to 10, minimum is 1, maximum is 20 */
				limit?: number
				/** @description Location ID */
				locationId: string
				/** @description Number of campaigns to skip for pagination. Defaults to 0, minimum is 0 */
				offset?: number
				/** @description Filter by bulk operation type */
				opType?: string
				/** @description Search by campaign title */
				search?: string
				sortBy?:
					| 'title'
					| 'type'
					| 'createdAt'
					| 'completedAt'
					| 'status'
				sortOrder?: 'asc' | 'desc'
				/** @description Filter by status */
				status?:
					| 'processing'
					| 'scheduled'
					| 'paused'
					| 'complete'
					| 'cancelled'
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
					'application/json': components['schemas']['GetBulkActionCampaignsResponseDto']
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
	'fetch-workflow-campaigns': {
		parameters: {
			query: {
				/** @description Number of campaigns to return. Defaults to 10, minimum is 1, maximum is 20 */
				limit?: number
				locationId: string
				/** @description Number of items to skip for pagination. Defaults to 0, minimum is 0 */
				offset?: number
				search?: string
				/** @description Filter by campaign status */
				status?: 'published' | 'draft'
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
					'application/json': components['schemas']['GetWorkflowCampaignsPublicResponseDto']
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
	'delete-campaign-v2': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign ID */
				campaignId: string
				/** @description Location ID */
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
					'application/json': components['schemas']['DeleteCampaignPublicV2ResponseDto']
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
	'update-email-campaign-v2': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign ID */
				campaignId: string
				/** @description Location ID */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateEmailCampaignPublicV2BodyDto']
			}
		}
		responses: {
			/** @description Success */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UpdateEmailCampaignPublicV2ResponseDto']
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
	'schedule-campaign-v2': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign ID */
				campaignId: string
				/** @description Location ID */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['ScheduleCampaignPublicV2BodyDto']
			}
		}
		responses: {
			/** @description Success */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ScheduleCampaignPublicV2ResponseDto']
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
			/** @description Conflict - Campaign is already scheduled or being processed */
			409: {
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
	'list-bulk-action-campaigns-v2': {
		parameters: {
			query?: {
				/** @description Filter by start date (ISO 8601 format) */
				dateFrom?: string
				/** @description Filter by end date (ISO 8601 format) */
				dateTo?: string
				/** @description Number of campaigns to return. Defaults to 10, minimum is 1, maximum is 20 */
				limit?: number
				/** @description Number of campaigns to skip for pagination. Defaults to 0, minimum is 0 */
				offset?: number
				/** @description Filter by bulk operation type. Only `bulk-email` is supported. */
				opType?: string
				/** @description Search query to filter campaigns. */
				search?: string
				/** @description Sort field. Accepted for compatibility but not applied yet: results come back in the bulk actions service default order. */
				sortBy?:
					| 'title'
					| 'type'
					| 'createdAt'
					| 'completedAt'
					| 'status'
				/** @description Sort direction for `sortBy`. Accepted for compatibility but not applied yet. */
				sortOrder?: 'asc' | 'desc'
				/** @description Filter by status */
				status?:
					| 'processing'
					| 'scheduled'
					| 'paused'
					| 'complete'
					| 'cancelled'
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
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
					'application/json': components['schemas']['ListBulkActionCampaignsPublicV2ResponseDto']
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
	'get-bulk-action-campaign-v2': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign ID */
				campaignId: string
				/** @description Location ID */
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
					'application/json': components['schemas']['GetBulkActionCampaignPublicV2ResponseDto']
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
	'create-email-campaign-v2': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateEmailCampaignPublicV2BodyDto']
			}
		}
		responses: {
			/** @description Success */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateEmailCampaignPublicV2ResponseDto']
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
	'list-email-campaigns-v2': {
		parameters: {
			query?: {
				/** @description Number of campaigns to return. Defaults to 10, minimum is 1, maximum is 20 */
				limit?: number
				/** @description Number of campaigns to skip for pagination. Defaults to 0, minimum is 0 */
				offset?: number
				/** @description Search text for campaign name */
				search?: string
				/** @description Filter by campaign status */
				status?:
					| 'all'
					| 'sent'
					| 'failed'
					| 'archived'
					| 'draft'
					| 'processing'
					| 'scheduled'
					| 'cancelled'
					| 'paused'
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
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
					'application/json': components['schemas']['ListEmailCampaignsPublicV2ResponseDto']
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
	'get-email-campaign-v2': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign ID */
				campaignId: string
				/** @description Location ID */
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
					'application/json': components['schemas']['GetEmailCampaignPublicV2ResponseDto']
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
	'get-campaign-stats-under-campaigns-v2': {
		parameters: {
			query?: {
				/** @description Workflow action ID. Only valid when source is `workflow-campaigns` */
				subSourceId?: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
				locationId: string
				/** @description Source type: email-campaigns, workflow-campaigns, or bulk-actions */
				source:
					| 'email-campaigns'
					| 'workflow-campaigns'
					| 'bulk-actions'
				/** @description Source ID of the email campaign, workflow campaign, or bulk action */
				sourceId: string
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
					'application/json': components['schemas']['GetCampaignStatsPublicV2ResponseDto']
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
	'list-workflow-campaigns-v2': {
		parameters: {
			query?: {
				/** @description Number of campaigns to return. Defaults to 10, minimum is 1, maximum is 20 */
				limit?: number
				/** @description Number of items to skip for pagination. Defaults to 0, minimum is 0 */
				offset?: number
				/** @description Search query to filter campaigns. */
				search?: string
				/** @description Filter by campaign status */
				status?: 'published' | 'draft'
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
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
					'application/json': components['schemas']['ListWorkflowCampaignsPublicV2ResponseDto']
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
	'get-workflow-campaign-v2': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Campaign ID from the `id` field returned by the workflow campaigns list endpoint */
				campaignId: string
				/** @description Location ID */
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
					'application/json': components['schemas']['GetWorkflowCampaignPublicV2ResponseDto']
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
	'list-email-templates-v2': {
		parameters: {
			query?: {
				/** @description Return archived templates */
				archived?: boolean
				/** @description Folder to list templates from. Use 'root' for top-level listing. */
				folderId?: string
				/** @description Whether to include templates, folders, or both in the response. `templates` will return only templates, `folders` will return only folders, and `all` will return both. */
				include?: 'all' | 'templates' | 'folders'
				/** @description Number of templates to return */
				limit?: number
				/** @description Number of templates to skip */
				offset?: number
				/** @description Search by template name */
				search?: string
				/** @description Field to sort by */
				sortBy?: 'updatedAt'
				/** @description Sort direction */
				sortOrder?: 'asc' | 'desc'
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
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
					'application/json': components['schemas']['ListTemplatesPublicV2ResponseDto']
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
	'create-email-template-v2': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateTemplatePublicV2BodyDto']
			}
		}
		responses: {
			/** @description Success */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateTemplatePublicV2ResponseDto']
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
	'get-email-template-v2': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
				locationId: string
				/** @description Template ID */
				templateId: string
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
					'application/json': components['schemas']['GetTemplatePublicV2ResponseDto']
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
	'delete-email-template-v2': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
				locationId: string
				/** @description Template ID */
				templateId: string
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
					'application/json': components['schemas']['DeleteTemplatePublicV2ResponseDto']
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
	'update-email-template-v2': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
				locationId: string
				/** @description Template ID */
				templateId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateTemplatePublicV2BodyDto']
			}
		}
		responses: {
			/** @description Success */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UpdateTemplatePublicV2ResponseDto']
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
	'create-template-folder-v2': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateTemplateFolderPublicV2BodyDto']
			}
		}
		responses: {
			/** @description Success */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateTemplateFolderPublicV2ResponseDto']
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
	'import-email-template-v2': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['ImportTemplatePublicV2BodyDto']
			}
		}
		responses: {
			/** @description Success */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ImportTemplatePublicV2ResponseDto']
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
	'fetch-campaigns': {
		parameters: {
			query: {
				/** @description Filter archived campaigns */
				archived?: boolean
				/** @description Return only campaigns, excluding folders */
				campaignsOnly?: boolean
				/** @description Filter by campaign type */
				campaignType?: 'rss' | 'normal' | 'folder' | 'abtest'
				/** @description Filter by email delivery status */
				emailStatus?:
					| 'all'
					| 'not-started'
					| 'paused'
					| 'cancelled'
					| 'processing'
					| 'resumed'
					| 'next-drip'
					| 'complete'
					| 'success'
					| 'error'
					| 'waiting'
					| 'queued'
					| 'queueing'
					| 'reading'
					| 'scheduled'
				/** @description Filter execution timestamps from this ISO-8601 instant */
				executionDateFrom?: string
				/** @description Filter execution timestamps through this ISO-8601 instant */
				executionDateTo?: string
				/** @description Filter last-updated timestamps from this ISO-8601 instant */
				lastUpdatedFrom?: string
				/** @description Filter last-updated timestamps through this ISO-8601 instant */
				lastUpdatedTo?: string
				/** @description Maximum number of campaigns to return. Defaults to 10, maximum is 100 */
				limit?: number
				/** @description When true, returns only essential campaign fields like id, templateDataDownloadUrl, updatedAt, type, templateType, templateId, downloadUrl and isPlainText. When false, returns complete campaign data including meta information, bulkRequestStatusInfo, ABTestInfo, resendScheduleInfo and all other campaign properties */
				limitedFields?: boolean
				/** @description Location ID to fetch campaigns from */
				locationId: string
				/** @description Filter campaigns by name */
				name?: string
				/** @description Number of campaigns to skip for pagination */
				offset?: number
				/** @description Keep only campaigns whose folder carries this archived state */
				parentArchived?: string
				/** @description Filter campaigns by parent folder ID */
				parentId?: string
				/** @description When true, returns campaign statistics including delivered count, opened count, clicked count and revenue if available for the campaign. When false, returns campaign data without statistics. */
				showStats?: boolean
				sortBy?:
					| 'title'
					| 'type'
					| 'lastUpdated'
					| 'executionDate'
					| 'status'
				sortOrder?: 'asc' | 'desc'
				/** @description Filter by schedule status */
				status?:
					| 'active'
					| 'pause'
					| 'complete'
					| 'cancelled'
					| 'retry'
					| 'draft'
					| 'resend-scheduled'
					| 'processing'
				/** @description How the emailStatus filter is matched. "badge" matches the status the list row shows; omitted keeps the legacy matching. */
				statusMatch?: 'badge'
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
					'application/json': components['schemas']['ScheduleFetchSuccessfulDTO']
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
	'get-campaign-stats': {
		parameters: {
			query?: {
				/** @description Workflow action ID. Only valid when source is `workflow-campaigns` */
				subSourceId?: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID */
				locationId: string
				/** @description Source type: email-campaigns, workflow-campaigns, or bulk-actions */
				source:
					| 'email-campaigns'
					| 'workflow-campaigns'
					| 'bulk-actions'
				/** @description ID of the email campaign, workflow campaign, or bulk action */
				sourceId: string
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
					'application/json': components['schemas']['GetCampaignStatsResponseDto']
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
