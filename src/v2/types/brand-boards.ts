export interface paths {
	'/brand-boards/': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create a new brand board
		 * @deprecated
		 * @description Creates a new brand board. Use the v3 design-kit endpoints instead.
		 */
		post: operations['createBrandBoard']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/brand-boards/{locationId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Brand Boards
		 * @deprecated
		 * @description Retrieves all brand boards for a specific location. Use the v3 design-kit endpoints instead.
		 */
		get: operations['getBrandBoardsByLocation']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/brand-boards/{locationId}/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Brand Board
		 * @deprecated
		 * @description Retrieves a specific brand board by its ID. Use the v3 design-kit endpoints instead.
		 */
		get: operations['getBrandBoardById']
		put?: never
		post?: never
		/**
		 * Delete a Brand Board
		 * @deprecated
		 * @description Deletes a brand board. Use the v3 design-kit endpoints instead.
		 */
		delete: operations['deleteBrandBoard']
		options?: never
		head?: never
		/**
		 * Update a Brand Board
		 * @deprecated
		 * @description Updates an existing brand board. Use the v3 design-kit endpoints instead.
		 */
		patch: operations['updateBrandBoard']
		trace?: never
	}
	'/brand-boards/public/v1/locations/{locationId}/voices': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List Brand Voices
		 * @deprecated
		 * @description Get list of brand voices for a location
		 */
		get: operations['list-brand-voices-v1']
		put?: never
		/**
		 * Create Brand Voice
		 * @deprecated
		 * @description Create a brand voice for a location
		 */
		post: operations['create-brand-voice-v1']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/brand-boards/public/v1/locations/{locationId}/voices/{brandVoiceId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Brand Voice
		 * @deprecated
		 * @description Get a brand voice by ID
		 */
		get: operations['get-brand-voice-v1']
		put?: never
		post?: never
		/**
		 * Delete Brand Voice
		 * @deprecated
		 * @description Delete a brand voice by ID
		 */
		delete: operations['delete-brand-voice-v1']
		options?: never
		head?: never
		/**
		 * Update Brand Voice
		 * @deprecated
		 * @description Update a brand voice by ID
		 */
		patch: operations['update-brand-voice-v1']
		trace?: never
	}
	'/brand-boards/public/v1/locations/{locationId}/voices/{brandVoiceId}/default': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Set Default Brand Voice
		 * @deprecated
		 * @description Set a brand voice as the default for a location. The previous default will be unset.
		 */
		post: operations['set-default-brand-voice-v1']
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
		BrandBoardListItemDTO: {
			/**
			 * @description Brand board ID
			 * @example 507f1f77bcf86cd799439011
			 */
			_id: string
			/**
			 * @description Whether this is the default brand board for the location
			 * @example false
			 */
			default?: boolean
			/** @description Metadata about the brand board */
			meta?: components['schemas']['MetaData']
			/**
			 * @description Brand board name
			 * @example My Brand Board
			 */
			name: string
			/**
			 * @description Last update timestamp
			 * @example 2024-01-05T12:00:00.000Z
			 */
			updatedAt: string
		}
		BrandVoiceAnswersDto: {
			/**
			 * @description Brand Name
			 * @example Acme Inc
			 */
			brandName: string
			/**
			 * @description Brand Promise
			 * @example We deliver on time, every time
			 */
			brandPromise?: string
			/**
			 * @description Brand Purpose
			 * @example To empower small businesses with technology
			 */
			brandPurpose?: string
			/**
			 * @description Brand Values
			 * @example Integrity, Excellence, Innovation
			 */
			brandValues?: string
			/**
			 * @description Business Hours
			 * @example Mon-Fri 9am-5pm
			 */
			businessHours?: string
			/**
			 * @description Business Type
			 * @example Software Development
			 */
			businessType?: string
			/**
			 * @description Call to Action
			 * @example Schedule a demo today
			 */
			callToAction?: string
			/**
			 * @description Company Address
			 * @example 123 Main St, Anytown, CA
			 */
			companyAddress?: string
			/**
			 * @description Company Email
			 * @example contact@example.com
			 */
			companyEmail?: string
			/**
			 * @description Company Website
			 * @example https://example.com
			 */
			companyWebsite?: string
			/**
			 * @description Competitive Advantage
			 * @example Proprietary AI technology
			 */
			competitiveAdvantage?: string
			/**
			 * @description Customer Pain Points
			 * @example Difficulty with time management
			 */
			customerPainPoints: string
			/**
			 * @description Phone Information
			 * @example {
			 *       "phoneNumber": "5551234567",
			 *       "countryCode": "US"
			 *     }
			 */
			phone?: Record<string, never>
			/**
			 * @description Risks of Inaction
			 * @example Falling behind competitors
			 */
			risksOfInaction?: string
			/**
			 * @description Target Audience
			 * @example Small business owners
			 */
			targetAudience: string
			/**
			 * @description Tone of Voice
			 * @example Professional and friendly
			 */
			toneOfVoice: string
			/**
			 * @description Unique Selling Proposition
			 * @example The only solution that integrates with all major platforms
			 */
			uniqueSellingProposition?: string
		}
		BrandVoiceAnswersPublicV1Dto: {
			/**
			 * @description Brand Name
			 * @example Acme Inc
			 */
			brandName?: string
			/**
			 * @description Brand Promise
			 * @example We deliver on time, every time
			 */
			brandPromise?: string
			/**
			 * @description Brand Purpose
			 * @example To empower small businesses with technology
			 */
			brandPurpose?: string
			/**
			 * @description Brand Values
			 * @example Integrity, Excellence, Innovation
			 */
			brandValues?: string
			/**
			 * @description Business Hours
			 * @example Mon-Fri 9am-5pm
			 */
			businessHours?: string
			/**
			 * @description Business Type
			 * @example Software Development
			 */
			businessType?: string
			/**
			 * @description Call to Action
			 * @example Schedule a demo today
			 */
			callToAction?: string
			/**
			 * @description Company Address
			 * @example 123 Main St, Anytown, CA
			 */
			companyAddress?: string
			/**
			 * @description Company Email
			 * @example contact@example.com
			 */
			companyEmail?: string
			/**
			 * @description Company Website
			 * @example https://example.com
			 */
			companyWebsite?: string
			/**
			 * @description Competitive Advantage
			 * @example Proprietary AI technology
			 */
			competitiveAdvantage?: string
			/**
			 * @description Customer Pain Points
			 * @example Difficulty with time management
			 */
			customerPainPoints?: string
			/**
			 * @description Phone Information
			 * @example {
			 *       "phoneNumber": "5551234567",
			 *       "countryCode": "US"
			 *     }
			 */
			phone?: Record<string, never>
			/**
			 * @description Risks of Inaction
			 * @example Falling behind competitors
			 */
			risksOfInaction?: string
			/**
			 * @description Target Audience
			 * @example Small business owners
			 */
			targetAudience?: string
			/**
			 * @description Tone of Voice
			 * @example Professional and friendly
			 */
			toneOfVoice?: string
			/**
			 * @description Unique Selling Proposition
			 * @example The only solution that integrates with all major platforms
			 */
			uniqueSellingProposition?: string
		}
		BrandVoicePublicV1Dto: {
			/**
			 * @description Creation timestamp
			 * @example 2024-01-05T12:00:00.000Z
			 */
			createdAt: string
			/**
			 * @description Brand voice ID
			 * @example 507f1f77bcf86cd799439011
			 */
			id: string
			/**
			 * @description Whether this is the default brand voice
			 * @example false
			 */
			isDefault: boolean
			/**
			 * @description Brand voice name
			 * @example My Brand Voice
			 */
			name: string
			/**
			 * @description Last update timestamp
			 * @example 2024-01-05T12:00:00.000Z
			 */
			updatedAt: string
		}
		Color: {
			/**
			 * @description Color in HEX format (3, 6, or 8 hex chars, optional #)
			 * @example #FF5733
			 */
			hex: string
			/**
			 * @description Color in 8-digit hexadecimal notation with alpha channel
			 * @example #FF5733FF
			 */
			hexa: string
			/**
			 * @description Unique identifier for the color
			 * @example color_xyz789
			 */
			id?: string
			/**
			 * @description Display label for the color
			 * @example Brand Orange
			 */
			label: string
			/**
			 * @description Color in RGB format
			 * @example rgb(255, 87, 51)
			 */
			rgb: string
			/**
			 * @description Color with red, green, blue, and alpha channel values
			 * @example rgba(255, 87, 51, 1)
			 */
			rgba: string
		}
		CreateBrandBoardParam: {
			/**
			 * @description Source brand board ID to copy from (creates a new brand board based on this template)
			 * @example 507f1f77bcf86cd799439011
			 */
			brandBoardId?: string
			/**
			 * @description Array of colors for the brand board
			 * @example [
			 *       {
			 *         "hexa": "#FF5733FF",
			 *         "rgba": "rgba(255, 87, 51, 1)",
			 *         "hex": "#FF5733",
			 *         "rgb": "rgb(255, 87, 51)",
			 *         "label": "Brand Orange"
			 *       }
			 *     ]
			 */
			colors?: components['schemas']['Color'][]
			/**
			 * @description Set as the default brand board for this location
			 * @example true
			 */
			default?: boolean
			/**
			 * @description Array of fonts for the brand board
			 * @example [
			 *       {
			 *         "font": "Montserrat",
			 *         "fallback": "sans-serif",
			 *         "label": "Heading Font"
			 *       }
			 *     ]
			 */
			fonts?: components['schemas']['Font'][]
			/**
			 * @description Location ID where the brand board will be created
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Array of logos for the brand board
			 * @example [
			 *       {
			 *         "url": "https://storage.googleapis.com/bucket/logos/my-logo.png",
			 *         "label": "Primary Logo",
			 *         "path": "/locations/ve9EPM428h8vShlRW1KT/logos/my-logo.png"
			 *       }
			 *     ]
			 */
			logos?: components['schemas']['Logo'][]
			/**
			 * @description Name of the brand board
			 * @example My Brand Board
			 */
			name: string
			/**
			 * @description Parent folder ID in media library for organizing brand boards
			 * @example 507f1f77bcf86cd799439011
			 */
			parentId?: string
			/**
			 * @description Source type indicating how the brand board was created
			 * @example blank
			 * @enum {string}
			 */
			type?: 'template' | 'blank' | 'snapshot' | 'url'
			/**
			 * @description Type scale for the brand board. Merged per style; styles left out keep inheriting from the fonts above.
			 * @example {
			 *       "h1": {
			 *         "fontId": "6aacda2932de6c330015775f",
			 *         "fontSize": 36,
			 *         "fontWeight": 700
			 *       }
			 *     }
			 */
			typography?: components['schemas']['Typography']
			/**
			 * @description Website URL to extract design kit from (colors, fonts, logos)
			 * @example https://example.com
			 */
			url?: string
		}
		CreateBrandVoicePublicV1BodyDto: {
			/**
			 * @description Brand voice answers. Required when type is "manual"
			 * @example {
			 *       "brandName": "Acme Inc",
			 *       "toneOfVoice": "Professional and friendly",
			 *       "targetAudience": "Small business owners",
			 *       "customerPainPoints": "Difficulty with time management"
			 *     }
			 */
			answers?: components['schemas']['BrandVoiceAnswersDto']
			/**
			 * @description Company description to generate brand voice from. Required when type is "description", optional when type is "url"
			 * @example We are a tech company focused on innovative solutions for small businesses
			 */
			description?: string
			/**
			 * @description Name
			 * @example My Brand Voice
			 */
			name?: string
			/**
			 * @description Creation type. "manual" creates with provided custom answers, "url" generates answers from a website, "description" generates answers from a text description
			 * @example manual
			 * @enum {string}
			 */
			type: 'manual' | 'url' | 'description'
			/**
			 * @description Website URL to generate brand voice from. Required when type is "url"
			 * @example https://example.com
			 */
			url?: string
		}
		CreateBrandVoicePublicV1ResponseDto: {
			/** @description Brand voice answers */
			answers?: components['schemas']['BrandVoiceAnswersPublicV1Dto']
			/**
			 * @description Creation timestamp
			 * @example 2024-01-05T12:00:00.000Z
			 */
			createdAt: string
			/**
			 * @description Whether the brand voice has been soft deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Brand voice ID
			 * @example 507f1f77bcf86cd799439011
			 */
			id: string
			/**
			 * @description Whether this is the default brand voice
			 * @example false
			 */
			isDefault: boolean
			/**
			 * @description Location ID
			 * @example oHJiAh0wDG3BzmzACVD6
			 */
			locationId: string
			/**
			 * @description Brand voice name
			 * @example My Brand Voice
			 */
			name: string
			/**
			 * @description Trace ID of request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
			/**
			 * @description Last update timestamp
			 * @example 2024-01-05T12:00:00.000Z
			 */
			updatedAt: string
		}
		DeleteBrandVoicePublicV1ResponseDto: {
			/**
			 * @description Whether the brand voice is deleted
			 * @example true
			 */
			deleted: boolean
			/**
			 * @description Trace ID of request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
		}
		Font: {
			/**
			 * @description Mongoose id; text styles reference a font by this
			 * @example 6aacda2932de6c330015775f
			 */
			_id?: string
			/**
			 * @description Fallback font family
			 * @example sans-serif
			 */
			fallback: string
			/**
			 * @description Font family name
			 * @example Montserrat
			 */
			font: string
			/**
			 * @description Display label for the font
			 * @example Heading Font
			 */
			label: string
		}
		GetBrandBoardsByLocationSuccessDTO: {
			/**
			 * @description Array of brand boards for the location
			 * @example [
			 *       {
			 *         "_id": "507f1f77bcf86cd799439011",
			 *         "name": "My Brand Board",
			 *         "updatedAt": "2024-01-05T12:00:00.000Z",
			 *         "default": true,
			 *         "meta": {
			 *           "updatedBy": "user_abc123",
			 *           "lastAction": "UPDATE",
			 *           "sourceType": "blank"
			 *         }
			 *       }
			 *     ]
			 */
			brandBoards: components['schemas']['BrandBoardListItemDTO'][]
			/**
			 * @description Total number of brand boards matching the query
			 * @example 42
			 */
			totalCount: number
		}
		GetBrandBoardSuccessDTO: {
			/**
			 * @description Brand board ID
			 * @example 507f1f77bcf86cd799439011
			 */
			_id: string
			/**
			 * @description Array of brand colors
			 * @example [
			 *       {
			 *         "hexa": "#FF5733FF",
			 *         "rgba": "rgba(255, 87, 51, 1)",
			 *         "hex": "#FF5733",
			 *         "rgb": "rgb(255, 87, 51)",
			 *         "label": "Brand Orange"
			 *       }
			 *     ]
			 */
			colors?: components['schemas']['Color'][]
			/**
			 * @description Creation timestamp
			 * @example 2024-01-05T12:00:00.000Z
			 */
			createdAt?: string
			/**
			 * @description Whether this is the default brand board for the location
			 * @example false
			 */
			default: boolean
			/**
			 * @description Whether the brand board has been soft deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Media library folder ID for this brand board
			 * @example 507f1f77bcf86cd799439011
			 */
			folderId?: string
			/**
			 * @description Array of brand fonts
			 * @example [
			 *       {
			 *         "font": "Montserrat",
			 *         "fallback": "sans-serif",
			 *         "label": "Heading Font"
			 *       }
			 *     ]
			 */
			fonts?: components['schemas']['Font'][]
			/**
			 * @description Location ID
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Array of logos
			 * @example [
			 *       {
			 *         "url": "https://storage.googleapis.com/bucket/logos/my-logo.png",
			 *         "label": "Primary Logo",
			 *         "path": "/locations/ve9EPM428h8vShlRW1KT/logos/my-logo.png"
			 *       }
			 *     ]
			 */
			logos?: components['schemas']['Logo'][]
			/** @description Metadata about the brand board */
			meta?: components['schemas']['MetaData']
			/** @description Assets that used fallbacks/defaults (only returned when creating from URL) */
			missingAssets?: components['schemas']['MissingAssets']
			/**
			 * @description Brand board name
			 * @example My Brand Board
			 */
			name: string
			/**
			 * @description Original brand board ID if cloned from snapshot
			 * @example 507f1f77bcf86cd799439011
			 */
			originId?: string
			/**
			 * @description Parent folder ID in media library
			 * @example 507f1f77bcf86cd799439011
			 */
			parentId?: string
			/**
			 * @description Resolved type scale. All 12 styles are always present.
			 * @example {
			 *       "h1": {
			 *         "fontId": "6aacda2932de6c330015775f",
			 *         "font": "Montserrat",
			 *         "fallback": "sans-serif",
			 *         "fontSize": 36,
			 *         "fontWeight": 700,
			 *         "lineHeight": 44,
			 *         "letterSpacing": 0
			 *       }
			 *     }
			 */
			typography?: components['schemas']['Typography']
			/**
			 * @description Last update timestamp
			 * @example 2024-01-05T12:00:00.000Z
			 */
			updatedAt?: string
		}
		GetBrandVoicePublicV1ResponseDto: {
			/** @description Brand voice answers */
			answers?: components['schemas']['BrandVoiceAnswersPublicV1Dto']
			/**
			 * @description Creation timestamp
			 * @example 2024-01-05T12:00:00.000Z
			 */
			createdAt: string
			/**
			 * @description Whether the brand voice has been soft deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Brand voice ID
			 * @example 507f1f77bcf86cd799439011
			 */
			id: string
			/**
			 * @description Whether this is the default brand voice
			 * @example false
			 */
			isDefault: boolean
			/**
			 * @description Location ID
			 * @example oHJiAh0wDG3BzmzACVD6
			 */
			locationId: string
			/**
			 * @description Brand voice name
			 * @example My Brand Voice
			 */
			name: string
			/**
			 * @description Trace ID of request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
			/**
			 * @description Last update timestamp
			 * @example 2024-01-05T12:00:00.000Z
			 */
			updatedAt: string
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
		ListBrandVoicesPublicV1ResponseDto: {
			/**
			 * @description List of brand voices
			 * @example [
			 *       {
			 *         "id": "507f1f77bcf86cd799439011",
			 *         "name": "My Brand Voice",
			 *         "isDefault": false,
			 *         "createdAt": "2024-01-05T12:00:00.000Z",
			 *         "updatedAt": "2024-01-05T12:00:00.000Z"
			 *       }
			 *     ]
			 */
			items: components['schemas']['BrandVoicePublicV1Dto'][]
			/**
			 * @description Total count of brand voices
			 * @example 25
			 */
			total: number
			/**
			 * @description Trace ID of request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
		}
		Logo: {
			/**
			 * @description Unique identifier for the logo
			 * @example logo_abc123
			 */
			id?: string
			/**
			 * @description Display label for the logo (e.g., Primary, Secondary)
			 * @example Primary Logo
			 */
			label: string
			/**
			 * @description Storage path of the logo in the media library
			 * @example /locations/ve9EPM428h8vShlRW1KT/logos/my-logo.png
			 */
			path?: string
			/**
			 * @description Public URL of the logo image. Used for uploading to the brand board folder in media library
			 * @example https://storage.googleapis.com/bucket/logos/my-logo.png
			 */
			url: string
		}
		MetaData: {
			/**
			 * @description Last action performed on the brand board
			 * @example UPDATE
			 */
			lastAction?: string
			/**
			 * @description Source brand board ID if created from a template
			 * @example 507f1f77bcf86cd799439011
			 */
			sourceId?: string
			/**
			 * @description How the brand board was created
			 * @example blank
			 * @enum {string}
			 */
			sourceType?: 'template' | 'blank' | 'snapshot' | 'url'
			/**
			 * @description User ID who last updated the brand board
			 * @example user_abc123
			 */
			updatedBy?: string
		}
		MissingAssets: {
			/**
			 * @description Color labels that used defaults
			 * @example []
			 */
			colors: string[]
			/**
			 * @description Font labels that used defaults
			 * @example [
			 *       "Arial"
			 *     ]
			 */
			fonts: string[]
			/**
			 * @description Logo labels that used fallbacks
			 * @example [
			 *       "Footer"
			 *     ]
			 */
			logos: string[]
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
		SetDefaultBrandVoicePublicV1ResponseDto: {
			/**
			 * @description Brand voice ID that was set as default
			 * @example 507f1f77bcf86cd799439011
			 */
			brandVoiceId: string
			/**
			 * @description Whether the operation was successful
			 * @example true
			 */
			success: boolean
			/**
			 * @description Trace ID of request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
		}
		Typography: {
			body1?: components['schemas']['TypographyStyle']
			body2?: components['schemas']['TypographyStyle']
			caption?: components['schemas']['TypographyStyle']
			h1?: components['schemas']['TypographyStyle']
			h2?: components['schemas']['TypographyStyle']
			h3?: components['schemas']['TypographyStyle']
			h4?: components['schemas']['TypographyStyle']
			h5?: components['schemas']['TypographyStyle']
			h6?: components['schemas']['TypographyStyle']
			overline?: components['schemas']['TypographyStyle']
			subtitle1?: components['schemas']['TypographyStyle']
			subtitle2?: components['schemas']['TypographyStyle']
		}
		TypographyStyle: {
			/**
			 * @description Fallback font family for this style
			 * @example sans-serif
			 */
			fallback?: string
			/**
			 * @description Id of the board font this style uses; unset falls back to the first board font
			 * @example 6aacda2932de6c330015775f
			 */
			fontId?: string
			/**
			 * @description Font size in px
			 * @example 32
			 */
			fontSize?: number
			/**
			 * @description CSS numeric font weight
			 * @example 700
			 * @enum {number}
			 */
			fontWeight?: 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900
			/**
			 * @description Letter spacing (tracking) in px; may be negative
			 * @example -0.5
			 */
			letterSpacing?: number
			/**
			 * @description Line height in px
			 * @example 38
			 */
			lineHeight?: number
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
		UpdateBrandBoardBody: {
			/**
			 * @description Array of colors for the brand board
			 * @example [
			 *       {
			 *         "hexa": "#FF5733FF",
			 *         "rgba": "rgba(255, 87, 51, 1)",
			 *         "hex": "#FF5733",
			 *         "rgb": "rgb(255, 87, 51)",
			 *         "label": "Brand Orange"
			 *       }
			 *     ]
			 */
			colors?: components['schemas']['Color'][]
			/**
			 * @description Set as the default brand board for this location
			 * @example true
			 */
			default?: boolean
			/**
			 * @description Array of fonts for the brand board
			 * @example [
			 *       {
			 *         "font": "Montserrat",
			 *         "fallback": "sans-serif",
			 *         "label": "Heading Font"
			 *       }
			 *     ]
			 */
			fonts?: components['schemas']['Font'][]
			/**
			 * @description Array of logos for the brand board
			 * @example [
			 *       {
			 *         "url": "https://storage.googleapis.com/bucket/logos/my-logo.png",
			 *         "label": "Primary Logo",
			 *         "path": "/locations/ve9EPM428h8vShlRW1KT/logos/my-logo.png"
			 *       }
			 *     ]
			 */
			logos?: components['schemas']['Logo'][]
			/**
			 * @description Name of the brand board
			 * @example My Brandboard 2
			 */
			name?: string
			/**
			 * @description Parent folder ID in media library (reserved for future use)
			 * @example 507f1f77bcf86cd799439011
			 */
			parentId?: string
			/**
			 * @description Type scale for the brand board. Merged per style; styles left out keep inheriting from the fonts above.
			 * @example {
			 *       "h1": {
			 *         "fontId": "6aacda2932de6c330015775f",
			 *         "fontSize": 36,
			 *         "fontWeight": 700
			 *       }
			 *     }
			 */
			typography?: components['schemas']['Typography']
		}
		UpdateBrandVoiceAnswersDto: {
			/**
			 * @description Brand Name
			 * @example Acme Inc
			 */
			brandName?: string
			/**
			 * @description Brand Promise
			 * @example We deliver on time, every time
			 */
			brandPromise?: string
			/**
			 * @description Brand Purpose
			 * @example To empower small businesses with technology
			 */
			brandPurpose?: string
			/**
			 * @description Brand Values
			 * @example Integrity, Excellence, Innovation
			 */
			brandValues?: string
			/**
			 * @description Business Hours
			 * @example Mon-Fri 9am-5pm
			 */
			businessHours?: string
			/**
			 * @description Business Type
			 * @example Software Development
			 */
			businessType?: string
			/**
			 * @description Call to Action
			 * @example Schedule a demo today
			 */
			callToAction?: string
			/**
			 * @description Company Address
			 * @example 123 Main St, Anytown, CA
			 */
			companyAddress?: string
			/**
			 * @description Company Email
			 * @example contact@example.com
			 */
			companyEmail?: string
			/**
			 * @description Company Website
			 * @example https://example.com
			 */
			companyWebsite?: string
			/**
			 * @description Competitive Advantage
			 * @example Proprietary AI technology
			 */
			competitiveAdvantage?: string
			/**
			 * @description Customer Pain Points
			 * @example Difficulty with time management
			 */
			customerPainPoints?: string
			/**
			 * @description Phone Information
			 * @example {
			 *       "phoneNumber": "5551234567",
			 *       "countryCode": "US"
			 *     }
			 */
			phone?: Record<string, never>
			/**
			 * @description Risks of Inaction
			 * @example Falling behind competitors
			 */
			risksOfInaction?: string
			/**
			 * @description Target Audience
			 * @example Small business owners
			 */
			targetAudience?: string
			/**
			 * @description Tone of Voice
			 * @example Professional and friendly
			 */
			toneOfVoice?: string
			/**
			 * @description Unique Selling Proposition
			 * @example The only solution that integrates with all major platforms
			 */
			uniqueSellingProposition?: string
		}
		UpdateBrandVoicePublicV1BodyDto: {
			/**
			 * @description Updated answers
			 * @example {
			 *       "brandName": "Brand Name",
			 *       "toneOfVoice": "Friendly"
			 *     }
			 */
			answers?: components['schemas']['UpdateBrandVoiceAnswersDto']
			/**
			 * @description Name
			 * @example My Brand Voice
			 */
			name?: string
		}
		UpdateBrandVoicePublicV1ResponseDto: {
			/** @description Brand voice answers */
			answers?: components['schemas']['BrandVoiceAnswersPublicV1Dto']
			/**
			 * @description Creation timestamp
			 * @example 2024-01-05T12:00:00.000Z
			 */
			createdAt: string
			/**
			 * @description Whether the brand voice has been soft deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Brand voice ID
			 * @example 507f1f77bcf86cd799439011
			 */
			id: string
			/**
			 * @description Whether this is the default brand voice
			 * @example false
			 */
			isDefault: boolean
			/**
			 * @description Location ID
			 * @example oHJiAh0wDG3BzmzACVD6
			 */
			locationId: string
			/**
			 * @description Brand voice name
			 * @example My Brand Voice
			 */
			name: string
			/**
			 * @description Trace ID of request
			 * @example 019e4ef5-a65e-4198-8cf9-8e93dca9bda4
			 */
			traceId?: string
			/**
			 * @description Last update timestamp
			 * @example 2024-01-05T12:00:00.000Z
			 */
			updatedAt: string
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
	createBrandBoard: {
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
				'application/json': components['schemas']['CreateBrandBoardParam']
			}
		}
		responses: {
			/** @description Created */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetBrandBoardSuccessDTO']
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
	getBrandBoardsByLocation: {
		parameters: {
			query?: {
				/** @description Include deleted brand boards in results */
				deleted?: boolean
				/** @description Maximum number of brand boards to return */
				limit?: number
				/** @description Number of brand boards to skip for pagination */
				offset?: number
				/** @description Search term to filter brand boards by name */
				search?: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Location ID where the brand boards exist */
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
					'application/json': components['schemas']['GetBrandBoardsByLocationSuccessDTO']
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
	getBrandBoardById: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Brand board ID to update, retrieve, or delete */
				id: string
				/** @description Location ID where the brand board exists */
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
					'application/json': components['schemas']['GetBrandBoardSuccessDTO']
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
	deleteBrandBoard: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Brand board ID to update, retrieve, or delete */
				id: string
				/** @description Location ID where the brand board exists */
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
					'application/json': components['schemas']['GetBrandBoardSuccessDTO']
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
	updateBrandBoard: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Brand board ID to update, retrieve, or delete */
				id: string
				/** @description Location ID where the brand board exists */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateBrandBoardBody']
			}
		}
		responses: {
			/** @description Success */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetBrandBoardSuccessDTO']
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
	'list-brand-voices-v1': {
		parameters: {
			query?: {
				/** @description Whether to return deleted brand voices. Defaults to false */
				deleted?: boolean
				/** @description Number of brand voices to return. Defaults to 10, minimum is 1, maximum is 20 */
				limit?: number
				/** @description Number of brand voices to skip for pagination. Defaults to 0, minimum is 0 */
				offset?: number
				/** @description Search text for brand voice name */
				search?: string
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
					'application/json': components['schemas']['ListBrandVoicesPublicV1ResponseDto']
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
	'create-brand-voice-v1': {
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
				'application/json': components['schemas']['CreateBrandVoicePublicV1BodyDto']
			}
		}
		responses: {
			/** @description Created */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateBrandVoicePublicV1ResponseDto']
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
	'get-brand-voice-v1': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Brand voice ID */
				brandVoiceId: string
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
					'application/json': components['schemas']['GetBrandVoicePublicV1ResponseDto']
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
	'delete-brand-voice-v1': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Brand voice ID */
				brandVoiceId: string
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
					'application/json': components['schemas']['DeleteBrandVoicePublicV1ResponseDto']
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
	'update-brand-voice-v1': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Brand voice ID */
				brandVoiceId: string
				/** @description Location ID */
				locationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateBrandVoicePublicV1BodyDto']
			}
		}
		responses: {
			/** @description Success */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UpdateBrandVoicePublicV1ResponseDto']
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
	'set-default-brand-voice-v1': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Brand voice ID */
				brandVoiceId: string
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
					'application/json': components['schemas']['SetDefaultBrandVoicePublicV1ResponseDto']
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
		}
	}
}
